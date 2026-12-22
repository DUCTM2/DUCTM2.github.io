---
layout: post
title: "Phân khúc khách hàng cá nhân (KHCN Segmentation) trong phát triển Mô hình Thẻ điểm"
date: 2026-12-22 09:00:00 +0700
permalink: /bai-viet/Phan-khuc-khach-hang-ca-nhan-khcn-segmentation/
description: "Phương pháp phân khúc danh mục tín dụng KHCN (Segmentation) kết hợp kinh nghiệm nghiệp vụ và thuật toán cây quyết định CHAID/CART, cùng 3 nguyên tắc cân bằng độ chính xác thống kê, tính khả thi vận hành và tuân thủ Thông tư 83/2025/TT-NHNN, chuẩn mực SR 26-2."
categories: [Credit Risk, Model Methodology]
lines: [1, 2, 3]
series: "Line1-build"
series_order: 7
topic: scorecard
stage: Phát triển
tags: [Segmentation, CHAID, CART, Thick-file, Thin-file, ETB, NTB, KHCN, TT 83/2025, SR 26-2]
---

Trong quy trình xây dựng mô hình thẻ điểm tín dụng KHCN *(tương ứng với Bước 1 trong quy trình 12 bước tại Bài 04)*, **phân khúc (Segmentation)** là bước định hình phạm vi mô hình hóa nhằm chia tách danh mục tín dụng tổng thể thành các tổng thể con (*sub-populations*) có đặc điểm rủi ro đồng nhất. Mục tiêu cốt lõi của phân khúc là tối ưu hóa năng lực phân biệt rủi ro của hệ thống mô hình: việc áp dụng các thẻ điểm chuyên biệt cho từng tổng thể con sẽ mang lại hiệu quả dự báo vượt trội so với việc sử dụng một mô hình duy nhất cho toàn bộ danh mục.
{: style="margin-top: 0;"}

Về mặt thống kê và hành vi tín dụng, các nhóm khách hàng khác nhau thường tồn tại những mối quan hệ khác biệt (thậm chí trái chiều) giữa các đặc trưng đầu vào (biến độc lập) với xác suất vỡ nợ (biến phụ thuộc). Do đó, một mô hình dùng chung cho toàn bộ tổng thể sẽ làm triệt tiêu hoặc làm mờ tác động của các biến dự báo quan trọng tại từng nhóm đặc thù. Thông qua nhận diện đúng các phân khúc, ngân hàng có thể lựa chọn bộ biến đặc trưng và trọng số rủi ro tối ưu nhất cho từng nhóm đối tượng.

![Quy trình phân khúc khách hàng KHCN (Segmentation)]({{ '/assets/img/quy-trinh-phan-khuc-khach-hang-khcn.png' | relative_url }})
*Hình 1: Quy trình phân khúc khách hàng KHCN (Segmentation) theo Thông tư 83/2025/TT-NHNN và chuẩn mực SR 26-2.*

## 1. Các phương pháp tiếp cận phân khúc
{: style="margin-top: 1.25rem;"}

Theo thông lệ quản trị rủi ro hiện đại và trụ cột **Tính vững chắc về mặt khái niệm (Conceptual Soundness)** của **SR 26-2**, việc thiết kế cấu trúc phân khúc thường được triển khai dựa trên sự kết hợp của hai phương pháp tiếp cận chính:

* **Phương pháp 1 – Phân khúc theo nghiệp vụ và kinh nghiệm ngành (Business / Heuristic Segmentation):** Dựa trên đặc thù sản phẩm tín dụng, kênh bán hàng, nguồn dữ liệu sẵn có và thông lệ thị trường. Trong thực tiễn ngân hàng hiện nay, các tiêu chí phân khúc nghiệp vụ phổ biến cho danh mục KHCN bao gồm:
  * **Theo đặc thù sản phẩm:** Tách riêng thẻ tín dụng (*Credit Card*), vay tiêu dùng tín chấp (*Unsecured Personal Loan*), vay mua nhà/thế chấp bất động sản (*Mortgage*) và vay mua ô tô (*Auto Loan*) do cơ chế trả nợ, mức độ rủi ro và vai trò tài sản bảo đảm hoàn toàn khác nhau.
  * **Theo độ dày lịch sử tín dụng (Data Availability):** Phân tách nhóm khách hàng có lịch sử tín dụng đầy đủ tại CIC/PCB và nội bộ (*Thick-file*) với nhóm khách hàng mới hoặc mỏng lịch sử tín dụng (*Thin-file / New-to-Credit*), từ đó cho phép tận dụng dữ liệu thay thế (*Alternative Data* như dữ liệu viễn thông, giao dịch thương mại điện tử, hóa đơn tiện ích) cho nhóm *Thin-file*.
  * **Theo mối quan hệ với ngân hàng:** Tách biệt khách hàng hiện hữu đã có lịch sử giao dịch tài khoản thanh toán/tiền gửi (*Existing-to-Bank – ETB*) và khách hàng hoàn toàn mới (*New-to-Bank – NTB*).
* **Phương pháp 2 – Phân khúc bằng kỹ thuật thống kê và học máy (Statistical Segmentation):** Sử dụng các thuật toán phân chia đệ quy như cây quyết định **CHAID** (*Chi-squared Automatic Interaction Detection*) hoặc **CART** để tự động tìm kiếm các điểm cắt biến số tạo ra sự khác biệt lớn nhất về tỷ lệ vỡ nợ (*Bad Rate*) hoặc cấu trúc tương quan biến giữa các nhóm con.

### Bảng so sánh hai phương pháp phân khúc trong thực tế

| Tiêu chí so sánh | Phân khúc Nghiệp vụ (Heuristic) | Phân khúc Thống kê (CHAID / CART) |
| :--- | :--- | :--- |
| **Cơ sở phân tách** | Đặc thù sản phẩm, độ dày dữ liệu (*Thick/Thin-file*), quan hệ ngân hàng (*ETB/NTB*). | Kiểm định thống kê (Chi-square, Gini impurity) tìm điểm cắt khác biệt *Bad Rate*. |
| **Ưu điểm chính** | Dễ giải trình với Ban Lãnh đạo, khớp trực tiếp với quy trình phê duyệt trên LOS. | Phát hiện được các nhóm rủi ro ẩn mà kinh nghiệm chủ quan dễ bỏ sót. |
| **Hạn chế cần lưu ý** | Có thể bỏ qua tương tác đa biến phức tạp giữa các đặc trưng khách hàng. | Dễ tạo ra quá nhiều nhánh nhỏ (*Over-splitting*), thiếu ý nghĩa kinh tế nếu không kiểm soát độ sâu cây. |

## 2. Nguyên tắc cân bằng giữa độ chính xác thống kê và định hướng kinh doanh

Việc lựa chọn phương án phân khúc tối ưu không chỉ dừng lại ở các chỉ số thống kê thuần túy mà phải gắn liền với tầm nhìn chiến lược và khả năng vận hành thực tế của ngân hàng:

1. **Phù hợp với chiến lược tín dụng và thị trường mục tiêu:** Mô hình thẻ điểm được xây dựng để phục vụ hoạt động cấp tín dụng trong tương lai. Do đó, cấu trúc phân khúc phải bám sát định hướng mở rộng thị phần, khẩu vị rủi ro từng thời kỳ và cơ cấu danh mục mục tiêu của ngân hàng, đảm bảo tối đa hóa giá trị kinh doanh.
2. **Đảm bảo quy mô mẫu và tính khả thi vận hành:** Chia quá nhiều phân khúc nhỏ sẽ làm phân tán dữ liệu, khiến số lượng mẫu xấu (*Bad count*) tại từng phân khúc không đủ ngưỡng tin cậy thống kê (tối thiểu **200 – 300 mẫu xấu** mỗi phân khúc như đã phân tích ở *Bài 06*), đồng thời làm gia tăng chi phí triển khai trên hệ thống LOS/Decision Engine cũng như gánh nặng giám sát, kiểm định định kỳ hằng năm theo **Khoản 2c, Điều 27 Thông tư số 83/2025/TT-NHNN**.
3. **Tuân thủ quy định về công bằng và lưu trữ hồ sơ giải trình:** Mọi tiêu chí dùng để phân chia phân khúc không được vi phạm các nguyên tắc chống phân biệt đối xử, đồng thời cơ sở lựa chọn (kết quả chạy cây quyết định, phân tích tỷ lệ nợ xấu theo phân khúc và biên bản thống nhất của hội đồng chuyên môn) phải được lập thành văn bản và lưu trữ đầy đủ phục vụ công tác kiểm toán và thanh tra giám sát theo **Khoản 2d, Điều 27 Thông tư số 83/2025/TT-NHNN**.

Sau quá trình phân tích dữ liệu, thảo luận kỹ lưỡng giữa đội ngũ xây dựng mô hình với các đơn vị nghiệp vụ và nhận được sự phê duyệt chính thức từ Ban lãnh đạo/Hội đồng Rủi ro của ngân hàng, các mô hình thẻ điểm chuyên biệt sẽ được triển khai xây dựng tương ứng theo từng phân khúc đã chốt.

> **L1 · Kinh nghiệm thực chiến tại Tuyến 1:** Trong thực tế triển khai cho danh mục KHCN, ngân hàng thường áp dụng mô hình **phân khúc lai (Hybrid Segmentation)**: dùng phân khúc nghiệp vụ ở tầng 1 (tách theo sản phẩm: Thẻ tín dụng / Tín chấp / Thế chấp) và dùng thuật toán *CHAID* ở tầng 2 để kiểm tra xem có cần tách riêng nhóm *ETB* và *NTB* hay không. Cách làm này vừa đảm bảo số lượng mẫu xấu (*Bad count*) đủ dày cho từng thẻ điểm, vừa giúp đội ngũ IT cấu hình luồng định tuyến (*Routing Rules*) trên *Decision Engine* gọn gàng, ít lỗi.
{: .callout .l1}

> **L2 & L3 · Góc nhìn Kiểm định độc lập & Kiểm toán nội bộ:**
> * **Đối với Tuyến phòng thủ thứ hai (Model Validation):** Trọng tâm kiểm định là đánh giá tính hợp lý về mặt kinh tế của sơ đồ phân khúc, kiểm tra xem cấu trúc phân khúc có tạo ra hiệu ứng "vách đá" (*Cliff Effect* – điểm số nhảy vọt bất hợp lý khi khách hàng nằm sát ranh giới giữa hai phân khúc) hay không, và xác nhận các biến phân khúc không vi phạm nguyên tắc công bằng tín dụng (*Fair Lending*).
> * **Đối với Tuyến phòng thủ thứ ba (Internal Audit):** Rà soát tính đầy đủ của hồ sơ phê duyệt cấu trúc phân khúc (kết quả chạy cây quyết định CHAID/CART, bảng thống kê *Bad Rate* từng phân khúc và biên bản phê duyệt của Hội đồng Rủi ro theo Khoản 2d, Điều 27 TT 83/2025), đồng thời đối chiếu logic phân luồng thực tế trên hệ thống LOS để đảm bảo không có hồ sơ bị định tuyến sai thẻ điểm.
{: .callout .l2}
