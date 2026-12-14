---
layout: post
title: "B-Score và Hệ thống cảnh báo sớm (EWS): thiết kế biến hành vi và ngưỡng hành động"
description: "Cách xây dựng mô hình chấm điểm hành vi (B-Score) và hệ thống cảnh báo sớm (EWS) cho danh mục tín dụng hiện hữu — từ chọn cửa sổ quan sát, thiết kế biến giao dịch động đến thiết lập ngưỡng hành động qua các tuyến."
date: 2026-12-14 11:00:00 +0700
topic: "Phát triển & Vận hành mô hình"
tags: [B-Score, EWS, Behavioral Scoring, Portfolio Monitoring, Early Warning]
---

Nếu [A-Score]({{'/posts/'|relative_url}}) giúp ngân hàng trả lời câu hỏi “Có nên cấp tín dụng cho khách hàng mới này không?” dựa trên thông tin tại thời điểm nộp hồ sơ, thì B-Score (Behavioral Score) và EWS (Early Warning System) giúp theo dõi sự thay đổi về rủi ro của khách hàng trong suốt quá trình vay vốn. Trong nhiều trường hợp, các dấu hiệu suy yếu về dòng tiền hoặc hành vi trả nợ có thể xuất hiện trước khi khoản vay chuyển sang trạng thái quá hạn nghiêm trọng.

Tuy nhiên, xây dựng mô hình trên dữ liệu hành vi động phức tạp hơn so với dữ liệu hồ sơ tĩnh. Chọn sai cửa sổ quan sát hoặc để lọt thông tin từ tương lai vào dữ liệu đầu vào có thể tạo ra chỉ số Gini cao trên tập kiểm định, nhưng không phản ánh hiệu quả khi vận hành thực tế.

## 1. Phân biệt B-Score và EWS trong quản lý danh mục

B-Score và EWS có thể sử dụng chung dữ liệu và bổ trợ cho nhau, nhưng phục vụ những mục tiêu quản trị khác nhau:

| Tiêu chí | Chấm điểm hành vi (B-Score) | Hệ thống cảnh báo sớm (EWS) |
|---|---|---|
| **Mục tiêu cốt lõi** | Đánh giá rủi ro tín dụng của khách hàng hiện hữu trong một khoảng thời gian xác định, phục vụ quản trị danh mục và các quyết định tín dụng. | Phát hiện dấu hiệu suy giảm chất lượng tín dụng để kích hoạt hành động theo dõi và xử lý phù hợp. |
| **Đầu ra** | Điểm số, hạng rủi ro và, nếu được hiệu chỉnh phù hợp, xác suất vỡ nợ (PD). | Cấp độ cảnh báo, nguyên nhân kích hoạt và hành động xử lý tương ứng. |
| **Cấu trúc** | Thường dựa trên mô hình thống kê hoặc học máy, sử dụng dữ liệu nội bộ và bên ngoài. | Có thể kết hợp điểm mô hình với các quy tắc cảnh báo về pháp lý, dòng tiền, tài sản bảo đảm và những thông tin khác. |
| **Tần suất chạy** | Thường định kỳ hàng tháng. | Hàng tháng, hàng tuần hoặc theo sự kiện, tùy nguồn dữ liệu và năng lực vận hành. |

B-Score có thể là một đầu vào của EWS. Tùy mục đích sử dụng, kết quả mô hình cũng có thể hỗ trợ ước lượng PD cho IFRS 9 sau khi được hiệu chỉnh và đáp ứng các yêu cầu liên quan; không nên mặc định điểm B-Score là PD sử dụng trực tiếp cho mục đích này.

## 2. Thiết kế cửa sổ quan sát và cửa sổ kết quả

Khác với A-Score thường được xây dựng quanh thời điểm nộp hồ sơ, một khách hàng hiện hữu có thể xuất hiện tại nhiều kỳ quan sát. Vì vậy, bước đầu tiên khi dựng mẫu dữ liệu cho B-Score hoặc EWS là xác định điểm quan sát và hai khoảng thời gian:

1. **Cửa sổ quan sát (Observation Window):** Khoảng thời gian nhìn về quá khứ từ điểm quan sát, thường từ 6 đến 12 tháng, dùng để tổng hợp hành vi trả nợ, biến động số dư và giao dịch.
2. **Cửa sổ kết quả (Performance Window):** Khoảng thời gian sau điểm quan sát, thường là 12 tháng đối với B-Score hoặc 3–6 tháng đối với một số bài toán EWS, dùng để xác định sự kiện mục tiêu.

Sự kiện mục tiêu cần được định nghĩa phù hợp với mục đích mô hình và chính sách của ngân hàng. Ví dụ, mô hình có thể dự báo khách hàng đạt ngưỡng DPD 90+ trong cửa sổ kết quả; các trạng thái nợ nhóm 3–5 hoặc cơ cấu nợ cần được xem xét cụ thể, không mặc nhiên đồng nhất với nhau.

### Nguyên tắc lựa chọn mẫu tại điểm quan sát

Để mô hình tập trung vào dự báo rủi ro trong tương lai, cần xem xét:

- **Khách hàng đã vỡ nợ tại điểm quan sát:** Thông thường được loại khỏi mô hình dự báo vỡ nợ mới và xử lý theo chính sách quản lý nợ phù hợp.
- **Khách hàng mới giải ngân, chưa đủ lịch sử hành vi:** Có thể cần sử dụng A-Score, mô hình riêng hoặc phương pháp xử lý khác thay vì áp dụng trực tiếp B-Score.
- **Khách hàng đã tất toán hoặc đóng toàn bộ hạn mức:** Cần xem xét loại khỏi mẫu nếu không còn thuộc phạm vi rủi ro mà mô hình dự báo.

> **L1 · Thực thi:** Khi sử dụng nhiều điểm quan sát cho cùng một khách hàng, không nên chia ngẫu nhiên từng dòng dữ liệu giữa tập huấn luyện và kiểm định. Cần thiết kế tách mẫu phù hợp theo khách hàng và thời gian, đặc biệt có tập kiểm định ngoài thời gian (out-of-time), đồng thời rà soát các cửa sổ kết quả chồng lấn. Điều này giúp hạn chế rò rỉ thông tin và đánh giá sát hơn khả năng vận hành thực tế.
{: .callout .l1}

## 3. Thiết kế biến hành vi động

Sức mạnh của B-Score và EWS không chỉ nằm ở thuật toán mà còn ở cách chuyển đổi dữ liệu giao dịch thành các chỉ báo phản ánh xu hướng thay đổi và mức độ căng thẳng tài chính.

Một số nhóm biến có thể được xem xét cho danh mục khách hàng cá nhân và doanh nghiệp:

- **Nhóm 1 — Biến động thanh khoản và dòng tiền:**
  - Tỷ lệ dòng tiền ghi có bình quân 3 tháng gần nhất so với bình quân 6 tháng liền trước. Một mức giảm đáng kể có thể phản ánh doanh thu suy giảm hoặc khách hàng chuyển dòng tiền sang ngân hàng khác.
  - Số ngày duy trì số dư tài khoản thanh toán dưới một ngưỡng xác định trong 90 ngày qua.
- **Nhóm 2 — Mức độ sử dụng hạn mức:**
  - Tỷ lệ sử dụng hạn mức bình quân và sự thay đổi giữa các kỳ, chẳng hạn `Avg_Balance / Credit_Limit` hoặc `Util_3m - Util_6m`.
  - Số lần giao dịch bị từ chối do không đủ số dư hoặc vượt hạn mức trong một khoảng thời gian xác định.
- **Nhóm 3 — Hành vi trả nợ:**
  - Số lần và số ngày trả nợ muộn, kể cả các khoản chậm trả ngắn ngày.
  - Tỷ lệ số tiền thanh toán thực tế trên dư nợ sao kê thẻ tín dụng và xu hướng thanh toán gần mức tối thiểu.
- **Nhóm 4 — Tín hiệu bên ngoài:**
  - Mức tăng dư nợ tại các tổ chức tín dụng khác theo dữ liệu CIC, kết hợp với thông tin về thu nhập hoặc dòng tiền nếu có.
  - Sự thay đổi về số lượng tổ chức tín dụng có quan hệ với khách hàng hoặc số lượt tra cứu thông tin tín dụng, nếu dữ liệu cho phép sử dụng.

Các chỉ báo trên cần được kiểm định theo từng danh mục. Một tín hiệu riêng lẻ không đủ để kết luận nguyên nhân hoặc tình trạng tài chính của khách hàng.

### Cảnh giác với rò rỉ dữ liệu

Hai tình huống cần đặc biệt lưu ý:

1. **Biến phản ánh sự kiện mục tiêu:** Chẳng hạn, sử dụng một trạng thái chỉ được ghi nhận sau khi khách hàng đã phát sinh sự kiện mà mô hình cần dự báo.
2. **Thông tin chưa sẵn có tại thời điểm chạy:** Chẳng hạn, sử dụng bản tin CIC được cập nhật vào đầu tháng T+1 để dự báo tại thời điểm cuối tháng T.

Không phải mọi biến liên quan đến cơ cấu nợ hay dự phòng đều mặc nhiên gây rò rỉ dữ liệu. Cần đánh giá thời điểm thông tin thực sự sẵn có, định nghĩa sự kiện mục tiêu và mục đích sử dụng mô hình.

> **L2 · Rủi ro & Kiểm định:** Tuyến 2 cần rà soát ma trận chuyển dịch giữa các kỳ, độ trễ và tính sẵn có của dữ liệu thực tế. Một biến CIC có thể hữu ích trên dữ liệu lịch sử, nhưng hiệu quả vận hành sẽ bị ảnh hưởng nếu thông tin được cập nhật không đủ thường xuyên so với chu kỳ chạy EWS.
{: .callout .l2}

## 4. Thiết lập ngưỡng cảnh báo và ma trận hành động

Một hệ thống EWS có thể tạo ra nhiều cảnh báo nhưng vẫn không hiệu quả nếu khuyến nghị xử lý quá chung chung hoặc vượt quá năng lực của các đơn vị vận hành. Tình trạng này dễ dẫn đến quá tải cảnh báo (*alert fatigue*).

Việc phân tầng ngưỡng cần gắn với mức độ rủi ro, chi phí xử lý và năng lực của đội ngũ quản lý khách hàng. Bảng dưới đây chỉ mang tính **minh họa**; tỷ lệ, ngưỡng và thời hạn xử lý cần được hiệu chỉnh theo từng danh mục và chính sách của ngân hàng.

| Cấp độ cảnh báo | Tỷ lệ danh mục minh họa | Tiêu chí kích hoạt minh họa | Hành động và thời hạn minh họa |
|---|---|---|---|
| **Mức 1 — Xanh** | Khoảng 85%–90% | Điểm B-Score ổn định, không có tín hiệu cảnh báo đáng kể. | Theo dõi theo chính sách tín dụng thông thường; xem xét các quyết định tín dụng khi đáp ứng điều kiện. |
| **Mức 2 — Vàng** | Khoảng 7%–10% | Điểm B-Score giảm từ 2 hạng trở lên trong 3 tháng, dòng tiền qua tài khoản giảm đáng kể hoặc phát sinh chậm trả. | Trong vòng 15 ngày làm việc: liên hệ khách hàng, cập nhật tình hình hoạt động hoặc thu nhập và rà soát các thông tin liên quan. |
| **Mức 3 — Đỏ** | Khoảng 2%–4% | Điểm B-Score thuộc vùng rủi ro cao hoặc xuất hiện tín hiệu cảnh báo nghiêm trọng theo chính sách. | Trong vòng 5 ngày làm việc: đánh giá hồ sơ và xem xét các biện pháp kiểm soát, cơ cấu hoặc thu hồi phù hợp với hợp đồng và quy định. |

Các cấp cảnh báo cần có quy tắc ưu tiên rõ ràng khi nhiều tín hiệu cùng xuất hiện. Quyết định hạn chế giải ngân hoặc áp dụng biện pháp xử lý không nên tự động chỉ dựa trên một tín hiệu đơn lẻ, trừ khi đã được quy định và phê duyệt phù hợp.

## 5. Đo lường hiệu quả EWS sau triển khai

Hiệu quả của EWS cần được theo dõi đồng thời trên phương diện dự báo và vận hành:

- **Tỷ lệ phát hiện (Capture Rate / Recall):** Trong số các khoản vay thực tế rơi vào trạng thái vỡ nợ trong khoảng thời gian đánh giá, tỷ lệ đã được cảnh báo trước một khoảng thời gian tối thiểu là bao nhiêu?
- **Độ chính xác của cảnh báo (Precision):** Trong số khách hàng được cảnh báo, tỷ lệ phát sinh sự kiện mục tiêu trong cửa sổ theo dõi là bao nhiêu? Chỉ số này giúp đánh giá khối lượng cảnh báo không dẫn đến sự kiện mục tiêu.
- **Tỷ lệ dương tính giả (False Positive Rate):** Trong số khách hàng không phát sinh sự kiện mục tiêu trong cửa sổ theo dõi, tỷ lệ bị cảnh báo là bao nhiêu?
- **Tỷ lệ hoàn thành hành động đúng hạn (SLA Compliance):** Tỷ lệ cảnh báo được phản hồi và xử lý trong thời hạn quy định.

Khi diễn giải kết quả, cần lưu ý rằng hành động can thiệp sau cảnh báo có thể giúp khách hàng không rơi vào trạng thái xấu. Do đó, một cảnh báo không dẫn đến sự kiện mục tiêu không nhất thiết là cảnh báo sai; cần kết hợp dữ liệu hành động và phương pháp đánh giá phù hợp để xem xét tác động thực tế.
