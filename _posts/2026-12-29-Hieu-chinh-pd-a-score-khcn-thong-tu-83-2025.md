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

Giả sử mẫu phát triển thẻ điểm A-score có tỷ lệ vỡ nợ $10\%$ ($\text{Bad}_{\text{sample}} = 1.000$, $\text{Good}_{\text{sample}} = 9.000 \implies \text{Odds}_{\text{sample}} = 9$). Tuy nhiên, tỷ lệ vỡ nợ thực tế của toàn danh mục vay tiêu dùng KHCN (CT) chỉ là $2\%$.

- Hệ số hiệu chỉnh: $\kappa = \frac{1 - 0{,}02}{0{,}02} \times \frac{1.000}{9.000} = 49 \times \frac{1}{9} \approx 5{,}4444$.
- Với một khách hàng có điểm số $\text{Score}_i = 2{,}1972$ (tương ứng $PD_{\text{sample}} = \frac{1}{1 + e^{2{,}1972}} = 10\%$), xác suất vỡ nợ thực tế sau khi hiệu chỉnh về danh mục là:

$$
PD_{i,\text{portfolio}}=\frac{1}{1+5{,}4444\times e^{2{,}1972}}=\frac{1}{1+5{,}4444\times 9}=\frac{1}{1+49}=2\%
$$

> **Ví dụ:** Với $\text{CT}$ mẫu $10\%$ và $\text{CT}$ danh mục $2\%$, khách hàng có điểm số $2{,}1972$ được hiệu chỉnh từ PD $10\%$ xuống còn $2\%$ khi áp dụng $\kappa \approx 5{,}4444$.
{: .prompt-tip }

![Đường cong hiệu chỉnh PD trước và sau khi dịch chuyển hệ số kappa]({{'/assets/img/hieu-chinh-pd-duong-cong-kappa.png'|relative_url}}){: .shadow }

*Hình 1: Minh họa đường cong hiệu chỉnh xác suất vỡ nợ (PD Calibration) trước và sau khi dịch chuyển hệ số $\kappa$ (từ tỷ lệ vỡ nợ mẫu $\text{CT} = 10\%$ về tỷ lệ vỡ nợ thực tế toàn danh mục $\text{CT} = 2\%$).*
{: style="display: block; text-align: center; font-size: 0.9em; color: #555; margin-top: 8px;" }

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

## 5. Tuân thủ Thông tư 83/2025/TT-NHNN và chuẩn mực SR 26-2

Việc thiết kế, hiệu chỉnh và vận hành đường cong PD phải đáp ứng các yêu cầu giám sát chặt chẽ từ cơ quan quản lý.

### Thông tư 83/2025/TT-NHNN (hiệu lực từ 01/07/2026)

- **Hệ thống xếp hạng tín dụng nội bộ (Điều 27):** Kết quả hiệu chỉnh PD là cơ sở định lượng cốt lõi để phân chia khách hàng vào các hạng tín dụng nội bộ tương ứng với mức độ rủi ro, phục vụ thẩm định cấp tín dụng, thiết lập hạn mức và quản lý chất lượng danh mục.
- **Quản trị rủi ro mô hình theo 3 tuyến bảo vệ (Điều 56):** Thẻ điểm A-score tác động trực tiếp đến quyết định cấp tín dụng và trích lập dự phòng nên thuộc nhóm mô hình trọng yếu cao. Tuyến 1 chịu trách nhiệm xây dựng giả định xác định $\text{CT}$ và thực hiện hiệu chỉnh; Tuyến 2 (Bộ phận Quản lý rủi ro / Kiểm định mô hình) thẩm định độc lập; Tuyến 3 (Kiểm toán nội bộ) đánh giá tuân thủ quy trình.
- **Yêu cầu về dữ liệu và tính hợp lý lý thuyết (Điều 57 và Điều 58):**
  - Dữ liệu dùng để ước lượng $\text{CT}$ phải đảm bảo tính đầy đủ, toàn vẹn, nhất quán và phản ánh đúng định nghĩa vỡ nợ của ngân hàng (thường là quá hạn trên 90 ngày trong vòng 12 tháng kể từ thời điểm giải ngân).
  - Mọi điều chỉnh thủ công (như cộng thêm biên độ thận trọng MoC hoặc điều chỉnh hệ số $\kappa$ khi thị trường biến động) phải có cơ sở phương pháp luận rõ ràng, được ghi chép đầy đủ trong tài liệu mô hình và phê duyệt đúng thẩm quyền.

### Tham chiếu chuẩn mực SR 26-2 (Federal Reserve / OCC / FDIC)

Theo hướng dẫn quản trị rủi ro mô hình SR 26-2, việc kiểm định bước hiệu chỉnh PD (Calibration Validation) tập trung vào ba trụ cột:

1. **Tính vững chắc về mặt khái niệm (Conceptual Soundness):** Đánh giá sự phù hợp của phương pháp hiệu chỉnh (Prior Correction, Platt Scaling hoặc QMM), tính hợp lý của cửa sổ thời gian tính $\text{CT}$ và các giả định về tính đại diện của mẫu.
2. **Phân tích kết quả đầu ra (Outcomes Analysis & Backtesting):** Kiểm định độc lập giữa PD dự báo (Expected) và tỷ lệ vỡ nợ thực tế (Observed) trên từng phân hạng điểm số, thông qua các kiểm định thống kê chuẩn mực như Kiểm định nhị thức (Binomial Test), Kiểm định Hosmer–Lemeshow hoặc Kiểm định Jeffreys. Sự chệch hướng một chiều kéo dài (ví dụ PD dự báo luôn thấp hơn thực tế qua các quý) là dấu hiệu của sai lệch hiệu chỉnh (Miscalibration).
3. **Giám sát liên tục (Ongoing Monitoring):** Thiết lập các ngưỡng cảnh báo sớm cho chỉ số O/E Ratio (Observed Default Rate / Expected PD). Khi tỷ lệ vỡ nợ thực tế lệch khỏi vùng dung sai do thay đổi khẩu vị rủi ro hoặc biến động vĩ mô, ngân hàng phải kích hoạt quy trình tái hiệu chỉnh (Recalibration) kịp thời.
