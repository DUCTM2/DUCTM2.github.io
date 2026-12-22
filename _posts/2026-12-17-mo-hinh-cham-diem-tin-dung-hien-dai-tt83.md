---
layout: post
title: "Mô hình Chấm điểm Tín dụng hiện đại đáp ứng Thông tư 83/2025/TT-NHNN và chuẩn mực SR 26-2"
date: 2026-12-17 09:00:00 +0700
description: "Tổng quan khung quản trị, nền tảng pháp lý theo Điều 27 Thông tư 83/2025/TT-NHNN, đối chiếu chuẩn mực quốc tế SR 26-2 và kiến trúc vận hành 3 tầng của mô hình Credit Scorecard hiện đại."
categories: [Credit Risk, Model Governance]
lines: [1, 2, 3]
series: "Line1-build"
series_order: 2
topic: scorecard
stage: Phát triển
tags: [Credit Scorecard, TT 83/2025, SR 26-2, PD, Master Rating Scale, LOS, Decision Engine, IFRS 9]
---

## 1.1. Giới thiệu về Mô hình Chấm điểm Tín dụng (Credit Scoring Model)

**Mô hình chấm điểm tín dụng (Credit Scoring Model)** là công cụ định lượng cốt lõi trong hệ thống quản trị rủi ro tín dụng hiện đại của ngân hàng. Thông qua việc tổng hợp và lượng hóa các thông tin đặc trưng về nhân khẩu học, năng lực tài chính, lịch sử giao dịch và hành vi tín dụng, mô hình quy đổi mức độ rủi ro của từng khách hàng thành một thang điểm số cụ thể, từ đó ước tính **Xác suất Vỡ nợ (Probability of Default – PD)** và ánh xạ vào **Hệ thống xếp hạng tín dụng nội bộ (Internal Credit Rating System)** của ngân hàng.

Tại Việt Nam, việc xây dựng và vận hành mô hình chấm điểm tín dụng không chỉ xuất phát từ nhu cầu tối ưu hóa quy trình phê duyệt và quản trị danh mục, mà còn là yêu cầu tuân thủ pháp lý bắt buộc theo **Điều 27, Thông tư số 83/2025/TT-NHNN** quy định về hệ thống kiểm soát nội bộ của ngân hàng thương mại, chi nhánh ngân hàng nước ngoài. Cụ thể, mô hình thẻ điểm và hệ thống xếp hạng tín dụng nội bộ phải đáp ứng đồng bộ bốn trụ cột cốt lõi sau:

* **Tính toàn diện và nhạy bén với yếu tố vĩ mô (Khoản 2a, Điều 27):** Mô hình phải thiết lập hệ thống tiêu chí đánh giá thực chất khả năng trả nợ của khách hàng, đồng thời tích hợp và xem xét tác động của các yếu tố kinh tế – xã hội vĩ mô cũng như môi trường kinh doanh đến sức khỏe tài chính của người vay.
* **Hạ tầng hệ thống thông tin vận hành đồng bộ (Khoản 2b, Điều 27):** Kết quả chấm điểm và xếp hạng không tồn tại rời rạc mà phải được tích hợp trên nền tảng công nghệ thông tin tập trung (như Core Banking, hệ thống khởi tạo khoản vay LOS và bộ máy ra quyết định tự động Decision Engine) để vận hành xuyên suốt từ khâu thẩm định đến giám sát sau cho vay.
* **Kiểm định độc lập định kỳ tối thiểu hằng năm (Khoản 2c, Điều 27):** Toàn bộ mô hình thẻ điểm và hệ thống xếp hạng phải được rà soát, kiểm định độc lập ít nhất mỗi năm một lần bởi cá nhân hoặc bộ phận tách biệt hoàn toàn với đơn vị phát triển và đơn vị kinh doanh sử dụng mô hình, làm cơ sở để hiệu chỉnh, nâng cấp kịp thời khi danh mục hoặc bối cảnh thị trường biến động.
* **Tính minh bạch, khả năng giải trình và lưu trữ hồ sơ (Khoản 2d, Điều 27):** Mọi tài liệu về phương pháp luận, dữ liệu đầu vào, giả định mô hình, kết quả kiểm thử và lịch sử hiệu chỉnh phải được lưu trữ đầy đủ, sẵn sàng phục vụ công tác kiểm toán nội bộ, kiểm toán độc lập cũng như thanh tra, giám sát của Ngân hàng Nhà nước.

### Đối chiếu chuẩn mực quản trị rủi ro mô hình quốc tế (SR 26-2)

Dưới góc độ đối chiếu chuẩn mực quản trị rủi ro mô hình quốc tế, các yêu cầu tại Điều 27 Thông tư 83/2025/TT-NHNN có sự tương đồng cao với hướng dẫn giám sát **SR 26-2** (do Cục Dự trữ Liên bang Mỹ – Fed, OCC và FDIC ban hành tháng 04/2026 thay thế SR 11-7). Theo khung chuẩn mực này, một mô hình thẻ điểm đạt chuẩn phải được quản trị chặt chẽ xuyên suốt vòng đời thông qua ba trụ cột:

1. **Tính vững chắc về mặt khái niệm (Conceptual Soundness):** Đảm bảo cơ sở lý thuyết, phương pháp thống kê/học máy (như hồi quy Logistic kết hợp WoE/IV hoặc thuật toán Machine Learning có tính giải thích XAI) và thiết kế dữ liệu phù hợp với mục đích sử dụng.
2. **Giám sát liên tục (Ongoing Monitoring):** Theo dõi định kỳ mức độ ổn định của tập biến đầu vào (PSI), năng lực phân biệt rủi ro (Gini, KS) và sai lệch giữa tỷ lệ vỡ nợ dự báo với thực tế (Back-testing).
3. **Phân tích kết quả đầu ra và Kiểm định độc lập (Outcomes Analysis & Independent Validation):** Đánh giá hiệu quả vận hành thực tiễn và duy trì cơ chế phản biện độc lập từ Tuyến phòng thủ thứ hai nhằm kiểm soát rủi ro mô hình (Model Risk) ở mức tối thiểu.

![Khung quản trị và nền tảng mô hình chấm điểm tín dụng theo TT 83/2025 và SR 26-2]({{ '/assets/images/khung-quan-tri-mo-hinh-tt83-sr26-2.png' | relative_url }})
*Hình 1: Mối liên kết giữa Điều 27 (TT 83/2025), chuẩn mực SR 26-2 và ứng dụng của Mô hình Thẻ điểm.*

Nhờ sự kết hợp giữa nền tảng tuân thủ Thông tư 83/2025/TT-NHNN và chuẩn mực kỹ thuật SR 26-2, mô hình thẻ điểm tín dụng hiện đại đóng vai trò là xương sống cho hàng loạt quyết định trọng yếu của ngân hàng: từ tự động hóa phê duyệt tín dụng, phân quyền phán quyết, định giá lãi suất theo mức độ rủi ro (Risk-Based Pricing) cho đến tính toán vốn yêu cầu theo chuẩn Basel II/III (phương pháp IRB) và trích lập dự phòng tổn thất tín dụng kỳ vọng theo chuẩn mực IFRS 9.

---

## 1.2. Cấu trúc chung của Mô hình Thẻ điểm (Credit Scorecard)

Để đáp ứng yêu cầu về hạ tầng công nghệ thông tin vận hành đồng bộ theo **Khoản 2b, Điều 27 Thông tư số 83/2025/TT-NHNN** cũng như trụ cột **Tính vững chắc về mặt khái niệm (Conceptual Soundness)** theo chuẩn mực đối chiếu SR 26-2, mô hình thẻ điểm trong quy trình thẩm định tín dụng hiện đại không hoạt động độc lập mà được tích hợp trực tiếp vào **Hệ thống khởi tạo khoản vay (LOS)** và **Bộ máy ra quyết định tự động (Decision Engine)**.

Cấu trúc vận hành tổng thể của mô hình được thiết kế theo luồng xử lý phân tầng chặt chẽ như minh họa tại **Hình 2**, bao gồm ba tầng cốt lõi:

![Cấu trúc chung của Mô hình Thẻ điểm hiện đại]({{ '/assets/images/cau-truc-chung-mo-hinh-the-diem.png' | relative_url }})
*Hình 2: Cấu trúc chung của Mô hình Thẻ điểm hiện đại.*

### Tầng 1: Bộ lọc điều kiện tiên quyết (Knock-out Rules / Policy Rules)

Trước khi đưa vào chấm điểm định lượng, hồ sơ đề nghị cấp tín dụng phải đi qua lớp sàng lọc dựa trên khẩu vị rủi ro và chính sách tín dụng hiện hành của ngân hàng. Những khách hàng vi phạm các tiêu chí loại trực tiếp (ví dụ: đang phát sinh nợ xấu tại thời điểm đề nghị vay, thuộc danh sách đen/cảnh báo gian lận, hoặc không đáp ứng các điều kiện pháp lý tối thiểu) sẽ bị hệ thống từ chối tự động. Chỉ các hồ sơ vượt qua bộ lọc điều kiện tiên quyết mới được chuyển tiếp sang tầng thu thập dữ liệu và chấm điểm.

### Tầng 2: Thu thập và xử lý dữ liệu đầu vào (Data Inputs)

Nhằm tuân thủ đầy đủ quy định tại **Khoản 2a, Điều 27 Thông tư 83/2025/TT-NHNN** về việc thiết lập tiêu chí đánh giá khả năng trả nợ toàn diện — trong đó có xem xét đến các yếu tố kinh tế – xã hội vĩ mô và môi trường kinh doanh — hệ thống tự động trích xuất và chuẩn hóa dữ liệu từ bốn nhóm nguồn chính:

* **Nguồn dữ liệu nội bộ (Internal Data):** Dữ liệu được quản trị tập trung trên hệ thống Core Banking, LOS, hệ thống quản lý thẻ và kho dữ liệu rủi ro (Risk Datamart). Nhóm dữ liệu này phản ánh thông tin nhân khẩu học, năng lực tài chính, lịch sử giao dịch tài khoản thanh toán (CASA), hành vi sử dụng dịch vụ ngân hàng số và thông tin tài sản bảo đảm.
* **Nguồn dữ liệu bên ngoài truyền thống (Credit Bureau):** Dữ liệu truy vấn tự động từ Trung tâm Thông tin Tín dụng Quốc gia Việt Nam (CIC) và công ty thông tin tín dụng tư nhân (PCB), cung cấp bức tranh về tổng dư nợ, lịch sử trả nợ, mức độ tận dụng hạn mức và tần suất tra cứu tín dụng của khách hàng tại các tổ chức tín dụng khác.
* **Nguồn dữ liệu thay thế (Alternative Data):** Dữ liệu từ hệ sinh thái số như lịch sử cước viễn thông (Telco), hóa đơn tiện ích (điện, nước), giao dịch thương mại điện tử hoặc dữ liệu hóa đơn điện tử/thuế điện tử (đặc biệt hữu ích với nhóm khách hàng mỏng lịch sử tín dụng – *thin-file*).
* **Nguồn dữ liệu kinh tế – xã hội vĩ mô và môi trường kinh doanh (Macroeconomic & Business Environment Data):** Nhóm dữ liệu phản ánh bối cảnh kinh tế tại thời điểm đánh giá cũng như triển vọng ngành nghề, địa bàn hoạt động của khách hàng (như tăng trưởng GDP, chỉ số giá tiêu dùng CPI, mặt bằng lãi suất, tỷ lệ thất nghiệp, chỉ số quản trị mua hàng PMI hoặc chỉ số rủi ro ngành/vùng miền). Các biến này giúp điều chỉnh mức độ nhạy cảm của khả năng trả nợ trước các cú sốc chu kỳ kinh tế.

### Tầng 3: Chấm điểm, hiệu chỉnh PD và ánh xạ Thang xếp hạng (Scoring, Calibration & Master Scale)

Tại tầng xử lý trung tâm, bộ máy chấm điểm thực hiện ba bước chuyển hóa đầu ra liên hoàn:

1. **Điểm số tín dụng (Credit Score):** Mô hình tổng hợp các đặc trưng đầu vào thông qua hàm hồi quy Logistic (kết hợp phương pháp biến đổi *Weight of Evidence – WoE* và *Information Value – IV*) hoặc các thuật toán Machine Learning có tính giải thích cao (như XGBoost/LightGBM kết hợp chỉ số SHAP) để quy đổi thành một điểm số định lượng thống nhất. Điểm số càng thấp phản ánh mức độ rủi ro tín dụng càng cao.
2. **Ước tính Xác suất Vỡ nợ (Calibrated PD):** Từ điểm số thô, mô hình thực hiện bước hiệu chỉnh (*Calibration*) nhằm ước tính Xác suất Vỡ nợ (*Probability of Default – PD*) kỳ vọng của khách hàng (thông thường trong vòng 12 tháng tới), kết hợp trực tiếp với các biến số vĩ mô để phản ánh đúng trạng thái danh mục theo chu kỳ kinh tế.
3. **Thang xếp hạng nội bộ tổng thể (Master Rating Scale):** Điểm số và giá trị PD được ánh xạ vào các hạng mức tín dụng chuẩn hóa trên toàn ngân hàng (ví dụ: từ hạng AAA đến D). Thang xếp hạng này tạo ra ngôn ngữ quản trị rủi ro đồng nhất giữa các danh mục sản phẩm khác nhau.

> **L1 · Thực thi & Tích hợp hệ thống:** Toàn bộ kết quả đầu ra tại Tầng 3 đóng vai trò là đầu vào trực tiếp cho các ứng dụng trọng tâm của ngân hàng, bao gồm: phê duyệt tín dụng tự động và phân quyền phán quyết, định giá lãi suất theo mức độ rủi ro (*Risk-Based Pricing*), tính toán tài sản có rủi ro (*RWA*) và vốn yêu cầu theo chuẩn Basel II/III (phương pháp IRB), cũng như ước tính tổn thất tín dụng kỳ vọng (*ECL*) theo chuẩn mực kế toán IFRS 9.
{: .callout .l1}

---

## Hướng dẫn thực tiễn: Nguồn trích xuất & Cách tích hợp dữ liệu vĩ mô – môi trường kinh doanh
Do đây là điểm mới trọng yếu của **Thông tư 83/2025/TT-NHNN**, các ngân hàng thường triển khai nhóm dữ liệu này theo **3 kênh nguồn chính** và **2 cơ chế tích hợp kỹ thuật** sau:

### 1. Các nguồn dữ liệu chuẩn xác, có tính pháp lý cao

| Nhóm chỉ tiêu | Chỉ số đại diện thường dùng | Nguồn trích xuất chính thống |
| :--- | :--- | :--- |
| **Kinh tế vĩ mô quốc gia** | Tăng trưởng GDP, Lạm phát (CPI), Tỷ giá USD/VND, Lãi suất liên ngân hàng, Tỷ lệ thất nghiệp | • Tổng cục Thống kê (GSO) *(dữ liệu tháng/quý)*<br>• Ngân hàng Nhà nước Việt Nam (SBV)<br>• Bộ Tài chính, IMF / World Bank |
| **Môi trường kinh doanh & Ngành nghề** | Chỉ số PMI sản xuất, Chỉ số sản xuất công nghiệp (IIP), Tỷ lệ nợ xấu toàn ngành, Biên lợi nhuận/vòng quay vốn trung bình ngành | • S&P Global *(chỉ số PMI Việt Nam hằng tháng)*<br>• Cổng thông tin quốc gia về đăng ký doanh nghiệp *(tình trạng hoạt động/giải thể theo mã ngành VSIC)*<br>• Dữ liệu phân tích ngành nội bộ của Khối Nguồn vốn / Nghiên cứu kinh tế ngân hàng |
| **Kinh tế – xã hội vùng miền** | Tăng trưởng GDP địa phương, Thu nhập bình quân đầu người, Mức độ đô thị hóa, Tỷ lệ vỡ nợ theo vùng địa lý | • Cục Thống kê các tỉnh/thành phố<br>• Kho dữ liệu rủi ro nội bộ (Risk Datamart) tổng hợp tỷ lệ quá hạn/vỡ nợ theo mã vùng địa lý *(Geo-risk index)* |

### 2. Hai cách đưa biến vĩ mô vào Mô hình Thẻ điểm trong thực tế

* **Cách 1 – Đưa trực tiếp làm biến đầu vào tại Tầng 2 (Direct Feature Input):** Thường áp dụng với các biến môi trường kinh doanh/địa bàn có sự phân hóa giữa các khách hàng tại cùng một thời điểm (ví dụ: *Điểm rủi ro ngành nghề của người vay*, *Chỉ số sức khỏe kinh tế vùng miền theo hộ khẩu/nơi làm việc*, hoặc *Tỷ lệ biến động thu nhập ngành*).
* **Cách 2 – Tích hợp qua tầng hiệu chỉnh PD tại Tầng 3 (Macroeconomic Overlay / PIT Calibration):** Với các biến vĩ mô thuần túy theo chuỗi thời gian giống nhau cho mọi khách hàng tại một thời điểm (như GDP, CPI, lãi suất), mô hình thường giữ điểm số gốc ổn định theo năng lực nội tại của khách hàng, sau đó dùng mô hình kinh tế lượng vĩ mô (như mô hình Vasicek hoặc hồi quy chuỗi thời gian phục vụ IFRS 9 / Stress Testing) để hiệu chỉnh đường cong PIT PD theo kịch bản vĩ mô hiện tại và tương lai.

