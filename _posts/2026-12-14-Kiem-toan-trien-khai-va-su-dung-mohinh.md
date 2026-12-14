---
layout: post
title: "Kiểm toán triển khai và sử dụng mô hình (Model Use Test): khi kinh doanh 'lách' điểm số"
date: 2026-11-15 09:00:00 +0700
description: "Quy trình kiểm toán nội bộ đánh giá việc sử dụng mô hình thực tế (Model Use Test) — kiểm tra tỷ lệ ngoại lệ (Override), tính nhất quán giữa hồ sơ phê duyệt và vận hành, và hiệu lực khắc phục kiến nghị kiểm định."
categories: [Audit, Governance]
lines: [3, 2, 1]
topic: audit
stage: Kiểm toán
tags: [Model Use Test, Override, Internal Audit, Model Governance, Compliance]
---


Một mô hình chấm điểm tín dụng có thể đạt điểm tối đa ở khâu phát triển, vượt qua kỳ kiểm định độc lập với chỉ số `Gini` ấn tượng và được Hội đồng Rủi ro phê duyệt đưa vào vận hành. Thế nhưng, sau 12 tháng chạy thực tế, tỷ lệ nợ xấu của danh mục mới giải ngân vẫn tăng vọt. Khi mở hồ sơ kiểm tra, đoàn kiểm toán phát hiện **45% hồ sơ bị mô hình cảnh báo rủi ro cao (từ chối tự động) đã được đơn vị kinh doanh trình phê duyệt ngoại lệ (Override)** để cho vay.

Trong chuẩn mực Basel II/III, Thông tư 83/2025/TT-NHNN và thông lệ quản trị rủi ro mô hình (SR 11-7), việc sở hữu mô hình tốt mới chỉ là điều kiện cần; điều kiện đủ là ngân hàng phải chứng minh được **mô hình thực sự được sử dụng một cách thực chất trong hoạt động kinh doanh và quản trị rủi ro hàng ngày (Model Use Test)**.

## 1. Bản chất của Model Use Test và các dấu hiệu "sử dụng hình thức"

**Model Use Test** không kiểm tra lại công thức toán học của mô hình, mà kiểm tra xem **kết quả đầu ra của mô hình có thực sự chi phối quyết định tín dụng, định giá, phân bổ hạn mức và trích lập dự phòng** hay chỉ đóng vai trò "làm cảnh" trên hệ thống.

Trong thực tế kiểm toán nội bộ (Tuyến 3), bốn dấu hiệu phổ biến nhất của việc sử dụng mô hình mang tính hình thức bao gồm:

1. **Lạm dụng phê duyệt ngoại lệ (Excessive Override):** Đơn vị kinh doanh hoặc cấp phê duyệt liên tục bỏ qua kết quả xếp hạng thấp của mô hình với những lý do chung chung (như *"khách hàng tiềm năng"*, *"có tài sản bảo đảm tốt"*) mà không có số liệu chứng minh.
2. **"Lách" điểm số bằng cách nhập lại dữ liệu (Input Gaming / Manipulation):** Chuyên viên quan hệ khách hàng phát hiện biến nào làm giảm điểm số (ví dụ: thu nhập khai báo, số người phụ thuộc, mục đích vay) nên chủ động điều chỉnh thông tin trên hệ thống LOS và bấm chạy lại điểm nhiều lần cho đến khi hồ sơ lọt qua ngưỡng điểm cắt (`Cut-off`).
3. **Chạy sai phiên bản hoặc áp dụng sai phạm vi (Scope & Version Mismatch):** Mô hình mới đã có quyết định ban hành nhưng hệ thống vận hành vẫn gọi nhầm bộ tham số cũ, hoặc dùng mô hình thiết kế cho khách hàng cá nhân lương chuyển khoản để chấm cho hộ kinh doanh tự doanh.
4. **Tách rời giữa điểm mô hình và chính sách kinh doanh:** Hạng rủi ro từ mô hình không gắn với thẩm quyền phê duyệt, tỷ lệ cho vay trên giá trị tài sản (`LTV`), lãi suất định giá theo rủi ro (`Risk-based Pricing`) hay tần suất giám sát sau vay.

> **L3 · Kiểm toán:** Khi kiểm tra hiện tượng "lách" điểm số (`Input Gaming`), kiểm toán viên không nên chỉ xem bản ghi kết quả chấm điểm cuối cùng của hồ sơ. Hãy truy vấn toàn bộ lịch sử các lần bấm nút chấm điểm (**Multiple Scoring Attempts**) của cùng một mã hồ sơ (`APP_ID`) trong bảng log hệ thống: nếu một hồ sơ được chấm đi chấm lại 4–5 lần trong vòng 15 phút với các mức thu nhập tăng dần cho đến khi chuyển từ trạng thái *Từ chối* sang *Phê duyệt*, đó là bằng chứng rõ nét của hành vi thao túng dữ liệu đầu vào.
{: .callout .l3}

## 2. Bốn trọng tâm kiểm toán triển khai và sử dụng mô hình

### 2.1. Kiểm toán tỷ lệ và chất lượng phê duyệt ngoại lệ (Override Audit)
Ngoại lệ (Override) là cơ chế cần thiết để xử lý những thông tin định tính mà mô hình thống kê chưa nắm bắt hết, nhưng nếu thiếu kiểm soát sẽ phá vỡ hoàn toàn kỷ luật rủi ro:
* **Kiểm tra ngưỡng trần ngoại lệ (Override Thresholds):** Quy định nội bộ có thiết lập giới hạn tỷ lệ ngoại lệ tối đa theo từng phân khúc/chi nhánh không (ví dụ: không vượt quá `10%` tổng số hồ sơ phê duyệt), và cơ chế cảnh báo khi tỷ lệ này vượt ngưỡng?
* **Phân tích hiệu quả thực tế của nhóm hồ sơ ngoại lệ (Override Performance):** So sánh tỷ lệ nợ quá hạn (`DPD 30+`, `DPD 90+`) sau 6–12 tháng giải ngân giữa **nhóm hồ sơ được phê duyệt ngoại lệ (Upgrade Override)** với **nhóm hồ sơ được mô hình tự động chấp thuận** ở cùng mức điểm. Nếu nhóm ngoại lệ có tỷ lệ nợ xấu cao gấp 2–3 lần, quy trình phê duyệt ngoại lệ đang bị lạm dụng nghiêm trọng.
* **Kiểm tra thẩm quyền và lý do ngoại lệ:** Chọn mẫu 30 hồ sơ ngoại lệ để kiểm tra xem cấp phê duyệt có đúng thẩm quyền nâng hạng theo quy định không và hồ sơ có đính kèm tài liệu chứng minh cho lý do ngoại lệ hay không.

### 2.2. Kiểm toán tính toàn vẹn của luồng vận hành trên hệ thống thực tế
* **Đối chiếu tham số Production:** Xuất trực tiếp bảng trọng số (`WOE`, hệ số hồi quy, ngưỡng `Cut-off`, ma trận phân hạng) đang cấu hình trong cơ sở dữ liệu vận hành (Production) và đối chiếu từng con số với **Tài liệu phương pháp luận đã được phê duyệt ban hành**.
* **Kiểm tra phân quyền sửa đổi tham số:** Rà soát danh sách tài khoản có quyền cập nhật tham số mô hình hoặc thay đổi ngưỡng điểm cắt trên hệ thống. Mọi thay đổi đều phải đi qua quy trình quản lý thay đổi (Change Management) có sự chấp thuận của Tuyến 2.

### 2.3. Kiểm toán sự gắn kết giữa mô hình và các quy trình quản trị (Integration Check)
Kiểm toán viên cần kiểm tra xem đầu ra của mô hình có được sử dụng nhất quán ở các khâu tiếp theo hay không:
* **Phân cấp thẩm quyền phê duyệt tín dụng:** Hồ sơ có hạng rủi ro xấu hơn có bắt buộc phải trình lên cấp phê duyệt cao hơn (ví dụ: Hội đồng tín dụng Hội sở thay vì Giám đốc chi nhánh) theo đúng quy định tín dụng không?
* **Tính vốn ICAAP và Dự phòng IFRS 9:** Đường cong `PD` và `LGD` sử dụng trong tính toán vốn nội bộ (`ICAAP`) và trích lập dự phòng (`ECL`) có khớp với phiên bản mô hình đang được Hội đồng Rủi ro phê duyệt hiệu lực tại thời điểm báo cáo không?

### 2.4. Kiểm toán việc thực hiện các kiến nghị sau kiểm định (CAP Tracking)
Một báo cáo kiểm định độc lập của Tuyến 2 thường đi kèm các phát hiện và yêu cầu khắc phục (**Corrective Action Plans – CAP**), kèm các điều kiện hạn chế sử dụng mô hình. Tuyến 3 cần kiểm tra:
* Các điều kiện đi kèm khi phê duyệt mô hình (ví dụ: *bắt buộc hiệu chỉnh lại PD sau 6 tháng*, hoặc *giới hạn hạn mức tối đa cho phân khúc mới*) có được thực thi đúng hạn và đúng phạm vi trên hệ thống hay không?
* Các kiến nghị được báo cáo là "Đã hoàn thành" có thực sự giải quyết tận gốc nguyên nhân hay chỉ sửa chữa mang tính đối phó?

> **L1 · Thực thi:** Để bảo vệ tính khách quan của mô hình trước áp lực doanh số, Tuyến 1 nên thiết kế cơ chế khóa tự động các trường dữ liệu đã được xác thực từ nguồn tin cậy (như dữ liệu CIC, sao kê lương qua ngân hàng) trên giao diện LOS sau lần chấm điểm đầu tiên, đồng thời tách bạch rõ trên báo cáo quản trị danh mục tỷ lệ nợ xấu của **nhóm chuẩn mô hình** và **nhóm phê duyệt ngoại lệ**.
{: .callout .l1}

## 3. Mẫu truy vấn SQL phát hiện bất thường trong sử dụng mô hình

Dưới đây là 2 truy vấn giúp kiểm toán viên nhanh chóng khoanh vùng các đơn vị có tỷ lệ ngoại lệ bất thường và các hồ sơ có dấu hiệu chỉnh sửa dữ liệu để "lách" điểm số:

```sql
-- 1. Thống kê tỷ lệ phê duyệt ngoại lệ (Upgrade Override) theo từng đơn vị kinh doanh
SELECT 
    branch_code,
    COUNT(app_id) AS total_approved_apps,
    SUM(CASE WHEN model_decision = 'REJECT' AND final_decision = 'APPROVE' THEN 1 ELSE 0 END) AS override_approve_cnt,
    ROUND(
        SUM(CASE WHEN model_decision = 'REJECT' AND final_decision = 'APPROVE' THEN 1 ELSE 0 END) * 100.0 
        / NULLIF(COUNT(app_id), 0), 2
    ) AS override_rate_pct
FROM risk_datamart.los_decision_audit_log
WHERE decision_date >= DATE '2026-01-01'
  AND final_decision = 'APPROVE'
GROUP BY branch_code
HAVING ROUND(
    SUM(CASE WHEN model_decision = 'REJECT' AND final_decision = 'APPROVE' THEN 1 ELSE 0 END) * 100.0 
    / NULLIF(COUNT(app_id), 0), 2
) > 10.0
ORDER BY override_rate_pct DESC;

-- 2. Phát hiện hồ sơ bị chấm điểm lặp lại nhiều lần với kết quả đổi từ REJECT sang APPROVE
SELECT 
    app_id,
    officer_id,
    COUNT(*) AS scoring_attempts,
    MIN(model_score) AS lowest_score,
    MAX(model_score) AS highest_score,
    MAX(model_score) - MIN(model_score) AS score_jump
FROM risk_datamart.los_scoring_history_log
WHERE scoring_date >= DATE '2026-01-01'
GROUP BY app_id, officer_id
HAVING COUNT(*) >= 3
   AND MIN(CASE WHEN model_decision = 'REJECT' THEN 1 ELSE 0 END) = 1
   AND MAX(CASE WHEN model_decision = 'APPROVE' THEN 1 ELSE 0 END) = 1
ORDER BY score_jump DESC;
```

> **L2 · Rủi ro & Kiểm định:** Trong báo cáo giám sát định kỳ (Monitoring Report), Tuyến 2 không nên chỉ theo dõi độ ổn định của điểm số (`PSI`) trên toàn bộ hồ sơ nộp vào, mà cần tách riêng **tỷ lệ ngoại lệ theo từng lý do (Override Reason Code)** và so sánh đường cong vỡ nợ thực tế của nhóm ngoại lệ. Nếu một lý do ngoại lệ xuất hiện lặp đi lặp lại với tỷ lệ nợ xấu thấp, đó là tín hiệu để Tuyến 2 đề xuất Tuyến 1 bổ sung biến mới vào mô hình ở lần tái phát triển tiếp theo; ngược lại, nếu tỷ lệ nợ xấu cao, Tuyến 2 cần kiến nghị siết chặt thẩm quyền phê duyệt ngoại lệ ngay lập tức.
{: .callout .l2}

## 4. Tóm tắt chương trình kiểm toán Model Use Test

Bảng dưới đây tổng hợp khung kiểm toán việc sử dụng mô hình (Model Use Test) trên hệ thống thực tế, bao gồm ba cấu phần: hạng mục kiểm tra, nguồn bằng chứng cần thu thập và tiêu chí đạt chuẩn tương ứng. Đây là cơ sở để Tuyến 2 đối chiếu giữa thiết kế mô hình đã được phê duyệt và thực tế vận hành hàng ngày.

| Hạng mục kiểm tra | Nguồn bằng chứng cần thu thập | Tiêu chí đạt chuẩn |
| :--- | :--- | :--- |
| **1. Tỷ lệ & Chất lượng Override** | Nhật ký quyết định phê duyệt trên LOS; hồ sơ chọn mẫu có kèm chứng từ giải trình ngoại lệ. | Tỷ lệ ngoại lệ nằm trong ngưỡng cho phép; 100% hồ sơ ngoại lệ đúng thẩm quyền và có hồ sơ chứng minh lý do hợp lệ. |
| **2. Chống thao túng đầu vào** | Bảng lịch sử các lần chấm điểm (`Scoring History Log`) theo từng mã hồ sơ. | Không phát sinh tình trạng sửa đổi thông tin bất thường để chạy lại điểm nhiều lần nhằm vượt ngưỡng điểm cắt. |
| **3. Khớp tham số Production** | Bảng cấu hình tham số, trọng số WOE và ngưỡng điểm cắt trên hệ thống vận hành thực tế. | Trùng khớp 100% với tài liệu phương pháp luận và quyết định ban hành mô hình có hiệu lực. |
| **4. Gắn kết chính sách tín dụng** | Quy định thẩm quyền phê duyệt, chính sách giá/LTV và báo cáo tính vốn/dự phòng. | Kết quả xếp hạng mô hình được tích hợp thực chất vào thẩm quyền phê duyệt, định giá và tính toán ICAAP/IFRS 9. |
| **5. Khắc phục sau kiểm định** | Danh mục kiến nghị kiểm định (CAP) và bằng chứng hoàn thành trên hệ thống. | Các điều kiện hạn chế sử dụng mô hình và hành động khắc phục được thực hiện đầy đủ, đúng thời hạn cam kết. |
