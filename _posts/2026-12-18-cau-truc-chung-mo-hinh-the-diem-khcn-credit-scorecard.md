---
layout: post
title: "Cấu trúc chung của Mô hình Thẻ điểm KHCN (Credit Scorecard): Luồng xử lý 3 tầng & Tích hợp vĩ mô"
date: 2026-12-18 09:00:00 +0700
permalink: /bai-viet/Cau-truc-chung-mo-hinh-the-diem-khcn-credit-scorecard/
description: "Kiến trúc vận hành 3 tầng của Mô hình Thẻ điểm KHCN tích hợp trên LOS và Decision Engine, kèm hướng dẫn thực tiễn trích xuất và tích hợp dữ liệu kinh tế – xã hội vĩ mô theo Thông tư 83/2025/TT-NHNN."
categories: [Credit Risk, Model Architecture]
lines: [1, 2, 3]
series: "Line1-build"
series_order: 3
topic: scorecard
stage: Phát triển
tags: [Credit Scorecard, KHCN, LOS, Decision Engine, Knock-out Rules, Calibration, Master Rating Scale, TT 83/2025, SR 26-2]
---

Để đáp ứng yêu cầu về hạ tầng công nghệ thông tin vận hành đồng bộ theo **Khoản 2b, Điều 27 Thông tư số 83/2025/TT-NHNN** cũng như trụ cột **Tính vững chắc về mặt khái niệm (Conceptual Soundness)** theo chuẩn mực đối chiếu **SR 26-2**, mô hình thẻ điểm KHCN trong quy trình thẩm định tín dụng hiện đại không hoạt động độc lập mà được tích hợp trực tiếp vào **Hệ thống khởi tạo khoản vay (LOS)** và **Bộ máy ra quyết định tự động (Decision Engine)**.
{: style="margin-top: 0;"}

## 1. Luồng xử lý phân tầng của Mô hình Thẻ điểm KHCN
{: style="margin-top: 1.25rem;"}

Cấu trúc vận hành tổng thể của mô hình được thiết kế theo luồng xử lý phân tầng chặt chẽ như minh họa tại **Hình 1**, bao gồm ba tầng cốt lõi:

![Cấu trúc chung của Mô hình Thẻ điểm KHCN hiện đại]({{ '/assets/img/cau-truc-chung-mo-hinh-the-diem.png' | relative_url }})
*Hình 1: Cấu trúc vận hành 3 tầng của Mô hình Thẻ điểm KHCN hiện đại.*

### Tầng 1: Bộ lọc điều kiện tiên quyết (Knock-out Rules / Policy Rules)

Trước khi đưa vào chấm điểm định lượng, hồ sơ đề nghị cấp tín dụng của khách hàng cá nhân phải đi qua lớp sàng lọc dựa trên khẩu vị rủi ro và chính sách tín dụng hiện hành của ngân hàng. Những khách hàng vi phạm các tiêu chí loại trực tiếp (ví dụ: đang phát sinh nợ xấu tại thời điểm đề nghị vay, thuộc danh sách đen/cảnh báo gian lận, hoặc không đáp ứng các điều kiện pháp lý tối thiểu về độ tuổi, khu vực cư trú) sẽ bị hệ thống từ chối tự động. Chỉ các hồ sơ vượt qua bộ lọc điều kiện tiên quyết mới được chuyển tiếp sang tầng thu thập dữ liệu và chấm điểm.

### Tầng 2: Thu thập và xử lý dữ liệu đầu vào (Data Inputs)

Nhằm tuân thủ đầy đủ quy định tại **Khoản 2a, Điều 27 Thông tư 83/2025/TT-NHNN** về việc thiết lập tiêu chí đánh giá khả năng trả nợ toàn diện — trong đó có xem xét đến các yếu tố kinh tế – xã hội vĩ mô và môi trường kinh doanh — hệ thống tự động trích xuất và chuẩn hóa dữ liệu từ bốn nhóm nguồn chính:

* **Nguồn dữ liệu nội bộ (Internal Data):** Dữ liệu được quản trị tập trung trên hệ thống Core Banking, LOS, hệ thống quản lý thẻ và kho dữ liệu rủi ro (*Risk Datamart*). Nhóm dữ liệu này phản ánh thông tin nhân khẩu học, năng lực tài chính, lịch sử giao dịch tài khoản thanh toán (CASA), hành vi sử dụng dịch vụ ngân hàng số và thông tin tài sản bảo đảm.
* **Nguồn dữ liệu bên ngoài truyền thống (Credit Bureau):** Dữ liệu truy vấn tự động từ Trung tâm Thông tin Tín dụng Quốc gia Việt Nam (CIC) và công ty thông tin tín dụng tư nhân (PCB), cung cấp bức tranh về tổng dư nợ, lịch sử trả nợ, mức độ tận dụng hạn mức và tần suất tra cứu tín dụng của khách hàng tại các tổ chức tín dụng khác.
* **Nguồn dữ liệu thay thế (Alternative Data):** Dữ liệu từ hệ sinh thái số như lịch sử cước viễn thông (Telco), hóa đơn tiện ích (điện, nước), giao dịch thương mại điện tử hoặc dữ liệu hóa đơn điện tử/thuế điện tử (đặc biệt hữu ích với nhóm khách hàng mỏng lịch sử tín dụng – *thin-file*).
* **Nguồn dữ liệu kinh tế – xã hội vĩ mô và môi trường kinh doanh (Macroeconomic & Business Environment Data):** Nhóm dữ liệu phản ánh bối cảnh kinh tế tại thời điểm đánh giá cũng như triển vọng ngành nghề công tác, địa bàn sinh sống của khách hàng (như tăng trưởng GDP, chỉ số giá tiêu dùng CPI, mặt bằng lãi suất, tỷ lệ thất nghiệp, chỉ số quản trị mua hàng PMI hoặc chỉ số rủi ro ngành/vùng miền). Các biến này giúp điều chỉnh mức độ nhạy cảm của khả năng trả nợ trước các cú sốc chu kỳ kinh tế.

### Tầng 3: Chấm điểm, hiệu chỉnh PD và ánh xạ Thang xếp hạng (Scoring, Calibration & Master Scale)

Tại tầng xử lý trung tâm, bộ máy chấm điểm thực hiện ba bước chuyển hóa đầu ra liên hoàn:

1. **Điểm số tín dụng (Credit Score):** Mô hình tổng hợp các đặc trưng đầu vào thông qua hàm hồi quy Logistic (kết hợp phương pháp biến đổi *Weight of Evidence – WoE* và *Information Value – IV*) hoặc các thuật toán Machine Learning có tính giải thích cao (như XGBoost/LightGBM kết hợp chỉ số SHAP) để quy đổi thành một điểm số định lượng thống nhất. Điểm số càng thấp phản ánh mức độ rủi ro tín dụng càng cao.
2. **Ước tính Xác suất Vỡ nợ (Calibrated PD):** Từ điểm số thô, mô hình thực hiện bước hiệu chỉnh (*Calibration*) nhằm ước tính Xác suất Vỡ nợ (*Probability of Default – PD*) kỳ vọng của khách hàng (thông thường trong vòng 12 tháng tới), kết hợp trực tiếp với các biến số vĩ mô để phản ánh đúng trạng thái danh mục theo chu kỳ kinh tế.
3. **Thang xếp hạng nội bộ tổng thể (Master Rating Scale):** Điểm số và giá trị PD được ánh xạ vào các hạng mức tín dụng chuẩn hóa trên toàn ngân hàng (ví dụ: từ hạng AAA đến D). Thang xếp hạng này tạo ra ngôn ngữ quản trị rủi ro đồng nhất giữa các danh mục sản phẩm khác nhau.

> **L1 · Tích hợp đầu ra vào quy trình vận hành:** Toàn bộ kết quả đầu ra tại Tầng 3 đóng vai trò là đầu vào trực tiếp cho các ứng dụng trọng tâm của ngân hàng, bao gồm: phê duyệt tín dụng tự động và phân quyền phán quyết trên LOS, định giá lãi suất theo mức độ rủi ro (*Risk-Based Pricing*), tính toán tài sản có rủi ro (*RWA*) và vốn yêu cầu theo chuẩn Basel II/III (phương pháp IRB), cũng như ước tính tổn thất tín dụng kỳ vọng (*ECL*) theo chuẩn mực kế toán IFRS 9.
{: .callout .l1}

## 2. Hướng dẫn thực tiễn: Nguồn trích xuất & Cách tích hợp dữ liệu vĩ mô – môi trường kinh doanh

Do việc tích hợp yếu tố vĩ mô và môi trường kinh doanh là điểm mới trọng yếu của **Thông tư 83/2025/TT-NHNN**, các ngân hàng thường triển khai nhóm dữ liệu này cho danh mục KHCN theo **3 kênh nguồn chính** và **2 cơ chế tích hợp kỹ thuật** sau:

### 2.1. Các nguồn dữ liệu chuẩn xác, có tính pháp lý cao

| Nhóm chỉ tiêu | Chỉ số đại diện thường dùng | Nguồn trích xuất chính thống |
| :--- | :--- | :--- |
| **Kinh tế vĩ mô quốc gia** | Tăng trưởng GDP, Lạm phát (CPI), Tỷ giá USD/VND, Lãi suất liên ngân hàng, Tỷ lệ thất nghiệp | • Tổng cục Thống kê (GSO) *(dữ liệu tháng/quý)*<br>• Ngân hàng Nhà nước Việt Nam (SBV)<br>• Bộ Tài chính, IMF / World Bank |
| **Môi trường kinh doanh & Ngành nghề** | Chỉ số PMI sản xuất, Chỉ số sản xuất công nghiệp (IIP), Tỷ lệ nợ xấu toàn ngành, Tỷ lệ biến động thu nhập ngành nghề nơi khách hàng công tác | • S&P Global *(chỉ số PMI Việt Nam hằng tháng)*<br>• Cổng thông tin quốc gia về đăng ký doanh nghiệp *(tình trạng hoạt động/giải thể theo mã ngành VSIC)*<br>• Dữ liệu phân tích ngành nội bộ của Khối Nguồn vốn / Nghiên cứu kinh tế ngân hàng |
| **Kinh tế – xã hội vùng miền** | Tăng trưởng GDP địa phương, Thu nhập bình quân đầu người, Mức độ đô thị hóa, Tỷ lệ vỡ nợ theo vùng địa lý | • Cục Thống kê các tỉnh/thành phố<br>• Kho dữ liệu rủi ro nội bộ (*Risk Datamart*) tổng hợp tỷ lệ quá hạn/vỡ nợ theo mã vùng địa lý *(Geo-risk index)* |

### 2.2. Hai cách đưa biến vĩ mô vào Mô hình Thẻ điểm KHCN trong thực tế

* **Cách 1 – Đưa trực tiếp làm biến đầu vào tại Tầng 2 (Direct Feature Input):** Thường áp dụng với các biến môi trường kinh doanh hoặc địa bàn có sự phân hóa giữa các khách hàng cá nhân tại cùng một thời điểm (ví dụ: *Điểm rủi ro ngành nghề của đơn vị công tác*, *Chỉ số sức khỏe kinh tế vùng miền theo hộ khẩu/nơi cư trú*, hoặc *Tỷ lệ biến động thu nhập theo nhóm nghề nghiệp*).
* **Cách 2 – Tích hợp qua tầng hiệu chỉnh PD tại Tầng 3 (Macroeconomic Overlay / PIT Calibration):** Với các biến vĩ mô thuần túy theo chuỗi thời gian giống nhau cho mọi khách hàng tại một thời điểm (như GDP, CPI, lãi suất), mô hình thường giữ điểm số gốc (*Credit Score*) ổn định theo năng lực nội tại của người vay, sau đó dùng mô hình kinh tế lượng vĩ mô (như mô hình Vasicek hoặc hồi quy chuỗi thời gian phục vụ IFRS 9 / Stress Testing) để hiệu chỉnh đường cong *PIT PD* theo kịch bản vĩ mô hiện tại và tương lai.

> **L2 & L3 · Góc nhìn Kiểm định độc lập & Kiểm toán nội bộ:**
> * **Đối với Tuyến phòng thủ thứ hai (Model Validation & Risk Oversight):** Trọng tâm rà soát định kỳ hằng năm (theo Khoản 2c, Điều 27 TT 83/2025 và Trụ cột 3 SR 26-2) cần đánh giá tính vững chắc của cơ chế tích hợp biến vĩ mô — đặc biệt là kiểm tra hiện tượng đa cộng tuyến hoặc phân biệt đối xử vùng miền khi đưa trực tiếp biến ngành/địa bàn vào Tầng 2, cũng như kiểm thử độ nhạy (*Sensitivity & Back-testing*) của đường cong *PIT PD* tại Tầng 3 dưới các kịch bản bất lợi.
> * **Đối với Tuyến phòng thủ thứ ba (Internal Audit):** Đảm bảo tính toàn vẹn của chuỗi lưu trữ hồ sơ (*Audit Trail* theo Khoản 2d, Điều 27), bao gồm: nguồn trích xuất dữ liệu vĩ mô chính thống, nhật ký thay đổi quy tắc loại trực tiếp (*Knock-out Rules*) trên *Decision Engine*, và sự tách bạch chức năng độc lập giữa đơn vị xây dựng mô hình (Tuyến 1) với bộ phận phê duyệt/kiểm định (Tuyến 2).
{: .callout .l2}
