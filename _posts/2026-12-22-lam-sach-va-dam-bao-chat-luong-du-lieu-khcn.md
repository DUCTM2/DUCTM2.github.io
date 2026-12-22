---
layout: post
title: "Làm sạch và đảm bảo chất lượng dữ liệu (Data Cleansing & Quality Assurance) cho Mô hình KHCN"
date: 2026-12-22 13:00:00 +0700
permalink: /bai-viet/Lam-sach-va-dam-bao-chat-luong-du-lieu-khcn/
description: "Quy trình 05 bước làm sạch và kiểm soát chất lượng dữ liệu cho Mô hình Thẻ điểm KHCN (Duplicate, Range, Logical Consistency, Missing Value, Outlier Treatment) cùng yêu cầu lưu vết theo Khoản 2b, 2d Điều 27 Thông tư 83/2025/TT-NHNN và chuẩn mực SR 26-2."
categories: [Credit Risk, Data Quality]
lines: [1, 2, 3]
series: "Line1-build"
series_order: 9
topic: scorecard
stage: Phát triển
tags: [Data Cleansing, Data Quality, Outlier, Missing Value, Winsorization, Data Lineage, KHCN, TT 83/2025, SR 26-2]
---

Sau khi hoàn tất trích xuất dữ liệu thô (*Raw Data*) từ *Risk Datamart* và các hệ thống nguồn theo danh sách yêu cầu dữ liệu đã chốt, bước tiếp theo mang tính quyết định là thực hiện quy trình làm sạch và kiểm soát chất lượng dữ liệu trước khi bước vào giai đoạn biến đổi biến (*Feature Transformation*) và huấn luyện mô hình. Trong khoa học dữ liệu và quản trị rủi ro định lượng, nguyên tắc nền tảng *"Dữ liệu rác đầu vào, kết quả rác đầu ra" (Garbage In, Garbage Out)* khẳng định rằng: một mô hình dù sử dụng thuật toán tiên tiến đến đâu cũng không thể cho ra kết quả dự báo chính xác nếu được xây dựng trên nền tảng dữ liệu sai lệch hoặc thiếu tính toàn vẹn.
{: style="margin-top: 0;"}

Theo khung chuẩn mực quản trị rủi ro mô hình **SR 26-2** (trụ cột **Tính vững chắc về mặt khái niệm** – *Conceptual Soundness*) và yêu cầu bắt buộc về dữ liệu tại **Khoản 2b, Điều 27 Thông tư số 83/2025/TT-NHNN**, dữ liệu dùng để xây dựng và kiểm định Hệ thống xếp hạng tín dụng nội bộ phải đảm bảo tính chính xác, đầy đủ, nhất quán theo thời gian và đại diện được cho danh mục tín dụng của ngân hàng. Việc phát hiện sớm và xử lý triệt để các khuyết tật dữ liệu ngay từ giai đoạn đầu không chỉ ngăn ngừa sai lệch trong ước lượng tham số mô hình, mà còn giúp ngân hàng tránh lãng phí nguồn lực phải tái thiết kế lại toàn bộ mô hình ở các giai đoạn sau.

![Quy trình 05 bước làm sạch và kiểm soát chất lượng dữ liệu KHCN]({{ '/assets/img/quy-trinh-5-buoc-lam-sach-du-lieu-khcn.png' | relative_url }})
*Hình 1: Quy trình 05 bước làm sạch và kiểm soát chất lượng dữ liệu theo Thông tư 83/2025/TT-NHNN và SR 26-2.*

## 1. Quy trình 05 bước kiểm tra và làm sạch dữ liệu trọng yếu
{: style="margin-top: 1.25rem;"}

Quy trình làm sạch dữ liệu đòi hỏi sự rà soát tỉ mỉ ở cả cấp độ bản ghi (dòng dữ liệu) lẫn cấp độ thuộc tính (cột biến số). Dựa trên thông lệ ngành và đặc thù dữ liệu ngân hàng, hoạt động làm sạch được chuẩn hóa thành 05 nhóm kiểm tra cốt lõi kèm phương án xử lý và ví dụ minh họa thực tiễn dưới đây:

| STT | Các bước kiểm tra | Nội dung kiểm tra | Phương án làm sạch hiện đại | Ví dụ minh họa thực tiễn |
| :---: | :--- | :--- | :--- | :--- |
| **1** | **Kiểm tra dữ liệu trùng lặp**<br>*(Duplicate Check)* | Kiểm tra các bản ghi bị trùng lặp hoàn toàn hoặc trùng khóa chính (mã khách hàng + kỳ quan sát) do lỗi đồng bộ ETL hoặc nộp nhiều hồ sơ cùng lúc. | • Loại bỏ các bản ghi trùng lặp hoàn toàn.<br>• Với hồ sơ nộp lặp trong thời gian ngắn, giữ lại bản ghi cuối cùng có quyết định phê duyệt chính thức hoặc bản ghi đầu tiên tùy theo định nghĩa mẫu phát triển. | Khách hàng A nộp hồ sơ vay tín chấp ngày 10/03, hệ thống LOS ghi nhận 02 dòng dữ liệu giống hệt nhau do lỗi kết nối API → Giữ lại 01 dòng duy nhất. |
| **2** | **Kiểm tra khoảng giá trị hợp lệ**<br>*(Range / Domain Check)* | Kiểm tra xem giá trị của từng biến (cột) có nằm trong miền giá trị hợp lý về mặt nghiệp vụ và quy định pháp luật hay không. | Thường phát sinh từ lỗi nhập liệu thủ công; chuyển các giá trị bất hợp lý về giá trị thiếu (*Missing/Null*) để xử lý tập trung ở Bước 4, hoặc đối chiếu lại chứng từ gốc để hiệu chỉnh nếu là biến trọng yếu. | Biến *Độ tuổi khách hàng* ghi nhận giá trị 15 tuổi hoặc 185 tuổi; biến *Tỷ lệ sử dụng hạn mức thẻ* ghi nhận giá trị âm (-5%) → Chuyển về Null. |
| **3** | **Kiểm tra tính nhất quán lô-gic**<br>*(Logical Consistency Check)* | Kiểm tra mối quan hệ ràng buộc lô-gic giữa hai hay nhiều trường dữ liệu trên cùng một bản ghi khách hàng. | • Sửa chữa giá trị dựa trên quy tắc nghiệp vụ nếu xác định được trường gốc chính xác.<br>• Loại bỏ bản ghi nếu lỗi xảy ra trên biến đầu vào bắt buộc không thể khôi phục.<br>• Loại bỏ hoàn toàn biến số (cột) nếu tỷ lệ lỗi lô-gic vượt ngưỡng 5%. | Ngày mở thẻ tín dụng sớm hơn Ngày sinh của khách hàng; hoặc khách hàng khai báo *Tình trạng hôn nhân: Độc thân* nhưng *Số người phụ thuộc là vợ/chồng: 1* → Hiệu chỉnh theo hồ sơ định danh gốc hoặc gán Null. |
| **4** | **Kiểm tra và xử lý dữ liệu khuyết thiếu**<br>*(Missing Value Treatment)* | Đánh giá tỷ lệ và cơ chế thiếu dữ liệu (MCAR, MAR, MNAR) trên từng biến số và từng bản ghi quan sát. | • Loại bỏ bản ghi nếu thiếu các trường định danh/bắt buộc (mã sản phẩm, ngày giải ngân, trạng thái vỡ nợ).<br>• Loại bỏ biến số nếu tỷ lệ thiếu vượt ngưỡng 25% – 30% (trừ các biến CIC mang tính chất có/không phát sinh giao dịch).<br>• Gộp giá trị thiếu thành một nhóm riêng (*Missing bin*) khi chia nhóm WoE hoặc ghép vào nhóm có tỷ lệ vỡ nợ (*Bad Rate*) tương đương. | Biến *Tổng dư nợ tại TCTD khác (CIC)* bị thiếu do khách hàng chưa từng vay vốn (*New-to-Credit*) → Không xóa bỏ mà tách thành nhóm riêng "Chưa có lịch sử CIC" vì bản thân trạng thái thiếu này mang thông tin phân biệt rủi ro. |
| **5** | **Kiểm tra và xử lý giá trị ngoại lai**<br>*(Outlier Treatment)* | Phát hiện các giá trị cực đoan nằm cách xa vùng phân phối trung tâm của biến liên tục bằng phương pháp phân vị hoặc khoảng tứ phân vị (IQR). | Áp dụng kỹ thuật chặn ngưỡng trên/dưới (*Winsorization / Capping & Flooring*) tại phân vị 1% và 99% (hoặc 0.5% và 99.5%) thay vì xóa bỏ bản ghi để tránh làm hao hụt mẫu xấu (*Bad count*). | Biến *Số dư tài khoản thanh toán (CASA) bình quân 6 tháng* của đa số khách hàng dao động từ 0 – 500 triệu đồng, nhưng xuất hiện 02 khách hàng có số dư 85 tỷ đồng → Chặn trần tại ngưỡng phân vị 99% (ví dụ 450 triệu đồng) để tránh làm méo tham số hồi quy. |

> **L1 · Kinh nghiệm thực chiến tại Bước 4 & Bước 5:**
> * **Xử lý biến thiếu (Bước 4):** Nên kiểm tra thêm xem tỷ lệ thiếu có khác nhau giữa nhóm *Good* và *Bad* hay không. Nếu chênh lệch rõ rệt, đó là dấu hiệu cơ chế **MNAR** (*Missing Not At Random*), và việc xóa biến hay điền giá trị thay thế đều có thể làm sai lệch kết quả; trong trường hợp này nên giữ *Missing bin* riêng và ghi nhận lý do trong hồ sơ.
> * **Chặn ngoại lai (Bước 5):** Các mốc phân vị **1% và 99%** chỉ được tính toán duy nhất trên **tập Huấn luyện (Train)** rồi áp dụng lại ngưỡng cố định đó cho tập Kiểm thử (*Validation*) và *OOT* nhằm loại trừ hoàn toàn nguy cơ rò rỉ phân phối dữ liệu tương lai (*Data Leakage*).
{: .callout .l1}

## 2. Yêu cầu lưu vết và quản trị thay đổi dữ liệu (Data Lineage & Audit Trail)

Để đáp ứng đầy đủ yêu cầu kiểm định độc lập và thanh tra giám sát theo **Khoản 2d, Điều 27 Thông tư số 83/2025/TT-NHNN** cũng như chuẩn mực **SR 26-2**, toàn bộ quá trình làm sạch dữ liệu không được thực hiện thủ công rời rạc mà phải tuân thủ nghiêm ngặt 03 nguyên tắc quản trị:

* **Tự động hóa và tái lập được (Reproducibility):** Toàn bộ quy tắc làm sạch (ngưỡng chặn ngoại lai, điều kiện lọc lỗi lô-gic, danh sách biến loại bỏ) phải được mã hóa thành kịch bản lập trình chuẩn (SQL/Python/SAS) chạy trên kho dữ liệu *Risk Datamart*, đảm bảo bất kỳ bên kiểm định nội bộ hay độc lập nào cũng có thể chạy lại và thu được kết quả khớp 100%.
* **Đối soát số lượng mẫu sau từng bước (Sample Waterfall Tracking):** Lập bảng theo dõi biến động số lượng bản ghi tốt/xấu (*Good/Bad count*) và tỷ lệ vỡ nợ (*Bad Rate*) trước và sau mỗi bước lọc dữ liệu, đảm bảo việc loại bỏ bản ghi lỗi không làm sai lệch cấu trúc phân phối rủi ro của tổng thể danh mục.
* **Lưu trữ hồ sơ giải trình:** Mọi quyết định loại bỏ biến có tỷ lệ lỗi lô-gic > 5%, tỷ lệ thiếu > 25% hoặc điều chỉnh ngưỡng ngoại lai đều phải được ghi nhận chi tiết trong Báo cáo xây dựng mô hình kèm bằng chứng thống kê minh họa.

> **L2 & L3 · Góc nhìn Kiểm định độc lập & Kiểm toán nội bộ:**
> * **Đối với Tuyến phòng thủ thứ hai (Model Validation):** Kiểm tra lại ngưỡng cắt (5% lỗi lô-gic, 25–30% thiếu dữ liệu, phân vị 1%/99%) có được lựa chọn dựa trên bằng chứng thống kê hay không, đồng thời đánh giá xem việc chặn ngoại lai có làm thay đổi đáng kể cấu trúc rủi ro của biến và kiểm tra tính tái lập 100% của kịch bản mã nguồn làm sạch.
> * **Đối với Tuyến phòng thủ thứ ba (Internal Audit):** Đối chiếu kịch bản làm sạch (SQL/Python) với hồ sơ đã phê duyệt (*Data Lineage & Audit Trail* theo Khoản 2d, Điều 27 TT 83/2025), kiểm tra bảng *Sample Waterfall* có khớp số liệu từng bước, và xác nhận mọi quyết định loại bỏ biến hoặc điều chỉnh ngưỡng đều có biên bản và thẩm quyền phê duyệt rõ ràng.
{: .callout .l2}
