---
layout: post
title: "Cờ chỉ báo khách hàng tốt/xấu cho danh mục KHCN (Good/Bad Flag Definition)"
date: 2026-12-21 09:00:00 +0700
permalink: /bai-viet/Co-chi-bao-khach-hang-tot-xau-danh-muc-khcn/
description: "Phương pháp thiết lập biến mục tiêu (Good/Bad Flag) trong Mô hình Thẻ điểm KHCN: đối chiếu định nghĩa vỡ nợ Basel III và Thông tư 11/2021/TT-NHNN, luận chứng định lượng bằng phân tích chuyển nhóm nợ (Roll-rate Analysis) và cơ chế loại trừ vùng trung tính (Indeterminate Exclusion)."
categories: [Credit Risk, Model Methodology]
lines: [1, 2, 3]
series: "Line1-build"
series_order: 6
topic: scorecard
stage: Phát triển
tags: [Good Bad Flag, Roll-rate Analysis, Indeterminate Exclusion, Early Default, Basel III, TT 11/2021, KHCN, TT 83/2025, SR 26-2]
---

Trong xây dựng mô hình thẻ điểm khởi tạo (*Application Scorecard*) cho danh mục Khách hàng Cá nhân (KHCN), biến phụ thuộc (biến mục tiêu) được thiết kế dưới dạng cờ chỉ báo nhị phân (**Good/Bad Flag**) nhằm phản ánh hành vi trả nợ thực tế của khách hàng trong khung kết quả 12 tháng kể từ thời điểm giải ngân (vỡ nợ – khách hàng xấu hoặc không vỡ nợ – khách hàng tốt). Thay vì đưa ra phán quyết nhị phân trực tiếp, mô hình ước tính điểm số tín dụng và Xác suất Vỡ nợ (PD) dựa trên mối liên hệ thống kê giữa các đặc trưng quan sát tại thời điểm vay vốn với trạng thái vỡ nợ trong quá khứ, từ đó dự báo mức độ rủi ro của các hồ sơ đề nghị cấp tín dụng mới.
{: style="margin-top: 0;"}

![Phân vùng định nghĩa Khách hàng Tốt/Xấu/Trung tính và luận chứng Roll-rate]({{ '/assets/img/co-chi-bao-khach-hang-tot-xau-roll-rate.png' | relative_url }})
*Hình 1: Phân vùng định nghĩa Khách hàng Tốt/Xấu/Trung tính và luận chứng Roll-rate.*

## 1. Định nghĩa vỡ nợ theo chuẩn mực Basel III và quy định của Ngân hàng Nhà nước
{: style="margin-top: 1.25rem;"}

Việc xác lập định nghĩa vỡ nợ làm cơ sở xây dựng mô hình cần tham chiếu đồng thời chuẩn mực giám sát quốc tế và quy định pháp lý hiện hành tại Việt Nam:

* **Theo chuẩn mực Basel III (Khung tính toán rủi ro tín dụng – CRE36.69):** Một khách hàng được xác định là vỡ nợ (*Default*) khi phát sinh một hoặc cả hai sự kiện sau:
  * Ngân hàng đánh giá rằng khách hàng không có khả năng thanh toán đầy đủ nghĩa vụ nợ (*Unlikeliness to Pay – UTP*) mà chưa tính đến khả năng thu hồi từ tài sản bảo đảm (nếu có); hoặc
  * Khách hàng có khoản nợ quá hạn **trên 90 ngày** đối với bất kỳ nghĩa vụ tín dụng trọng yếu nào tại ngân hàng.
* **Theo quy định của Ngân hàng Nhà nước Việt Nam:** Căn cứ Khoản 8, Điều 3 **Thông tư số 11/2021/TT-NHNN** *(ban hành ngày 30/07/2021, có hiệu lực từ ngày 01/10/2021 thay thế Thông tư 02/2013/TT-NHNN)*, *"Nợ xấu (NPL) là nợ thuộc nhóm 3, 4 và 5"*, tương ứng với các khoản nợ quá hạn từ **91 ngày trở lên** hoặc các khoản nợ cơ cấu lại thời hạn trả nợ, miễn giảm lãi theo quy định phân loại nợ.

## 2. Luận chứng định lượng lựa chọn định nghĩa khách hàng xấu (Phân tích Roll-rate)

Để đảm bảo độ tin cậy thống kê và sức mạnh phân biệt của mô hình theo trụ cột **Tính vững chắc về mặt khái niệm (Conceptual Soundness)** của **SR 26-2**, mỗi mô hình thẻ điểm tiêu chuẩn thường đòi hỏi quy mô tối thiểu khoảng **2.000 – 3.000 quan sát** *(theo một số tài liệu quốc tế, mẫu lý tưởng nhất khoảng 4.000 – 5.000 quan sát)*, trong đó có ít nhất **200 – 300 mẫu xấu**.

Trong tình huống số lượng mẫu xấu ít hơn tiêu chuẩn, thông lệ ngành cho phép sử dụng **định nghĩa vỡ nợ sớm (Early Default Definition)** chặt hơn nhằm gia tăng kích thước mẫu xấu phục vụ riêng cho mục đích huấn luyện mô hình. Việc điều chỉnh này hoàn toàn độc lập và không làm thay đổi quy trình phân loại nhóm nợ hạch toán hay nghĩa vụ báo cáo giám sát của ngân hàng theo Thông tư 11/2021/TT-NHNN. Cơ sở lựa chọn định nghĩa khách hàng xấu được đánh giá dựa trên bốn yếu tố cốt lõi:

* Phân tích ma trận chuyển dịch nhóm nợ (*Roll-rate Analysis*) trên dữ liệu lịch sử nội bộ của ngân hàng (kết quả giả định tại **Bảng 1** bên dưới);
* Khẩu vị rủi ro tín dụng từng thời kỳ;
* Chiến lược phát triển danh mục tín dụng bán lẻ;
* Thông lệ quản trị rủi ro mô hình và các quy định pháp lý có liên quan.

### Bảng 1: Tỷ lệ chuyển nhóm nợ theo các phân khúc KHCN *(dữ liệu giả định)*

| Ngưỡng định nghĩa & Phân khúc | Số lượng khách hàng xấu | Tỷ lệ chuyển nhóm nợ trong vòng 06 tháng tiếp theo | Tỷ lệ chuyển nhóm nợ trong vòng 12 tháng tiếp theo |
| :--- | :---: | :---: | :---: |
| **Định nghĩa khách hàng xấu > 90 ngày** | | | |
| • Thẻ tín dụng | 300 | 100% | 97% |
| • Vay thế chấp | 300 | 100% | 100% |
| • Vay tín chấp | 300 | 100% | 100% |
| **Định nghĩa khách hàng xấu > 75 ngày** | | | |
| • Thẻ tín dụng | 400 | 96% | 94% |
| • Vay thế chấp | 320 | 85% | 86% |
| • Vay tín chấp | 350 | 91% | 93% |
| **Định nghĩa khách hàng xấu > 60 ngày *(Ngưỡng tối ưu)*** | | | |
| • Thẻ tín dụng | **500** | **93%** | **91%** |
| • Vay thế chấp | **370** | **74%** | **75%** |
| • Vay tín chấp | **420** | **75%** | **79%** |
| **Định nghĩa khách hàng xấu > 45 ngày** | | | |
| • Thẻ tín dụng | 600 | 82% | 81% |
| • Vay thế chấp | 400 | 64% | 66% |
| • Vay tín chấp | 450 | 51% | 59% |
| **Định nghĩa khách hàng xấu > 30 ngày** | | | |
| • Thẻ tín dụng | 700 | 65% | 70% |
| • Vay thế chấp | 450 | 50% | 52% |
| • Vay tín chấp | 500 | 30% | 36% |

Từ kết quả định lượng tại **Bảng 1**, có thể rút ra các nhận định then chốt để xác định ngưỡng vỡ nợ tối ưu:

* **Rủi ro nhiễu nếu chọn ngưỡng quá thấp (> 30 hoặc > 45 ngày):** Dù số lượng mẫu xấu tăng lên đáng kể (400 – 700 mẫu) nhưng tỷ lệ khách hàng thực sự trượt sang nợ xấu (> 90 ngày) lại giảm mạnh (chỉ đạt **30% – 70%** ở ngưỡng > 30 ngày và **51% – 82%** ở ngưỡng > 45 ngày), gây nhiễu dữ liệu huấn luyện do gộp nhầm nhiều trường hợp chỉ trễ hạn tạm thời.
* **Tính tối ưu tại ngưỡng quá hạn > 60 ngày (60+ DPD):** Trong vòng 12 tháng kể từ ngày giải ngân, số lượng mẫu xấu được mở rộng lên mức an toàn cho thống kê (**500 mẫu** với Thẻ tín dụng, **370 mẫu** với Vay thế chấp và **420 mẫu** với Vay tín chấp), đồng thời tỷ lệ chuyển dịch sang nhóm nợ xấu (> 90 ngày) trong 06 đến 12 tháng tiếp theo duy trì ở mức rất cao, đạt từ **74% đến 93%** *(cụ thể: 91%–93% ở Thẻ tín dụng, 74%–75% ở Vay thế chấp và 75%–79% ở Vay tín chấp)*.

## 3. Kết luận thiết lập Cờ chỉ báo khách hàng tốt/xấu

Trên cơ sở luận chứng từ **Bảng 1** và sự phê duyệt của hội đồng chuyên môn ngân hàng, cờ chỉ báo khách hàng tốt/xấu phục vụ xây dựng mô hình KHCN được thiết lập theo phương pháp **loại trừ vùng trung tính (Indeterminate Exclusion)** như sau:

* **Khách hàng tốt (Good – Nhãn 0):** Khách hàng trong suốt 12 tháng kể từ ngày giải ngân chưa từng phát sinh nợ quá hạn trên 10 ngày *(tương ứng luôn duy trì ở Nhóm 1 – Nợ đủ tiêu chuẩn theo Thông tư 11/2021/TT-NHNN)*.
* **Khách hàng xấu (Bad – Nhãn 1):** Khách hàng trong vòng 12 tháng kể từ ngày giải ngân từng phát sinh nợ quá hạn trên 60 ngày *(hoặc phát sinh các dấu hiệu không có khả năng trả nợ / nợ xấu nhóm 3–5)*.
* **Khách hàng trung tính (Indeterminate – Loại trừ khỏi tập huấn luyện):** Nhóm khách hàng có mức quá hạn tối đa nằm trong khoảng từ **11 đến 60 ngày** trong khung kết quả 12 tháng. Nhóm này được loại bỏ trong giai đoạn ước lượng tham số để tăng độ tách biệt giữa hai nhóm Tốt/Xấu, nhưng vẫn được đưa trở lại đầy đủ khi hiệu chỉnh xác suất vỡ nợ (*PD Calibration*) và đánh giá tổng thể danh mục nhằm đảm bảo tính khách quan và đáp ứng đầy đủ hồ sơ giải trình theo **Khoản 2d, Điều 27 Thông tư số 83/2025/TT-NHNN**.

> **L1 · Lưu ý kỹ thuật khi xử lý dữ liệu:** Khi xây dựng cờ *Good/Bad Flag* trên *Risk Datamart*, Tuyến 1 cần ghi nhận **Số ngày quá hạn tối đa (Max DPD)** tại bất kỳ thời điểm nào trong suốt 12 tháng của Khung kết quả *(Worst-ever status)* thay vì chỉ kiểm tra trạng thái quá hạn tại ngày cuối cùng của tháng thứ 12 (*Point-in-time status*). Cách đo lường này ngăn ngừa việc phân loại nhầm các khách hàng từng quá hạn > 60 ngày ở tháng thứ 7–8 nhưng sau đó tất toán hoặc trả bớt nợ về dưới 10 ngày ở tháng thứ 12.
{: .callout .l1}

> **L2 & L3 · Góc nhìn Kiểm định độc lập & Kiểm toán nội bộ:**
> * **Đối với Tuyến phòng thủ thứ hai (Model Validation):** Trọng tâm kiểm định là rà soát bằng chứng định lượng từ ma trận *Roll-rate* để xác nhận ngưỡng vỡ nợ sớm (ví dụ: 60+ DPD) có tỷ lệ trượt nhóm nợ xấu đủ cao và ổn định qua các thời kỳ hay không; đồng thời kiểm tra nghiêm ngặt bước **Hiệu chỉnh PD (Calibration)** để chắc chắn rằng nhóm khách hàng *Trung tính (11–60 DPD)* đã được đưa trở lại mẫu số khi tính toán tỷ lệ vỡ nợ thực tế của toàn danh mục.
> * **Đối với Tuyến phòng thủ thứ ba (Internal Audit):** Đối chiếu sự nhất quán giữa định nghĩa vỡ nợ dùng cho mô hình (*60+ DPD*) và hệ thống phân loại nợ kế toán (*> 90 DPD* theo Thông tư 11/2021/TT-NHNN), đảm bảo không có sự nhầm lẫn khi áp dụng kết quả mô hình vào quy trình trích lập dự phòng rủi ro tín dụng hay báo cáo giám sát gửi Ngân hàng Nhà nước.
{: .callout .l2}
