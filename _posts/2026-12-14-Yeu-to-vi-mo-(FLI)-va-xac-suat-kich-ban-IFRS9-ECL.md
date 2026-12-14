---
layout: post
title: "Yếu tố vĩ mô (FLI) và xác suất kịch bản trong IFRS 9 ECL: xây dựng và phản biện"
date: 2026-10-17 09:00:00 +0700
description: "Cách tích hợp yếu tố kinh tế vĩ mô hướng tới tương lai (Forward-Looking Information) và thiết kế trọng số kịch bản vào mô hình tổn thất tín dụng kỳ vọng (ECL) theo IFRS 9 — từ chọn biến, kiểm định tính dừng đến phản biện giả định."
categories: [IFRS 9, Validation]
lines: [1, 2, 3]
topic: ifrs9
stage: Phát triển & Kiểm định
tags: [IFRS 9, ECL, FLI, Macroeconomic, Scenario Weighting, PIT PD]
---

Nếu các mô hình xếp hạng tín dụng nội bộ theo Basel II/III tập trung ước lượng xác suất vỡ nợ xuyên chu kỳ (**TTC PD – Through-the-Cycle**) để tính vốn yêu cầu ổn định, thì chuẩn mực **IFRS 9** lại đặt ra một yêu cầu hoàn toàn khác: tổn thất tín dụng kỳ vọng (**ECL – Expected Credit Loss**) phải phản ánh kỳ vọng không thiên lệch, có trọng số xác suất và tích hợp **thông tin hướng tới tương lai (Forward-Looking Information – FLI)**.

Trong thực tế triển khai và kiểm định mô hình IFRS 9 tại ngân hàng, cấu phần FLI và xác suất kịch bản thường là nơi phát sinh nhiều tranh luận nhất giữa **Tuyến 1** (đội phát triển mô hình), **Tuyến 2** (kiểm định độc lập) và **Kiểm toán** — bởi chỉ cần thay đổi nhẹ độ nhạy của biến vĩ mô hay điều chỉnh trọng số kịch bản tiêu cực thêm 10% cũng có thể làm thay đổi hàng trăm tỷ đồng chi phí dự phòng.

## 1. Tại sao phải chuyển đổi từ TTC PD sang PIT PD tích hợp vĩ mô?

Dữ liệu lịch sử dùng để xây dựng đường cong `PD` cơ sở thường phản ánh tỷ lệ vỡ nợ bình quân qua nhiều năm (**TTC PD**). Nếu dùng trực tiếp đường cong này để tính dự phòng trong giai đoạn nền kinh tế sắp bước vào chu kỳ suy giảm (lãi suất tăng cao, xuất khẩu sụt giảm), ngân hàng sẽ trích lập thiếu dự phòng; ngược lại, khi kinh tế phục hồi mạnh, dự phòng lại bị trích thừa.

Mục tiêu của mô hình vệ tinh vĩ mô (**Macroeconomic Satellite Model**) là thiết lập mối liên hệ định lượng giữa các biến số kinh tế vĩ mô (`GDP`, `Lãi suất`, `Lạm phát`, `Tỷ giá`, `Chỉ số sản xuất công nghiệp IIP`) với tỷ lệ vỡ nợ quan sát thực tế của từng phân khúc danh mục (`DR_t`), từ đó điều chỉnh đường cong `TTC PD` thành **PIT PD (Point-in-Time PD)** theo từng quý/năm trong tương lai.

## 2. Quy trình 4 bước xây dựng mô hình vệ tinh vĩ mô (Macro Satellite Model)

### Bước 1: Chuẩn hóa chuỗi tỷ lệ vỡ nợ lịch sử (Historical Default Rate)
* Tính toán chuỗi tỷ lệ vỡ nợ thực tế theo quý (`Quarterly Default Rate`) cho từng phân khúc đồng nhất (ví dụ: *Cho vay mua nhà, Tín chấp tiêu dùng, Doanh nghiệp SME sản xuất, Bất động sản & Xây dựng*).
* Chuyển đổi tỷ lệ vỡ nợ `DR_t` sang không gian chuẩn hóa thông qua hàm **Logit** (`ln(DR_t / (1 - DR_t))`) hoặc hàm nghịch đảo chuẩn **Probit** (`Φ⁻¹(DR_t)`) để đảm bảo giá trị dự báo sau khi quy đổi ngược lại luôn nằm trong khoảng `(0, 1)`.

### Bước 2: Sàng lọc biến vĩ mô và xác định độ trễ (Lag Structure)
Tác động của kinh tế vĩ mô lên khả năng trả nợ của khách hàng không xảy ra tức thì mà luôn có độ trễ từ 1 đến 4 quý:
* **Biến tăng trưởng & thu nhập:** Tăng trưởng `GDP`, chỉ số sản xuất công nghiệp `IIP`, tổng mức bán lẻ hàng hóa dịch vụ (thường có hệ số âm: kinh tế tăng trưởng → tỷ lệ vỡ nợ giảm).
* **Biến chi phí vốn & lạm phát:** Lãi suất cho vay bình quân, chỉ số giá tiêu dùng `CPI`, tỷ giá `USD/VND` (thường có hệ số dương: lãi suất hoặc lạm phát tăng → áp lực trả nợ tăng → tỷ lệ vỡ nợ tăng).
* **Kiểm tra tính dừng (Stationarity Test):** Thực hiện kiểm định `ADF` (Augmented Dickey-Fuller) hoặc `KPSS` để tránh hiện tượng **hồi quy giả mạo (Spurious Regression)** khi hồi quy hai chuỗi thời gian cùng có xu hướng tăng/giảm theo thời gian nhưng thực chất không có quan hệ nhân quả.

### Bước 3: Lựa chọn dạng hàm liên kết (Vasicek vs. Logistic Regression)
Trong thực hành ngân hàng, hai phương pháp phổ biến nhất để chuyển hóa tác động vĩ mô vào đường cong `PD` là:
1. **Mô hình hồi quy chuỗi thời gian (Time-Series OLS / ARIMAX):** Hồi quy trực tiếp `Logit(DR_t)` theo các biến vĩ mô có độ trễ `X_{t-k}`, sau đó lấy phần chênh lệch dự báo (`Delta Logit`) cộng vào đường cong `PD` cơ sở của từng khách hàng.
2. **Mô hình một nhân tố Vasicek (One-Factor Vasicek Model):** Quy đổi tỷ lệ vỡ nợ lịch sử thành chỉ số chu kỳ tín dụng (`Z_t`), hồi quy `Z_t` theo biến vĩ mô, sau đó kết hợp với hệ số tương quan tài sản (`Asset Correlation ρ`) để tính `PIT PD` cho từng hạng rủi ro.

### Bước 4: Thiết lập kịch bản và Trọng số xác suất (Scenario Weighting)
IFRS 9 yêu cầu ngân hàng không được chỉ dùng một dự báo trung bình duy nhất, mà phải xây dựng tối thiểu **3 kịch bản vĩ mô** (thường kéo dài 3–5 năm đầu, sau đó hội tụ dần về mức cân bằng dài hạn):
* **Kịch bản Cơ sở (Base Case — thường chiếm 50% – 60%):** Kịch bản có khả năng xảy ra cao nhất, bám sát dự báo của Chính phủ, Ngân hàng Nhà nước hoặc các tổ chức quốc tế uy tín (IMF, World Bank, Bloomberg).
* **Kịch bản Tiêu cực (Downside Case — thường chiếm 20% – 30%):** Phản ánh cú sốc suy giảm GDP, lãi suất neo cao hoặc đứt gãy chuỗi cung ứng.
* **Kịch bản Tích cực (Upside Case — thường chiếm 10% – 20%):** Phản ánh bối cảnh tăng trưởng vượt kỳ vọng, lạm phát kiểm soát tốt.

Sau khi tính toán `ECL` riêng cho từng kịch bản (`ECL_Base`, `ECL_Downside`, `ECL_Upside`), tổng dự phòng cuối cùng được xác định theo bình quân gia quyền:

<p class="formula-box">
  <b>ECL<sub>Weighted</sub></b> = w<sub>Base</sub> × ECL<sub>Base</sub> + w<sub>Downside</sub> × ECL<sub>Downside</sub> + w<sub>Upside</sub> × ECL<sub>Upside</sub>
</p>


> **L1 · Thực thi:** Đừng cố nhồi nhét 4–5 biến vĩ mô vào cùng một phương trình hồi quy khi chuỗi dữ liệu vỡ nợ lịch sử của ngân hàng mới chỉ có 20–28 quý (5–7 năm). Với cỡ mẫu chuỗi thời gian ngắn, mô hình có **1 đến 2 biến vĩ mô giải thích rõ ràng về mặt kinh tế** (ví dụ: `GDP` và `Lãi suất`) luôn ổn định và ít bị hiện tượng đa cộng tuyến (Multicollinearity) hơn nhiều so với mô hình nhiều biến.
{: .callout .l1}

## 3. Bốn điểm nóng Tuyến 2 thường phản biện khi kiểm định FLI

Trong quá trình kiểm định độc lập mô hình IFRS 9, Tuyến 2 thường tập trung chất vấn 4 vấn đề cốt lõi sau:

| Vấn đề kiểm định | Dấu hiệu bất thường thường gặp | Yêu cầu phản biện của Tuyến 2 |
| :--- | :--- | :--- |
| **1. Ngược dấu kinh tế (Counter-intuitive Sign)** | Hệ số hồi quy cho thấy khi lãi suất tăng hoặc GDP giảm thì tỷ lệ vỡ nợ lại giảm (do nhiễu dữ liệu trong giai đoạn cơ cấu nợ giữ nguyên nhóm). | Tuyến 1 phải kiểm tra lại dữ liệu nợ cơ cấu/nợ giãn trong lịch sử, điều chỉnh độ trễ biến hoặc loại bỏ mô hình bị ngược dấu kinh tế. |
| **2. Hiệu ứng phi tuyến (Non-linearity)** | Mức tăng `ECL` ở kịch bản tiêu cực đúng bằng mức giảm `ECL` ở kịch bản tích cực, khiến trọng số kịch bản không tạo ra khác biệt so với chỉ dùng kịch bản cơ sở. | Chứng minh tính lồi (Convexity) của hàm tổn thất: trong thực tế, khi kinh tế xấu đi, `ECL` tăng vọt mạnh hơn nhiều so với mức giảm khi kinh tế tốt lên. |
| **3. Trọng số kịch bản thiếu cơ sở định lượng** | Ấn định trọng số cố định `60% - 20% - 20%` qua nhiều năm mà không cập nhật theo biến động thực tế của chu kỳ kinh tế. | Thiết lập phương pháp luận phân bổ trọng số dựa trên phân phối xác suất thống kê của biến vĩ mô chủ chốt hoặc hội đồng chuyên gia có biên bản đánh giá định kỳ. |
| **4. Độ nhạy quá thấp (Flat Satellite Model)** | Dù kịch bản tiêu cực giả định GDP giảm 3%, `PIT PD` chỉ nhích lên `0.05%` — mô hình gần như "trơ" trước biến động vĩ mô. | Đánh giá lại cách định nghĩa biến vỡ nợ lịch sử hoặc xem xét áp dụng lớp điều chỉnh ngoài mô hình (**Post-Model Adjustment / Overlay**) có kiểm soát. |

> **L2 · Rủi ro & Kiểm định:** Tuyến 2 cần đặc biệt lưu ý **bẫy dữ liệu thời kỳ dịch bệnh/cơ cấu nợ (2020–2023)** trong chuỗi lịch sử Việt Nam. Trong giai đoạn này, mặc dù GDP giảm sâu nhưng tỷ lệ nợ xấu ghi nhận trên sổ sách lại đi ngang nhờ các thông tư cơ cấu lại thời hạn trả nợ và giữ nguyên nhóm nợ. Nếu đưa thẳng chuỗi số liệu thô này vào hồi quy mà không xử lý biến giả (Dummy variable) hoặc điều chỉnh lại định nghĩa vỡ nợ kinh tế, độ nhạy vĩ mô của mô hình sẽ bị triệt tiêu hoàn toàn.
{: .callout .l2}

## 4. Khi nào cần dùng Post-Model Adjustment (PMA / Management Overlay)?

Ngay cả khi mô hình vệ tinh vĩ mô được xây dựng bài bản, vẫn có những rủi ro đặc thù chưa từng xuất hiện trong dữ liệu quá khứ (ví dụ: cú sốc thuế quan đối với một ngành xuất khẩu cụ thể, hoặc thay đổi quy định pháp lý đột ngột đối với thị trường trái phiếu doanh nghiệp).

Khi đó, ngân hàng được phép áp dụng **Điều chỉnh sau mô hình (Post-Model Adjustment – PMA / Overlay)**, nhưng phải tuân thủ nghiêm ngặt 3 nguyên tắc quản trị:

1. **Có cơ sở định lượng rõ ràng:** Khoản cộng thêm dự phòng không được ước lượng cảm tính mà phải gắn với phân tích độ nhạy của nhóm danh mục chịu tác động trực tiếp.
2. **Có thời hạn hiệu lực (Sunset Clause):** PMA chỉ là giải pháp tạm thời trong 2–4 quý; sau thời gian này, tác động phải được tích hợp chính thức vào mô hình lõi hoặc dỡ bỏ nếu rủi ro đã qua đi.
3. **Phê duyệt và kiểm soát chặt chẽ:** Mọi khoản PMA đều phải được Tuyến 2 rà soát độc lập, trình Hội đồng Rủi ro / Ủy ban Dự phòng phê duyệt và lưu vết đầy đủ phục vụ kiểm toán.

> **L3 · Kiểm toán:** Khi kiểm toán cấu phần FLI và dự phòng IFRS 9 cuối năm, kiểm toán viên sẽ đối chiếu nguồn gốc của các dự báo vĩ mô đầu vào (đảm bảo tính khách quan, không tự điều chỉnh số liệu dự báo để làm đẹp lợi nhuận), kiểm tra tính nhất quán giữa kịch bản vĩ mô dùng trong **IFRS 9 ECL** với kịch bản dùng trong **kế hoạch kinh doanh và kiểm tra sức chịu đựng vốn (ICAAP Stress Testing)**, đồng thời rà soát toàn bộ hồ sơ phê duyệt các khoản điều chỉnh PMA.
{: .callout .l3}
