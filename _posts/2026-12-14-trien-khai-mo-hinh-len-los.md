---
layout: post
title: "Triển khai mô hình lên LOS: từ file Python/SQL đến quyết định tín dụng thời gian thực"
date: 2026-08-02 09:00:00 +0700
description: "Quy trình đóng gói quy tắc tính điểm, ánh xạ biến đầu vào từ Core/CIC/LOS, kiểm thử UAT và cơ chế lưu vết kiểm toán khi đưa mô hình vào vận hành."
categories: [Lifecycle, Governance]
lines: [1, 2, 3]
topic: lifecycle
stage: Triển khai & Vận hành
tags: [LOS, Implementation, UAT, Model Governance, Data Lineage]
---

Một mô hình có chỉ số Gini đạt `0.65` trên môi trường phát triển nhưng tạo sai một biến khi đưa lên hệ thống khởi tạo khoản vay (LOS) thì giá trị thực tế bằng không — thậm chí còn tạo ra rủi ro phê duyệt nhầm hàng loạt hồ sơ xấu. Tiếp nối bức tranh tổng quan về [vòng đời mô hình tín dụng]({{ '/posts/' | relative_url }}), giai đoạn triển khai (**Model Implementation**) chính là cầu nối sống còn giữa đội phát triển mô hình, khối Công nghệ (IT) và đơn vị kinh doanh.

Khác với bước huấn luyện trên dữ liệu lịch sử đã được làm sạch trong Data Warehouse, môi trường vận hành trên LOS đòi hỏi tính chính xác tuyệt đối, tốc độ phản hồi tính bằng giây và khả năng lưu vết phục vụ hậu kiểm.

## 1. Kiến trúc luồng dữ liệu chấm điểm trên LOS

Khi một chuyên viên quan hệ khách hàng nhấn nút gửi hồ sơ trên giao diện LOS, động cơ chấm điểm (**Scoring Engine** hoặc **BRMS** – Business Rules Management System) không đọc trực tiếp file `.pkl` hay notebook của đội mô hình. Thay vào đó, dữ liệu đi qua 4 tầng xử lý tuần tự:

1. **Tầng thu thập dữ liệu (Data Ingestion):** LOS tổng hợp thông tin từ biểu mẫu nhập liệu (thu nhập, tài sản bảo đảm, mục đích vay), gọi API sang **Core Banking** (lịch sử giao dịch, số dư tiền gửi, quan hệ tín dụng hiện hữu) và truy vấn bản tin tín dụng từ **CIC/PCB**.
2. **Tầng tính toán biến phái sinh (Feature Engineering):** Các trường dữ liệu thô được làm sạch, chuẩn hóa và tổng hợp thành các biến đầu vào của mô hình (ví dụ: *số lần quá hạn trên 10 ngày trong 12 tháng gần nhất*, *tỷ lệ sử dụng hạn mức thẻ tín dụng bình quân 6 tháng*).
3. **Tầng chấm điểm & Quy đổi (Scoring & Calibration):** Động cơ quy tắc thực hiện chia khoảng (**Binning**), gán trọng số **WOE**, nhân với hệ số hồi quy, quy đổi ra điểm số (**Score**) hoặc xác suất vỡ nợ (**PD**) và xếp hạng rủi ro (**Rating Grade**).
4. **Tầng định tuyến quyết định (Decision Engine):** Kết hợp điểm mô hình với các quy tắc chặn cứng (**Knock-out Rules / Policy Rules**) và ngưỡng [điểm cắt cut-off]({{ '/posts/' | relative_url }}) để trả về kết quả: *Phê duyệt tự động (STP)*, *Chuyển thẩm định chuyên sâu*, hoặc *Từ chối tự động*.

### Tài liệu đặc tả triển khai (Implementation Specification)

Sai lầm phổ biến nhất là đội mô hình chỉ bàn giao một đoạn script Python/R cho IT tự dịch sang Java hoặc SQL. Để tránh tam sao thất bản, tài liệu đặc tả (BRD) bắt buộc phải đi kèm **Bảng ánh xạ biến (Variable Mapping Sheet)** chi tiết đến từng trường dữ liệu gốc.

| Mã biến | Tên biến mô hình | Nguồn dữ liệu & Trường gốc | Công thức / Logic biến đổi | Quy tắc xử lý `NULL` & Ngoại lệ |
| :--- | :--- | :--- | :--- | :--- |
| `V01` | `max_dpd_12m` | **Core Banking** (`LOAN_HIST.DPD`) | `MAX(DPD)` trong 365 ngày tính đến ngày `APP_DATE` | Nếu khách hàng mới (chưa từng vay) → gán `-1` (nhóm *No History*), **không** gán `0`. |
| `V02` | `cic_inq_3m` | **CIC XML** (`<TRACUU_3THANG>`) | Đếm số tổ chức tín dụng tra cứu trong 90 ngày (loại trừ tra cứu của chính ngân hàng mình) | Nếu lỗi kết nối CIC (`NULL`) → đưa vào nhóm trung tính (WOE = `0`), gắn cờ `CIC_MISSING = 1`. |
| `V03` | `util_ratio_6m` | **Card System** (`BAL / LIMIT`) | `AVG(END_BAL / CREDIT_LIMIT)` trong 6 kỳ sao kê gần nhất | Nếu `LIMIT = 0` → `NULL`. Nếu tỷ lệ `> 1.5` (vượt hạn mức) → chặn trần (Cap) ở mức `1.5`. |
| `V04` | `age_years` | **LOS** (`CUST.DOB`) | `FLOOR(MONTHS_BETWEEN(APP_DATE, DOB) / 12)` | Nếu `< 18` hoặc `> 75` → kích hoạt quy tắc chặn cứng trước khi chấm điểm. |

> **L1 · Thực thi:** Đừng bao giờ chỉ gửi file code Python cho IT tự dịch sang Java/SQL. Hãy bàn giao kèm một bảng ánh xạ biến (Variable Mapping Sheet) chỉ rõ từng trường dữ liệu gốc trên Core/CIC, công thức biến đổi, cách xử lý `NULL` và một tập **Golden Dataset** (tối thiểu 100–200 hồ sơ mẫu đa dạng kịch bản) đã tính sẵn kết quả trung gian từng biến để IT tự đối chiếu trước khi nghiệm thu.
{: .callout .l1}

## 2. Năm "cạm bẫy" kỹ thuật dễ làm sai lệch điểm số khi lên LOS

Trong thực tế triển khai, sự sai lệch điểm số giữa môi trường phát triển và môi trường vận hành (Production) thường rơi vào 5 lỗi kinh điển sau:

* **Bẫy 1 — Khác biệt thời điểm chốt dữ liệu (Point-in-Time vs. Snapshot):** Dữ liệu huấn luyện trong Data Warehouse thường là dữ liệu đã chốt cuối tháng (**Month-end Snapshot**), trong khi LOS chấm điểm tại thời điểm nộp hồ sơ (**Real-time**). Ví dụ: biến *"số dư tiền gửi bình quân 3 tháng"* nếu tính trên LOS vào ngày 15 của tháng sẽ bị lệch mẫu số nếu IT không quy định rõ 3 tháng liền trước đã chốt sổ.
* **Bẫy 2 — Nhầm lẫn giữa giá trị `0` và `NULL`:** Đây là lỗi nguy hiểm nhất. Một khách hàng chưa từng có quan hệ tín dụng (`NULL` ở biến lịch sử quá hạn) có mức độ rủi ro hoàn toàn khác với một khách hàng đã vay và trả nợ đúng hạn 100% (`DPD = 0`). Nếu hệ thống mặc định chuyển `NULL` thành `0`, khách hàng trắng thông tin sẽ được cộng điểm oan như khách hàng tốt.
* **Bẫy 3 — Lỗi làm tròn số và ranh giới khoảng chia (Binning Boundaries):** Khi chia khoảng biến liên tục (ví dụ: thu nhập từ `10.000.000` đến `15.000.000`), việc dùng dấu `<` hay `<=` không nhất quán giữa code Python và code Java trên LOS sẽ khiến các hồ sơ nằm đúng điểm biên bị nhảy nhóm điểm.
* **Bẫy 4 — Cấu trúc bản tin CIC thay đổi hoặc không có dữ liệu:** Bản tin trả về từ CIC dạng XML/JSON có nhiều thẻ lồng nhau. Khi khách hàng chưa từng vay tại bất kỳ tổ chức nào, CIC trả về thông báo *"Không có thông tin"* thay vì các thẻ số liệu rỗng — nếu bộ phân tích (Parser) của LOS không bắt đúng mã trạng thái này, toàn bộ biến CIC sẽ bị đẩy về `0`.
* **Bẫy 5 — Thiếu cơ chế dự phòng khi hệ thống vệ tinh gián đoạn (Fallback Mechanism):** Khi dịch vụ tra cứu CIC hoặc Core Banking bị gián đoạn cục bộ, hệ thống không được phép tự động chấm điểm thiếu biến rồi ra quyết định từ chối khách hàng, mà phải định tuyến hồ sơ sang luồng xử lý ngoại lệ hoặc chờ đồng bộ lại dữ liệu.

## 3. Kiểm thử UAT và Đối chiếu 100% (Parity Check)

Kiểm thử chấp nhận người dùng (**UAT**) cho mô hình tín dụng không thể làm theo cách kiểm thử chức năng phần mềm thông thường (chỉ bấm thử vài hồ sơ thấy màn hình hiện ra điểm số là đạt). Đội mô hình bắt buộc phải thực hiện **kiểm thử đối chiếu song song (Parity Testing)**.

### Quy trình đối chiếu 3 bước

1. **Chuẩn bị tập dữ liệu kiểm thử (UAT Test Bed):** Chọn khoảng **500 – 1.000 hồ sơ thực tế** từ lịch sử (hoặc tạo dữ liệu giả lập phủ kín các nhánh rẽ), bao gồm: hồ sơ sạch thông tin, hồ sơ thiếu dữ liệu CIC, hồ sơ có giá trị nằm đúng ranh giới các khoảng chia (edge cases) và hồ sơ nằm sát ngưỡng điểm cắt (cut-off).
2. **Chạy song song trên hai môi trường:** Đẩy cùng một tập dữ liệu đầu vào qua động cơ chấm điểm trên **LOS UAT**, đồng thời chạy tập dữ liệu đó qua **file code gốc (Python/R/SQL)** của đội mô hình.
3. **So sánh tự động từng tầng (Component-level Reconciliation):** Không chỉ so sánh tổng điểm cuối cùng, mà phải so sánh từng biến phái sinh (`V01, V02...`), từng giá trị `WOE`, tổng điểm `Score` và xác suất `PD`.

### Mẫu truy vấn SQL đối chiếu kết quả UAT

Dưới đây là mẫu truy vấn SQL giúp đội mô hình phát hiện ngay lập tức những hồ sơ bị lệch dù chỉ `0.0001` điểm giữa môi trường phát triển và hệ thống LOS UAT:

```sql
SELECT 
    u.app_id,
    -- So sánh điểm tổng
    d.score_dev,
    u.score_los,
    ABS(d.score_dev - u.score_los) AS score_diff,
    -- So sánh xác suất PD
    d.pd_dev,
    u.pd_los,
    -- Truy vết nhanh biến đầu tiên gây lệch (ví dụ V01, V02)
    CASE 
        WHEN NVL(d.v01_woe, -999) <> NVL(u.v01_woe, -999) THEN 'Lệch biến V01 (DPD)'
        WHEN NVL(d.v02_woe, -999) <> NVL(u.v02_woe, -999) THEN 'Lệch biến V02 (CIC)'
        WHEN d.rating_dev <> u.rating_los THEN 'Lệch quy tắc chia hạng'
        ELSE 'Khớp hoàn toàn'
    END AS audit_note
FROM uat_model_dev_output d
JOIN uat_los_scoring_log u 
    ON d.app_id = u.app_id
WHERE ABS(d.score_dev - u.score_los) > 0.0001
   OR d.rating_dev <> u.rating_los
ORDER BY score_diff DESC;
```

**Tiêu chuẩn nghiệm thu (Sign-off Criteria):** Tỷ lệ khớp phải đạt **100%** trên toàn bộ tập mẫu kiểm thử (sai số làm tròn cho phép dưới `10^-6` và không làm thay đổi hạng rủi ro hoặc quyết định phê duyệt của bất kỳ hồ sơ nào).

> **L2 · Rủi ro & Kiểm định:** Tuyến 2 không nên đợi mô hình vận hành chính thức mới thực hiện kiểm định. Trước thời điểm Go-live, bộ phận Kiểm định độc lập (Validation) cần rà soát báo cáo nghiệm thu triển khai (**Implementation Validation**), kiểm tra tính độc lập của dữ liệu UAT, đánh giá tính hợp lý của các kịch bản dự phòng (Fallback) và kiểm soát các quy tắc cho phép phê duyệt ngoại lệ (Override) gắn với kết quả mô hình trên LOS.
{: .callout .l2}

## 4. Cơ chế lưu vết (Logging) phục vụ Giám sát & Kiểm toán

Một lỗi hệ thống rất phổ biến là LOS chỉ lưu lại **tổng điểm cuối cùng** của khách hàng, mà không lưu lại các biến đầu vào tại thời điểm chấm điểm. Hệ quả là 6 tháng sau, khi cần tính chỉ số [giám sát độ ổn định PSI/CSI]({{ '/posts/' | relative_url }}) hoặc khi Kiểm toán nội bộ vào kiểm tra, không ai biết tại thời điểm phê duyệt khoản vay đó, dữ liệu CIC của khách hàng thực chất là bao nhiêu (vì dữ liệu trên Core/CIC hiện tại đã bị ghi đè bởi thông tin mới).

Bảng nhật ký chấm điểm (**Scoring Audit Log**) trên Production bắt buộc phải lưu trữ dạng **bất biến (Append-only / Point-in-time Snapshot)** với đầy đủ 4 nhóm trường thông tin:

1. **Thông tin định danh:** `LOG_ID`, `APP_ID`, `CUSTOMER_ID`, `SCORING_TIMESTAMP`, `MODEL_ID`, `MODEL_VERSION` (rất quan trọng khi chạy song song Champion – Challenger).
2. **Dữ liệu thô đầu vào (Raw Inputs):** Toàn bộ giá trị gốc lấy từ LOS, Core và bản tin CIC tại đúng giây phút thực hiện chấm điểm.
3. **Giá trị trung gian & Đầu ra (Intermediate & Outputs):** Giá trị từng biến sau biến đổi, điểm thành phần từng biến, tổng điểm `Score`, `PD` trước và sau hiệu chỉnh, hạng rủi ro và quyết định gợi ý của hệ thống (`AUTO_APPROVE`, `REFER`, `AUTO_REJECT`).
4. **Quyết định thực tế & Ngoại lệ:** Quyết định phê duyệt cuối cùng của cấp có thẩm quyền, mã nhân viên phê duyệt và `OVERRIDE_REASON_CODE` (nếu quyết định cuối cùng khác với gợi ý của mô hình).

> **L3 · Kiểm toán:** Khi kiểm toán vận hành mô hình trên LOS, kiểm toán viên sẽ chọn ngẫu nhiên 30–50 hồ sơ đã giải ngân trong kỳ, trích xuất dữ liệu gốc từ bảng `Scoring Audit Log` tại thời điểm phê duyệt và chạy lại bằng công thức độc lập. Bất kỳ sự khác biệt nào về điểm số, việc thiếu dữ liệu lưu vết tại thời điểm chấm điểm, hoặc tình trạng sửa đổi dữ liệu log sau phê duyệt đều là phát hiện kiểm toán trọng yếu.
{: .callout .l3}

## 5. Checklist trước khi bật công tắc Go-live

Trước khi chính thức đưa mô hình vào vận hành trên môi trường Production, các bên liên quan cần xác nhận đầy đủ 5 điều kiện tiên quyết sau:

* **Tài liệu đặc tả (BRD & Mapping Sheet):** Đã được ký duyệt thống nhất giữa Tuyến 1 (Mô hình & Kinh doanh) và Khối Công nghệ (IT).
* **Kết quả đối chiếu UAT (Parity Check):** Đạt tỷ lệ khớp 100% giữa môi trường phát triển và môi trường LOS UAT trên toàn bộ tập kiểm thử.
* **Báo cáo kiểm định triển khai:** Tuyến 2 hoàn tất rà soát và phát hành ý kiến chấp thuận cho phép triển khai (hoặc kèm các điều kiện khắc phục có thời hạn rõ ràng).
* **Cấu hình bảng Log trên Production:** Đã kiểm tra thực tế việc ghi nhận đầy đủ biến thô, biến phái sinh, điểm số và mã phiên bản mô hình vào cơ sở dữ liệu lưu vết.
* **Kế hoạch giám sát sớm (Early Monitoring):** Thiết lập cơ chế theo dõi hàng tuần trong 30–60 ngày đầu sau Go-live về tỷ lệ lỗi kết nối dữ liệu, phân phối điểm số và tỷ lệ phê duyệt ngoại lệ (Override rate).
