---
layout: post
title: "Phân tích đa biến (Multivariate Analysis) trong xây dựng Mô hình Xếp hạng Tín dụng KHCN: Lý thuyết, Thực tiễn và Tuân thủ Thông tư 83/2025/TT-NHNN"
date: 2026-12-26 15:00:00 +0700
permalink: /bai-viet/Phan-tich-da-bien-multivariate-analysis-khcn/
description: "Quy trình phân tích đa biến cho Mô hình Thẻ điểm KHCN gồm kiểm soát đa cộng tuyến (Pearson, Spearman, VIF), hồi quy Logistic với hệ số chuẩn hóa và tỷ trọng biến, đánh giá sức mạnh phân biệt (AR, K-S), lựa chọn mô hình hai tầng Nội bộ - CIC và các kỹ thuật hiện đại (LASSO, Elastic Net, SHAP, Bootstrap), theo Điều 27, 56, 57, 58 Thông tư 83/2025/TT-NHNN và chuẩn mực SR 26-2."
categories: [Credit Risk, Multivariate Analysis]
lines: [1, 2, 3]
series: "Line1-build"
series_order: 11
topic: scorecard
stage: Phát triển
tags: [Multivariate Analysis, Multicollinearity, VIF, Logistic Regression, AR, K-S, Modular Approach, LASSO, SHAP, Bootstrap, KHCN, TT 83/2025, SR 26-2]
---
Nếu phân tích đơn biến (*Univariate Analysis*) giúp sàng lọc từng nhân tố độc lập về mặt thống kê, thì **phân tích đa biến (*Multivariate Analysis*)** là bước quyết định cấu trúc toán học của mô hình xếp hạng tín dụng Khách hàng cá nhân (KHCN). Ở giai đoạn này, các biến được đặt trong mối tương tác đồng thời nhằm tối ưu khả năng phân tách rủi ro, xác lập tỷ trọng điểm số và bảo đảm tính giải thích được theo chuẩn mực giám sát hiện hành.

Đặc biệt, khi **Thông tư 83/2025/TT-NHNN** của Ngân hàng Nhà nước (hiệu lực từ 01/07/2026) lần đầu thiết lập khuôn khổ pháp lý toàn diện về Quản lý rủi ro mô hình (*Model Risk Management - MRM*), tiệm cận chuẩn mực quốc tế như **SR 26-2** của Cục Dự trữ Liên bang Mỹ (Fed; văn bản này được xem là cập nhật và thay thế chuẩn mực SR 11-7 trước đây), quy trình phân tích đa biến cho thẻ điểm KHCN không còn chỉ là bài toán tối ưu thống kê. Nó phải gắn chặt với tính minh bạch, phân cấp rủi ro mô hình và kiểm định độc lập theo ba tuyến bảo vệ.

## 1. Phân tích Tương quan và Kiểm soát Đa cộng tuyến (Multicollinearity)

Trước khi đưa biến vào mô hình hồi quy, nhà phát triển cần loại bỏ các biến phản ánh thông tin trùng lặp. Nếu hai hay nhiều biến có tương quan cao cùng tồn tại trong mô hình, đa cộng tuyến sẽ làm sai lệch ước lượng hệ số, gây mất ổn định dấu (ví dụ một biến đáng lẽ làm tăng điểm lại mang dấu âm) và làm giảm khả năng diễn giải ý nghĩa kinh doanh.

### 1.1. Các thước đo tương quan, công thức và ngưỡng chuẩn

Trong xây dựng thẻ điểm tín dụng KHCN, ngân hàng thường kết hợp đồng thời ba công cụ sau:

| Thước đo | Công thức toán học | Bản chất đo lường | Ngưỡng chuẩn (Benchmark) |
| :--- | :--- | :--- | :--- |
| **Pearson** ($r_{ij}$) | $$r_{ij} = \frac{\sum_{t=1}^{n} (x_{ti} - \bar{x}_i)(x_{tj} - \bar{x}_j)}{\sqrt{\sum_{t=1}^{n} (x_{ti} - \bar{x}_i)^2 \sum_{t=1}^{n} (x_{tj} - \bar{x}_j)^2}}$$ | Tương quan **tuyến tính** giữa hai biến (thường dùng sau khi mã hóa $WoE$). | Loại bớt 1 biến nếu $\lvert r_{ij} \rvert \ge 0.5$ (hoặc $\ge 0.6$ tùy khẩu vị rủi ro của ngân hàng). |
| **Spearman** ($\rho_{ij}$) | $\rho_{ij} = 1 - \frac{6 \sum_{t=1}^{n} d_t^2}{n(n^2 - 1)}$ | Tương quan **đơn điệu** dựa trên thứ hạng (*rank*), không nhạy cảm với giá trị ngoại lai. | Cảnh báo nếu $\lvert \rho_{ij} \rvert \ge 0.5$ trên dữ liệu thô có phân phối lệch. |
| **VIF** ($VIF_j$) | $VIF_j = \frac{1}{1 - R_j^2}$ | Mức độ **đa cộng tuyến bội** của biến $x_j$ với toàn bộ các biến còn lại. | $< 2.5$: an toàn<br>$2.5 - 5.0$: cần xem xét<br>$\ge 5.0$: bắt buộc loại bỏ |

> **Chú thích ký hiệu:** Trong công thức Spearman, $d_t = \text{rank}(x_{ti}) - \text{rank}(x_{tj})$ là chênh lệch thứ hạng của quan sát thứ $t$, còn $n$ là cỡ mẫu. Trong công thức VIF, $R_j^2$ là hệ số xác định khi hồi quy biến $x_j$ theo tất cả các biến độc lập khác trong mô hình.
{: .notice--info}

### 1.2. Xử lý khi Pearson và Spearman cho kết quả mâu thuẫn

Trong dữ liệu KHCN thực tế, một cặp biến có thể tương quan cao theo phương pháp này nhưng thấp theo phương pháp kia. Bảng dưới đây tổng hợp nguyên tắc xử lý:

| Tình huống mâu thuẫn | Nguyên nhân bản chất | Quyết định xử lý khuyến nghị |
| :--- | :--- | :--- |
| **Spearman cao** ($\lvert \rho \rvert \ge 0.5$)<br>**Pearson thấp** ($\lvert r \rvert < 0.5$) | Hai biến có quan hệ đồng biến hoặc nghịch biến **phi tuyến** (ví dụ *số dư tiền gửi bình quân* và *hạn mức thẻ tín dụng* đều lệch phải mạnh). Khi phân nhóm $WoE$, quan hệ này bị tuyến tính hóa và gây đa cộng tuyến thực sự. | **Coi như có tương quan cao và loại bớt 1 biến.** Không giữ cả hai chỉ vì Pearson trên biến thô thấp. |
| **Pearson cao** ($\lvert r \rvert \ge 0.5$)<br>**Spearman thấp** ($\lvert \rho \rvert < 0.5$) | Thường do vài điểm ngoại lai cực đoan kéo đường hồi quy tuyến tính lệch đi, trong khi phần lớn khách hàng không có liên hệ thứ hạng rõ rệt. | Xử lý ngoại lai và kiểm tra lại Pearson **sau khi biến đổi $WoE$**. Nếu $\lvert r_{WoE} \rvert < 0.5$ và $VIF < 2.5$, có thể giữ cả hai khi chúng khác bản chất nghiệp vụ. |

### 1.3. Tiêu chí lựa chọn biến và yêu cầu của Điều 27 Thông tư 83/2025/TT-NHNN

Khi hai biến thực sự trùng lặp thông tin, việc giữ biến nào cần sự phối hợp giữa bộ phận phát triển mô hình và chuyên gia nghiệp vụ, dựa trên ba tiêu chí cốt lõi:

1. **Tính sẵn có và độ tin cậy dữ liệu:** Ưu tiên thông tin thu thập tự động từ hệ thống khởi tạo khoản vay (LOS), Core Banking hoặc CIC; hạn chế biến nhập tay trên tờ trình dễ sai sót.
2. **Ý nghĩa kinh tế - tín dụng:** Ưu tiên biến phản ánh trực tiếp nguyên nhân gốc rễ của rủi ro vỡ nợ.
3. **Sức mạnh phân biệt đơn biến:** Ưu tiên biến có Giá trị thông tin ($IV$) cao hơn.

> **Góc độ tuân thủ Điều 27 Thông tư 83/2025/TT-NHNN:** Theo Điều 27 về hệ thống xếp hạng tín dụng nội bộ, các tiêu chí đánh giá khả năng trả nợ phải bao quát cả yếu tố nội tại lẫn tác động từ môi trường kinh doanh, đồng thời vận hành thông suốt trên hạ tầng công nghệ thông tin của ngân hàng. Vì vậy, ở bước chọn biến theo tương quan, nhà xây dựng mô hình nên ưu tiên các biến có thể trích xuất tự động, theo thời gian thực từ hệ thống phê duyệt, thay vì các biến chỉ tồn tại trên hồ sơ giấy.
{: .notice--warning}

## 2. Mô hình Hồi quy Logistic và Chuẩn hóa Tỷ trọng

Trong phân khúc KHCN, dù các thuật toán học máy được nghiên cứu rộng rãi, **hồi quy Logistic** vẫn giữ vị thế tiêu chuẩn tại các ngân hàng thương mại. Lý do là mô hình tuyến tính trên thang đo log-odds, khả năng giải thích rõ lý do từ chối tín dụng và dễ quy đổi thành bảng điểm (*Scorecard*) để triển khai trên hệ thống.

### 2.1. Phương trình mô hình và ước lượng hợp lý cực đại (MLE)

Hồi quy Logistic mô hình hóa mối quan hệ giữa $k$ biến độc lập đã biến đổi ($x_1, x_2, \dots, x_k$) và xác suất xảy ra sự kiện xấu $p$, với biến phụ thuộc $Y \in \{0, 1\}$ (trong đó $0$ là khách hàng Tốt, $1$ là khách hàng Xấu):

$$
\text{logit}(p) = \ln\left(\frac{p}{1-p}\right) = \beta_0 + \beta_1 x_1 + \beta_2 x_2 + \dots + \beta_k x_k
$$

Trong đó $\beta_0$ là hệ số chặn và $\beta_i$ là các hệ số hồi quy, được ước lượng bằng **phương pháp hợp lý cực đại (*Maximum Likelihood Estimation - MLE*)**. Khi biến $x_i$ được mã hóa theo $WoE = \ln(\%\text{Good} / \%\text{Bad})$, giá trị $WoE$ càng cao thì tỷ lệ khách hàng tốt càng lớn. Do đó, về mặt logic nghiệp vụ, **tất cả các hệ số $\beta_i$ bắt buộc phải mang dấu âm ($\beta_i < 0$)**.

### 2.2. Hệ số hồi quy chuẩn hóa và tỷ trọng biến

Phương sai của các biến sau khi mã hóa $WoE$ khác nhau: biến mạnh có biên độ $WoE$ rộng, biến yếu có biên độ hẹp. Để so sánh tầm quan trọng tương đối giữa các biến, ta tính **hệ số hồi quy chuẩn hóa** ($b_i$):

$$
b_i = \beta_i \cdot \frac{\pi}{\sqrt{3} \cdot s_i}
$$

Trong đó $s_i$ là độ lệch chuẩn mẫu của biến $x_i$, còn $\frac{\pi}{\sqrt{3}}$ là độ lệch chuẩn của phân phối logistic chuẩn. Từ các ước lượng $\beta_i$, tỷ trọng đóng góp $w_i$ của mỗi biến trong thẻ điểm được xác định bởi:

$$
w_i = \frac{-\beta_i}{\sum_{j=1}^{k} (-\beta_j)}
$$

> **Ghi chú thực hành:** Ngoài công thức theo hệ số $\beta_i$ ở trên, nhiều ngân hàng tính tỷ trọng dựa trên biên độ điểm tối đa mà mỗi biến tạo ra, để phản ánh sát mức độ phân tán điểm số của từng tiêu chí trên bảng điểm:
>
> $$
> w_i = \frac{\lvert \beta_i \times (\max WoE_i - \min WoE_i) \rvert}{\sum_{j=1}^{k} \lvert \beta_j \times (\max WoE_j - \min WoE_j) \rvert}
> $$
{: .notice--info}

## 3. Đánh giá Sức mạnh Phân biệt của Mô hình

Sau khi ước lượng, hiệu năng phân tách giữa khách hàng Tốt và Xấu cần được kiểm chứng trên ba tập: tập huấn luyện (*In-Sample*), tập kiểm thử ngoài mẫu (*Out-of-Sample - OOS*) và tập kiểm thử ngoài thời gian (*Out-of-Time - OOT*).

### 3.1. Hệ số chính xác (Accuracy Ratio - AR) và đường cong CAP

Đường cong **Mô tả Độ chính xác Tích lũy (*Cumulative Accuracy Profile - CAP*)** được dựng bằng cách sắp xếp khách hàng theo điểm số từ thấp đến cao, sau đó đối chiếu tỷ lệ tích lũy khách hàng xấu (trục tung) với tỷ lệ tích lũy toàn bộ danh mục (trục hoành).

![Đường cong Mô tả Độ Chính xác Tích lũy CAP]({{ '/assets/images/cap-curve.png' | relative_url }})
*Hình 1: Đường cong CAP minh họa diện tích $a_R$ và $a_P$.*

Hệ số chính xác $AR$ (còn gọi là hệ số Gini) đo tỷ lệ cải thiện diện tích của mô hình so với mô hình ngẫu nhiên:

$$
AR = \frac{a_R}{a_R + a_P}
$$

Trong thực hành, thay vì đo diện tích hình học, $AR$ thường được tính trực tiếp qua thống kê phi tham số **Mann-Whitney $U$**:

$$
AR = \frac{2 \times U}{n_G \times n_B} - 1
$$

với

$$
U = W - \frac{1}{2} n_G (n_G + 1) \quad \text{và} \quad W = \sum_{j=1}^{n_G} R_{Gj}
$$

Trong đó $n_G$, $n_B$ lần lượt là số khách hàng Tốt và Xấu trong toàn bộ mẫu, còn $R_{Gj}$ là thứ hạng điểm số của khách hàng Tốt thứ $j$ trong toàn bộ mẫu. Giá trị $AR \in [-1, 1]$. Với thẻ điểm KHCN, đặc biệt là thẻ điểm phê duyệt mới (*Application Scorecard*), $AR$ từ **$0.40$ đến $0.60$** thường được xem là đạt chuẩn tốt.

### 3.2. Thống kê Kolmogorov-Smirnov (K-S)

Thống kê **K-S** đo khoảng cách thẳng đứng lớn nhất giữa hàm phân phối tích lũy thực nghiệm của nhóm khách hàng Xấu ($F_B$) và nhóm khách hàng Tốt ($F_G$) tại các mức điểm:

$$
K\text{-}S = \max_{s} \lvert F_B(s) - F_G(s) \rvert
$$

![Minh họa thống kê K-S]({{ '/assets/images/ks-statistic.png' | relative_url }})
*Hình 2: Khoảng cách lớn nhất giữa phân phối tích lũy khách hàng Xấu và Tốt tại vùng điểm 30–35.*

Tại khoảng điểm 30–35 trong biểu đồ minh họa, tỷ lệ tích lũy khách hàng Xấu đạt $67.18\%$ trong khi khách hàng Tốt chỉ chiếm $23.91\%$, tạo ra mức chênh lệch tối đa $K\text{-}S = 43.27\%$ (thường viết gọn là $43.27$). Giá trị $K\text{-}S$ càng cao thì khả năng phân tách tại điểm cắt (*cut-off*) càng sắc bén.

> **Góc độ tuân thủ Điều 57 và Điều 58 Thông tư 83/2025/TT-NHNN:**
>
> - **Điều 57 (Nhận dạng, theo dõi và kiểm soát rủi ro mô hình):** Các chỉ số $AR$ và $K\text{-}S$ thiết lập ở bước phân tích đa biến là đường cơ sở (*baseline*) để theo dõi định kỳ sau khi thẻ điểm KHCN đi vào vận hành. Nếu $AR$ hoặc $K\text{-}S$ thực tế sụt giảm vượt ngưỡng cảnh báo, ngân hàng phải xác định nguyên nhân (như dịch chuyển phân phối khách hàng hoặc suy giảm chất lượng dữ liệu) và kịp thời khắc phục.
> - **Điều 58 (Báo cáo nội bộ về rủi ro mô hình):** Kết quả phân tích đa biến, chỉ số hiệu năng ($AR$, $K\text{-}S$) và các hạn chế của mô hình phải được tổng hợp đầy đủ vào hồ sơ kỹ thuật, phục vụ báo cáo nội bộ định kỳ tối thiểu hằng năm trình cấp có thẩm quyền.
{: .notice--warning}

## 4. Quy trình Lựa chọn Tổ hợp Mô hình Tốt nhất và Điều chỉnh Tỷ trọng

### 4.1. Phương pháp tiếp cận hai tầng (*Modular Approach*) giữa dữ liệu nội bộ và CIC

Trong thực tế tại Việt Nam, tập biến nội bộ (nhân khẩu học, lịch sử giao dịch tại ngân hàng) và tập biến bên ngoài từ Trung tâm Thông tin Tín dụng Quốc gia Việt Nam (CIC) thường có quy mô khác nhau. Dữ liệu CIC bao quát lịch sử tín dụng toàn hệ thống nên thường có độ phủ và số lượng mẫu rộng hơn. Để tận dụng tối đa nguồn dữ liệu mà không làm mất mẫu, quy trình lựa chọn tổ hợp mô hình được thực hiện qua ba bước:

![Các bước lựa chọn tổ hợp mô hình thẻ điểm cuối cùng]({{ '/assets/images/modular-selection.png' | relative_url }})
*Hình 3: Quy trình lựa chọn tổ hợp mô hình hai tầng giữa khối biến nội bộ và khối biến CIC.*

1. **Phân tích đa biến nội bộ (1):** Chạy hồi quy tổ hợp trên tập mẫu nội bộ để tìm các tổ hợp biến thỏa mãn đồng thời ba tiêu chí:
   - Số lượng biến trong mô hình nội bộ $\ge 5$ (tránh điểm số bị chi phối bởi quá ít thông tin).
   - Tất cả hệ số hồi quy $\beta_i < 0$ (đảm bảo tính nhất quán kinh tế với biến $WoE$).
   - $P\text{-value} \le 0.10$ (hoặc $\le 0.05$ đối với tập mẫu lớn).
2. **Phân tích đa biến CIC (2):** Thực hiện tương tự trên tập mẫu CIC để chọn tổ hợp biến CIC tối ưu nhất.
3. **Phân tích đa biến kết hợp (1) + (2):** Đưa điểm thành phần của mô hình nội bộ tốt nhất và tổ hợp biến CIC tốt nhất vào hồi quy kết hợp để xác định tỷ trọng chung giữa hai khối (ví dụ $70\%$ nội bộ và $30\%$ CIC). Tỷ trọng cuối của từng biến bằng tích giữa tỷ trọng của biến trong mô-đun thành phần và tỷ trọng của mô-đun trong mô hình tổng hợp.

![Minh họa cách tính toán tỷ trọng trong mô hình cuối cùng]({{ '/assets/images/weight-combination.png' | relative_url }})
*Hình 4: Ví dụ phân bổ tỷ trọng kết hợp giữa khối biến nội bộ ($70\%$) và khối biến CIC ($30\%$).*

### 4.2. Điều chỉnh tỷ trọng và cơ chế kiểm soát theo Điều 56 Thông tư 83/2025/TT-NHNN

Khi hồi quy thuần túy tạo ra biến có tỷ trọng quá lớn (gây rủi ro tập trung) hoặc quá nhỏ (không có ý nghĩa thực tiễn), mô hình được điều chỉnh theo năm bước:

![Các bước thực hiện điều chỉnh tỷ trọng]({{ '/assets/images/weight-adjustment.png' | relative_url }})
*Hình 5: Quy trình năm bước khống chế trần, nâng sàn và tái phân bổ tỷ trọng biến.*

1. Giới hạn trần tỷ trọng tối đa của một biến ở mức $30\%$.
2. Nâng sàn tỷ trọng tối thiểu của các biến nhỏ lên $2.5\%$.
3. Tái phân bổ phần chênh lệch từ bước 1 và bước 2 sang các biến còn lại theo tỷ lệ tương ứng.
4. Làm tròn tỷ trọng đến số nguyên phần trăm gần nhất.
5. Kiểm tra và cân chỉnh lần cuối để tổng tỷ trọng bằng đúng $100\%$.

> **Góc độ tuân thủ Điều 56 Thông tư 83/2025/TT-NHNN và chuẩn mực SR 26-2:**
>
> - **Phân loại cấp độ rủi ro mô hình (*Model Tiering*):** Theo Điều 56, ngân hàng phải phân loại mô hình thành ba cấp độ rủi ro (Cao, Trung bình, Thấp) dựa trên mức độ trọng yếu và phạm vi tác động. Thẻ điểm phê duyệt tự động (*Auto-approval*) cho danh mục bán lẻ quy mô lớn thường được xếp vào nhóm Rủi ro Cao hoặc Trung bình, đòi hỏi tiêu chuẩn thẩm định chặt chẽ.
> - **Độc lập ba tuyến bảo vệ (Khoản 7 Điều 56):** Bộ phận phát triển mô hình (Tuyến 1) phải tách bạch với bộ phận kiểm định và quản lý rủi ro mô hình (Tuyến 2) cũng như kiểm toán nội bộ (Tuyến 3). Theo tinh thần của SR 26-2 về kiểm soát phán đoán chuyên gia (*Expert Judgment*) và can thiệp thủ công (*Overrides*), mọi quyết định áp trần $30\%$, nâng sàn $2.5\%$ hay bổ sung biến chuyên gia của Tuyến 1 đều phải được giải trình bằng cơ sở định lượng, đánh giá tác động lên $AR$ và $K\text{-}S$, và chịu sự phản biện, thẩm định độc lập của Tuyến 2 trước khi ban hành.
{: .notice--warning}

---

## 5. Xu hướng Mới trong Phân tích Đa biến Hiện đại

Để khắc phục hạn chế của hồi quy Stepwise truyền thống và nâng cao sức mạnh dự báo cho thẻ điểm KHCN trong kỷ nguyên dữ liệu lớn, nhiều ngân hàng tiên phong đang áp dụng ba nhóm kỹ thuật sau.

### 5.1. Hồi quy điều chuẩn (*Regularized Regression*: LASSO, Ridge, Elastic Net)

Khi danh sách biến đầu vào lên đến hàng trăm (kết hợp dữ liệu Core Banking, CIC, giao dịch thẻ và dữ liệu viễn thông, thương mại điện tử), chọn biến từng bước (Stepwise) hoặc vét cạn mọi tổ hợp rất dễ dẫn đến quá khớp (*Overfitting*): mô hình đạt $AR$ cao trên tập huấn luyện nhưng sụt giảm mạnh khi áp dụng thực tế. Hồi quy điều chuẩn khắc phục điều này bằng cách thêm thành phần phạt (*Penalty term*) vào hàm mục tiêu MLE, nhằm kiểm soát độ lớn của các hệ số $\beta_i$:

- **LASSO ($L_1$ penalty):** Phạt theo tổng giá trị tuyệt đối $\lambda \sum \lvert \beta_i \rvert$. LASSO có khả năng đưa hệ số của các biến nhiễu, ít ý nghĩa về đúng bằng $0$, qua đó chọn biến tự động một cách mượt mà.
- **Ridge ($L_2$ penalty):** Phạt theo tổng bình phương $\lambda \sum \beta_i^2$. Ridge thu nhỏ đồng đều các hệ số và xử lý hiệu quả khi các biến có đa cộng tuyến.
- **Elastic Net:** Kết hợp cả hai hình phạt $L_1$ và $L_2$, vừa loại bỏ biến nhiễu, vừa xử lý tốt các nhóm biến tương quan cao.

> **Ví dụ minh họa:** Giả sử ngân hàng có 40 biến hành vi sử dụng thẻ tín dụng trong 3, 6 và 12 tháng qua (tỷ lệ sử dụng hạn mức trung bình, tỷ lệ sử dụng hạn mức tối đa, số lần vượt hạn mức…). Thay vì thử nghiệm thủ công hàng nghìn tổ hợp, Elastic Net sẽ tự động đưa hệ số của các biến kỳ hạn 3 tháng kém ổn định về $0$, đồng thời giữ lại biến tỷ lệ sử dụng hạn mức bình quân 6 tháng với hệ số $\beta$ ổn định, không bị thổi phồng bởi đa cộng tuyến.
{: .notice--success}

### 5.2. Mô hình học máy làm Mô hình Thách thức kết hợp SHAP

Theo thông lệ quản trị rủi ro mô hình hiện đại (SR 26-2), ngân hàng thường xây dựng song song một mô hình học máy phi tuyến như XGBoost hoặc LightGBM làm **Mô hình Thách thức (*Challenger Model*)** bên cạnh hồi quy Logistic (**Mô hình Chủ lực, *Champion Model***). Sau đó, nhà phân tích dùng thuật toán SHAP (*SHapley Additive exPlanations*) để bóc tách mức đóng góp của từng biến và phát hiện các cặp tương tác phi tuyến (*Interaction Terms*) mà hồi quy tuyến tính bỏ sót. Từ đó, tạo biến ghép mới và đưa ngược trở lại hồi quy Logistic.

> **Ví dụ minh họa:** Khi xây dựng thẻ điểm vay tiêu dùng tín chấp, mô hình Logistic ban đầu đạt $AR = 0.46$, trong khi mô hình thách thức LightGBM đạt $AR = 0.51$. Phân tích SHAP Interaction cho thấy: khách hàng có thu nhập cao nhưng tỷ lệ dư nợ trên thu nhập (DTI) ở mức trung bình vẫn có rủi ro thấp; nhưng nếu khách hàng có thu nhập thấp **và** có từ 3 lần hỏi tin CIC trở lên trong 30 ngày gần nhất, tỷ lệ vỡ nợ tăng mạnh theo cấp số nhân. Dựa trên phát hiện này, chuyên gia tạo thêm biến tương tác giữa *mức thu nhập* × *số lần hỏi tin CIC 30 ngày* và đưa vào hồi quy Logistic. Kết quả là $AR$ tăng lên $0.495$: vừa tiệm cận hiệu năng của học máy, vừa giữ cấu trúc bảng điểm minh bạch để giải trình với Ngân hàng Nhà nước.
{: .notice--success}

### 5.3. Kiểm định độ ổn định tham số (*Bootstrap Stability*) và tính công bằng (*Fairness Testing*)

- **Bootstrap Stability:** Thay vì ước lượng $\beta_i$ một lần duy nhất trên toàn bộ tập huấn luyện, kỹ thuật Bootstrap lấy mẫu có hoàn lại hàng nghìn lần (ví dụ $B = 1.000$) và ước lượng lại mô hình trên từng mẫu con. Nếu biến thực sự vững chắc, dấu của $\beta_i$ phải giữ nguyên dấu âm trong hơn $95\%$ số lần chạy, và khoảng tin cậy của $\beta_i$ phải hẹp.
- **Fairness Testing (Kiểm định tính công bằng):** Rà soát mô hình để bảo đảm thẻ điểm không vô tình tạo ra phân biệt đối xử bất công (*Disparate Impact*) với các nhóm nhân khẩu học được bảo vệ (như giới tính, độ tuổi quá cao hoặc quá thấp, vùng địa lý), ngay cả khi không đưa trực tiếp biến nhạy cảm vào mô hình. Đây là hiện tượng phân biệt gián tiếp qua biến đại diện (*Proxy variables*).

> **Ví dụ minh họa:** Khi kiểm định Bootstrap $1.000$ lần cho thẻ điểm KHCN, biến *thời gian cư trú tại địa chỉ hiện tại* có $\beta = -0.35$, nhưng trong $25\%$ số lần chạy mẫu con, hệ số đổi sang dấu dương hoặc có $P\text{-value} > 0.10$. Điều này cảnh báo biến đang bị chi phối bởi một nhóm nhỏ dữ liệu nhiễu, cần được phân nhóm lại hoặc loại bỏ. Tương tự, nếu Fairness Testing phát hiện biến *mã bưu chính (phường/xã)* khiến tỷ lệ phê duyệt của khách hàng nữ ở khu vực nông thôn thấp bất thường so với nam giới có cùng năng lực tài chính, ngân hàng nên loại bỏ biến địa lý này để bảo đảm công bằng và tuân thủ chuẩn mực quản trị rủi ro mô hình hiện đại.
{: .notice--success}

