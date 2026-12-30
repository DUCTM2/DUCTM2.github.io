---
layout: post
title: "Kiểm định Mô hình Logistic cho A-score Phân khúc KHCN: Out-of-Time và Cross-Validation"
date: 2026-12-30 15:00:00 +0700
permalink: /bai-viet/Kiem-dinh-logistic-a-score-khcn-out-of-time-cross-validation/
description: "Quy trình kiểm định mô hình Logistic cho A-score KHCN gồm kiểm định ngoài mẫu (OOS) và ngoài thời gian (OOT), chỉ tiêu AR, K-S, Calibration, PSI/CSI, kiểm định chéo lặp phân tầng, Nested CV, Bootstrap, phân rã phân khúc con và phân tích ngoại lệ, theo Điều 27, 56, 57, 58 Thông tư 83/2025/TT-NHNN và chuẩn mực SR 26-2."
categories: [Credit Risk, Scorecard Validation]
lines: [1, 2, 3, 4]
series: "Linel-build"
series_order: 12
topic: scorecard
stage: Phát triển
tags: [A-score, Model Validation, Out-of-Time, Cross-Validation, Logistic Regression, AR, K-S, Calibration, PSI, KHCN, TT 83/2025, SR 26-2]
---

Trong xây dựng mô hình A-score (*Application Scorecard*) cho phân khúc khách hàng cá nhân (KHCN), kiểm định mô hình Logistic không chỉ nhằm đo độ chính xác của thuật toán. Nó còn là nền tảng để đáp ứng nguyên tắc phản biện hiệu quả (*effective challenge*) và tính tương xứng theo mức độ trọng yếu (*materiality*) theo tinh thần SR 26-2, đồng thời phục vụ cơ chế quản trị rủi ro mô hình ba tuyến bảo vệ tại Điều 56 Thông tư 83/2025/TT-NHNN.

## 1. Kiểm định ngoài mẫu (OOS) và ngoài khoảng thời gian (OOT)

Trong điều kiện khả thi, kiểm định mô hình bắt buộc phải thực hiện trên mẫu ngoài mẫu (*Out-of-Sample - OOS*). Ưu tiên cao nhất là mẫu ngoài khoảng thời gian (*Out-of-Time - OOT*), tức tập hồ sơ phát sinh sau giai đoạn dữ liệu dùng để ước lượng tham số.

### 1.1. Chống quá khớp và kiểm chứng giả định dữ liệu

Hồi quy Logistic tối ưu tham số trên tập huấn luyện nên thường đạt khả năng phân biệt rất cao trong mẫu, nhưng có thể suy giảm mạnh khi gặp biến động chu kỳ kinh tế, thay đổi chính sách cấp tín dụng hoặc hành vi khách hàng mới. Vì vậy, cần tách bạch rõ tập phát triển, tập OOS và tập OOT, đồng thời kiểm soát chặt mốc thời gian của biến đầu vào để tránh *look-ahead bias*, ví dụ dùng dữ liệu CIC hoặc trạng thái tài khoản phát sinh sau thời điểm phê duyệt. Đây là yêu cầu cốt lõi về tính nhất quán và nguồn gốc dữ liệu theo Điều 27 Thông tư 83/2025/TT-NHNN.

### 1.2. Hệ thống chỉ tiêu đánh giá và thiết lập ngưỡng giám sát

Trên tập OOS và OOT, mô hình cần được kiểm định đồng bộ theo ba khía cạnh:

- **Khả năng phân biệt:** Gini / Accuracy Ratio ($AR$), AUC-ROC và K-S. Giữa hai chỉ số đầu có quan hệ trực tiếp $AR = 2 \cdot AUC - 1$.
- **Độ hiệu chỉnh (*Calibration*):** Kiểm định Hosmer-Lemeshow, Brier score và tỷ lệ vỡ nợ thực tế so với dự báo (O/E) theo từng bậc điểm.
- **Độ ổn định phân phối:** Chỉ số PSI/CSI cho điểm số tổng và cho từng biến trọng yếu.

Các kết quả này không chỉ phục vụ nghiệm thu của bộ phận kiểm định độc lập (Tuyến 2) theo Điều 56. Chúng còn được chuyển hóa trực tiếp thành bộ ngưỡng cảnh báo sớm, quy trình kích hoạt hiệu chỉnh hoặc tạm dừng mô hình (Điều 57) và nội dung báo cáo định kỳ lên cấp có thẩm quyền (Điều 58 Thông tư 83/2025/TT-NHNN).

![Minh họa tách mẫu phát triển, OOS và OOT theo trục thời gian quan sát]({{'/assets/images/oot-split.png'|relative_url}})
*Hình 1: Minh họa tách mẫu phát triển, OOS và OOT theo trục thời gian quan sát, làm khung kết quả cho A-score KHCN.*

## 2. Kiểm định chéo (Cross-Validation) khi hạn chế dữ liệu hoặc đánh giá độ biến thiên

Trong trường hợp dữ liệu lịch sử chưa đủ dày để tách một tập OOT độc lập, chẳng hạn khi triển khai sản phẩm KHCN mới, mở rộng tệp *thin-file* hoặc sau chuyển đổi hệ thống Core Banking, kiểm định chéo là phương pháp thay thế chuẩn để lượng hóa rủi ro ước lượng. Theo tinh thần SR 26-2 và Điều 58 Thông tư 83/2025/TT-NHNN, việc thiếu OOT phải được ghi nhận minh bạch như một hạn chế mô hình trong hồ sơ phê duyệt và báo cáo quản trị, đi kèm kế hoạch hậu kiểm chặt chẽ hơn sau khi vận hành.

### 2.1. Quy trình kiểm định chéo lặp phân tầng (*Stratified Repeated Split*)

1. **Bước 1 - Chia mẫu phân tầng:** Chia mẫu xây dựng thành hai mẫu phụ ngẫu nhiên theo tỷ lệ 80% (mẫu phụ 1, huấn luyện) và 20% (mẫu phụ 2, kiểm định). Tỷ lệ khách hàng Tốt/Xấu phải đồng nhất giữa mẫu gốc và từng mẫu phụ. Quy tắc chia mẫu và mã nguồn thực thi phải được lưu vết đầy đủ để phục vụ kiểm tra nội bộ và tái lập kết quả theo Điều 27 và Điều 56 Thông tư 83/2025/TT-NHNN.
2. **Bước 2 - Ước lượng trên mẫu phụ 1 (80%):** Ước lượng mô hình Logistic và tính $AR$ (Gini) trong mẫu. Có thể bổ sung K-S và Brier score để đánh giá toàn diện cả khả năng xếp hạng lẫn độ khớp xác suất.
3. **Bước 3 - Kiểm định ngoài mẫu trên mẫu phụ 2 (20%):** Áp dụng mô hình đã ước lượng ở Bước 2 lên mẫu phụ 2 để tính $AR$ ngoài mẫu. Ghi nhận mức sụt giảm

$$
\Delta AR = AR_{\text{train}} - AR_{\text{test}}
$$

làm thước đo trực tiếp cho hiện tượng quá khớp.
4. **Bước 4 - Lặp khoảng 1.000 lần và phân tích phân phối:** Lặp lại Bước 1 đến Bước 3 khoảng 1.000 lần để thu được phân phối thực nghiệm của $AR$ trong mẫu và ngoài mẫu. Từ đó xác định trung vị, độ lệch chuẩn và khoảng tin cậy, ví dụ phân vị 5%–95%.

![Phân phối thực nghiệm của AR trong mẫu và ngoài mẫu từ kiểm định chéo lặp 1.000 lần]({{'/assets/images/cv-ar-distribution.png'|relative_url}})
*Hình 2: Phân phối thực nghiệm của hệ số chính xác $AR$ trong mẫu và ngoài mẫu thu được từ kiểm định chéo lặp 1.000 lần.*

### 2.2. Kỹ thuật bổ trợ nhằm tăng tính chặt chẽ khi kiểm định

Trong thực tiễn xây dựng A-score, chỉ dừng lại ở $AR$ hoặc Gini trung bình của kiểm định chéo truyền thống thường chưa đủ để thuyết phục bộ phận kiểm định độc lập (Tuyến 2) theo Điều 56, cũng như chưa đáp ứng yêu cầu phản biện hiệu quả của SR 26-2. Dưới đây là năm kỹ thuật nâng cao nên tích hợp để đánh giá toàn diện độ vững (*robustness*) và giới hạn của mô hình Logistic.

#### a) Stratified K-Fold và Nested Cross-Validation (chống rò rỉ trong quy trình chọn biến)

- **Bản chất và lý do áp dụng:** Chia lặp ngẫu nhiên 80/20 có thể khiến một số quan sát xuất hiện nhiều lần ở tập kiểm định, trong khi số khác không bao giờ được kiểm tra. Nếu bước phân nhóm WoE (*binning*) hoặc chọn biến *stepwise* được thực hiện trên toàn bộ mẫu trước khi chia, kết quả sẽ dễ bị lạc quan giả tạo. *Stratified K-Fold* (thường $K = 5$ hoặc $K = 10$) bảo đảm mọi hồ sơ đều được kiểm định ngoài mẫu đúng một lần, với tỷ lệ Tốt/Xấu đồng nhất. *Nested Cross-Validation* tách hai vòng lặp: vòng trong tối ưu chọn biến và hệ số phạt ($L_1$/$L_2$), vòng ngoài đánh giá khách quan hiệu năng thực tế.
- **Gắn với quản trị:** Giúp chứng minh tính khách quan của phương pháp luận và tránh *selection bias* theo Điều 27 và Điều 56 Thông tư 83/2025/TT-NHNN.

#### b) Bootstrap và kiểm thử độ nhạy (*Sensitivity & Stress Testing*)

- **Bản chất và lý do áp dụng:** Mô hình Logistic rất nhạy với đa cộng tuyến, quan sát ngoại lai và sự thay đổi đột ngột của tỷ lệ nợ xấu theo chu kỳ kinh tế.
    - *Bootstrap hệ số hồi quy:* Lấy mẫu có hoàn lại (ví dụ 1.000–2.000 lần) để kiểm tra khoảng tin cậy của từng $\beta_i$ và điểm scorecard quy đổi. Nếu một biến có khoảng tin cậy cắt qua $0$ hoặc đảo dấu giữa các lần lấy mẫu, biến đó chưa đủ độ tin cậy để đưa vào vận hành.
    - *Kiểm thử độ nhạy (Sensitivity / Perturbation):* Giả lập các kịch bản như tỷ lệ vỡ nợ chung tăng thêm 20%–50%, thay đổi quy tắc gán giá trị thiếu (*missing imputation*) hoặc trễ cập nhật dữ liệu CIC, sau đó đo mức dịch chuyển của điểm số và tỷ lệ phê duyệt.
- **Gắn với quản trị:** Kết quả kiểm thử độ nhạy là đầu vào trực tiếp để xác định ngưỡng cảnh báo sớm, thiết lập kịch bản theo dõi rủi ro mô hình (Điều 57 Thông tư 83/2025/TT-NHNN) và đánh giá mức chịu đựng của mô hình theo SR 26-2.

#### c) Phân rã theo phân khúc con (*Sub-segment Slicing / Granular Validation*)

- **Bản chất và lý do áp dụng:** Một mô hình A-score tổng thể có thể đạt Gini 45%–50%, nhưng thực chất chỉ phân biệt tốt ở nhóm khách hàng có lịch sử tín dụng dày (*thick-file*) hoặc khách hàng hiện hữu (ETB). Trong khi đó, mô hình có thể hoạt động kém ở nhóm khách hàng mới (NTB), tệp *thin-file* (chỉ có dữ liệu nhân khẩu học và định danh) hoặc hồ sơ đến từ kênh đối tác số. Do đó, cần tính riêng $AR$/Gini, K-S và tỷ lệ O/E trên từng lát cắt phân khúc.
- **Gắn với quản trị:** Đáp ứng nguyên tắc tính tương xứng theo mức độ trọng yếu của SR 26-2, đồng thời giúp Tuyến 1 và Tuyến 2 khoanh vùng chính xác phạm vi áp dụng hoặc đề xuất xây dựng thẻ điểm tách biệt (Điều 56 và Điều 58 Thông tư 83/2025/TT-NHNN).

#### d) Đánh giá độ hiệu chỉnh xác suất và phân tích đường cong lợi ích (*Calibration & Decision Curve Analysis*)

- **Bản chất và lý do áp dụng:** Với A-score dùng để định giá theo rủi ro (*Risk-Based Pricing*) hoặc làm đầu vào tham số PD, khả năng xếp hạng đúng thứ tự ($AR$/Gini) là chưa đủ. Xác suất vỡ nợ dự báo phải khớp với tỷ lệ vỡ nợ thực tế trên từng dải điểm. Cần kết hợp kiểm định Hosmer-Lemeshow, Brier score, biểu đồ hiệu chỉnh (*Calibration Plot*) và *Decision Curve Analysis* (*Net Benefit*) tại các ngưỡng cắt điểm phê duyệt dự kiến của ngân hàng.
- **Gắn với quản trị:** Bảo đảm tính chính xác và nhất quán của đầu ra mô hình theo Điều 27, đồng thời hỗ trợ Hội đồng Rủi ro và cấp phê duyệt đánh giá tác động kinh doanh và rủi ro thực tế khi trình báo cáo theo Điều 58 Thông tư 83/2025/TT-NHNN.

#### e) Kiểm định tính công bằng, ổn định chính sách và phân tích ngoại lệ (*Fairness & Override Analysis*)

- **Bản chất và lý do áp dụng:** Rà soát xem điểm số có tạo ra phân biệt đối xử bất hợp lý giữa các nhóm khách hàng được bảo vệ hay không. Đồng thời, đối chiếu kết quả chấm điểm với quyết định phê duyệt thực tế của chuyên viên hoặc cấp thẩm quyền (*Override Analysis*). Nếu tỷ lệ *low-side override* (mô hình từ chối nhưng chuyên viên duyệt) hoặc *high-side override* (mô hình duyệt nhưng chuyên viên từ chối) vượt ngưỡng, mô hình đang bỏ sót thông tin định tính quan trọng hoặc đã lệch khỏi khẩu vị rủi ro hiện hành.
- **Gắn với quản trị:** Là chỉ báo trọng yếu trong cơ chế giám sát vận hành và phản hồi cải tiến mô hình định kỳ theo Điều 57 và Điều 58 Thông tư 83/2025/TT-NHNN.

> **Lưu ý trước khi xuất bản:** Các điều khoản cụ thể của Thông tư 83/2025/TT-NHNN (Điều 27, 56, 57, 58) và nội dung SR 26-2 cần được đối chiếu với văn bản chính thức. Hình 1 và Hình 2 là placeholder, cần thay bằng đường dẫn ảnh thực tế trong thư mục `/assets/images/`.
{: .notice--warning}
