---
layout: post
title: "Khung quan sát và Khung kết quả cho Mô hình KHCN (Observation & Performance Windows)"
date: 2026-12-20 09:00:00 +0700
permalink: /bai-viet/Khung-quan-sat-va-khung-ket-qua-khcn/
description: "Nguyên tắc thiết kế trục thời gian lấy mẫu chuẩn xác cho Mô hình Thẻ điểm KHCN: Khung quan sát (Observation Window), Khung kết quả (Performance Window), tập kiểm thử OOT và phương pháp phân tích độ chín (Vintage Analysis) theo Thông tư 83/2025/TT-NHNN và chuẩn mực SR 26-2."
categories: [Credit Risk, Model Methodology]
lines: [1, 2, 3]
series: "Line1-build"
series_order: 5
topic: scorecard
stage: Phát triển
tags: [Observation Window, Performance Window, Vintage Analysis, MOB, OOT, Point-in-Time, Data Leakage, KHCN, TT 83/2025, SR 26-2]
---

Trong xây dựng mô hình thẻ điểm tín dụng KHCN, việc thiết lập trục thời gian lấy mẫu chuẩn xác là điều kiện tiên quyết để đảm bảo tính khách quan và năng lực dự báo của mô hình. Hai khoảng thời gian cốt lõi cần xác định bao gồm **Khung quan sát (Observation Window)** và **Khung kết quả (Performance Window)**, được minh họa tại **Hình 1**.
{: style="margin-top: 0;"}

Việc thiết kế, chứng minh cơ sở lựa chọn và lưu trữ đầy đủ cơ sở dữ liệu lịch sử cho hai khung thời gian này là yêu cầu bắt buộc nhằm đáp ứng quy định về quản lý rủi ro mô hình, quản lý rủi ro dữ liệu và tính toàn vẹn của hệ thống thông tin quản lý theo **Thông tư số 83/2025/TT-NHNN** *(hiệu lực từ 01/07/2026)*. Dưới góc độ đối chiếu chuẩn mực giám sát quốc tế, việc lượng hóa độ dài khung kết quả bằng bằng chứng thực nghiệm cũng là trọng tâm đánh giá của trụ cột **Tính vững chắc về mặt khái niệm (Conceptual Soundness)** theo hướng dẫn **SR 26-2** *(ban hành tháng 04/2026 thay thế SR 11-7)*.

![Cấu trúc trục thời gian Khung quan sát, Khung kết quả và Tập kiểm thử OOT]({{ '/assets/img/khung-quan-sat-va-khung-ket-qua-khcn.png' | relative_url }})
*Hình 1: Cấu trúc trục thời gian Khung quan sát, Khung kết quả và Tập kiểm thử OOT.*

## 1. Khung quan sát (Observation Window)
{: style="margin-top: 1.25rem;"}

* **Bản chất:** Là khoảng thời gian lấy mẫu các hồ sơ đăng ký vay vốn (đối với thẻ điểm khởi tạo – *Application Scorecard*) hoặc các điểm chốt quan sát khách hàng hiện hữu (đối với thẻ điểm hành vi – *Behavioral Scorecard*).
* **Khía cạnh mô hình hóa:** Đây là giai đoạn trích xuất các biến độc lập (*Independent Variables / Features*) — bao gồm thông tin nhân khẩu học, năng lực tài chính, lịch sử giao dịch nội bộ, dữ liệu tín dụng từ CIC/PCB và dữ liệu thay thế. Toàn bộ dữ liệu này phải được ghi nhận tại đúng thời điểm trước khi phát sinh quyết định cấp tín dụng (*Point-in-Time*), tuyệt đối không sử dụng thông tin phát sinh sau điểm quan sát để tránh hiện tượng rò rỉ dữ liệu tương lai (*Data Leakage*).
* **Nguyên tắc thiết lập:**
  * **Độ dài tối thiểu:** Thường kéo dài ít nhất **12 tháng** (hoặc bao phủ trọn vẹn một chu kỳ mùa vụ kinh doanh) để đảm bảo tính đại diện và hạn chế sai lệch do yếu tố thời vụ.
  * **Tính cập nhật:** Dữ liệu cần càng gần thời điểm hiện tại càng tốt nhằm phản ánh sát hành vi tiêu dùng, khẩu vị rủi ro và cấu trúc danh mục mới nhất của ngân hàng.

## 2. Khung kết quả (Performance Window / Outcome Window)

* **Bản chất:** Là khoảng thời gian theo dõi diễn biến trả nợ của các quan sát đã lấy mẫu kể từ điểm chốt quan sát cho đến thời điểm đánh giá kết quả cuối cùng.
* **Khía cạnh mô hình hóa:** Đây là giai đoạn xác định biến phụ thuộc (*Dependent Variable / Target*) — tức nhãn phân loại khách hàng Tốt / Xấu (*Good / Bad Flag*) dựa trên định nghĩa vỡ nợ của ngân hàng (ví dụ: quá hạn từ 90 ngày trở lên hoặc chuyển nhóm nợ xấu theo quy định).
* **Nguyên tắc thiết lập:**
  * **Tính ổn định vĩ mô và phân tách kiểm thử:** Khung kết quả cần hạn chế các giai đoạn biến động vĩ mô bất thường hoặc chính sách cơ cấu nợ đặc thù làm méo mó tỷ lệ nợ xấu thực chất. Đồng thời, theo thông lệ kiểm định mô hình hiện đại (Thông tư 83/2025/TT-NHNN và SR 26-2), ngân hàng thường tách một phần giai đoạn cuối của khung thời gian này làm tập **Kiểm thử ngoài khung thời gian (Out-of-Time – OOT)** để đánh giá sức chống chịu của mô hình trước khi đưa vào vận hành.
  * **Đảm bảo độ chín của danh mục (Seasoning / Maturity):** Khoảng thời gian theo dõi phải đủ dài để các khoản vay bộc lộ rõ bản chất rủi ro, đảm bảo điều kiện bắt buộc:
    $$\text{Ngày cuối cùng của khung quan sát} + \text{Độ dài khung kết quả} \le \text{Ngày chốt dữ liệu mới nhất}$$
    Độ dài chính xác được xác định định lượng thông qua Phương pháp luận phân tích “độ chín” dưới đây.

## 3. Phương pháp luận phân tích “độ chín” (Vintage / Seasoning Analysis)

Để xác định độ dài tối ưu cho Khung kết quả một cách khách quan thay vì chọn cảm tính, ngân hàng thực hiện phân tích hành vi trả nợ và quá hạn của toàn bộ danh mục KHCN theo từng lứa giải ngân (*Vintage Analysis*), biểu diễn qua đường cong tỷ lệ vỡ nợ lũy kế theo thời gian (theo tháng hoặc theo quý).

* **Cách thức đo lường:** Tỷ lệ vỡ nợ tại mỗi mốc thời gian được tính bằng tỷ lệ số lượng khách hàng phát sinh vỡ nợ lũy kế trên tổng số lượng khách hàng giải ngân ban đầu, theo dõi theo **Số tháng trên sổ sách (Months on Book – MOB)** kể từ thời điểm giải ngân.
* **Phân tích thực nghiệm (minh họa qua đường cong tỷ lệ vỡ nợ theo MOB):**
  * Trong giai đoạn đầu sau giải ngân, tỷ lệ vỡ nợ tăng nhanh theo từng tháng (ví dụ: tại mốc **T3** – 3 tháng trên sổ sách, tỷ lệ khách hàng vỡ nợ đạt khoảng **1%**, và tăng vọt lên trên **6%** vào mốc **T10**).
  * Khi số tháng trên sổ sách tiến đến mốc **T12 (12 tháng)**, tốc độ gia tăng tỷ lệ vỡ nợ chậm lại rõ rệt và đường cong bắt đầu đi ngang, tiệm cận trạng thái ổn định quanh mức **6,5%** từ **T12 đến T24**.
* **Kết luận lựa chọn Khung kết quả:** Điểm uốn nơi đường cong tỷ lệ vỡ nợ đạt trạng thái ổn định được gọi là **điểm “độ chín” (Seasoning / Maturity Point)**. Việc chọn Khung kết quả tại mốc đạt độ chín (trong ví dụ này là **12 tháng**) giúp ngân hàng nhận diện đầy đủ phần lớn các trường hợp vỡ nợ thực chất mà không phải kéo dài thời gian chờ đợi quá mức làm giảm tính cập nhật của dữ liệu mô hình.

> **L1 · Ví dụ thiết kế trục thời gian tổng thể (như minh họa tại Hình 1):** Với độ dài khung kết quả **12 tháng** xác định từ phân tích độ chín và ngày chốt dữ liệu mới nhất là **31/12/2026**, đội ngũ phát triển mô hình thiết lập:
> * **Mẫu phát triển mô hình (Train / Validation):** Khung quan sát từ **01/12/2022 – 31/12/2024** (25 tháng) và theo dõi Khung kết quả 12 tháng từ **01/01/2025 – 31/12/2025**.
> * **Mẫu kiểm thử ngoài khung thời gian (OOT Validation):** Khung quan sát từ **01/01/2025 – 31/12/2025** (12 tháng) và theo dõi Khung kết quả 12 tháng đến hết **31/12/2026** để đánh giá độ ổn định (PSI) và sức chống chịu của mô hình.
{: .callout .l1}

> **L2 & L3 · Góc nhìn Kiểm định độc lập & Kiểm toán nội bộ:**
> * **Đối với Tuyến phòng thủ thứ hai (Model Validation):** Trọng tâm kiểm định là rà soát bằng chứng định lượng từ biểu đồ *Vintage Analysis* để xác nhận điểm đạt độ chín (ví dụ: lý do chọn 12 tháng thay vì 6 tháng đối với sản phẩm tín chấp hoặc 18–24 tháng đối với sản phẩm thế chấp dài hạn), đồng thời kiểm tra chéo mã nguồn trích xuất dữ liệu để đảm bảo tuân thủ nghiêm ngặt nguyên tắc *Point-in-Time* (không rò rỉ dữ liệu tương lai).
> * **Đối với Tuyến phòng thủ thứ ba (Internal Audit):** Đối chiếu tính nhất quán giữa hồ sơ phương pháp luận (*Model Documentation* theo Khoản 2d, Điều 27 TT 83/2025) với dữ liệu lưu trữ thực tế trên *Risk Datamart*, kiểm tra việc loại trừ hoặc xử lý các khoản vay được cơ cấu lại thời hạn trả nợ trong suốt *Khung kết quả*.
{: .callout .l2}
