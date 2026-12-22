---
layout: post
title: "Giới thiệu về Mô hình Chấm điểm Tín dụng KHCN (Credit Scoring Model): Đáp ứng TT 83/2025 & SR 26-2"
date: 2026-12-17 09:00:00 +0700
permalink: /bai-viet/Gioi-thieu-mo-hinh-cham-diem-tin-dung-khcn-tt83/
description: "Tổng quan vai trò định lượng của Mô hình Chấm điểm Tín dụng KHCN, 4 trụ cột tuân thủ bắt buộc theo Điều 27 Thông tư 83/2025/TT-NHNN và đối chiếu chuẩn mực quản trị rủi ro mô hình quốc tế SR 26-2."
categories: [Credit Risk, Model Governance]
lines: [1, 2, 3]
series: "Line1-build"
series_order: 2
topic: scorecard
stage: Phát triển
tags: [Credit Scoring, KHCN, TT 83/2025, SR 26-2, PD, Master Rating Scale, Basel III, IFRS 9]
---

Trong hoạt động bán lẻ ngân hàng hiện đại, quyết định cấp tín dụng không còn dựa vào đánh giá cảm tính mà được chuẩn hóa bằng các mô hình định lượng. Bài viết này hệ thống hóa nền tảng cốt lõi của **Mô hình Chấm điểm Tín dụng Khách hàng Cá nhân (KHCN)** dưới góc nhìn kết hợp giữa tuân thủ pháp lý trong nước (**Thông tư 83/2025/TT-NHNN**) và thông lệ quản trị rủi ro mô hình quốc tế (**SR 26-2**).
{: style="margin-top: 0;"}

## 1. Vai trò cốt lõi của Mô hình Chấm điểm Tín dụng KHCN
{: style="margin-top: 1.25rem;"}

**Mô hình chấm điểm tín dụng (Credit Scoring Model)** là công cụ định lượng cốt lõi trong hệ thống quản trị rủi ro tín dụng hiện đại của ngân hàng. Đối với danh mục Khách hàng Cá nhân (KHCN) có quy mô lớn và tần suất giao dịch cao, mô hình giúp tổng hợp và lượng hóa các thông tin đặc trưng về nhân khẩu học, năng lực tài chính, lịch sử giao dịch và hành vi tín dụng.

Từ các dữ liệu đầu vào này, mô hình quy đổi mức độ rủi ro của từng khách hàng thành một thang điểm số cụ thể, qua đó ước tính **Xác suất Vỡ nợ (Probability of Default – PD)** và ánh xạ vào **Hệ thống xếp hạng tín dụng nội bộ (Internal Credit Rating System)** của ngân hàng.

> **L1 · Ứng dụng thực tiễn tại Tuyến 1:** Mô hình thẻ điểm tín dụng KHCN hiện đại đóng vai trò là xương sống cho hàng loạt quyết định vận hành trọng yếu: từ tự động hóa phê duyệt tín dụng, phân quyền phán quyết, định giá lãi suất theo mức độ rủi ro (*Risk-Based Pricing*) cho đến tính toán vốn yêu cầu theo chuẩn **Basel II/III** (phương pháp IRB) và trích lập dự phòng tổn thất tín dụng kỳ vọng theo chuẩn mực **IFRS 9**.
{: .callout .l1}

---

## 2. Nền tảng tuân thủ pháp lý theo Điều 27 Thông tư 83/2025/TT-NHNN

Tại Việt Nam, việc xây dựng và vận hành mô hình chấm điểm tín dụng không chỉ xuất phát từ nhu cầu tối ưu hóa quy trình phê duyệt và quản trị danh mục, mà còn là yêu cầu tuân thủ pháp lý bắt buộc theo **Điều 27, Thông tư số 83/2025/TT-NHNN** quy định về hệ thống kiểm soát nội bộ của ngân hàng thương mại, chi nhánh ngân hàng nước ngoài.

Cụ thể, mô hình thẻ điểm và hệ thống xếp hạng tín dụng nội bộ phải đáp ứng đồng bộ bốn trụ cột cốt lõi sau:

* **Tính toàn diện và nhạy bén với yếu tố vĩ mô (Khoản 2a, Điều 27):** Mô hình phải thiết lập hệ thống tiêu chí đánh giá thực chất khả năng trả nợ của khách hàng, đồng thời tích hợp và xem xét tác động của các yếu tố kinh tế – xã hội vĩ mô cũng như môi trường kinh doanh đến sức khỏe tài chính của người vay.
* **Hạ tầng hệ thống thông tin vận hành đồng bộ (Khoản 2b, Điều 27):** Kết quả chấm điểm và xếp hạng không tồn tại rời rạc mà phải được tích hợp trên nền tảng công nghệ thông tin tập trung (như Core Banking, hệ thống khởi tạo khoản vay LOS và bộ máy ra quyết định tự động Decision Engine) để vận hành xuyên suốt từ khâu thẩm định đến giám sát sau cho vay.
* **Kiểm định độc lập định kỳ tối thiểu hằng năm (Khoản 2c, Điều 27):** Toàn bộ mô hình thẻ điểm và hệ thống xếp hạng phải được rà soát, kiểm định độc lập ít nhất mỗi năm một lần bởi cá nhân hoặc bộ phận tách biệt hoàn toàn với đơn vị phát triển và đơn vị kinh doanh sử dụng mô hình, làm cơ sở để hiệu chỉnh, nâng cấp kịp thời khi danh mục hoặc bối cảnh thị trường biến động.
* **Tính minh bạch, khả năng giải trình và lưu trữ hồ sơ (Khoản 2d, Điều 27):** Mọi tài liệu về phương pháp luận, dữ liệu đầu vào, giả định mô hình, kết quả kiểm thử và lịch sử hiệu chỉnh phải được lưu trữ đầy đủ, sẵn sàng phục vụ công tác kiểm toán nội bộ, kiểm toán độc lập cũng như thanh tra, giám sát của Ngân hàng Nhà nước.

---

## 3. Đối chiếu chuẩn mực quản trị rủi ro mô hình quốc tế (SR 26-2)

Dưới góc độ đối chiếu chuẩn mực quản trị rủi ro mô hình quốc tế, các yêu cầu tại Điều 27 Thông tư 83/2025/TT-NHNN có sự tương đồng cao với hướng dẫn giám sát **SR 26-2** (do Cục Dự trữ Liên bang Mỹ – Fed, OCC và FDIC ban hành tháng 04/2026 thay thế SR 11-7). Theo khung chuẩn mực này, một mô hình thẻ điểm đạt chuẩn phải được quản trị chặt chẽ xuyên suốt vòng đời thông qua ba trụ cột:

1. **Tính vững chắc về mặt khái niệm (Conceptual Soundness):** Đảm bảo cơ sở lý thuyết, phương pháp thống kê/học máy (như hồi quy Logistic kết hợp WoE/IV hoặc thuật toán Machine Learning có tính giải thích XAI) và thiết kế dữ liệu phù hợp với mục đích sử dụng.
2. **Giám sát liên tục (Ongoing Monitoring):** Theo dõi định kỳ mức độ ổn định của tập biến đầu vào (PSI), năng lực phân biệt rủi ro (Gini, KS) và sai lệch giữa tỷ lệ vỡ nợ dự báo với thực tế (*Back-testing*).
3. **Phân tích kết quả đầu ra và Kiểm định độc lập (Outcomes Analysis & Independent Validation):** Đánh giá hiệu quả vận hành thực tiễn và duy trì cơ chế phản biện độc lập từ Tuyến phòng thủ thứ hai nhằm kiểm soát rủi ro mô hình (*Model Risk*) ở mức tối thiểu.

### Bảng đối chiếu tổng hợp: Thông tư 83/2025/TT-NHNN vs. Chuẩn mực SR 26-2

| Trụ cột quản trị | Quy định tại Điều 27 (TT 83/2025/TT-NHNN) | Chuẩn mực đối chiếu (SR 26-2) | Trách nhiệm chính theo 3 Tuyến |
| :--- | :--- | :--- | :--- |
| **Thiết kế & Phương pháp luận** | Đánh giá thực chất khả năng trả nợ, tích hợp yếu tố vĩ mô & môi trường kinh doanh *(Khoản 2a)* | **Trụ cột 1:** Tính vững chắc về mặt khái niệm *(Conceptual Soundness)* | **Tuyến 1:** Phát triển mô hình<br>**Tuyến 2:** Phản biện độc lập |
| **Tích hợp & Vận hành** | Tích hợp đồng bộ trên hạ tầng CNTT tập trung: Core, LOS, Decision Engine *(Khoản 2b)* | **Trụ cột 2:** Giám sát liên tục *(Ongoing Monitoring)* | **Tuyến 1 & IT:** Triển khai & theo dõi PSI, Gini, KS |
| **Rà soát & Kiểm định** | Kiểm định độc lập định kỳ tối thiểu hằng năm bởi đơn vị tách biệt *(Khoản 2c)* | **Trụ cột 3:** Phân tích kết quả đầu ra & Kiểm định độc lập *(Validation)* | **Tuyến 2:** Thực hiện kiểm định độc lập định kỳ |
| **Hồ sơ & Minh bạch** | Lưu trữ đầy đủ phương pháp luận, dữ liệu, giả định và lịch sử hiệu chỉnh *(Khoản 2d)* | Yêu cầu xuyên suốt về **Quản trị & Tài liệu hóa** *(Governance & Documentation)* | **Tuyến 1 & 2:** Lưu trữ hồ sơ<br>**Tuyến 3:** Kiểm toán nội bộ |

![Khung quản trị và nền tảng mô hình chấm điểm tín dụng theo TT 83/2025 và SR 26-2]({{ '/assets/img/khung-quan-tri-mo-hinh-tt83-sr26-2.png' | relative_url }})
*Hình 1: Mối liên kết giữa Điều 27 (TT 83/2025), chuẩn mực SR 26-2 và ứng dụng của Mô hình Thẻ điểm KHCN.*

---

> **L2 & L3 · Góc nhìn Kiểm định độc lập & Kiểm toán nội bộ:**
> * **Đối với Tuyến phòng thủ thứ hai (Model Validation & Risk Oversight):** Ngay từ giai đoạn khởi tạo mô hình KHCN, Tuyến 2 cần thiết lập bộ tiêu chuẩn kiểm định bám sát cả 3 trụ cột của SR 26-2 và Khoản 2c Điều 27 TT 83/2025, đảm bảo ranh giới độc lập tuyệt đối với đội ngũ phát triển mô hình (Tuyến 1) và khối kinh doanh.
> * **Đối với Tuyến phòng thủ thứ ba (Internal Audit):** Đánh giá tính đầy đủ của hệ thống tài liệu mô hình (*Model Inventory & Documentation* theo Khoản 2d, Điều 27), kiểm tra quy trình phê duyệt thay đổi tham số và cơ chế báo cáo kết quả kiểm định định kỳ lên Hội đồng Quản trị / Ủy ban Quản lý Rủi ro.
{: .callout .l2}
