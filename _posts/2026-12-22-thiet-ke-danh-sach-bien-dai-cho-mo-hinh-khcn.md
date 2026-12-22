---
layout: post
title: "Thiết kế danh sách biến dài cho Mô hình KHCN (Long-list Variable Design): Quy trình 4 bước & Tiêu chí kinh tế"
date: 2026-12-22 11:00:00 +0700
permalink: /bai-viet/Thiet-ke-danh-sach-bien-dai-cho-mo-hinh-khcn/
description: "Nguyên tắc thiết kế danh sách biến dài (Long-list) cho Mô hình Thẻ điểm KHCN theo 05 tiêu chí quản trị rủi ro, kỹ thuật tạo đặc trưng hiện đại (Feature Engineering), quy trình triển khai 04 bước và cấu trúc nhóm biến từ Risk Datamart đến CIC theo Thông tư 83/2025/TT-NHNN và chuẩn mực SR 26-2."
categories: [Credit Risk, Feature Engineering]
lines: [1, 2, 3]
series: "Line1-build"
series_order: 8
topic: scorecard
stage: Phát triển
tags: [Long-list, Feature Engineering, Credit Utilization, DTI, LTV, CIC, Alternative Data, KHCN, TT 83/2025, SR 26-2]
---

Trong quy trình xây dựng mô hình thẻ điểm tín dụng KHCN *(tương ứng với giai đoạn chuẩn bị dữ liệu và thiết kế đặc trưng)*, việc xây dựng **danh sách biến dài (Long-list)** là bước nền tảng quyết định trực tiếp đến năng lực phân biệt rủi ro (*Discriminatory Power*) của mô hình và mức độ đồng thuận khi triển khai giữa khối Quản trị rủi ro với các đơn vị kinh doanh. Trong các mô hình truyền thống như hồi quy Logistic hay các thuật toán học máy hiện đại, các biến này đóng vai trò là biến độc lập ($X$), phản ánh toàn diện đặc điểm nhân khẩu học, năng lực tài chính, lịch sử tín dụng và hành vi giao dịch của khách hàng nhằm dự báo xác suất vỡ nợ (PD).
{: style="margin-top: 0;"}

## 1. Nguyên tắc và tiêu chí lựa chọn biến theo chuẩn mực quản trị rủi ro
{: style="margin-top: 1.25rem;"}

Theo thông lệ quản trị rủi ro mô hình hiện đại *(khung chuẩn mực SR 26-2 – trụ cột Tính vững chắc về mặt khái niệm / Conceptual Soundness)* và yêu cầu đối với Hệ thống xếp hạng tín dụng nội bộ tại **Điều 27 Thông tư số 83/2025/TT-NHNN**, danh sách biến dài không được thu thập dàn trải mà phải được thiết kế có chủ đích dựa trên **05 tiêu chí cốt lõi**:

* **Ý nghĩa kinh tế và khả năng phân biệt rủi ro (Economic Intuition & Discriminatory Power):** Biến đưa vào phải có cơ sở lập luận kinh tế rõ ràng về mối quan hệ nhân quả với khả năng trả nợ của khách hàng. Ví dụ: biến *Tỷ lệ sử dụng hạn mức thẻ tín dụng bình quân trong 6 tháng gần nhất (Credit Utilization Rate)* cho thấy nhóm khách hàng thường xuyên sử dụng vượt ngưỡng **80%** hạn mức được cấp có xác suất vỡ nợ cao hơn đáng kể so với nhóm duy trì mức sử dụng dưới **30%**, do phản ánh áp lực thanh khoản căng thẳng và mức độ phụ thuộc lớn vào nguồn vốn vay ngắn hạn *(hoặc tương tự với biến Tỷ lệ duy trì số dư CASA bình quân trên thu nhập hàng tháng, phản ánh trực tiếp vùng đệm tài chính thực tế của khách hàng)*.
* **Tính phù hợp với danh mục và phân khúc mục tiêu:** Biến số phải phản ánh đúng đặc thù sản phẩm (thẻ tín dụng, vay tín chấp, vay thế chấp), đặc điểm thị trường nội địa và bám sát phân khúc khách hàng đã xác định (như nhóm khách hàng hiện hữu *ETB* hay khách hàng mới *NTB*, nhóm *Thick-file* hay *Thin-file*).
* **Khả năng thu thập và sẵn có trên hệ thống (Data Availability & Operational Feasibility):** Dữ liệu phải trích xuất được nhất quán từ các hệ thống lõi của ngân hàng (*Core Banking, RLOS, Card Management/Way4, Risk Datamart*) hoặc nguồn bên ngoài (*CIC, PCB, dữ liệu thay thế*). Hạn chế tối đa các biến chỉ tồn tại trên hồ sơ giấy hoặc nhập liệu thủ công rời rạc gây tắc nghẽn khi vận hành tự động trên hệ thống khởi tạo khoản vay (LOS).
* **Độ tin cậy, tính toàn vẹn và chất lượng dữ liệu (Data Integrity & Quality):** Dữ liệu thu thập phải đáp ứng các chuẩn mực về quản trị dữ liệu theo **Khoản 2b, Điều 27 Thông tư số 83/2025/TT-NHNN**, đảm bảo tính chính xác, đầy đủ, nhất quán theo thời gian và không bị sai lệch (*Data Leakage* hoặc *Look-ahead Bias* – tức chỉ sử dụng thông tin tại thời điểm nộp hồ sơ/chấm điểm, tuyệt đối không dùng dữ liệu phát sinh sau thời điểm quan sát).
* **Tuân thủ pháp lý và nguyên tắc công bằng (Fairness & Non-Discrimination):** Loại bỏ ngay từ đầu các biến nhạy cảm có nguy cơ vi phạm quy định pháp luật về bảo vệ dữ liệu cá nhân hoặc gây phân biệt đối xử bất hợp lý (như tôn giáo, dân tộc, vùng miền nhạy cảm), đồng thời lưu vết đầy đủ lý do lựa chọn hoặc loại bỏ từng biến để phục vụ kiểm định và thanh tra giám sát theo **Khoản 2d, Điều 27 Thông tư số 83/2025/TT-NHNN**.

## 2. Kỹ thuật thiết kế đặc trưng hiện đại (Modern Feature Engineering)

Bên cạnh các biến thô (*Raw variables*) lấy trực tiếp từ hồ sơ và hệ thống, vai trò của Chuyên gia xây dựng mô hình (*Model Developer*) thể hiện rõ nét qua việc sáng tạo các biến phái sinh (*Derived variables*) có chiều sâu hành vi và sức mạnh thống kê vượt trội:

* **Biến tỷ số và đòn bẩy tài chính (Financial Ratios):** Đo lường áp lực trả nợ và mức độ tận dụng hạn mức, như tỷ lệ nghĩa vụ trả nợ trên thu nhập (*DTI – Debt-to-Income*), tỷ lệ dư nợ trên tổng hạn mức thẻ tín dụng (*Utilization Rate*), hoặc tỷ lệ giá trị khoản vay trên tài sản bảo đảm (*LTV – Loan-to-Value*).
* **Biến tổng hợp theo cửa sổ thời gian (Rolling Window Aggregations):** Tính toán giá trị trung bình, lớn nhất, nhỏ nhất hoặc độ lệch chuẩn của số dư tài khoản thanh toán, dòng tiền vào/ra, hay mức chi tiêu thẻ trong các khung thời gian trượt **3, 6, 12 tháng** gần nhất.
* **Biến xu hướng và vận tốc thay đổi (Trend & Velocity Features):** Đo lường sự dịch chuyển hành vi theo thời gian, ví dụ: tốc độ tăng trưởng dư nợ trong 3 tháng gần nhất so với trung bình 6 tháng trước đó, hoặc số lần tra cứu thông tin tín dụng (*Credit Inquiries*) tại CIC tăng đột biến trong 30 ngày qua *(dấu hiệu khách hàng đang khát vốn)*.
* **Biến hành vi quá hạn và kỷ luật thanh toán (Delinquency & Payment Behavior):** Số lần quá hạn từ 10 ngày trở lên (*DPD 10+*) trong 12 tháng qua, số tháng kể từ lần quá hạn gần nhất (*Recency*), hoặc tỷ lệ thanh toán dư nợ thẻ tín dụng hàng tháng (chỉ trả số tiền tối thiểu hay thanh toán toàn bộ).
* **Biến dữ liệu thay thế (Alternative Data Features):** Áp dụng đặc biệt hiệu quả cho nhóm khách hàng mỏng lịch sử tín dụng (*Thin-file / New-to-Credit*), bao gồm hành vi giao dịch trên ứng dụng Mobile Banking, lịch sử thanh toán hóa đơn điện/nước/viễn thông hoặc dữ liệu giao dịch thương mại điện tử.

## 3. Quy trình 04 bước thiết kế danh sách biến dài

Trong thực tiễn triển khai tại các ngân hàng thương mại, việc xây dựng và chốt danh sách biến dài được chuẩn hóa theo quy trình khép kín gồm **04 bước** như minh họa tại **Hình 1**:

![Quy trình 04 bước thiết kế danh sách biến dài (Long-list) cho Mô hình KHCN]({{'/assets/img/quy-trinh-4-buoc-thiet-ke-danh-sach-bien-dai-khcn.png'|relative_url}})
*Hình 1: Quy trình 04 bước thiết kế danh sách biến dài (Long-list) theo Thông tư 83/2025/TT-NHNN và SR 26-2.*

1. **Bước 1 – Khởi tạo danh sách biến sơ bộ theo kinh nghiệm chuyên gia:** Trưởng nhóm xây dựng mô hình (*Lead Team XHTD*) và các chuyên gia phân tích rủi ro tổng hợp danh sách biến dài ban đầu dựa trên kinh nghiệm thực tiễn, đặc thù sản phẩm, các biến kinh điển trong ngành và kỹ thuật thiết kế biến phái sinh.
2. **Bước 2 – Rà soát mức độ sẵn có trên kho dữ liệu (Data Mapping & Gap Analysis):** Đối chiếu danh sách biến sơ bộ với cấu trúc dữ liệu thực tế trên *Risk Datamart* và các hệ thống nguồn. Phối hợp với khối Công nghệ thông tin / Quản trị dữ liệu (*BI/IT*) để đánh giá tỷ lệ dữ liệu thiếu (*Missing rate*), truy xuất bổ sung các trường thông tin còn thiếu từ hệ thống gốc và điều chỉnh danh sách biến cho khả thi.
3. **Bước 3 – Tham vấn và thống nhất với các đơn vị nghiệp vụ:** Tổ chức thảo luận giữa bộ phận Mô hình rủi ro với các bên liên quan (Phát triển sản phẩm, Thẩm định tín dụng, Quản lý danh mục, Thu hồi nợ) để phản biện ý nghĩa thực tế của từng biến, loại bỏ các biến không còn phù hợp với chính sách tín dụng hiện hành và bổ sung các chỉ báo rủi ro mới phát sinh từ thực tiễn kinh doanh.
4. **Bước 4 – Chốt danh sách yêu cầu dữ liệu (Data Requirement Specification):** Hoàn thiện tài liệu đặc tả danh sách biến dài và yêu cầu trích xuất dữ liệu chính thức (bao gồm định nghĩa biến, công thức tính toán, nguồn trích xuất, kỳ quan sát) làm cơ sở chuyển sang giai đoạn trích xuất và làm sạch dữ liệu mô hình.

## 4. Kết quả cấu trúc nhóm thông tin trong danh sách biến dài

Sau khi hoàn tất quy trình 04 bước trên, danh sách biến dài sơ bộ được hệ thống hóa theo từng nguồn dữ liệu và nhóm thông tin chuyên biệt *(mỗi nhóm thường bao gồm từ vài chục đến hàng trăm biến chi tiết trước khi đưa vào sàng lọc thống kê ở các bước tiếp theo)*:

| Nguồn dữ liệu | Nhóm thông tin | Nội dung đặc trưng tiêu biểu |
| :--- | :--- | :--- |
| **Hệ thống nội bộ**%%BR%%*(Risk Datamart, Core Banking, RLOS, Way4...)* | **Thông tin chung & Nhân khẩu học** | Độ tuổi, tình trạng hôn nhân, trình độ học vấn, thời gian cư trú, loại hình sở hữu nhà ở, nghề nghiệp, thâm niên công tác. |
| | **Thông tin khoản vay & Thẻ tín dụng** | Hạn mức đề nghị, kỳ hạn vay, mục đích vay, hình thức nhận lương, tỷ lệ sử dụng hạn mức thẻ, tần suất giao dịch, số dư CASA bình quân. |
| | **Thông tin tài sản bảo đảm** | Loại tài sản (bất động sản, ô tô, sổ tiết kiệm), giá trị định giá, tỷ lệ LTV, tính thanh khoản của tài sản. |
| | **Thông tin tài chính & Hộ kinh doanh *(nếu có)*** | Thu nhập ròng hàng tháng, nguồn thu nhập, tỷ lệ DTI, doanh thu, lợi nhuận, thời gian hoạt động của hộ kinh doanh. |
| | **Thông tin người đồng trả nợ** | Mối quan hệ với người vay chính, thu nhập, lịch sử tín dụng và nghĩa vụ nợ của người đồng trả nợ. |
| **Trung tâm Thông tin Tín dụng Quốc gia%%BR%%*(CIC – Dành cho Thẻ tín dụng)*** | **Thông tin thẻ tín dụng toàn hệ thống** | Số lượng thẻ tín dụng đang mở, tổng hạn mức thẻ tại tất cả các tổ chức tín dụng (TCTD), lịch sử chậm thanh toán thẻ. |
| | **Thông tin dư nợ tín dụng toàn hệ thống** | Tổng dư nợ vay và thẻ tại các TCTD, nhóm nợ cao nhất trong 12 – 36 tháng gần nhất, số lượng TCTD có quan hệ. |
| **Trung tâm Thông tin Tín dụng Quốc gia%%BR%%*(CIC – Dành cho Khoản vay)*** | **Thông tin dư nợ vay toàn hệ thống** | Dư nợ ngắn/trung/dài hạn tại các TCTD, biến động dư nợ 3 – 6 tháng gần nhất, số lần tra cứu CIC (Inquiries). |
| | **Thông tin dư nợ thẻ tín dụng của khách hàng** | Dư nợ thẻ tín dụng hiện tại, tỷ lệ sử dụng hạn mức thẻ bình quân trên toàn hệ thống ngân hàng. |

> **L1 · Kinh nghiệm thực chiến tại Bước 2 & Bước 4:** Khi làm việc với khối BI/IT để chốt tài liệu Data Requirement, đội ngũ phát triển mô hình cần quy định rõ quy tắc xử lý mẫu số bằng 0 cho các biến tỷ số (ví dụ: khách hàng chưa có thẻ tín dụng thì Utilization Rate để giá trị đặc biệt NULL/-999 thay vì gán bằng 0% để tránh trộn lẫn với khách hàng có thẻ nhưng không tiêu dùng), đồng thời khóa chặt mốc thời gian lấy dữ liệu CIC là bản tin CIC gần nhất trước thời điểm phê duyệt khoản vay để loại trừ hoàn toàn Look-ahead Bias.
{: .callout .l1}

> **L2 & L3 · Góc nhìn Kiểm định độc lập & Kiểm toán nội bộ:**
> * **Đối với Tuyến phòng thủ thứ hai (Model Validation):** Trọng tâm kiểm định tại giai đoạn thiết kế Long-list là rà soát tính hợp lý về mặt kinh tế (*Economic Intuition*) của các biến phái sinh, kiểm tra việc tuân thủ nguyên tắc chống phân biệt đối xử (*Fairness*) khi lựa chọn biến nhân khẩu học/địa lý, và đối chiếu công thức tính biến trong Data Requirement nhằm ngăn chặn nguy cơ rò rỉ dữ liệu tương lai.
> * **Đối với Tuyến phòng thủ thứ ba (Internal Audit):** Kiểm tra tính đầy đủ của biên bản thống nhất liên phòng ban ở Bước 3 và tài liệu đặc tả dữ liệu ở Bước 4 (*Data Lineage & Documentation* theo Khoản 2d, Điều 27 TT 83/2025), đảm bảo toàn bộ các biến được đưa vào huấn luyện mô hình đều có nguồn gốc truy xuất minh bạch và được phê duyệt đúng thẩm quyền.
{: .callout .l2}
