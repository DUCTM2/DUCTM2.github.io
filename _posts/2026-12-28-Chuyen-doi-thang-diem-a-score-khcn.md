---
layout: post
title: "Chuyển đổi thang điểm (Scorecard Scaling) cho mô hình A-score KHCN theo Thông tư 83/2025/TT-NHNN và SR 26-2"
date: 2026-12-28 17:00:00 +0700
permalink: /bai-viet/Chuyen-doi-thang-diem-a-score-khcn-thong-tu-83-2025/
description: "Hướng dẫn chuyển đổi thang điểm PDO và Odds cho A-score KHCN, chuẩn hóa thang 0-100 và 300-850, xử lý điểm ngoại lai, tích hợp biến chuyên gia và tuân thủ khung quản trị rủi ro mô hình theo Thông tư 83/2025/TT-NHNN và SR 26-2."
categories: [Credit Risk Modelling, Retail Scorecard]
lines: [1, 2, 3]
series: "Xây dựng & Kiểm định Mô hình A-score KHCN"
series_order: 13
topic: scorecard
stage: Phát triển
tags: [A-score, Scorecard Scaling, PDO, Thông tư 83/2025, SR 26-2, Model Risk Management]
---

Sau khi ước lượng xong mô hình hồi quy Logistic, bước tiếp theo là chuyển đổi xác suất vỡ nợ ($PD$) hoặc log-odds thành hệ thống điểm số tuyến tính. Với mô hình chấm điểm khởi tạo (A-score) phân khúc Khách hàng cá nhân (KHCN), việc chuẩn hóa thang điểm phục vụ trực tiếp cho phê duyệt tín dụng tự động và vận hành kinh doanh, qua ba mục tiêu chính:

- **Chuẩn hóa và so sánh đồng nhất:** Cho phép đối chiếu mức độ rủi ro giữa các dòng sản phẩm bán lẻ (vay tiêu dùng, thẻ tín dụng, vay mua nhà) hoặc giữa mô hình nội bộ với điểm tín dụng từ Trung tâm Thông tin Tín dụng Quốc gia (CIC) trên cùng một hệ quy chiếu.
- **Trực quan hóa cho người sử dụng:** Thay các giá trị xác suất thập phân bằng thang điểm nguyên dễ hiểu, giúp đơn vị kinh doanh, bộ phận thẩm định và hệ thống phê duyệt tự động (LOS) thiết lập ngưỡng cắt điểm (*cut-off*), phân luồng phê duyệt và định giá theo rủi ro (*Risk-Based Pricing*).
- **Đáp ứng yêu cầu kiểm soát và minh bạch hóa:** Theo **Điều 27 Thông tư 83/2025/TT-NHNN**, hệ thống xếp hạng tín dụng nội bộ phải bảo đảm tính nhất quán trong phân loại khách hàng theo mức độ rủi ro và gắn chặt với quy trình quyết định cấp tín dụng.

---

## 1. Cơ sở toán học và phương pháp chuyển đổi tuyến tính (PDO & Odds)

Nhắc lại phương trình hồi quy Logistic ước lượng xác suất vỡ nợ $p = P(Y=1 \mid X)$:

$$
\text{logit}(p) = \ln\left(\frac{p}{1-p}\right) = \beta_0 + \beta_1 x_1 + \beta_2 x_2 + \dots + \beta_k x_k
$$

Phương pháp phổ biến nhất trong thẻ điểm bán lẻ là ấn định trước hai tham số: **PDO (*Points to Double the Odds*)**, tức số điểm cần tăng để tỷ lệ Tốt/Xấu ($\text{Odds} = \frac{1-p}{p}$) tăng gấp đôi, và **Điểm neo (*Base Score*)** gắn với một **Tỷ lệ Odds neo**.

Để bảo toàn năng lực phân biệt (đo bằng Gini/AR hoặc AUC) của mô hình gốc, phép biến đổi từ $\text{logit}(p)$ sang điểm số phải là hàm tuyến tính đơn điệu:

$$
\text{Điểm số} = \gamma_0 + \gamma_1 \cdot \text{logit}(p)
$$

Với $\gamma_1 < 0$, thứ bậc rủi ro được đảo chiều nhất quán: khách hàng có $p$ càng thấp thì điểm càng cao. Vì phép biến đổi tuyến tính không làm thay đổi thứ tự xếp hạng giữa các hồ sơ, giá trị Gini/AR trước và sau khi quy đổi điểm là đồng nhất.

Giải hệ điều kiện gồm điểm neo và bước nhảy PDO. Lưu ý $\text{logit}(p) = -\ln(\text{Odds})$:

$$
\begin{cases}
\text{Điểm neo} = \gamma_0 - \gamma_1 \ln(\text{Tỷ lệ Odds neo}) \\
\text{Điểm neo} + \text{PDO} = \gamma_0 - \gamma_1 \ln(2 \times \text{Tỷ lệ Odds neo})
\end{cases}
$$

Từ đó thu được:

$$
\gamma_1 = -\frac{\text{PDO}}{\ln(2)}, \qquad \gamma_0 = \text{Điểm neo} - \frac{\text{PDO}}{\ln(2)} \ln(\text{Tỷ lệ Odds neo})
$$

---

## 2. Phân rã điểm thành phần và chuẩn hóa thang điểm

Để triển khai thẻ điểm dưới dạng bảng tra cứu minh bạch (*Scorecard Table*), phương trình điểm được khai triển theo từng biến $x_i$ (thường là giá trị $\text{WoE}_i$ của nhóm thuộc tính):

$$
\text{Điểm số} = \gamma_0 + \gamma_1 \left(\beta_0 + \sum_{i=1}^{k} \beta_i x_i\right) = \left(\gamma_0 + \gamma_1 \beta_0\right) + \sum_{i=1}^{k} \left(\gamma_1 \beta_i x_i\right)
$$

Với bộ tham số tham chiếu **$\text{PDO} = 20$** và **$\text{Điểm neo} = 200$ tại $\text{Tỷ lệ Odds} = 10:1$** (tương ứng $p \approx 9.09\%$):

- **Điểm cơ sở (*Base Score*):**

$$
\text{Điểm cơ sở} = 200 - \frac{20 \ln(10)}{\ln(2)} - \frac{20 \beta_0}{\ln(2)}
$$

- **Điểm nhân tố rủi ro của biến thứ $i$ (*Attribute Score*):**

$$
\text{Điểm nhân tố rủi ro}_i = -\frac{20 \, \beta_i \, \text{WoE}_i}{\ln(2)}
$$

- **Tổng điểm thô (*Raw Score*):**

$$
\text{Tổng điểm} = \text{Điểm cơ sở} + \sum_{i=1}^{k} \text{Điểm nhân tố rủi ro}_i
$$

> **Lưu ý thực hành (Line 1):** Trong hệ thống LOS, phần Điểm cơ sở thường được chia đều cho $k$ biến để mỗi thuộc tính đều có điểm số dương. Cách này giúp đội ngũ kinh doanh và thẩm định dễ giải thích lý do phê duyệt hoặc từ chối.
{: .notice--info}

### 2.1. Quy đổi sang các thang điểm chuẩn hóa

Sau khi tính $\text{Tổng điểm}$ thô cho toàn bộ tệp dữ liệu, với $S_{\min}$ và $S_{\max}$ là tổng điểm lý thuyết thấp nhất và cao nhất (xác định bằng tổng điểm nhóm tệ nhất và tốt nhất của từng biến), ngân hàng áp dụng phép biến đổi Min-Max tuyến tính:

1. **Thang điểm $0 - 100$** (thường dùng cho báo cáo quản trị nội bộ):

$$
\text{Điểm}_{[0-100]} = 100 \times \frac{\text{Tổng điểm} - S_{\min}}{S_{\max} - S_{\min}}
$$

2. **Thang điểm $300 - 850$** (thang điểm phổ biến theo mô hình FICO, thuận tiện khi đối chiếu với các thang điểm tín dụng khác trên thị trường):

$$
\text{Điểm}_{[300-850]} = 300 + 550 \times \frac{\text{Tổng điểm} - S_{\min}}{S_{\max} - S_{\min}}
$$

> **Ví dụ minh họa:** Thẻ điểm có $S_{\min} = 120$ và $S_{\max} = 340$, biên độ $220$ điểm. Khách hàng đạt $\text{Tổng điểm} = 230$ được quy đổi:
>
> - Thang $0 - 100$: $100 \times \dfrac{230 - 120}{340 - 120} = 50$ điểm.
> - Thang $300 - 850$: $300 + 550 \times \dfrac{230 - 120}{340 - 120} = 575$ điểm.
{: .notice--success}

---

## 3. Xử lý điểm ngoại lai và tích hợp biến chuyên gia (*Expert Judgment*)

Khi áp dụng công thức tuyến tính thuần túy cho dữ liệu KHCN thực tế, có hai vấn đề cần xử lý trước khi đưa vào vận hành.

### 3.1. Kiểm soát điểm ngoại lai (*Score Outlier Capping / Winsorization*)

**Vấn đề:** Một số nhóm có $\lvert \text{WoE} \rvert$ rất lớn (do tỷ trọng quan sát thấp hoặc tỷ lệ vỡ nợ cực đoan ở nhóm nhỏ) hoặc hệ số $\beta_i$ cao sẽ tạo điểm cực đoan. Khi đó, tổng điểm của khách hàng bị chi phối quá mức bởi một đặc trưng đơn lẻ.

**Phương pháp xử lý:**

1. **Giới hạn biên độ điểm (*Score Capping*):** Biên độ điểm của một biến không vượt quá $25\% - 30\%$ tổng biên độ dao động điểm của toàn thẻ điểm.
2. **Tối ưu hóa có ràng buộc (*Constrained Optimization*):** Phân bổ lại điểm giữa các nhóm thuộc tính sao cho (i) nằm trong dải điểm mục tiêu, (ii) giữ nguyên tính đơn điệu (*monotonicity*) giữa các nhóm, và (iii) sai lệch giữa $PD$ dự báo đã hiệu chuẩn và $PD$ thực tế nằm trong ngưỡng dung sai.

![Quy trình xử lý điểm số ngoại lai (Score Outlier Capping)]({{'/assets/images/hinh-20-xu-ly-diem-ngoai-lai.png'|relative_url}}){: .img-fluid .rounded .shadow-sm}
*Hình 20: Quy trình 4 bước xử lý điểm số ngoại lai (Score Outlier Capping) trong mô hình A-score KHCN.*

> **Ví dụ minh họa:** Mô hình A-score gồm 8 biến, tổng biên độ điểm $200$ điểm, nên ngưỡng trần cho một biến là $25\% \times 200 = 50$ điểm. Biến *số lần tra cứu CIC trong 6 tháng qua* có $\beta = -0.85$ và điểm tính theo PDO như sau:
>
> - Nhóm `0 lần` ($\text{WoE} = +0.65$): **$+16$ điểm**
> - Nhóm `1 - 2 lần` ($\text{WoE} = -0.10$): **$-2$ điểm**
> - Nhóm `>= 3 lần` ($\text{WoE} = -2.15$, chỉ chiếm $1.2\%$ mẫu nhưng Bad Rate rất cao): **$-53$ điểm**
>
> Biên độ của biến là $16 - (-53) = 69$ điểm, chiếm $34.5\%$ thẻ điểm và vượt ngưỡng $50$ điểm. Khách hàng có thể bị loại chỉ vì biến này dù thu nhập và tài sản rất tốt. Bộ phận phát triển áp dụng **capping sàn tại $-34$ điểm** cho nhóm `>= 3 lần`, đưa biên độ về $16 - (-34) = 50$ điểm. Sau đó kiểm tra lại thấy Gini toàn mô hình được giữ ở mức $54.2\%$ và thứ tự rủi ro tăng dần vẫn được bảo toàn.
{: .notice--success}

### 3.2. Lượng hóa và gán điểm cho biến chuyên gia (*Expert Variables*)

**Bối cảnh:** Trong phân khúc KHCN tại Việt Nam, một số yếu tố như tần suất mở khoản vay hoặc thẻ tín dụng mới tại nhiều tổ chức trong thời gian ngắn, loại hình đơn vị công tác, hay tín hiệu cảnh báo sớm từ hành vi nộp hồ sơ, thường chưa đủ điều kiện thống kê để đưa vào hồi quy. Tuy vậy, chúng có ý nghĩa kiểm soát rủi ro theo kinh nghiệm thẩm định.

**Kỹ thuật tích hợp (3 bước):**

1. **Đo lường sức mạnh phân biệt sơ bộ:** Tính $\text{WoE}$ và $\text{IV}$ của biến chuyên gia trên dữ liệu quan sát hoặc dữ liệu ủy nhiệm (*proxy data*).
2. **Xác định hệ số nhân quy đổi (*Scaling Multiplier*):** Dùng **cập nhật Bayes** hoặc **tối ưu hóa có ràng buộc** để tìm $\lambda$ sao cho mức đóng góp điểm tỷ lệ thuận với rủi ro thực tế (Bad Rate) và không làm giảm Gini của mô hình gốc.
3. **Làm tròn và hiệu chỉnh lại điểm neo (*Re-calibration*):** Sau khi cộng điểm biến chuyên gia ($\text{Điểm} = \text{round}(\text{WoE} \times \lambda)$), hiệu chỉnh lại điểm cơ sở để đường cong hiệu chuẩn ($PD$ dự báo so với thực tế) không bị lệch.

![Quy trình 3 bước tích hợp và gán điểm biến chuyên gia]({{'/assets/images/hinh-21-quy-trinh-bien-chuyen-gia.png'|relative_url}}){: .img-fluid .rounded .shadow-sm}
*Hình 21: Quy trình 3 bước lượng hóa và tích hợp biến chuyên gia vào thẻ điểm.*

> **Ví dụ minh họa (dữ liệu giả định):** Ngân hàng bổ sung biến chuyên gia *số lượng TCTD phát sinh quan hệ tín dụng mới trong 6 tháng gần nhất*, nhằm kiểm soát rủi ro khách hàng vay dàn trải, với $\text{IV} = 0.15820$ (mức phân biệt trung bình khá). Qua bài toán tối ưu có ràng buộc, được Hội đồng rủi ro phê duyệt, hệ số nhân $\lambda = 9.452000$. Bảng quy đổi điểm:

| Nhóm biến (Số TCTD phát sinh mới) | Tỷ trọng mẫu | Tỷ lệ vỡ nợ (Bad Rate) | Giá trị $\text{WoE}$ | Hệ số nhân $\lambda$ | Điểm thô ($\text{WoE} \times \lambda$) | Điểm chính thức (làm tròn) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| Nhóm 0 ($[-\infty, 1)$) | $32.4\%$ | $2.15\%$ | $+0.684500$ | $9.452000$ | $+6.469894$ | $+6$ |
| Nhóm 1 - 2 ($[1, 3)$) | $48.1\%$ | $4.42\%$ | $-0.058200$ | $9.452000$ | $-0.550106$ | $-1$ |
| Nhóm $\ge 3$ ($[3, +\infty]$) | $19.5\%$ | $8.95\%$ | $-0.812400$ | $9.452000$ | $-7.678805$ | $-8$ |

![Minh họa lượng hóa và gán điểm biến chuyên gia]({{'/assets/images/hinh-22-minh-hoa-bien-chuyen-gia.png'|relative_url}}){: .img-fluid .rounded .shadow-sm}
*Hình 22: Phân phối tỷ trọng, tỷ lệ vỡ nợ (Bad Rate) và bảng quy đổi điểm cho biến chuyên gia.*

> **Kết quả:** Khách hàng không mở thêm khoản vay hoặc thẻ mới tại TCTD khác trong 6 tháng qua (nhóm 0) được cộng $+6$ điểm. Nhóm mở thêm 1 - 2 TCTD bị trừ $-1$ điểm, và nhóm từ 3 TCTD trở lên bị trừ $-8$ điểm. Chênh lệch $14$ điểm phản ánh sát mức gia tăng rủi ro thực tế (từ $2.15\%$ lên $8.95\%$) mà vẫn giữ cấu trúc xếp hạng và hiệu chuẩn của mô hình hồi quy chính.
{: .notice--success}

---

## 4. Tuân thủ khung quản trị rủi ro mô hình theo Thông tư 83/2025/TT-NHNN và SR 26-2

Việc chuyển đổi thang điểm và các điều chỉnh thủ công (*overlay* hoặc *expert adjustment*) là khâu nhạy cảm, chịu sự giám sát chặt chẽ theo quy định quản trị rủi ro mô hình:

- **Tính nhất quán và sử dụng thực chất (Điều 27):** Ngân hàng phải bảo đảm kết quả xếp hạng từ A-score phản ánh đúng mức rủi ro của khách hàng và được tích hợp đồng bộ vào quy trình cấp tín dụng, quản lý hạn mức và trích lập dự phòng. Mọi quy tắc quy đổi từ điểm sang hạng tín dụng (*Rating Grades*) và $PD$ tương ứng phải được văn bản hóa rõ ràng.
- **Kiểm soát qua ba tuyến bảo vệ (Điều 56 và Điều 57):**
  - Điều chỉnh điểm ngoại lai và trọng số biến chuyên gia do Tuyến 1 (bộ phận xây dựng mô hình và khối kinh doanh) đề xuất phải được nhận dạng nguyên nhân rủi ro mô hình (Khoản 1 Điều 57), cụ thể là giả định tuyến tính bị vi phạm hoặc thiên kiến chủ quan của chuyên gia.
  - Tuyến 2 (bộ phận kiểm định độc lập) phải thẩm định tính hợp lý của công thức PDO, tác động của làm tròn điểm và độ nhạy (*Sensitivity Analysis*) của biến chuyên gia trước khi phê duyệt đưa vào sử dụng (Khoản 7 Điều 56).
- **Báo cáo nội bộ và theo dõi sau triển khai (Điều 58 và SR 26-2):**
  - A-score KHCN được sử dụng trong hệ thống xếp hạng nội bộ cần có báo cáo rủi ro mô hình định kỳ tối thiểu hằng năm hoặc đột xuất. Báo cáo phải nêu đầy đủ hạn chế phát sinh từ khâu quy đổi điểm và biện pháp khắc phục.

> **Góc nhìn kiểm định độc lập (Tuyến 2) và giám sát theo SR 26-2:** Theo hướng dẫn giám sát SR 26-2 về quản trị rủi ro mô hình dựa trên mức độ trọng yếu (*Materiality-based MRM*), mọi can thiệp thủ công vào đầu ra mô hình định lượng, như bổ sung biến chuyên gia hoặc cắt trần điểm, được xem là điều chỉnh mô hình (*Model Overlays/Overrides*). Ngân hàng phải lưu vết đầy đủ (*Audit Trail*), thiết lập ngưỡng giám sát dịch chuyển phân phối điểm (PSI theo từng dải điểm), và kiểm tra định kỳ xem biến chuyên gia có làm suy giảm khả năng hiệu chuẩn ($PD$ dự báo so với $PD$ thực tế) theo thời gian hay không.
{: .notice--warning}