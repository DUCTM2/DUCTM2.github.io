---
layout: post
title: "Hiệu chỉnh xác suất vỡ nợ (PD Calibration) trong mô hình A-score KHCN theo Thông tư 83 và SR 26-2"
date: 2026-12-29 15:45:00 +0700
permalink: /bai-viet/Hieu-chinh-pd-a-score-khcn-thong-tu-83-2025/
description: "Hướng dẫn chi tiết kỹ thuật hiệu chỉnh PD từ thẻ điểm A-score sang xác suất vỡ nợ thực tế toàn danh mục (Prior Correction, Exact Intercept Shift, Platt Scaling), phân biệt Decision PD và Regulatory PD theo Thông tư 83/2025/TT-NHNN và SR 26-2."
categories: [Credit Risk Modelling, Retail Scorecard]
lines: [1, 2, 3]
series: "Xây dựng & Kiểm định Mô hình A-score KHCN"
series_order: 14
topic: calibration
stage: Phát triển
tags: [PD Calibration, A-score, Credit Risk Modelling, Thông tư 83, SR 26-2, Decision PD, IFRS 9]
---
Hiệu chỉnh xác suất vỡ nợ (PD Calibration) là bước ánh xạ điểm số từ thẻ điểm A-score sang một mức xác suất vỡ nợ thực tế trong vòng 12 tháng, đảm bảo phản ánh đúng tỷ lệ vỡ nợ kỳ vọng (Central Tendency) của toàn bộ danh mục khách hàng cá nhân (KHCN) tại ngân hàng.

## 1. Bản chất và thách thức của Hiệu chỉnh PD trong mô hình A-score

Nếu bước chuyển đổi thang điểm (Scorecard Scaling) giúp xếp hạng khách hàng từ rủi ro cao đến thấp (khả năng phân biệt – Discrimination), thì Hiệu chỉnh PD (Calibration) giải quyết bài toán định lượng: một khách hàng đạt $X$ điểm sẽ có xác suất vỡ nợ thực tế là bao nhiêu phần trăm?

Dựa trên phân phối điểm số của nhóm khách hàng Tốt (Good) và Xấu (Bad) trong quá khứ, đường cong hiệu chỉnh biểu diễn mối quan hệ nghịch biến giữa điểm số và tỷ lệ vỡ nợ. Tuy nhiên, khi triển khai thực tế, nhóm xây dựng mô hình (Tuyến 1) thường đối mặt với hai rào cản lớn:

**Thiếu hụt quan sát tại từng điểm số rời rạc.** Dữ liệu lịch sử không đủ dày để tính tỷ lệ vỡ nợ thực nghiệm ($\text{Bad} / \text{Total}$) tại từng mức điểm đơn lẻ một cách có ý nghĩa thống kê.

- *Ví dụ:* Thẻ điểm A-score trải dài từ 300 đến 850 điểm (gồm 551 mức điểm lẻ). Trong dữ liệu lịch sử, ở mức 612 điểm có đúng 2 khách hàng vay và 1 người vỡ nợ $\rightarrow$ tỷ lệ vỡ nợ thực nghiệm là $1/2 = 50\%$. Nhưng ngay sát cạnh đó, ở mức 611 điểm (rủi ro cao hơn 612 điểm về mặt lý thuyết) có 5 khách hàng vay và không ai vỡ nợ $\rightarrow$ tỷ lệ vỡ nợ thực nghiệm là $0/5 = 0\%$. Nếu dùng thẳng tỷ lệ thô này, đường cong rủi ro sẽ "răng cưa" vô lý thay vì giảm dần đều khi điểm số tăng lên.

**Sai lệch tỷ lệ mẫu (Sample Bias).** Quá trình phát triển mô hình thường sử dụng kỹ thuật lấy mẫu phân tầng hoặc lấy mẫu quá mức nhóm vỡ nợ (Oversampling) nhằm tiết kiệm chi phí xử lý dữ liệu và tăng độ hội tụ của thuật toán. Do đó, tỷ lệ vỡ nợ trên mẫu phát triển ($PD_{\text{sample}}$) thường cao hơn nhiều so với tỷ lệ vỡ nợ thực tế của toàn danh mục ($PD_{\text{portfolio}}$).

- *Ví dụ:* Danh mục vay tiêu dùng của ngân hàng có 100.000 khách hàng, trong đó 2.000 người vỡ nợ (tỷ lệ vỡ nợ thực tế là $2\%$). Khi xây dựng mô hình, đội ngũ kỹ thuật lấy toàn bộ 2.000 khách hàng vỡ nợ nhưng chỉ bốc ngẫu nhiên 18.000 khách hàng tốt để ghép thành mẫu 20.000 người. Lúc này, tỷ lệ vỡ nợ trên mẫu phát triển bị đẩy lên thành $2.000 / 20.000 = 10\%$. Nếu không hiệu chỉnh, mô hình sẽ "tưởng nhầm" cứ 10 người đi vay có 1 người bùng nợ, dẫn đến việc từ chối nhầm hàng loạt khách hàng tốt.

## 2. Phương pháp Hiệu chỉnh Logistic (Prior Correction / Intercept Shift)

Để khắc phục sai lệch tỷ lệ mẫu mà vẫn giữ nguyên thứ hạng rủi ro của thẻ điểm, phương pháp kinh điển và phổ biến nhất cho mô hình hồi quy Logistic là **Hiệu chỉnh tiên nghiệm (Prior Correction)** thông qua dịch chuyển hệ số chặn (Intercept Shift).

### Bước 1: Xác định xác suất vỡ nợ trên mẫu phát triển

Từ mô hình Logit đa biến, điểm số thô $\text{Score}_{i}$ (hiểu theo nghĩa log-odds $\ln(\text{Good}/\text{Bad})$) của khách hàng $i$ liên hệ với xác suất vỡ nợ trên mẫu phát triển như sau:

$$
PD_{i,\text{sample}}=\frac{1}{1+e^{\text{Score}_{i}}}=\frac{\text{Bad}_{\text{sample}}}{\text{Bad}_{\text{sample}}+\text{Good}_{\text{sample}}}=\frac{1}{1+\frac{\text{Good}_{\text{sample}}}{\text{Bad}_{\text{sample}}}}
$$

### Bước 2: Đưa nhân tố điều chỉnh danh mục ($\kappa$) vào công thức

Gọi $\text{CT}$ (Central Tendency) là tỷ lệ vỡ nợ trung bình kỳ vọng (hoặc trung bình dài hạn qua một chu kỳ kinh tế) của toàn bộ danh mục KHCN:

$$
\text{CT}=\frac{\text{Bad}_{\text{portfolio}}}{\text{Bad}_{\text{portfolio}}+\text{Good}_{\text{portfolio}}}\implies \frac{\text{Good}_{\text{portfolio}}}{\text{Bad}_{\text{portfolio}}}=\frac{1-\text{CT}}{\text{CT}}
$$

Hệ số hiệu chỉnh tỷ lệ Good/Bad giữa danh mục thực tế và mẫu phát triển ($\kappa$) được xác định bằng:

$$
\kappa =\frac{\frac{\text{Good}_{\text{portfolio}}}{\text{Bad}_{\text{portfolio}}}}{\frac{\text{Good}_{\text{sample}}}{\text{Bad}_{\text{sample}}}}=\left(\frac{1-\text{CT}}{\text{CT}}\right)\times \left(\frac{\text{Bad}_{\text{sample}}}{\text{Good}_{\text{sample}}}\right)
$$

### Bước 3: Đường cong hiệu chỉnh hoàn chỉnh

Đưa $\kappa$ vào phương trình ban đầu, xác suất vỡ nợ đã hiệu chỉnh cho từng khách hàng $i$ ở cấp độ toàn danh mục là:

$$
PD_{i,\text{portfolio}}=\frac{1}{1+\kappa \cdot e^{\text{Score}_{i}}}
$$

Hoặc viết dưới dạng dịch chuyển hệ số chặn trên thang log-odds:

$$
\ln \left(\frac{PD_{i,\text{portfolio}}}{1-PD_{i,\text{portfolio}}}\right)=-\text{Score}_{i}-\ln (\kappa )
$$

**Ví dụ minh họa tính toán:**

Giả sử mẫu phát triển thẻ điểm A-score có tỷ lệ vỡ nợ $$10\%$$ ($$\text{Bad}_{\text{sample}} = 1.000$$, $$\text{Good}_{\text{sample}} = 9.000 \implies \text{Odds}_{\text{sample}} = 9$$). Tuy nhiên, tỷ lệ vỡ nợ thực tế của toàn danh mục vay tiêu dùng KHCN ($$\text{CT}$$) chỉ là $$2\%$$.

- Hệ số hiệu chỉnh: $$\kappa = \frac{1 - 0{,}02}{0{,}02} \times \frac{1.000}{9.000} = 49 \times \frac{1}{9} \approx 5{,}4444$$.
- Với một khách hàng có điểm số $$\text{Score}_i = 2{,}1972$$ (tương ứng $$\text{PD}_{\text{sample}} = \frac{1}{1 + e^{2{,}1972}} = 10\%$$), xác suất vỡ nợ thực tế sau khi hiệu chỉnh về danh mục là:

$$
\text{PD}_{i,\text{portfolio}} = \frac{1}{1 + 5{,}4444 \times e^{2{,}1972}} = \frac{1}{1 + 5{,}4444 \times 9} = \frac{1}{1 + 49} = 2\%
$$

> **Ví dụ:** Với $$\text{CT}$$ mẫu $$10\%$$ và $$\text{CT}$$ danh mục $$2\%$$, khách hàng có điểm số $$2{,}1972$$ được hiệu chỉnh từ $$\text{PD}$$ $$10\%$$ xuống còn $$2\%$$ khi áp dụng $$\kappa \approx 5{,}4444$$.
{: .prompt-tip }


![Đường cong hiệu chỉnh PD trước và sau khi dịch chuyển hệ số kappa]({{'/assets/img/hieu-chinh-pd-duong-cong-kappa.png'|relative_url}}){: .shadow }

*Hình 1: Minh họa đường cong hiệu chỉnh xác suất vỡ nợ (PD Calibration) trước và sau khi dịch chuyển hệ số $\kappa$ (từ tỷ lệ vỡ nợ mẫu $\text{CT} = 10\%$ về tỷ lệ vỡ nợ thực tế toàn danh mục $\text{CT} = 2\%$).*
{: style="display: block; text-align: center; font-size: 0.9em; color: #555; margin-top: 8px;" }

### Xác định Tỷ lệ vỡ nợ mục tiêu toàn danh mục (Central Tendency — CT)

Trong quy trình hiệu chỉnh PD, tham số cốt lõi quyết định mức độ dịch chuyển của đường cong xác suất vỡ nợ là **Khuynh hướng trung tâm ($\text{CT}$ — Central Tendency)**. Đối với mô hình chấm điểm phê duyệt tín dụng (**Decision PD / A-score**), $\text{CT}$ là tỷ lệ vỡ nợ thực tế kỳ vọng trong 12 tháng tới của tập khách hàng mục tiêu, phản ánh đúng khẩu vị rủi ro và điều kiện kinh doanh hiện hành của ngân hàng.

Khác với mô hình tính vốn pháp quy (*Regulatory PD*) bắt buộc phải dùng chuỗi dữ liệu xuyên chu kỳ kinh tế dài hạn theo quy định tại Điều 56, 57 **Thông tư 83/2025/TT-NHNN**, việc xác định $\text{CT}$ cho **Decision PD** linh hoạt và bám sát thực tế vận hành hơn:

* **Tính thời điểm (*Point-in-Time* — PIT):** $\text{CT}$ của Decision PD ưu tiên phản ánh mức độ rủi ro hiện tại và dự báo 12 tháng tới thay vì cào bằng với các giai đoạn quá khứ đã lỗi thời.
* **Tính đại diện cho tập khách hàng mới (*Through-the-Door* / *Approved Population*):** Tập dữ liệu ước lượng $\text{CT}$ phải đại diện cho luồng khách hàng nộp đơn hoặc giải ngân mới ở thời điểm hiện tại, đồng nhất về sản phẩm và định nghĩa vỡ nợ (ví dụ: quá hạn trên 90 ngày hoặc phát sinh nhóm nợ xấu theo quy định ngân hàng).

#### 1. Các phương pháp và công thức tính toán $\text{CT}$

Tùy thuộc vào đặc điểm tăng trưởng quy mô và tốc độ thay đổi khẩu vị rủi ro của danh mục cho vay mới, bộ phận xây dựng mô hình (Line 1) áp dụng một trong hai công thức tính sau:

##### Cách 1: Trung bình theo kỳ quan sát (Simple Average of ODR)
Phù hợp khi quy mô giải ngân mới qua các kỳ tương đối ổn định, giúp các kỳ quan sát có trọng số đánh giá ngang nhau:

$$\text{CT}_{\text{simple}} = \frac{1}{T} \sum_{t=1}^{T} \text{ODR}_t = \frac{1}{T} \sum_{t=1}^{T} \left( \frac{D_t}{N_t} \right)$$

##### Cách 2: Trung bình gộp toàn giai đoạn (Pooled Average)
Phù hợp khi danh mục bán lẻ mới triển khai hoặc tăng trưởng nóng qua các kỳ gần đây, giúp tránh việc các kỳ đầu có quy mô quá nhỏ làm sai lệch tỷ lệ chung:

$$\text{CT}_{\text{pooled}} = \frac{\sum_{t=1}^{T} D_t}{\sum_{t=1}^{T} N_t}$$

Trong đó:
* $T$: Số kỳ quan sát lịch sử gần nhất (ví dụ $T = 3$ năm gần nhất cho Decision PD, hoặc $T \ge 5$ năm nếu tham chiếu chuẩn dữ liệu tối thiểu của Thông tư 83).
* $\text{ODR}_t$ (*Observed Default Rate*): Tỷ lệ vỡ nợ thực tế quan sát được trong kỳ $t$.
* $N_t$: Tổng số lượng khách hàng giải ngân mới (hoặc khách hàng tốt đầu kỳ) trong kỳ $t$.
* $D_t$: Số lượng khách hàng trong tập $N_t$ phát sinh sự kiện vỡ nợ trong cửa sổ theo dõi 12 tháng tiếp theo ($t \rightarrow t + 12\text{ tháng}$).

##### Ví dụ minh họa tính toán theo 2 công thức
Giả sử bộ phận Line 1 theo dõi danh mục vay tiêu dùng tín chấp giải ngân mới trong 3 năm gần nhất (2023–2025) để thiết lập $\text{CT}$ cho thẻ điểm A-score năm 2026:

| Kỳ giải ngân ($t$) | Số KH giải ngân mới ($N_t$) | Số KH vỡ nợ sau 12T ($D_t$) | Tỷ lệ vỡ nợ thực tế ($\text{ODR}_t$) | Bối cảnh kinh doanh |
| :--- | :---: | :---: | :---: | :--- |
| **2023** | 40.000 | 1.000 | **2,50%** | Giai đoạn đầu mở rộng sản phẩm, lãi suất cao |
| **2024** | 60.000 | 1.140 | **1,90%** | Siết chặt tiêu chuẩn phê duyệt, quy mô tăng |
| **2025** | 100.000 | 1.860 | **1,86%** | Danh mục ổn định, chiếm tỷ trọng lớn nhất |
| **Tổng cộng** | **200.000** | **4.000** | — | — |
{: .table .table-bordered }

Áp dụng hai công thức trên cho bảng dữ liệu thực tế:

* **Tính theo Trung bình đều ($\text{CT}_{\text{simple}}$):**

$$\text{CT}_{\text{simple}} = \frac{2,50\% + 1,90\% + 1,86\%}{3} = \mathbf{2,09\%}$$

* **Tính theo Trung bình gộp ($\text{CT}_{\text{pooled}}$):**

$$\text{CT}_{\text{pooled}} = \frac{1.000 + 1.140 + 1.860}{40.000 + 60.000 + 100.000} = \frac{4.000}{200.000} = \mathbf{2,00\%}$$

*Nhận xét lựa chọn:* Trong ví dụ này, do quy mô giải ngân năm 2025 (100.000 KH) gấp 2,5 lần năm 2023 (40.000 KH) và phản ánh đúng bộ tiêu chuẩn phê duyệt mới nhất, $\text{CT}_{\text{pooled}} = \mathbf{2,00\%}$ được lựa chọn làm tỷ lệ vỡ nợ mục tiêu để hiệu chỉnh mô hình Decision PD.

#### 2. Quy trình 4 bước xác định $\text{CT}$ và áp dụng Biên độ thận trọng (MoC)

1. **Chốt các mốc quan sát (*Observation Points*):** Lựa chọn các tập khách hàng giải ngân mới theo từng tháng hoặc từng quý (*Vintage Cohorts*) trong giai đoạn 2–3 năm gần nhất để nắm bắt nhanh sự dịch chuyển rủi ro.
2. **Lọc tập khách hàng đạt chuẩn (*Performing Cohort*):** Loại bỏ các hồ sơ hủy giải ngân, gian lận rõ ràng từ đầu hoặc các khoản vay đặc thù nằm ngoài phạm vi áp dụng của thẻ điểm A-score.
3. **Theo dõi cửa sổ kết quả 12 tháng (*12-month Outcome Window*):** Giám sát từng khoản vay trong vòng 12 tháng kể từ thời điểm giải ngân. Nếu khách hàng phát sinh sự kiện vỡ nợ (quá hạn trên 90 ngày, cơ cấu nợ do suy giảm khả năng trả nợ...), ghi nhận vào $D_t$.
4. **Cộng thêm Biên độ thận trọng (*Margin of Conservatism* — MoC):**
   * **MoC là gì?** *Margin of Conservatism* (Biên độ thận trọng) là một phần tỷ lệ rủi ro cộng thêm vào ước lượng thống kê gốc ($\text{CT}_{\text{raw}}$) nhằm bù đắp cho các sai số không chắc chắn trong dữ liệu lịch sử hoặc sự thay đổi môi trường kinh doanh.
   * **Cách áp dụng vào Decision PD:** Theo thông lệ quản trị rủi ro và tinh thần thận trọng của **Thông tư 83/2025/TT-NHNN**, nếu tập dữ liệu tính $\text{CT}$ của Decision PD bị thiếu hụt thông tin (ví dụ: các khoản vay mới giải ngân cuối năm 2025 chưa đủ 12 tháng theo dõi nên phải dùng kỹ thuật ngoại suy độ chín *Vintage*, hoặc ngân hàng vừa nới lỏng chính sách tín dụng để mở rộng thị phần), bộ phận mô hình sẽ cộng thêm một mức $\text{MoC}$ phù hợp (ví dụ $+0,15\%$ đến $+0,30\%$) để xác định $$\text{CT}_{\text{final}} = \text{CT}_{\text{raw}} + \text{MoC}$$, tránh việc phê duyệt quá tay và định giá lãi suất thấp hơn rủi ro thực tế.


## 3. Cập nhật các phương pháp Hiệu chỉnh PD hiện đại (2025–2026)

Trong thực hành quản trị rủi ro tín dụng hiện đại, bên cạnh Prior Correction, các ngân hàng thường áp dụng thêm bốn kỹ thuật sau tùy thuộc vào bản chất thuật toán và mục đích sử dụng:

| Phương pháp | Cơ chế hoạt động | Trường hợp áp dụng tối ưu | Lưu ý kiểm soát |
|---|---|---|---|
| **1. Exact Intercept Shift** (tìm kiếm số học) | Giải bài toán tối ưu tìm hằng số dịch chuyển $c$ sao cho trung bình của các $PD_{i}$ sau hiệu chỉnh bằng chính xác $\text{CT}$: $\frac{1}{N}\sum \text{sigmoid}(\text{logit}(PD_i) + c) = \text{CT}$. | Khắc phục nhược điểm của Prior Correction (do hàm sigmoid phi tuyến, trung bình các PD sau nhân $\kappa$ có thể lệch nhẹ so với $\text{CT}$). | Nên ưu tiên dùng làm bước tinh chỉnh cuối cùng cho danh mục A-score. |
| **2. Platt Scaling** (Logistic Calibration) | Huấn luyện mô hình hồi quy Logistic 2 tham số ($\alpha, \beta$) trên tập dữ liệu kiểm định độc lập: $\text{logit}(PD_i) = \alpha + \beta \cdot \text{Score}_i$. | Khi thẻ điểm kết hợp biến phi tuyến, điểm chuyên gia hoặc mô hình Machine Learning (XGBoost, LightGBM) khiến độ dốc đường cong điểm bị méo. | Phải thực hiện trên tập Out-of-sample / Calibration riêng biệt để tránh Overfitting. |
| **3. Isotonic Regression** | Khớp một hàm bậc thang đơn điệu tăng (không tham số) giữa điểm số và tỷ lệ vỡ nợ thực tế. | Danh mục KHCN có quy mô mẫu lớn (trên 10.000 quan sát với hàng trăm ca vỡ nợ) và đường cong rủi ro có hình dạng phức tạp. | Dễ tạo hiện tượng bậc thang (nhiều điểm số nhận cùng một mức PD) và nhạy cảm với nhiễu ở hai đầu phân phối. |
| **4. Quasi-Moment Matching (QMM)** | Hiệu chỉnh đồng thời giá trị trung bình ($\text{CT}$) và độ phân tán (khả năng phân biệt) của đường cong PD theo từng hạng rủi ro (Rating Grade). | Hiệu chỉnh PD theo từng phân hạng (Master Scale) phục vụ tính dự phòng rủi ro (ECL theo IFRS 9) hoặc vốn kinh tế. | Đảm bảo tính đơn điệu chặt chẽ giữa các hạng tín dụng từ tốt nhất đến xấu nhất. |

## 4. Phân biệt Decision PD và Regulatory / IFRS 9 PD trong thực tiễn

Trong vận hành ngân hàng hiện đại, một thẻ điểm A-score có thể phục vụ nhiều mục đích khác nhau. Do đó, đội ngũ phát triển mô hình cần tách bạch rõ ràng giữa Decision PD và Regulatory / IFRS 9 PD:

| Tiêu chí so sánh | Decision PD (Phê duyệt & Kinh doanh) | Regulatory / IFRS 9 PD (Vốn & Dự phòng) |
|---|---|---|
| **Mục đích sử dụng** | Phê duyệt tín dụng tự động, thiết lập điểm cắt (Cut-off), cấp hạn mức và định giá lãi suất theo rủi ro (Risk-based Pricing). | Tính toán vốn yêu cầu (ICAAP / Basel), trích lập dự phòng tổn thất tín dụng kỳ vọng (ECL) và kiểm tra sức chịu đựng (Stress Testing). |
| **Triết lý thời gian** | Point-in-Time (PiT) / Short-run: phản ánh sát nhất rủi ro vỡ nợ tại điều kiện kinh tế hiện hành. | Through-the-Cycle (TtC) cho vốn, hoặc PiT có điều chỉnh vĩ mô (FLI) đa kỳ cho IFRS 9. |
| **Biên độ thận trọng (MoC) & Sàn PD** | Không áp dụng. Giữ nguyên ước lượng trung tính (Best Estimate) để đảm bảo tính cạnh tranh thị trường. | Bắt buộc áp dụng. Cộng thêm biên độ thận trọng (MoC) cho sai số dữ liệu và áp dụng mức sàn PD (PD Floor) theo quy định. |
| **Phương pháp hiệu chỉnh ưu tiên** | Prior Correction + Exact Intercept Shift (cho Logistic) hoặc Platt Scaling (cho ML / thẻ điểm lai). | Quasi-Moment Matching (QMM) theo từng phân hạng (Master Scale) kết hợp mô hình kinh tế vĩ mô. |
| **Tần suất tái hiệu chỉnh** | Linh hoạt (hàng quý hoặc bán niên) khi chỉ số O/E Ratio lệch ngưỡng do biến động thị trường hoặc thay đổi khẩu vị rủi ro. | Định kỳ hàng năm hoặc theo chu kỳ cập nhật tham số rủi ro / kịch bản vĩ mô của ngân hàng. |

### Chi tiết vận hành Decision PD trong thực tế

**1. Lựa chọn phương pháp tối ưu:**

- Với thẻ điểm truyền thống (Logistic Regression + WOE): kết hợp Prior Correction và Exact Intercept Shift để kéo mặt bằng chung về $\text{CT}$ và triệt tiêu sai số làm tròn của hàm mũ.
- Với thẻ điểm lai hoặc Machine Learning (XGBoost, LightGBM, thẻ điểm có biến chuyên gia): ưu tiên Platt Scaling trên tập kiểm định độc lập để nắn lại cả độ dốc lẫn điểm chặn của đường cong PD.

**2. Ưu điểm và nhược điểm thực tế:**

- *Ưu điểm:* Tốc độ tính toán rất nhanh (vài mili-giây trên hệ thống LOS) nhờ phép toán đại số đơn giản, đồng thời bảo toàn thứ hạng rủi ro (Gini / AUC) của mô hình gốc.
- *Nhược điểm:* Tồn tại độ trễ thông tin (Lag Effect) do $\text{CT}$ cần cửa sổ quan sát 12 tháng, và có nguy cơ mất cân bằng theo phân khúc (Sub-segment Miscalibration) nếu gộp chung các nhóm khách hàng có bản chất rủi ro khác biệt lớn.

**3. Ba nguyên tắc kiểm soát cốt lõi:**

- **Không nhồi MoC vào Decision PD:** Thổi phồng rủi ro một cách thận trọng sẽ làm giảm sức cạnh tranh, khiến ngân hàng định giá lãi suất quá cao hoặc từ chối oan khách hàng tốt.
- **Hiệu chỉnh riêng theo từng phân khúc (Segmented Calibration):** Tách riêng $\text{CT}$ và đường cong Decision PD cho từng nhóm sản phẩm đặc thù (ví dụ: vay tín chấp qua lương so với vay kinh doanh hộ cá thể).
- **Thiết lập lịch tái hiệu chỉnh định kỳ:** Theo dõi chỉ số O/E Ratio hàng tháng hoặc hàng quý. Nếu tỷ lệ vỡ nợ thực tế vượt ngưỡng cảnh báo (ví dụ lệch quá $\pm 15\%$), Tuyến 1 cần kích hoạt cập nhật $\text{CT}$ và tái hiệu chỉnh ngay mà không cần xây lại toàn bộ thẻ điểm.

## 5. Góc nhìn Line 2 và Line 3

Theo Thông tư 83/2025/TT-NHNN (Điều 56), A-score thuộc nhóm mô hình trọng yếu nên việc hiệu chỉnh PD cần được kiểm soát qua ba tuyến bảo vệ, mỗi tuyến có vai trò riêng.

### Line 1: Kinh doanh và Phát triển mô hình

Line 1 chịu trách nhiệm thực hiện hiệu chỉnh:

- Chọn phương pháp hiệu chỉnh, tính $\text{CT}$ và đề xuất hệ số $\kappa$ hoặc $\text{MoC}$.
- Lập tài liệu đầy đủ: nguồn dữ liệu, cửa sổ quan sát, lý do chọn phương pháp gộp (pooled) hay đơn giản (simple), và thẩm quyền phê duyệt.
- Theo dõi tỷ lệ $\text{O/E}$ định kỳ và đề xuất tái hiệu chỉnh khi vượt ngưỡng cảnh báo.

### Line 2: Quản lý rủi ro và Kiểm định mô hình độc lập

Line 2 đóng vai trò thách thức và kiểm định độc lập đối với công việc của Line 1:

- **Thách thức giả định:** $\text{CT}$ có đại diện cho luồng khách hàng hiện tại không? Có bị ảnh hưởng bởi thay đổi chính sách, sản phẩm hoặc định nghĩa vỡ nợ không? Việc lựa chọn pooled hay simple đã được biện minh hợp lý chưa?
- **Tính toán lại độc lập:** tự tính lại $\kappa$, $\text{CT}$ và $PD_{\text{pf}}$ trên dữ liệu độc lập để đối chiếu với kết quả của Line 1.
- **Backtesting:** thực hiện kiểm định nhị thức (Binomial Test), Hosmer–Lemeshow hoặc Jeffreys trên từng phân hạng điểm. Sự lệch một chiều kéo dài (PD dự báo luôn thấp hơn tỷ lệ vỡ nợ thực tế qua nhiều quý) là dấu hiệu của miscalibration.
- **Đánh giá MoC:** kiểm tra mức $\text{MoC}$ có tương xứng với mức thiếu hụt dữ liệu hay không, tránh để $\text{MoC}$ trở thành công cụ điều chỉnh tùy ý.
- **Giám sát liên tục:** thiết lập ngưỡng cảnh báo cho $\text{O/E}$, yêu cầu Line 1 giải trình khi vượt ngưỡng và theo dõi thời hạn khắc phục.
- **Đánh giá theo phân khúc:** phát hiện sub-segment miscalibration mà chỉ số tổng thể không thể hiện được.

### Line 3: Kiểm toán nội bộ

Line 3 tập trung vào quy trình, kiểm soát và tuân thủ:

- Kiểm tra quy trình hiệu chỉnh có đúng theo chính sách đã phê duyệt hay không, và các điều chỉnh thủ công ($\kappa$, $\text{MoC}$, override) có đúng thẩm quyền hay không.
- Kiểm tra chuỗi dữ liệu (data lineage): dữ liệu tính $\text{CT}$ có đầy đủ, toàn vẹn và nhất quán với định nghĩa vỡ nợ hay không.
- Kiểm tra Line 2 có thực sự thẩm định độc lập hay chỉ ký xác nhận hình thức, và việc khắc phục các phát hiện có được theo dõi đến khi đóng hay không.
- Đánh giá mức tuân thủ Thông tư 83 và các chuẩn mực quản trị rủi ro mô hình như SR 26-2 (conceptual soundness, outcomes analysis, ongoing monitoring).

### Phân công theo hoạt động

| Hoạt động | Line 1 | Line 2 | Line 3 |
|---|:---:|:---:|:---:|
| Chọn phương pháp, tính $\text{CT}$, $\kappa$ | ✔ (thực hiện) | ✔ (thách thức, tính lại) | ✔ (kiểm tra quy trình) |
| Quyết định $\text{MoC}$ | ✔ (đề xuất) | ✔ (thẩm định) | ✔ (kiểm tra thẩm quyền) |
| Backtesting, $\text{O/E}$ | ✔ (theo dõi) | ✔ (kiểm định độc lập) | ✔ (đánh giá hiệu quả kiểm soát) |
| Tài liệu và tuân thủ | ✔ (lập) | ✔ (rà soát) | ✔ (kiểm toán) |
{: .table .table-bordered }

{: .prompt-tip }
> **Kết luận:** hiệu chỉnh PD không chỉ là một phép tính đại số. Chất lượng của nó phụ thuộc vào việc chọn đúng $\text{CT}$, kiểm chứng các giả định về lấy mẫu và vận hành cơ chế giám sát liên tục hoạt động độc lập giữa ba tuyến.
{: .prompt-tip }
