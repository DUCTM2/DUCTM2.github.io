---
layout: post
title: "Quy trình xây dựng Mô hình Thẻ điểm KHCN (Credit Scorecard Development Lifecycle)"
date: 2026-12-19 09:00:00 +0700
permalink: /bai-viet/Quy-trinh-xay-dung-mo-hinh-the-diem-khcn/
description: "Lộ trình 12 bước chia làm 4 giai đoạn chuẩn hóa quy trình phát triển Mô hình Thẻ điểm KHCN từ phân khúc khách hàng, thiết kế biến, huấn luyện đến hiệu chỉnh PD và lưu trữ hồ sơ theo Điều 27 Thông tư 83/2025/TT-NHNN và chuẩn mực SR 26-2."
categories: [Credit Risk, Lifecycle]
lines: [1, 2, 3]
series: "Line1-build"
series_order: 4
topic: scorecard
stage: Phát triển
tags: [Credit Scorecard, KHCN, Lifecycle, CHAID, WoE, IV, Reject Inference, TTC PD, PIT PD, TT 83/2025, SR 26-2]
---

Để đảm bảo mô hình thẻ điểm tín dụng KHCN đáp ứng đầy đủ các tiêu chuẩn khắt khe về tính vững chắc phương pháp luận, tính toàn vẹn dữ liệu, kiểm định độc lập và lưu trữ hồ sơ giải trình theo **Điều 27 Thông tư số 83/2025/TT-NHNN**, đồng thời tiệm cận thông lệ quản trị rủi ro mô hình quốc tế theo hướng dẫn **SR 26-2**, quá trình phát triển mô hình được chuẩn hóa thành **12 bước cốt lõi chia làm 4 giai đoạn liên hoàn** như minh họa tại **Hình 1**:
{: style="margin-top: 0;"}

![Quy trình 12 bước xây dựng Mô hình Thẻ điểm KHCN]({{ '/assets/img/quy-trinh-12-buoc-xay-dung-mo-hinh-the-diem.png' | relative_url }})
*Hình 1: Quy trình 12 bước xây dựng Mô hình Thẻ điểm hiện đại tuân thủ Điều 27 TT 83/2025/TT-NHNN và SR 26-2.*

## 1. Giai đoạn 1: Định hình phạm vi và chuẩn bị dữ liệu
{: style="margin-top: 1.25rem;"}

Giai đoạn này đặt nền móng cho trụ cột **Tính vững chắc về mặt khái niệm (Conceptual Soundness)** theo SR 26-2 và yêu cầu về hệ thống tiêu chí đánh giá toàn diện theo **Khoản 2a, Điều 27 Thông tư 83/2025/TT-NHNN**:

* **Bước 1 – Phân khúc khách hàng (Segmentation):** Thay vì áp dụng một mô hình chung cho toàn bộ danh mục, ngân hàng tiến hành phân tách danh mục KHCN thành các phân khúc có đặc điểm rủi ro đồng nhất (kết hợp giữa kinh nghiệm nghiệp vụ và thuật toán cây quyết định như CHAID). Ví dụ: tách riêng nhóm khách hàng có lịch sử tín dụng dày (*thick-file*) và mỏng (*thin-file*), hoặc phân theo đặc thù sản phẩm (thẻ tín dụng, vay tiêu dùng tín chấp, vay mua nhà) để tối ưu hóa năng lực phân biệt rủi ro.
* **Bước 2 – Thiết kế danh sách biến dài và tạo đặc trưng (Long List & Feature Engineering):** Đội ngũ phát triển mô hình phối hợp với các chuyên gia nghiệp vụ tín dụng để thiết kế danh sách toàn bộ các biến tiềm năng. Bên cạnh các biến nhân khẩu học truyền thống, quy trình hiện đại tập trung mạnh vào kỹ thuật tạo biến hành vi (như xu hướng biến động dòng tiền, tỷ lệ tận dụng hạn mức trong 3–6 tháng gần nhất), tích hợp dữ liệu thay thế (*Alternative Data*) và các chỉ báo về môi trường kinh doanh, ngành nghề, kinh tế – xã hội vĩ mô nhằm phản ánh sát khả năng trả nợ thực chất của khách hàng.
* **Bước 3 – Lấy mẫu và phân chia dữ liệu (Sampling & Data Splitting):** Với hạ tầng dữ liệu lớn hiện nay, ngân hàng có thể sử dụng toàn bộ tổng thể hoặc lấy mẫu phân tầng (đặc biệt với các danh mục có tỷ lệ nợ xấu thấp). Dữ liệu được chia thành các tập Huấn luyện (*Train*), Kiểm thử (*Validation*) và Ngoài khung thời gian (*Out-of-Time – OOT*) để đánh giá sức chống chịu của mô hình trước biến động chu kỳ kinh tế. Đối với thẻ điểm khởi tạo (*Application Scorecard*), bước này thường kết hợp kỹ thuật Suy diễn hồ sơ bị từ chối (*Reject Inference*) nhằm khắc phục sai lệch chọn mẫu.
* **Bước 4 – Thu thập và trích xuất dữ liệu (Data Extraction):** Dữ liệu được trích xuất tự động từ kho dữ liệu rủi ro tập trung (*Risk Datamart / Data Lakehouse*), hệ thống thông tin tín dụng (CIC, PCB) và các nguồn dữ liệu vĩ mô chính thống (GSO, SBV). Quá trình này đòi hỏi kiểm soát nghiêm ngặt về nguồn gốc dữ liệu (*Data Lineage*) và đảm bảo nguyên tắc đúng thời điểm (*Point-in-Time*) nhằm loại bỏ hoàn toàn nguy cơ rò rỉ dữ liệu tương lai (*Data Leakage*).
* **Bước 5 – Làm sạch và tiền xử lý dữ liệu (Data Cleaning & Preprocessing):** Kiểm tra tính đầy đủ, tính nhất quán, xử lý giá trị ngoại lai (*outliers*) và dữ liệu thiếu (*missing values*). Trong mô hình thẻ điểm, dữ liệu thiếu không nhất thiết bị loại bỏ mà thường được mã hóa thành một nhóm riêng biệt nếu bản thân việc thiếu thông tin mang ý nghĩa dự báo rủi ro.

## 2. Giai đoạn 2: Lựa chọn biến và huấn luyện mô hình

Giai đoạn này hiện thực hóa quá trình lượng hóa rủi ro và đáp ứng yêu cầu phản biện độc lập bắt buộc theo **Khoản 2c, Điều 27 Thông tư 83/2025/TT-NHNN** cùng trụ cột **Kiểm định độc lập (Independent Validation)** của SR 26-2:

* **Bước 6 – Phân tích đơn biến (Univariate Analysis):** Đánh giá sức mạnh phân biệt khách hàng tốt/xấu và tính hợp lý về mặt kinh tế của từng biến độc lập thông qua các chỉ số thống kê như *Information Value (IV)*, *Gini/AUC*, kết hợp chia *Weight of Evidence (WoE)* để đảm bảo xu hướng rủi ro có tính đơn điệu (*monotonicity*).
* **Bước 7 – Phân tích đa biến và huấn luyện mô hình (Multivariate Analysis):** Lựa chọn tổ hợp biến tối ưu thông qua hồi quy Logistic (kết hợp kiểm tra đa cộng tuyến VIF và kỹ thuật điều chuẩn L1/L2) hoặc các thuật toán Machine Learning có khả năng giải thích cao (*XGBoost/LightGBM + SHAP*). Các chuyên gia rủi ro cũng tham gia rà soát trọng số biến để đảm bảo mô hình phù hợp với khẩu vị rủi ro của ngân hàng.
* **Bước 8 – Kiểm định mô hình (Model Validation):** Mô hình được đánh giá toàn diện trên các tập kiểm thử (đặc biệt là tập OOT) về năng lực phân biệt (*Gini, KS*), độ ổn định tổng thể và từng biến (chỉ số *PSI*) cũng như tính công bằng. Theo quy định tại **Khoản 2c, Điều 27 Thông tư 83/2025/TT-NHNN**, mô hình bắt buộc phải được cá nhân hoặc bộ phận kiểm định độc lập (Tuyến phòng thủ thứ 2) rà soát trước khi phê duyệt đưa vào vận hành và tái đánh giá định kỳ tối thiểu hằng năm.

## 3. Giai đoạn 3: Hiệu chỉnh và chuẩn hóa đầu ra

Giai đoạn này chuyển hóa kết quả toán học thành ngôn ngữ quản trị rủi ro thống nhất trên hạ tầng công nghệ thông tin theo **Khoản 2b, Điều 27 Thông tư 83/2025/TT-NHNN**:

* **Bước 9 – Chuyển đổi thang điểm (Scorecard Scaling):** Quy đổi xác suất dự báo thô (*log-odds*) từ mô hình thành thang điểm trực quan (ví dụ: thang điểm từ 300 đến 850) dựa trên tham số điểm cơ sở và bước nhảy điểm nhân đôi tỷ lệ tốt/xấu (*PDO – Points to Double the Odds*).
* **Bước 10 – Hiệu chỉnh PD (PD Calibration):** Ánh xạ điểm số sang Xác suất Vỡ nợ (*PD*) thực tế và hiệu chỉnh theo tỷ lệ nợ xấu gốc của danh mục. Tùy thuộc vào mục đích sử dụng và yêu cầu tích hợp yếu tố vĩ mô theo **Khoản 2a, Điều 27 Thông tư 83/2025/TT-NHNN**, ngân hàng sẽ hiệu chỉnh theo PD xuyên suốt chu kỳ (*TTC PD*) để tính toán vốn yêu cầu theo chuẩn **Basel II/III (IRB)** hoặc PD tại thời điểm hiện tại (*PIT PD*) có lồng ghép kịch bản kinh tế vĩ mô để tính dự phòng tổn thất tín dụng kỳ vọng theo chuẩn mực **IFRS 9**.
* **Bước 11 – Xây dựng Thang xếp hạng tổng thể (Master Rating Scale):** Phân nhóm các dải điểm số và giá trị PD vào các hạng mức tín dụng chuẩn hóa toàn ngân hàng (ví dụ: từ AAA đến D), tạo thước đo thống nhất phục vụ quản lý chất lượng danh mục và phân loại tài sản có theo quy định của Ngân hàng Nhà nước.

## 4. Giai đoạn 4: Ứng dụng quyết định kinh doanh và lưu trữ hồ sơ

Giai đoạn cuối cùng đưa mô hình vào vận hành thực tiễn trên hệ thống LOS/Decision Engine, đồng thời hoàn tất nghĩa vụ giám sát liên tục (SR 26-2) và lưu trữ tài liệu giải trình theo **Khoản 2d, Điều 27 Thông tư 83/2025/TT-NHNN**:

* **Bước 12 – Phân tích ngưỡng duyệt, triển khai và lưu trữ hồ sơ (Cut-off Analysis, Deployment & Documentation):** Thực hiện phân tích đánh đổi giữa tỷ lệ phê duyệt (*Approval Rate*) và tỷ lệ nợ xấu kỳ vọng (*Bad Rate*) thông qua ma trận chuyển đổi (*Swap-in / Swap-out*) để thiết lập ngưỡng điểm duyệt tự động trên hệ thống LOS/Decision Engine, kết hợp định giá lãi suất theo rủi ro (*Risk-Based Pricing*). Đồng thời, toàn bộ hồ sơ phương pháp luận, mã nguồn, dữ liệu phát triển và báo cáo kiểm định được đóng gói, lưu trữ đầy đủ để sẵn sàng phục vụ kiểm toán nội bộ, kiểm toán độc lập và thanh tra, giám sát của Ngân hàng Nhà nước, đi kèm cơ chế giám sát hiệu năng định kỳ sau triển khai.

> **L1 · Lưu ý thực chiến cho Tuyến 1:** Trong thực tế triển khai 12 bước trên, **Giai đoạn 1 (Bước 1–5)** thường chiếm tới **60%–70% tổng thời gian dự án**. Việc kiểm soát chặt nguyên tắc *Point-in-Time* ở Bước 4 và xử lý *Reject Inference* ở Bước 3 sẽ quyết định trực tiếp đến độ tin cậy của mô hình khi bước sang giai đoạn kiểm định độc lập (Bước 8).
{: .callout .l1}

> **L2 & L3 · Góc nhìn Kiểm định độc lập & Kiểm toán nội bộ:**
> * **Đối với Tuyến phòng thủ thứ hai (Model Validation):** Tại **Bước 8**, Tuyến 2 không chỉ kiểm tra các chỉ số đầu ra (*Gini, KS, PSI*) mà cần tái tạo độc lập (*Replication*) các bước xử lý dữ liệu từ **Bước 3 đến Bước 7** để đảm bảo không phát sinh rò rỉ dữ liệu tương lai (*Data Leakage*) và xác nhận tính hợp lý của cơ chế hiệu chỉnh *TTC/PIT PD* ở **Bước 10**.
> * **Đối với Tuyến phòng thủ thứ ba (Internal Audit):** Ở **Bước 12**, kiểm toán nội bộ tập trung đối chiếu tính đầy đủ của bộ hồ sơ bàn giao (*Model Documentation Package* theo Khoản 2d, Điều 27 TT 83/2025), kiểm tra nhật ký phê duyệt ngưỡng *Cut-off* và xác minh sự tách bạch quyền hạn giữa nhóm phát triển mô hình với nhóm vận hành trên *Decision Engine*.
{: .callout .l2}
