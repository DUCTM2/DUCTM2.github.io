---

layout: post

title: "B-Score và Hệ thống cảnh báo sớm (EWS): thiết kế biến hành vi và ngưỡng hành động"

description: "Cách xây dựng mô hình chấm điểm hành vi (B-Score) và hệ thống cảnh báo sớm (EWS) cho danh mục tín dụng hiện hữu — từ chọn cửa sổ quan sát, thiết kế biến giao dịch động đến thiết lập ngưỡng hành động qua các tuyến."

date: 2026-12-14 11:20:00 +0700

lines: [1, 2, 3]

topic: "Phát triển \& Vận hành mô hình"

tags: \[B-Score, EWS, Behavioral Scoring, Portfolio Monitoring, Early Warning]

---



Nếu \[A-Score]({{'/posts/'|relative\_url}}) giúp ngân hàng trả lời câu hỏi "Có nên cấp tín dụng cho khách hàng mới này không?" dựa trên bức ảnh tĩnh tại thời điểm nộp hồ sơ, thì B-Score (Behavioral Score) và EWS (Early Warning System) lại giống như hệ thống radar theo dõi nhịp tim của khách hàng trong suốt quá trình vay vốn. Thực tế tại các ngân hàng thương mại cho thấy, phần lớn các khoản nợ xấu không đổ vỡ đột ngột sau một đêm, mà luôn phát đi tín hiệu suy yếu dòng tiền từ 3 đến 9 tháng trước khi chạm ngưỡng quá hạn 90 ngày (DPD 90+).



Tuy nhiên, việc xây dựng mô hình trên dữ liệu hành vi động phức tạp hơn nhiều so với dữ liệu hồ sơ tĩnh — chỉ cần chọn sai cửa sổ quan sát hoặc để lọt một biến mang tính kết quả (Target Leakage) là mô hình sẽ cho chỉ số Gini ảo lên tới 0.85 nhưng hoàn toàn vô dụng khi vận hành thực tế.



\## 1. Phân biệt rạch ròi B-Score và EWS trong quản lý danh mục



Nhiều ngân hàng thường gộp chung B-Score và EWS thành một khái niệm, dẫn đến sự chồng chéo khi thiết kế chính sách hành động. Về bản chất, hai công cụ này bổ trợ cho nhau ở hai tầng quản trị khác nhau:



| Tiêu chí | Chấm điểm hành vi (B-Score) | Hệ thống cảnh báo sớm (EWS) |

|---|---|---|

| \*\*Mục tiêu cốt lõi\*\* | Ước lượng xác suất vỡ nợ (PD) trong 12 tháng tới của khách hàng hiện hữu để phục vụ quản trị danh mục, điều chỉnh hạn mức, gia hạn nợ và tính dự phòng IFRS 9. | Phát hiện sớm các dấu hiệu suy giảm sức khỏe tài chính/dòng tiền trong ngắn hạn (3–6 tháng) để kích hoạt hành động thu hồi/tái cơ cấu kịp thời. |

| \*\*Đầu ra (Output)\*\* | Điểm số liên tục (ví dụ: 300–850), hạng rủi ro (Rating Grade) và PD định lượng. | Cờ cảnh báo theo cấp độ (Đèn Xanh / Vàng / Đỏ hoặc Tier 1–2–3) gắn với kịch bản xử lý cụ thể của đơn vị kinh doanh. |

| \*\*Cấu trúc kết hợp\*\* | Chủ yếu dựa trên mô hình thống kê/học máy thuần túy từ dữ liệu nội bộ \& CIC. | Kết hợp điểm mô hình định lượng với các quy tắc kích hoạt cứng (Hard Triggers) về pháp lý, tin tức tiêu cực, biến động tài sản bảo đảm. |

| \*\*Tần suất chạy\*\* | Thường định kỳ hàng tháng (sau khi chốt sổ cuối tháng). | Hàng tháng, hàng tuần hoặc theo sự kiện (Event-driven) khi phát sinh biến động bất thường trên tài khoản. |



\## 2. Thiết kế Cửa sổ quan sát (Observation) và Cửa sổ kết quả (Performance)



Khác với A-Score chỉ có một mốc nộp hồ sơ duy nhất (Application Date), một khách hàng hiện hữu có hàng chục kỳ sao kê hàng tháng. Do đó, bước đầu tiên khi dựng mẫu dữ liệu cho B-Score/EWS là chọn điểm quan sát (Observation Point / Snapshot Date) và thiết lập hai khung thời gian chuẩn:



1\. \*\*Cửa sổ quan sát (Observation Window — thường 6 đến 12 tháng quá khứ):\*\* Khoảng thời gian nhìn ngược về trước tính từ điểm quan sát để tổng hợp hành vi trả nợ, biến động số dư và tần suất giao dịch của khách hàng.

2\. \*\*Cửa sổ kết quả (Performance Window — thường 12 tháng cho B-Score, 3–6 tháng cho EWS):\*\* Khoảng thời gian nhìn về tương lai tính từ điểm quan sát để xác định xem khách hàng có rơi vào trạng thái vỡ nợ (Bad: DPD 90+, nợ nhóm 3–5, cơ cấu nợ) hay không.



\### Nguyên tắc loại trừ mẫu (Exclusion Rules) tại điểm quan sát



Để mô hình học đúng bản chất "dự báo sớm" thay vì chỉ nhận diện những khách hàng đã hỏng sẵn, tập mẫu huấn luyện tại mỗi điểm quan sát bắt buộc phải loại bỏ:



\- \*\*Khách hàng đã vỡ nợ tại thời điểm quan sát:\*\* Những khoản vay đang ở nhóm nợ 3–5 hoặc đang DPD >= 90 không còn là đối tượng cần dự báo nữa.

\- \*\*Khách hàng quá mới (Insufficient History / New-to-Book):\*\* Khách hàng mới giải ngân dưới 3–6 tháng chưa tích lũy đủ dữ liệu hành vi trên tài khoản; nhóm này vẫn nên chịu sự chi phối của điểm A-Score ban đầu.

\- \*\*Khách hàng đã tất toán hoặc đóng toàn bộ hạn mức\*\* ngay trước điểm quan sát (không còn rủi ro dư nợ trong tương lai).



> \*\*L1 · Thực thi:\*\* Khi lấy nhiều điểm quan sát trong năm (Multi-snapshot) để tăng kích thước mẫu cho danh mục SME, tuyệt đối không chia ngẫu nhiên theo từng dòng dữ liệu (Random Split) giữa tập Train và tập Test. Phải chia theo mã khách hàng (Customer\_ID) hoặc chia theo mốc thời gian (Out-of-Time), nếu không cùng một khách hàng sẽ xuất hiện ở cả hai tập và làm chỉ số Gini tăng ảo.

{: .callout .l1}



\## 3. Nghệ thuật thiết kế biến hành vi động (Behavioral Feature Engineering)



Sức mạnh của B-Score và EWS không nằm ở thuật toán phức tạp, mà nằm ở cách biến đổi chuỗi dữ liệu giao dịch thô thành các chỉ báo phản ánh xu hướng suy giảm (Trend) và mức độ căng thẳng thanh khoản (Liquidity Stress).



Dưới đây là 4 nhóm biến hành vi giàu sức mạnh dự báo nhất cho cả danh mục bán lẻ và doanh nghiệp SME:



\- \*\*Nhóm 1 — Biến động thanh khoản \& Dòng tiền (Cashflow Dynamics):\*\*

&#x20; - Tỷ lệ dòng tiền ghi có (doanh thu chuyển về tài khoản) bình quân 3 tháng gần nhất so với 6 tháng liền trước (`Inflow\_3m / Inflow\_6m`). Khi tỷ lệ này giảm sâu dưới 0.7, doanh nghiệp thường đang mất nguồn thu hoặc chuyển dòng tiền sang ngân hàng khác.

&#x20; - Số ngày duy trì số dư tài khoản thanh toán dưới ngưỡng tối thiểu (hoặc dưới số tiền trả góp kỳ tới) trong 90 ngày qua.

\- \*\*Nhóm 2 — Mức độ căng thẳng hạn mức (Utilization \& Limit Stress):\*\*

&#x20; - Tỷ lệ sử dụng hạn mức bình quân (`Avg\_Balance / Credit\_Limit`) và tốc độ tăng mức sử dụng hạn mức (`Util\_3m - Util\_6m`). Khách hàng sắp mất khả năng thanh toán thường có xu hướng rút cạn hạn mức thẻ tín dụng hoặc thấu chi liên tục trong 3 tháng liên tiếp.

&#x20; - Số lần giao dịch bị từ chối do không đủ số dư hoặc vượt hạn mức trong 60 ngày gần nhất.

\- \*\*Nhóm 3 — Hành vi trả nợ sớm/muộn (Delinquency \& Payment Pattern):\*\*

&#x20; - Không chỉ đếm số lần quá hạn DPD > 0, hãy đo số ngày trả nợ muộn so với ngày đến hạn dù chỉ 1–5 ngày (ví dụ: trước đây khách hàng luôn trả đúng hạn ngày 15, ba tháng gần đây liên tục trả vào ngày 18–20).

&#x20; - Tỷ lệ số tiền thanh toán thực tế trên tổng dư nợ sao kê thẻ tín dụng (`Payment\_to\_Balance\_Ratio`) giảm dần về mức thanh toán tối thiểu (Minimum Payment).

\- \*\*Nhóm 4 — Tín hiệu lan tỏa từ bên ngoài (External CIC Signals):\*\*

&#x20; - Mức tăng tổng dư nợ tại các tổ chức tín dụng khác trên CIC trong 3–6 tháng (`Delta\_External\_Debt`) trong khi doanh thu nội bộ không tăng — dấu hiệu kinh điển của việc "vay chỗ mới đắp chỗ cũ".

&#x20; - Số lượng tổ chức tín dụng mới phát sinh quan hệ hoặc tra cứu CIC đột biến trong ngắn hạn.



\### Cảnh giác với bẫy rò rỉ dữ liệu (Target Leakage)



Trong quá trình tạo biến hành vi, hai lỗi rò rỉ dữ liệu thường gặp nhất là:



1\. Dùng biến trích lập dự phòng cụ thể hoặc mã trạng thái cơ cấu nợ làm biến đầu vào cho mô hình B-Score (thực chất đây là hệ quả của việc khách hàng đã gặp khó khăn và được ngân hàng ghi nhận).

2\. Sử dụng dữ liệu tại ngày cuối tháng T nhưng lại lấy nhầm thông tin cập nhật muộn của đầu tháng T+1 (ví dụ: bản tin CIC tra cứu vào ngày 05 của tháng sau).



> \*\*L2 · Rủi ro \& Kiểm định:\*\* Khi kiểm định mô hình B-Score và EWS, Tuyến 2 cần rà soát kỹ ma trận chuyển dịch (Transition Matrix) giữa các kỳ và kiểm tra độ trễ dữ liệu thực tế. Một biến CIC có thể rất mạnh trên dữ liệu lịch sử nhưng nếu ngoài thực tế ngân hàng chỉ cập nhật CIC định kỳ 3 tháng/lần cho khách hàng hiện hữu, thì tại thời điểm chạy EWS hàng tháng biến đó sẽ bị lỗi thời (stale data), làm giảm nghiêm trọng độ nhạy của cảnh báo.

{: .callout .l2}



\## 4. Thiết lập ngưỡng cảnh báo và Ma trận hành động (Action Matrix)



Một hệ thống EWS dù dự báo chính xác đến đâu nhưng nếu mỗi tháng xuất ra danh sách chiếm tới 25% tổng danh mục với cùng một khuyến nghị chung chung "Đề nghị đơn vị kinh doanh theo dõi chặt chẽ" thì chắc chắn sẽ bị vô hiệu hóa vì tình trạng quá tải cảnh báo (Alert Fatigue).



Để EWS thực sự đi vào vận hành, việc phân tầng ngưỡng cảnh báo phải gắn chặt với năng lực xử lý thực tế (Capacity) của đội ngũ quản lý quan hệ khách hàng và thu hồi nợ:



| Cấp độ cảnh báo | Tỷ lệ danh mục mục tiêu | Tiêu chí kích hoạt (Điểm B-Score + Hard Triggers) | Hành động bắt buộc \& Thời hạn xử lý (SLA) |

|---|---|---|---|

| \*\*Mức 1 — Xanh (Bình thường)\*\* | \~85% – 90% | Điểm B-Score ổn định, không có dấu hiệu suy giảm dòng tiền hay quá hạn CIC. | Duy trì chính sách tín dụng chuẩn; xem xét gia hạn/tăng hạn mức tự động nếu đủ điều kiện. |

| \*\*Mức 2 — Vàng (Cảnh báo sớm)\*\* | \~7% – 10% | Điểm B-Score giảm từ 2 hạng trở lên trong 3 tháng, hoặc dòng tiền qua tài khoản giảm > 30%, hoặc phát sinh DPD 10–29 ngày. | Trong vòng 15 ngày làm việc: Chuyên viên QHKH liên hệ làm việc với khách hàng, cập nhật báo cáo tình hình hoạt động/thu nhập và rà soát tài sản bảo đảm. |

| \*\*Mức 3 — Đỏ (Rủi ro cao)\*\* | \~2% – 4% | Điểm B-Score rơi vào vùng rủi ro cao nhất, hoặc phát sinh DPD >= 30 ngày, hoặc kích hoạt cờ cứng (phong tỏa tài khoản, nợ nhóm 2–3 tại TCTD khác). | Trong vòng 5 ngày làm việc: Tạm dừng giải ngân mới/khóa hạn mức chưa sử dụng; chuyển hồ sơ sang bộ phận Quản lý nợ có vấn đề để lên phương án cơ cấu hoặc thu hồi sớm. |



\## 5. Đo lường hiệu quả thực tế của EWS sau triển khai



Khác với A-Score chỉ đánh giá qua Gini hay KS, hiệu quả của EWS cần được theo dõi đồng thời trên cả hai khía cạnh độ chính xác mô hình và tác động nghiệp vụ:



\- \*\*Tỷ lệ bắt trúng nợ xấu (Capture Rate / Recall):\*\* Trong số các khoản vay thực tế rơi vào trạng thái vỡ nợ (DPD 90+) trong quý, có bao nhiêu phần trăm đã được hệ thống EWS bật đèn Vàng hoặc Đỏ từ ít nhất 3 tháng trước đó?

\- \*\*Tỷ lệ cảnh báo giả (False Positive Rate):\*\* Trong số các khách hàng bị gắn cờ Đỏ, có bao nhiêu phần trăm thực tế vẫn trả nợ hoàn toàn bình thường trong 12 tháng tiếp theo mà không cần can thiệp? (Tỷ lệ này quá cao sẽ làm tốn nguồn lực thẩm định và gây phiền hà cho khách hàng tốt).

\- \*\*Tỷ lệ hoàn thành hành động đúng hạn (SLA Compliance):\*\* Bao nhiêu phần trăm cảnh báo Đỏ/Vàng được đơn vị kinh doanh phản hồi và thực hiện biện pháp kiểm soát đúng thời hạn quy định — đây là thước đo phản ánh mức độ kỷ luật vận hành giữa Tuyến 1 và Tuyến 2.

