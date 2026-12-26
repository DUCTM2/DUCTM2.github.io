---
layout: post
title: "Xây dựng Risk Datamart từ trải nghiệm thực tế ở Line 1: mục đích, cấu trúc DIM – FCT và 30 nhóm bảng"
date: 2026-12-14 09:00:00 +0700
description: "Trải nghiệm thực tế khi cùng Khối Công nghệ và BI xây dựng Risk Datamart phục vụ mô hình và báo cáo rủi ro: 4 mục tiêu, cách tách DIM – FCT, quy trình 7 bước và 30 nhóm bảng dữ liệu."
categories: [Data Quality, Lifecycle]
lines: 1
series: "Line1-build"
series_order: 1
topic: lifecycle
stage: Phát triển
tags: [Risk Datamart, DIM, FCT, CUSTOMER_FCT, CIC, TT83, Line 1]
---

Một trong những pain point ám ảnh nhất với người làm mô hình là phải thu thập và xử lý lại dữ liệu từ đầu mỗi lần tái phát triển hay kiểm định, trong khi không có kho dữ liệu để tự truy vấn mà phải đi qua trung gian BI/IT. Ngồi giải thích cho một đội chuyên code hiểu đúng nghiệp vụ mô hình — với hàng trăm, thậm chí hàng nghìn trường thông tin — thực sự là một cuộc chạy đua mệt mỏi về cả thời gian lẫn công sức.

Mỗi lần bắt tay dựng lại A-Score, B-Score hay EWS ở Line 1, phần ngốn nhiều thời gian nhất của tôi chưa bao giờ là chạy hồi quy hay tinh chỉnh tham số. Thứ kéo dài hàng tháng trời luôn là đi xin trích xuất rời rạc từ từng hệ thống, ghép tay các file khác nhau rồi ngồi dò xem vì sao dư nợ trên tập mẫu mô hình lại lệch với báo cáo quản trị. Theo mặt bằng chung của ngành, khâu lấy và xử lý dữ liệu thường chiếm tới khoảng 80% thời lượng dự án xếp hạng tín dụng: trên lý thuyết là 6 tháng, nhưng thực tế hiếm dự án nào xong trước 9–12 tháng.

Risk Datamart ra đời để giải quyết tận gốc nút thắt đó. Dù cần 9–12 tháng ban đầu để ETL và chuẩn hóa, khi đi vào vận hành nó gần như nuôi được mọi mô hình lẫn báo cáo rủi ro gần như tức thì:

- Thời gian xây một mô hình truyền thống (Logistic) có thể rút từ 12 tháng xuống khoảng 4 tháng với một đội ngũ vững tay.
- Báo cáo kiểm định mô hình vốn tối thiểu mỗi năm làm một lần nay hoàn toàn có thể chạy định kỳ hàng tháng.
- Báo cáo danh mục hàng ngày trước đây mất nửa ngày lấy số và phân tích, nay có thể hoàn tất trước 9 giờ sáng.

Đi qua nhiều giai đoạn của dự án cùng Khối Công nghệ và các bên liên quan, tôi nhận ra bài toán cốt lõi không nằm ở việc vẽ những mô hình dữ liệu hàn lâm (Relational, ERD, NoSQL hay Graph Data Model), cũng không phải choáng ngợp trước vài tỷ dòng mỗi bảng. Điều quyết định là chốt rõ ngay từ đầu mình xây kho dữ liệu để giải quyết vấn đề gì cho từng đơn vị nghiệp vụ, sau đó mới tổ chức sao cho dễ nhớ, dùng được cho nhiều mục đích và giữ tầm nhìn 3–5 năm — tối thiểu đáp ứng yêu cầu dữ liệu theo Thông tư 83/2025/TT-NHNN.

## 1. Mục đích xây dựng Risk Datamart

Khi khoanh vùng phạm vi dự án, tôi đặt ra 4 mục tiêu thực dụng nhất:

1. **Chủ động lấy dữ liệu để làm báo cáo và xây mô hình nhanh, chính xác:** Đội rủi ro và đội mô hình tự truy vấn thẳng trên một nguồn đã chốt quy tắc, thay vì gửi phiếu nhờ IT/BI trích xuất thủ công mỗi kỳ. Đội phân tích danh mục không còn bị bó cứng trong các báo cáo cố định hàng ngày mà có thể linh hoạt thêm bớt điều kiện, kéo chuỗi thời gian dài (time-series) để làm `Vintage_MOB`, `Transition_matrix`, dự báo SML hay NPL. Các mảng Rủi ro thị trường, Rủi ro hoạt động và Quản lý tài sản bảo đảm cũng khai thác chung được cho báo cáo ngày lẫn chuyên đề sâu.
2. **Chuẩn hóa định nghĩa dữ liệu trên toàn ngân hàng:** Dư nợ, số ngày quá hạn, cơ cấu nợ, hạn mức hay bản tin CIC được định nghĩa một lần và dùng thống nhất giữa báo cáo danh mục với tập mẫu mô hình. Thực tế hiếm khi có bên nào lấy sai; lệch số giữa các khối hầu hết xuất phát từ điều kiện lọc và cách hiểu định nghĩa khác nhau.
3. **Thuận tiện cho quản trị, nâng cấp và mở rộng:** Khi ngân hàng tung sản phẩm mới, bổ sung chỉ tiêu rủi ro môi trường – xã hội hay triển khai thêm mô hình học máy, chỉ cần gắn thêm bảng vào đúng ngăn đã quy hoạch thay vì đập đi làm lại.
4. **Tối ưu nguồn lực cho cả Khối Công nghệ lẫn Khối QTRR:** BI/IT thoát khỏi vòng lặp xử lý các yêu cầu ad-hoc giống nhau (chỉ đổi người nhận hoặc đổi ngày chốt) và giảm rủi ro hiểu sai nghiệp vụ phức tạp. Nhân sự Khối QTRR bớt cảnh chờ dữ liệu, dò nối bảng để dồn sức vào phân tích rủi ro và thiết kế biến có giá trị thực tiễn cao.

## 2. Tổng quan các bảng: tách bạch DIM và FCT

Để cả người làm kỹ thuật lẫn người làm nghiệp vụ nhìn vào kho là biết ngay cần tìm trường nào ở đâu, toàn bộ bảng trong Risk Datamart được chia thành hai lớp:

| Lớp bảng | Bản chất dữ liệu | Ví dụ trường điển hình | Cách tôi dùng khi xây mô hình ở Line 1 |
|---|---|---|---|
| **DIM** | Dữ liệu ít thay đổi, mô tả thuộc tính định danh và danh mục tham chiếu | Tên, năm sinh, ngày mở CIF, ngày mở tài khoản, chi nhánh, mã sản phẩm | Lấy thuộc tính nền tại thời điểm quan sát; luôn kiểm tra lịch sử thay đổi để tránh lấy nhầm thông tin cập nhật về sau |
| **FCT** | Dữ liệu thay đổi liên tục theo ngày, kỳ sao kê hoặc từng giao dịch | Dư nợ, số ngày quá hạn, giao dịch tiền đến và tiền đi, biến động hạn mức | Tổng hợp thành biến xu hướng 3–6–12 tháng cho B-Score, EWS và dựng nhãn vỡ nợ trong cửa sổ kết quả |

Cách tách DIM – FCT nghe rất cơ bản, nhưng khi vận hành thật ở ngân hàng lại cực kỳ đáng giá: kho dữ liệu không bị phình to vì lưu lặp lại mãi những thuộc tính ít đổi, trong khi dữ liệu biến động vẫn được nối tiếp đầy đủ theo thời gian mà không bị ghi đè mất dấu.

## 3. Quy trình xây dựng Risk Datamart

| Bước | Nội dung thực hiện |
|---|---|
| 0 | Phân tích và thiết kế khung tổng thể của hệ thống |
| 1 | Thu thập yêu cầu bổ sung (bảng và trường dữ liệu) từ các đơn vị nghiệp vụ |
| 2 | Ánh xạ (mapping) dữ liệu từ các hệ thống nguồn sang Risk Datamart |
| 3 | Kiểm thử hệ thống tại Khối Công nghệ |
| 4 | Kiểm thử chấp nhận người dùng (UAT) cùng các đơn vị rủi ro |
| 5 | Nghiệm thu và đưa vào vận hành chính thức |
| 6 | Khi phát sinh bảng mới hoặc yêu cầu chỉnh sửa, lặp lại từ Bước 2 đến Bước 5 cho riêng phạm vi thay đổi |

## 4. Cấu trúc 30 nhóm bảng phổ biến trong Risk Datamart

Khung dữ liệu cần phủ đủ các mảng lõi: thông tin khách hàng, tín dụng (khoản vay, bảo lãnh, L/C, trái phiếu), CIC, xếp hạng tín dụng, tài trợ thương mại (chuyển tiền quốc tế, FX) và hành vi giao dịch:

| STT | Nhóm bảng | Ý nghĩa | Tần suất thu thập |
|---|---|---|---|
| 1 | Thông tin khách hàng | Thông tin định danh và thuộc tính cơ bản của khách hàng | Hàng ngày / tháng |
| 2 | Thông tin khách hàng đặc biệt | Danh sách và đặc điểm các nhóm khách hàng đặc biệt | Khi phát sinh |
| 3 | Thông tin khách hàng liên quan | Mối quan hệ liên kết giữa các khách hàng và nhóm liên quan | Hàng ngày / tháng |
| 4 | Thông tin đơn xin cấp tín dụng | Hồ sơ đề nghị và kết quả phê duyệt các khoản cấp tín dụng | Hàng ngày / tháng |
| 5 | Thông tin khoản vay | Chi tiết hợp đồng, dư nợ, kỳ hạn và lịch trả nợ | Hàng ngày / tháng |
| 6 | Thông tin cơ cấu nợ | Các khoản vay phát sinh cơ cấu lại thời hạn trả nợ | Hàng ngày / tháng |
| 7 | Thông tin tài sản bảo đảm | Loại tài sản, định giá và liên kết với khoản cấp tín dụng | Hàng ngày / tháng |
| 8 | Thông tin cấu trúc hạn mức tín dụng | Sơ đồ phân tầng hạn mức cha – con của khách hàng | Hàng ngày / tháng |
| 9 | Thông tin chung CIC | Dữ liệu tín dụng của khách hàng tại các TCTD khác từ CIC | Hàng ngày / tháng |
| 10 | Thông tin xếp hạng tín dụng | Điểm số, hạng rủi ro, phiên bản mô hình và lịch sử xếp hạng | Hàng ngày / tháng |
| 11 | Thông tin thẻ tín dụng (credit) | Hạn mức, sao kê và giao dịch thẻ tín dụng | Hàng ngày / tháng |
| 12 | Thông tin thẻ ghi nợ (debit) | Giao dịch thanh toán và rút tiền qua thẻ ghi nợ | Hàng ngày / tháng |
| 13 | Thông tin tài khoản thanh toán | Số dư và biến động dòng tiền trên tài khoản thanh toán | Hàng ngày / tháng |
| 14 | Thông tin thu phí từ tài khoản thanh toán | Các khoản phí dịch vụ phát sinh từ tiền gửi thanh toán | Hàng ngày / tháng |
| 15 | Thông tin tiền gửi có kỳ hạn | Số dư, kỳ hạn và trạng thái các sổ/hợp đồng tiền gửi | Hàng ngày / tháng |
| 16 | Thông tin giao dịch ngân hàng số | Giao dịch web/app, tần suất đăng nhập và hành vi kênh số cho KHCN/SME | Hàng ngày / tháng |
| 17 | Thông tin SMS | Nhật ký tin nhắn biến động số dư và nhắc nợ | Hàng ngày / tháng |
| 18 | Thông tin giao dịch FX | Giao dịch mua bán ngoại hối của khách hàng | Hàng ngày / tháng |
| 19 | Thông tin chuyển tiền quốc tế | Luồng thanh toán và chuyển tiền quốc tế | Hàng ngày / tháng |
| 20 | Thông tin cuộc gọi Contact Center | Chi tiết các cuộc gọi đến và đi qua tổng đài | Hàng ngày / tháng |
| 21 | Thông tin chi nhánh | Danh mục đơn vị kinh doanh và chi nhánh quản lý | Hàng ngày / tháng |
| 22 | Thông tin nhân sự | Nhân sự tham gia quy trình tín dụng và phê duyệt | Hàng ngày / tháng |
| 23 | Thông tin thấu chi | Hạn mức, dư nợ và biến động các khoản thấu chi | Hàng ngày / tháng |
| 24 | Thông tin chuyển nhượng GTCG | Giao dịch chuyển nhượng giấy tờ có giá | Hàng ngày / tháng |
| 25 | Thông tin giao dịch Money Market | Giao dịch thị trường tiền tệ phục vụ theo dõi rủi ro đối tác | Hàng ngày / tháng |
| 26 | Thông tin giao dịch trái phiếu | Danh mục đầu tư và nghĩa vụ trái phiếu liên quan | Hàng ngày / tháng |
| 27 | Thông tin hạn mức | Hạn mức được cấp, đã sử dụng và phần còn khả dụng | Hàng ngày / tháng |
| 28 | Thông tin LOS | Luồng phê duyệt, dữ liệu thẩm định và quyết định cuối cùng | Hàng ngày / tháng |
| 29 | Thông tin RR môi trường – xã hội | Phân loại và theo dõi rủi ro môi trường – xã hội theo danh mục | Hàng ngày / tháng |
| 30 | Thông tin sản phẩm | Danh mục mã sản phẩm, gói vay và tham số qua các thời kỳ | Hàng ngày / tháng |

Theo kinh nghiệm của tôi, ba nhóm dễ gây nhầm lẫn nhất khi nối bảng là CIC, tài sản bảo đảm và khách hàng liên quan, vì đây là nơi dày đặc quan hệ 1 – n (một tài sản bảo đảm cho nhiều khoản vay hoặc ngược lại) và quan hệ n – n (một khách hàng có nhiều bản tin CIC và nhiều khoản vay ở nhiều TCTD khác nhau).

## 5. Bài học lớn nhất ngoài kỹ thuật: Chuyển đổi từ nhận thức đến hành động

**Risk Datamart** là bệ phóng cho quản trị rủi ro hiện đại và là mảnh ghép cốt lõi để đáp ứng yêu cầu dữ liệu theo **Thông tư 83/2025/TT-NHNN**. Hạ tầng công nghệ hiện đại cũng mở ra cơ hội để đội ngũ rủi ro nâng tầm kỹ năng: hiểu sâu kiến trúc dữ liệu và chủ động khai thác bằng **SQL**, **Oracle** hay **Tableau** thay vì phụ thuộc vào các tệp Excel xuất sẵn.

Hành trình chuyển đổi từ *"thủ công"* sang *"làm chủ dữ liệu"* chưa bao giờ dễ dàng với số đông, nhưng đây chính là bước đệm cần thiết để mỗi cá nhân gia tăng giá trị nghề nghiệp trong giai đoạn mới.

Nhìn lại chặng đường đã qua, bài học tâm đắc nhất của tôi lại không nằm ở những dòng code hay kiến trúc bảng, mà ở **sự kết nối con người**.

> **L1 · Thực thi:** Để dự án đi nhanh và bền vững, điều tiên quyết là khơi thông tư tưởng và tạo được sự đồng thuận thực chất từ Ban lãnh đạo đến các trưởng nhóm trong Khối trước khi bấm nút triển khai.
{: .callout .l1}

Khi tất cả cùng chung một bức tranh mục tiêu và được hỗ trợ đào tạo bài bản để làm chủ công cụ, mọi rào cản tâm lý sẽ dần được tháo gỡ. Một kho dữ liệu được xây dựng tâm huyết và chuẩn xác luôn có sức sống riêng — càng đi vào vận hành, giá trị thực tiễn càng lan tỏa, giúp những người biết nắm bắt công nghệ gặt hái được nhiều thành quả xứng đáng.

