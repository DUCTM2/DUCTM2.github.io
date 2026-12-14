---
layout: post
title: "Reject Inference và lệch mẫu chọn (Sample Selection Bias) trong A-Score"
description: "Bản chất của hiện tượng lệch mẫu chọn khi xây dựng mô hình chấm điểm khởi tạo (A-Score), so sánh các kỹ thuật Reject Inference (Parceling, Fuzzy Augmentation, Bivariate Probit) và góc nhìn phản biện của Tuyến 2."
date: 2026-12-14 09:00:00 +0700
lines: [1, 2, 3]
topic: "Phát triển & Vận hành mô hình"
tags: [A-Score, Reject Inference, Sample Selection Bias, Credit Scoring, Model Validation]
---

Khi xây dựng mô hình chấm điểm khởi tạo (**A-Score**), chúng ta chỉ quan sát được trạng thái trả nợ thực tế (`Good` hay `Bad`) của **nhóm khách hàng đã được phê duyệt giải ngân (Accepts)**. Toàn bộ **nhóm khách hàng bị từ chối (Rejects)** không có dữ liệu lịch sử trả nợ tại ngân hàng, dù trong tương lai mô hình A-Score sẽ phải chấm điểm cho **tổng thể toàn bộ hồ sơ nộp vào (Through-the-Door Population – TTD)**.

Sự khác biệt có hệ thống giữa tập mẫu huấn luyện (chỉ gồm người được duyệt) và tập khách hàng mục tiêu ngoài thực tế (bao gồm cả người bị từ chối) tạo ra hiện tượng **lệch mẫu chọn (Sample Selection Bias)**. **Reject Inference** (Suy luận từ chối) chính là tập hợp các kỹ thuật thống kê nhằm gán nhãn trạng thái rủi ro giả định cho nhóm hồ sơ bị từ chối để mở rộng tập huấn luyện về đúng phân phối của tổng thể hồ sơ đầu vào.

## 1. Khi nào lệch mẫu chọn trở nên nghiêm trọng?

Không phải mọi mô hình A-Score đều bị méo nặng do lệch mẫu chọn. Mức độ nghiêm trọng phụ thuộc trực tiếp vào **cơ chế ra quyết định phê duyệt trong giai đoạn thu thập dữ liệu lịch sử**:

* **Trường hợp ít lệch (Missing at Random – MAR):** Quy trình phê duyệt cũ dựa trên các tiêu chí đã nằm gọn trong bộ biến đầu vào của mô hình mới, và tỷ lệ từ chối thấp (`< 20%`). Khi đó, hồi quy Logistic chuẩn trên tập được duyệt (`Known Good/Bad`) vẫn cho ước lượng hệ số góc khá ổn định.
* **Trường hợp lệch nghiêm trọng (Missing Not at Random – MNAR):**
  * Tỷ lệ từ chối hồ sơ cao (`40% – 70%`, thường gặp ở phân khúc thẻ tín dụng hoặc vay tín chấp tiêu dùng).
  * Quyết định từ chối trước đây dựa nhiều vào **đánh giá cảm tính của thẩm định viên** hoặc các quy tắc chặn cứng ngoài mô hình mà dữ liệu không ghi nhận hết.
  * Hệ quả điển hình khi bỏ qua Reject Inference: một biến có thể trông rất "tốt" trên tập được duyệt vì những khách hàng xấu nhất ở nhóm này đã bị thẩm định viên lọc bỏ từ vòng ngoài — dẫn đến mô hình mới gán trọng số sai lệch hoặc thậm chí **ngược dấu kinh tế**.

## 2. So sánh các kỹ thuật Reject Inference phổ biến trong ngân hàng

Trong thực hành xây dựng Scorecard, đội phát triển mô hình thường cân nhắc 4 phương pháp tiếp cận chính:

| Kỹ thuật | Cơ chế hoạt động | Ưu điểm | Hạn chế & Rủi ro |
| :--- | :--- | :--- | :--- |
| **1. Simple Augmentation (Re-weighting)** | Không gán nhãn cho nhóm bị từ chối, mà tăng trọng số (sample weight) cho nhóm được duyệt có đặc điểm tương đồng với nhóm bị từ chối. | Đơn giản, giữ nguyên dữ liệu thật, không tự tạo nhãn giả. | Kém hiệu quả nếu nhóm bị từ chối nằm ở vùng đặc trưng hoàn toàn tách biệt với nhóm được duyệt. |
| **2. Parceling (Phân lô theo dải điểm)** | Dùng mô hình sơ bộ (Known Good/Bad model) chấm điểm cho nhóm bị từ chối, chia thành các dải điểm, sau đó gán ngẫu nhiên nhãn `Bad` với tỷ lệ cao hơn từ `1.5x – 3x` so với nhóm được duyệt cùng dải điểm. | Dễ triển khai, trực quan, phổ biến nhất trong các công cụ xây dựng Scorecard truyền thống. | Phụ thuộc mạnh vào giả định cảm tính về hệ số nhân rủi ro (`uplift factor`); dễ làm méo xác suất `PD` nếu gán quá tay. |
| **3. Fuzzy Augmentation** | Mỗi hồ sơ bị từ chối được nhân đôi thành 2 dòng dữ liệu: 1 dòng mang nhãn `Bad` với trọng số `p` (xác suất vỡ nợ ước tính từ mô hình sơ bộ) và 1 dòng mang nhãn `Good` với trọng số `1 - p`. | Giữ nguyên phân phối xác suất mượt mà, không gây nhiễu ngẫu nhiên như Parceling. | Không bổ sung được thông tin mới nếu mô hình sơ bộ chưa phản ánh được các yếu tố ẩn khiến hồ sơ bị từ chối. |
| **4. Dữ liệu đối chiếu từ CIC (External Bureau Performance)** | Truy vết lịch sử trả nợ tại **các tổ chức tín dụng khác trên CIC** sau 12 tháng của chính những khách hàng từng bị ngân hàng mình từ chối. | **Là tiêu chuẩn vàng (Gold Standard):** dùng hành vi trả nợ thật thay vì suy đoán thống kê. | Tốn chi phí tra cứu CIC hồi tố và chỉ quan sát được những khách hàng sau đó vay được ở nơi khác. |

> **L1 · Thực thi:** Nếu ngân hàng có điều kiện truy vết lịch sử CIC của tập hồ sơ bị từ chối trong quá khứ, hãy luôn ưu tiên phương pháp **External Bureau Performance** thay vì suy luận thuần túy bằng thuật toán. Trong trường hợp bắt buộc phải dùng **Parceling** hoặc **Fuzzy Augmentation**, Tuyến 1 cần lưu lại đầy đủ 2 phiên bản mô hình (trước và sau Reject Inference) để chứng minh rằng kỹ thuật này thực sự cải thiện độ ổn định phân hạng và logic kinh tế của các biến, chứ không chỉ làm thay đổi điểm số một cách nhân tạo.
{: .callout .l1}

## 3. Ba góc nhìn phản biện của Tuyến 2 đối với Reject Inference

Về mặt thống kê học, Reject Inference là một bài toán suy luận trên dữ liệu thiếu không ngẫu nhiên — nghĩa là **không có một kiểm định toán học thuần túy nào chứng minh được kết quả suy luận là đúng 100%** nếu thiếu dữ liệu thực tế bên ngoài. Do đó, Tuyến 2 thường phản biện rất chặt chẽ trên 3 khía cạnh:

1. **Tách bạch rõ Mô hình Phân hạng (Ranking) và Mô hình Hiệu chỉnh Xác suất (Calibration):**
   * Reject Inference có thể hữu ích để điều chỉnh lại trọng số biến phục vụ **xếp hạng rủi ro và thiết lập điểm cắt (Cut-off)** cho danh mục hồ sơ nộp vào.
   * Tuy nhiên, **tuyệt đối không được dùng trực tiếp xác suất đầu ra từ tập dữ liệu đã trộn nhãn giả (Inferred Bads) để làm tham số `PD` tính vốn Basel hay dự phòng IFRS 9**. Tham số `PD` định lượng bắt buộc phải được hiệu chỉnh (Calibrate) trên tập dữ liệu vỡ nợ thực tế đã quan sát được.
2. **Kiểm tra giả định "Tất cả hồ sơ bị từ chối đều xấu hơn":**
   * Nhiều hồ sơ bị từ chối trong quá khứ không phải vì rủi ro tín dụng cao, mà vì lý do vận hành (khách hàng tự rút hồ sơ do thời gian phê duyệt lâu, tài sản bảo đảm không thuộc danh mục nhận thế chấp, hoặc thiếu giấy tờ hành chính). Nếu gộp chung nhóm này vào tập suy luận rủi ro xấu sẽ làm sai lệch nghiêm trọng cấu trúc mô hình.
3. **Đánh giá độ nhạy (Sensitivity Analysis):**
   * Tuyến 2 cần kiểm tra xem khi thay đổi tham số giả định của Reject Inference (ví dụ: thay đổi tỷ lệ gán nhãn `Bad` của nhóm từ chối từ `20%` lên `30%`), thứ tự xếp hạng khách hàng (`Gini` / `Rank Ordering`) có bị đảo lộn hay không.

> **L2 · Rủi ro & Kiểm định:** Trong báo cáo kiểm định mô hình A-Score, Tuyến 2 cần yêu cầu Tuyến 1 tách bạch rõ lý do từ chối trong tập mẫu lịch sử (**Credit Rejects** – từ chối do rủi ro tín dụng, và **Policy/Operational Rejects** – từ chối do chính sách sản phẩm hoặc khách hàng hủy nhu cầu). Reject Inference chỉ được phép áp dụng trên nhóm **Credit Rejects**, đồng thời phải có bước kiểm định độc lập chứng minh quy trình hiệu chỉnh `PD` cuối cùng hoàn toàn không bị nhiễm nhãn giả định.
{: .callout .l2}

## 4. Lộ trình thực hành đề xuất khi xây dựng A-Score mới

Để áp dụng Reject Inference một cách an toàn, có kiểm soát và dễ dàng bảo vệ trước đoàn kiểm định cũng như kiểm toán, đội phát triển mô hình nên đi theo 4 bước chuẩn sau:

1. **Bước 1 — Phân loại lý do từ chối (Reject Reason Segmentation):** Lọc bỏ các hồ sơ bị từ chối do lỗi hệ thống, khách hàng tự hủy hoặc vi phạm điều kiện pháp lý cơ bản; chỉ giữ lại nhóm bị từ chối do yếu tố rủi ro tín dụng.
2. **Bước 2 — Xây dựng mô hình cơ sở (Known Good/Bad Baseline Model):** Huấn luyện mô hình chuẩn trên tập hồ sơ đã giải ngân, kiểm tra kỹ các biến bị ngược dấu hoặc mất ý nghĩa thống kê do hiện tượng lệch mẫu chọn.
3. **Bước 3 — Thử nghiệm đối chứng (Controlled Experiment):** Áp dụng Reject Inference (ưu tiên đối chiếu dữ liệu CIC hoặc Fuzzy Augmentation/Parceling có kiểm soát) và so sánh bảng `WOE`, dấu của hệ số hồi quy và phân phối điểm số trên toàn bộ tập `Through-the-Door` giữa mô hình cơ sở và mô hình sau suy luận.
4. **Bước 4 — Hiệu chỉnh độc lập (Clean Calibration):** Khóa cố định cấu trúc trọng số và bảng điểm từ Bước 3, sau đó quay trở lại tập dữ liệu thực tế (`Observed Accepts`) để hiệu chỉnh đường cong `PD` chuẩn xác theo tỷ lệ vỡ nợ thực tế của từng hạng rủi ro.

> **L3 · Kiểm toán:** Khi kiểm toán mô hình A-Score có sử dụng kỹ thuật Reject Inference, kiểm toán viên sẽ kiểm tra tính minh bạch của các giả định suy luận trong tài liệu phương pháp luận, rà soát xem các giả định này đã được cấp có thẩm quyền phê duyệt chưa, và đặc biệt kiểm tra **tính tách bạch dữ liệu** để đảm bảo các nhãn vỡ nợ giả định không bị trộn lẫn vào cơ sở dữ liệu lịch sử dùng để tính toán `PD` cho Basel II/III và IFRS 9.
{: .callout .l3}
