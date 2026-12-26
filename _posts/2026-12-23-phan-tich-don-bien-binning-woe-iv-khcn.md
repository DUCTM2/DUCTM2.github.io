---
layout: post
title: "Phân tích đơn biến (Univariate Analysis) trong xây dựng Mô hình Thẻ điểm KHCN"
date: 2026-12-23 15:00:00 +0700
permalink: /bai-viet/Phan-tich-don-bien-univariate-analysis-khcn/
description: "Quy trình phân tích đơn biến cho Mô hình Thẻ điểm KHCN gồm biến loại trực tiếp (Knock-out), chuyển đổi nhóm biến (Binning), trọng số bằng chứng (WOE), giá trị thông tin (IV) và bộ 06 tiêu chí sàng lọc chốt Short-list theo Khoản 2a, 2c, 2d Điều 27 Thông tư 83/2025/TT-NHNN và chuẩn mực SR 26-2."
categories: [Credit Risk, Univariate Analysis]
lines: [1, 2, 3]
series: "Line1-build"
series_order: 10
topic: scorecard
stage: Phát triển
tags: [Univariate Analysis, Knock-out, Binning, WOE, Information Value, IV, Short-list, KHCN, TT 83/2025, SR 26-2]
---

Sau khi hoàn tất làm sạch dữ liệu và thiết lập danh sách biến dài (*Long-list*), giai đoạn tiếp theo trong quy trình phát triển mô hình thẻ điểm tín dụng KHCN là **Phân tích đơn biến (Univariate Analysis)**. Mục tiêu cốt lõi của giai đoạn này là sàng lọc, chuyển đổi và đánh giá sức mạnh phân biệt rủi ro của từng biến độc lập riêng lẻ, nhằm rút gọn danh sách biến dài thành danh sách biến ngắn (*Short-list*) đạt chuẩn trước khi đưa vào phân tích đa biến và huấn luyện mô hình.
{: style="margin-top: 0;"}

Dưới góc độ tuân thủ pháp lý tại Việt Nam, việc chuẩn hóa quy trình phân nhóm biến, lượng hóa trọng số bằng chứng (**WOE**) và thiết lập ngưỡng sàng lọc giá trị thông tin (**IV**) là cơ sở bắt buộc để chứng minh hệ thống tiêu chí đánh giá thực chất khả năng trả nợ của khách hàng theo **Khoản 2a, Điều 27 Thông tư số 83/2025/TT-NHNN**. Đồng thời, quy trình này đảm bảo tính minh bạch, khả năng giải trình và lưu trữ hồ sơ phục vụ kiểm định độc lập, kiểm toán nội bộ và thanh tra giám sát theo **Khoản 2c và Khoản 2d, Điều 27**. Đối chiếu với chuẩn mực giám sát quốc tế **SR 26-2**, đây chính là bước hiện thực hóa trụ cột **Tính vững chắc về mặt khái niệm** (*Conceptual Soundness*), giúp ngăn ngừa hiện tượng quá khớp (*Overfitting*) và đảm bảo mối quan hệ kinh tế hợp lý giữa các đặc trưng đầu vào với xác suất vỡ nợ (PD).

Quá trình phân tích đơn biến bao gồm **05 cấu phần trọng yếu** sau đây.

## 1. Biến loại trực tiếp (Knock-out Variables / Policy Rules)

Dựa trên khẩu vị rủi ro và chính sách tín dụng từng thời kỳ của ngân hàng, chỉ những khách hàng đáp ứng các điều kiện tiên quyết tối thiểu mới được đưa vào luồng chấm điểm định lượng. Những tiêu chí sàng lọc bắt buộc này được gọi là **biến loại trực tiếp** (*Knock-out Variables*). Các hồ sơ vi phạm điều kiện loại trực tiếp sẽ bị hệ thống khởi tạo khoản vay (LOS) tự động từ chối ngay tại vòng sơ loại mà không cần chạy qua mô hình thẻ điểm.

**Bảng 1: Ví dụ các biến loại trực tiếp thường áp dụng tại các ngân hàng thương mại**

| STT | Thẻ điểm áp dụng | Biến loại trực tiếp (Knock-out Rules) |
| :---: | :--- | :--- |
| **1** | Vay thế chấp (*Mortgage*) | • Khách hàng đang có dư nợ xấu (NPL – Nhóm 3, 4, 5) tại ngân hàng hoặc tại các tổ chức tín dụng khác (CIC) tại thời điểm quan sát.%%BR%%• Khách hàng thuộc danh sách cảnh báo gian lận, rửa tiền hoặc vi phạm quy định pháp lý về độ tuổi vay vốn. |
| **2** | Vay tín chấp (*Unsecured Loan*) | • Khách hàng đang phát sinh dư nợ xấu (NPL) tại thời điểm quan sát.%%BR%%• Khách hàng có nợ nhóm 2 (nợ cần chú ý) tại thời điểm đề nghị vay vốn. |
| **3** | Thẻ tín dụng (*Credit Card*) | • Khách hàng đang có dư nợ xấu (NPL) tại thời điểm quan sát.%%BR%%• Khách hàng có thẻ tín dụng rơi vào nhóm 2 từ 02 lần trở lên trong vòng 12 tháng trước thời điểm quan sát.%%BR%%• Khách hàng từng phát sinh dư nợ rơi vào nhóm NPL trong vòng 12 tháng trước thời điểm quan sát. |

## 2. Chuyển đổi nhóm biến (Binning Transformation)

Trước khi đưa các biến độc lập vào mô hình hồi quy Logistic, dữ liệu thô cần trải qua hai lần chuyển đổi toán học liên tiếp: đầu tiên là **Chuyển đổi nhóm biến** (*Binning Transformation*), sau đó là **Chuyển đổi WOE** (*Weight of Evidence*).

Chuyển đổi nhóm biến là kỹ thuật ánh xạ một biến liên tục hoặc một biến rời rạc có quá nhiều giá trị thành một tập hợp gồm ít nhóm giá trị (*bins*) hơn. Kỹ thuật này mang lại ba lợi ích trọng yếu trong mô hình hóa rủi ro tín dụng:

1. Nắm bắt được các mối quan hệ phi tuyến tính giữa đặc trưng khách hàng và rủi ro vỡ nợ.
2. Làm rõ xu hướng rủi ro giữa biến độc lập với cờ chỉ báo khách hàng tốt/xấu, đồng thời cô lập được nhóm dữ liệu khuyết thiếu (*Missing bin*) hoặc giá trị ngoại lai (*Outliers*).
3. Gia tăng độ tin cậy thống kê thông qua việc đảm bảo mỗi nhóm đều có quy mô mẫu đủ lớn.

Nhìn chung, mục tiêu của chuyển đổi nhóm biến là cân bằng đồng thời ba yếu tố: (i) tối đa hóa Giá trị thông tin (IV) tổng thể của biến; (ii) giảm thiểu số lượng nhóm để xu hướng rủi ro trực quan, dễ giải trình; và (iii) đảm bảo mỗi nhóm chiếm tỷ lệ mẫu tối thiểu theo quy định (thường từ 5% trở lên).

![Biểu đồ so sánh tỷ lệ vỡ nợ Bad Rate trước và sau khi thực hiện Binning]({{'/assets/img/vi-du-binning.jpg'|relative_url}})
*Hình 1: So sánh tỷ lệ vỡ nợ (Bad Rate) trước và sau khi thực hiện chuyển đổi nhóm biến (Binning).*

**Giải thích hình minh họa:**: So sánh biến Tỷ lệ sử dụng hạn mức thẻ trước và sau khi Binning. Ở dạng biến thô, đường Bad Rate biến động thất thường do nhiễu mẫu (noise) với chỉ số IV = 0.337 thiếu ổn định. Sau khi phân nhóm tối ưu, biến thiết lập xu hướng đơn điệu rõ rệt và đạt IV = 0.34 — vừa bảo toàn trọn vẹn sức mạnh phân biệt rủi ro, vừa loại bỏ nhiễu ngẫu nhiên và khớp với lập luận kinh tế kỳ vọng.

### 2.1. Các phương pháp phân khoảng sơ bộ

* **Đối với biến phân loại / thứ bậc** (*Categorical / Ordinal Variables*): Tiến hành phân khoảng dựa trên các nhóm giá trị tự nhiên có sẵn, sau đó gộp các nhóm có tỷ lệ vỡ nợ tương đồng hoặc tách nhóm nếu cần thiết.
  * *Ví dụ minh họa:* Biến Trình độ học vấn gồm 6 nhóm ban đầu (Chưa tốt nghiệp THPT, THPT, Trung cấp, Cao đẳng, Đại học, Sau đại học). Qua phân tích thực nghiệm, nhóm Trung cấp và Cao đẳng có quy mô mẫu nhỏ (dưới 4%) và tỷ lệ vỡ nợ tương đương nhau (khoảng 5,2%), nên đội ngũ phát triển mô hình gộp hai nhóm này thành "Trung cấp / Cao đẳng" để đảm bảo tỷ lệ mẫu tối thiểu và tính ổn định của tham số.
* **Đối với biến dạng số liên tục** (*Numerical / Continuous Variables*): Có thể áp dụng một trong bốn phương pháp sau:
  1. **Phân khoảng đều nhau** (*Equal-width Binning*): Chia dải giá trị của biến thành các khoảng có độ rộng bằng nhau.
  2. **Phân khoảng theo phân vị đều nhau** (*Equal-frequency / Percentile Binning*): Chia tổng thể mẫu thành các nhóm có số lượng quan sát bằng nhau (ví dụ: 10 nhóm decile, mỗi nhóm chiếm 10% tổng mẫu).
  3. **Phân khoảng tự động dựa trên thuật toán tối ưu hóa** (*Algorithmic / Optimal Binning*), triển khai qua quy trình 3 bước:
     * **Bước 1:** Tự động chia biến thành n nhóm sơ bộ (ví dụ n = 20) theo ngưỡng phân vị (*percentile*).
     * **Bước 2:** Kiểm tra quy mô từng nhóm. Nếu nhóm nào có tỷ lệ mẫu nhỏ hơn ngưỡng tối thiểu (ví dụ dưới 5%), thuật toán tự động gộp nhóm đó với nhóm liền kề cho đến khi tất cả các nhóm đều đạt ngưỡng.
     * **Bước 3:** Tiếp tục gộp các nhóm liền kề có tỷ lệ vỡ nợ tương tự nhau (dựa trên kiểm định thống kê Chi-square hoặc cây quyết định), với điều kiện mức suy giảm IV sau khi gộp không vượt quá ngưỡng cho phép, đồng thời đảm bảo số lượng nhóm cuối cùng luôn ít nhất là 2.
  4. **Phân khoảng dựa trên ngưỡng nghiệp vụ đầu vào** (*Expert-driven / Custom Cut-offs*): Chia nhóm theo các mốc chuẩn sẵn có trong chính sách tín dụng (ví dụ: các mốc độ tuổi 22, 30, 45, 60).

### 2.2. Bốn tiêu chí rà soát và hiệu chỉnh ngưỡng phân khoảng cùng chuyên gia

Sau khi có kết quả phân khoảng tự động, đội ngũ phát triển mô hình cần phối hợp chặt chẽ với chuyên gia nghiệp vụ tín dụng để hiệu chỉnh ngưỡng cắt dựa trên 04 tiêu chí cốt lõi, đáp ứng yêu cầu giải trình theo SR 26-2 và Khoản 2a, Điều 27 Thông tư 83/2025/TT-NHNN:

1. **Tính trực quan** (*Intuitiveness*): Điều chỉnh các điểm cắt lẻ thành các con số tròn trịa, dễ hiểu và thuận tiện cho công tác phê duyệt, vận hành (ví dụ: làm tròn thời gian cư trú thành dưới 1 năm, từ 1 đến dưới 3 năm, từ 3 năm trở lên).
2. **Tính đơn điệu** (*Monotonicity*): Xu hướng biến động của tỷ lệ vỡ nợ hoặc giá trị WOE qua các nhóm liền kề phải tăng hoặc giảm nhất quán, phù hợp với quy luật kinh tế (ngoại trừ một số biến đặc thù có xu hướng hình chữ U như Độ tuổi).
3. **Tỷ lệ mẫu tối thiểu** (*Minimum Bin Size*): Gộp các nhóm có tỷ trọng quan sát quá nhỏ (thường dưới 5%) để tránh ước lượng sai lệch khi mẫu biến động nhẹ trong giai đoạn vận hành thực tế.
4. **Ý nghĩa kinh doanh** (*Business Intuition*): Cấu trúc phân nhóm phải phù hợp với đặc thù sản phẩm, khẩu vị rủi ro và được xác nhận đồng thuận bởi các chuyên gia thẩm định, phê duyệt tín dụng của ngân hàng.

## 3. Chuyển đổi WOE (Weight of Evidence)

Mô hình hồi quy Logistic chuẩn không thể xử lý trực tiếp các biến phân loại hoặc biến đã phân nhóm dưới dạng nhãn thứ bậc. Thay vì tạo (n − 1) biến giả nhị phân (*Dummy Variables*) làm phình số lượng tham số và gây đa cộng tuyến, thông lệ ngành áp dụng phương pháp **Chuyển đổi Trọng số bằng chứng** (*Weight of Evidence – WOE*).

Phương pháp WOE giúp chuẩn hóa mọi biến về cùng một đơn vị đo lường tuyến tính với log-odds của xác suất vỡ nợ, xử lý mượt mà nhóm dữ liệu thiếu (*Missing bin*) và phản ánh trực diện sức mạnh phân biệt rủi ro của từng nhóm. Công thức tính WOE cho nhóm thứ i:

$$
\text{WOE}_i = \ln\left(\frac{g_i/G}{b_i/B}\right)
$$

Trong đó:
* $g_i$: Số lượng khách hàng tốt (*Good*) thuộc nhóm i.
* $b_i$: Số lượng khách hàng xấu (*Bad*) thuộc nhóm i.
* $G$: Tổng số khách hàng tốt trong toàn bộ mẫu phát triển, $G = \sum g_i$.
* $B$: Tổng số khách hàng xấu trong toàn bộ mẫu phát triển, $B = \sum b_i$.

Tử số $g_i/G$ là tỷ trọng khách hàng tốt của nhóm i trong toàn mẫu, còn mẫu số $b_i/B$ là tỷ trọng khách hàng xấu của nhóm i trong toàn mẫu.

**Diễn giải giá trị WOE:**
* WOE_i dương: Tỷ lệ khách hàng tốt tại nhóm i cao hơn mức trung bình toàn danh mục (rủi ro thấp hơn trung bình).
* WOE_i âm: Tỷ lệ khách hàng xấu tại nhóm i cao hơn mức trung bình toàn danh mục (rủi ro cao hơn trung bình).
* WOE_i bằng 0: Mức rủi ro của nhóm i tương đương mức trung bình chung của toàn danh mục.

**Diễn giải giá trị WOE:**

* $\text{WOE}_i > 0$ (dương): Tỷ lệ khách hàng tốt tại nhóm $i$ cao hơn mức trung bình toàn danh mục (rủi ro thấp hơn trung bình).
* $\text{WOE}_i < 0$ (âm): Tỷ lệ khách hàng xấu tại nhóm $i$ cao hơn mức trung bình toàn danh mục (rủi ro cao hơn trung bình).
* $\text{WOE}_i = 0$ (bằng 0): Mức rủi ro của nhóm $i$ tương đương mức trung bình chung của toàn danh mục.

**Bảng 2: Ví dụ minh họa tính toán WOE cho biến "Tuổi của khách hàng tại thời điểm quan sát"** (Giả định G = 9.000 khách hàng tốt và B = 1.000 khách hàng xấu)

| Nhóm độ tuổi | Số KH Tốt (g_i) | Số KH Xấu (b_i) | Tỷ trọng KH Tốt (g_i/G) | Tỷ trọng KH Xấu (b_i/B) | Giá trị WOE_i |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Dưới 25 tuổi | 1.350 | 250 | 15,00% | 25,00% | -0,5108 |
| Từ 25 đến dưới 35 tuổi | 3.150 | 400 | 35,00% | 40,00% | -0,1335 |
| Từ 35 đến dưới 45 tuổi | 2.700 | 230 | 30,00% | 23,00% | +0,2657 |
| Từ 45 tuổi trở lên | 1.800 | 120 | 20,00% | 12,00% | +0,5108 |
| **Tổng cộng** | **G = 9.000** | **B = 1.000** | **100,00%** | **100,00%** | — |

> **L1 · Kinh nghiệm thực chiến tại Bước Binning & WOE:** Khi kiểm tra tính đơn điệu, đừng chỉ nhìn vào số liệu tổng thể mà cần xem thêm biểu đồ Bad Rate theo từng nhóm qua các kỳ quan sát (*Out-of-time*). Một biến có WOE đơn điệu trên mẫu phát triển nhưng bị đảo chiều ở giai đoạn sau thường là dấu hiệu nhiễu mẫu hoặc thay đổi cấu trúc danh mục, và nên được đánh giá lại trước khi đưa vào Short-list.
{: .callout .l1}

## 4. Giá trị thông tin (Information Value – IV)

Nếu WOE đo lường khả năng phân biệt rủi ro của từng nhóm riêng lẻ bên trong một biến, thì **Giá trị thông tin** (*Information Value – IV*) là thước đo tổng hợp đánh giá sức mạnh dự báo của cả biến độc lập đối với biến mục tiêu Tốt/Xấu. Bắt nguồn từ Lý thuyết thông tin (*Information Theory*), IV được tính bằng tổng tích số giữa chênh lệch tỷ trọng Tốt/Xấu và giá trị WOE qua tất cả $n$ nhóm của biến:

$$
\text{IV} = \sum_{i=1}^{n} \left(\frac{g_i}{G} - \frac{b_i}{B}\right) \times \text{WOE}_i
$$

**Bảng 3: Ví dụ minh họa tính toán IV cho biến "Số lượng TCTD đang có quan hệ dư nợ tại thời điểm quan sát"** (Giả định G = 9.000, B = 1.000)

| Nhóm số lượng TCTD | Số KH Tốt (g_i) | Số KH Xấu (b_i) | Chênh lệch tỷ trọng (g_i/G − b_i/B) (1) | Giá trị WOE_i (2) | Thành phần IV (1) × (2) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| 0 – 1 TCTD | 4.500 | 250 | 0,50 − 0,25 = +0,25 | +0,6931 | 0,1733 |
| 2 TCTD | 2.700 | 300 | 0,30 − 0,30 = 0,00 | 0,0000 | 0,0000 |
| 3 TCTD | 1.260 | 250 | 0,14 − 0,25 = −0,11 | −0,5798 | 0,0638 |
| Từ 4 TCTD trở lên | 540 | 200 | 0,06 − 0,20 = −0,14 | −1,2040 | 0,1686 |
| **Tổng cộng** | **9.000** | **1.000** | — | — | **IV = 0,4057** |

Với IV = 0,4057, biến "Số lượng TCTD đang có quan hệ dư nợ" có năng lực phân biệt rủi ro cao và được ưu tiên đưa vào Short-list.

**Bảng 4: Quy chuẩn diễn giải chỉ số IV theo thông lệ ngành và cách thức ứng xử**

| Khoảng giá trị IV | Mức độ phân biệt rủi ro | Nguyên tắc ứng xử trong phát triển mô hình |
| :--- | :--- | :--- |
| IV < 0,02 | Không có khả năng phân biệt (*Unpredictive*) | Loại khỏi Short-list. Trường hợp IV xấp xỉ 0,02 nhưng biến có ý nghĩa nghiệp vụ đặc biệt quan trọng thì cần xin ý kiến chuyên gia để cân nhắc giữ lại. |
| 0,02 ≤ IV < 0,10 | Khả năng phân biệt thấp (*Weak*) | Thỏa mãn điều kiện tối thiểu để đưa vào Short-list. |
| 0,10 ≤ IV < 0,30 | Khả năng phân biệt trung bình (*Medium*) | Thỏa mãn điều kiện đưa vào Short-list. |
| 0,30 ≤ IV < 0,50 | Khả năng phân biệt cao (*Strong*) | Thỏa mãn điều kiện đưa vào Short-list. |
| IV ≥ 0,50 | Quá tốt đến mức đáng ngờ (*"Too good to be true"*) | Bắt buộc kiểm tra nguy cơ rò rỉ dữ liệu tương lai (*Data Leakage*) hoặc biến trùng lặp trực tiếp với định nghĩa vỡ nợ (ví dụ: biến trạng thái quá hạn hiện tại). Chỉ đưa vào Short-list khi có giải trình rõ ràng và được chuyên gia phê duyệt. |

## 5. Bộ tiêu chí sàng lọc đơn biến để chốt Danh sách biến ngắn (Short-list)

Kết thúc giai đoạn phân tích đơn biến, từng biến trong Long-list được đánh giá tổng thể qua **06 tiêu chí sàng lọc chuẩn hóa**. Chỉ những biến vượt qua đầy đủ các ngưỡng chấp nhận (hoặc thuộc trường hợp ngoại lệ có phê duyệt) mới được đưa vào Short-list cho bước phân tích đa biến tiếp theo.

**Bảng 5: Bộ tiêu chí sàng lọc đơn biến chuẩn hóa**

| STT | Tiêu chí đánh giá | Ngưỡng chấp nhận | Các trường hợp ngoại lệ và nguyên tắc xử lý |
| :---: | :--- | :---: | :--- |
| **1** | Tỷ lệ nhập liệu sai | < 5% | • Chỉ áp dụng đối với các biến nội bộ thu thập thủ công.%%BR%%• Với biến trọng yếu được chuyên gia phê duyệt, có thể đưa vào phân tích đơn biến kể cả khi tỷ lệ nhập sai trên 5% (sau khi đã xử lý làm sạch). |
| **2** | Tỷ lệ không lô-gic | < 5% | • Đối với một số biến quan trọng có tỷ lệ không lô-gic xấp xỉ ngưỡng 5%, có thể cân nhắc đưa vào Short-list kèm ghi chú giám sát chất lượng dữ liệu. |
| **3** | Tỷ lệ rỗng (*Missing Rate*) | < 25% | • Với biến quan trọng có tỷ lệ rỗng xấp xỉ 25% (hoặc các biến CIC mang bản chất đặc thù như "Chưa từng phát sinh thẻ tín dụng"), có thể cân nhắc giữ lại nếu nhóm Missing bin thể hiện khả năng phân biệt rủi ro rõ rệt. |
| **4** | Tỷ lệ mẫu tối thiểu theo từng nhóm | ≥ 5% | • Một số biến đặc thù có tỷ lệ mẫu tại nhóm rủi ro cao dưới 5% phản ánh đúng thực tế danh mục vẫn được chấp nhận. Ví dụ: biến Nhóm nợ cao nhất của thẻ tín dụng trong 12 tháng qua có tỷ lệ khách hàng thuộc nhóm 3, 4, 5 dưới 5% là hoàn toàn hợp lý. |
| **5** | Giá trị thông tin (IV) | ≥ 0,02 | • Các biến quan trọng có IV xấp xỉ 0,02 (hoặc IV ≥ 0,50 đã loại trừ nguy cơ Data Leakage) có thể cân nhắc đưa vào Short-list khi có ý kiến thống nhất của chuyên gia. |
| **6** | Ý nghĩa kinh doanh | Phù hợp 100% | • Không có trường hợp ngoại lệ: mọi biến có xu hướng WOE trái ngược hoàn toàn với quy luật kinh tế đều bị loại bỏ để đảm bảo tính giải trình của mô hình. |

> **L2 & L3 · Góc nhìn Kiểm định độc lập & Kiểm toán nội bộ:**
> * **Đối với Tuyến phòng thủ thứ hai (Model Validation):** Kiểm tra xem các ngưỡng IV, Missing Rate, tỷ lệ mẫu tối thiểu và các ngoại lệ đã đưa vào Short-list có được lựa chọn dựa trên bằng chứng thống kê hay không. Đồng thời, đánh giá tính đơn điệu của WOE trên cả mẫu phát triển lẫn mẫu Out-of-time, và xác nhận không có biến nào được giữ lại chỉ vì IV cao nhưng vi phạm logic kinh tế.
> * **Đối với Tuyến phòng thủ thứ ba (Internal Audit):** Đối chiếu bảng tính WOE, IV và kịch bản Binning (SQL/Python) với hồ sơ đã phê duyệt; kiểm tra mọi trường hợp ngoại lệ ở Bảng 5 đều có biên bản ý kiến chuyên gia và thẩm quyền phê duyệt rõ ràng, đồng thời lưu đầy đủ hồ sơ theo Khoản 2d, Điều 27 Thông tư 83/2025/TT-NHNN.
{: .callout .l2}
