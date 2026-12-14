---

layout: post

title: "Kiểm toán chất lượng dữ liệu và Datamart rủi ro: kiểm tra gì từ nguồn đến mô hình?"

description: "Tiếp cận kiểm toán nội bộ đối với chuỗi dữ liệu từ hệ thống nguồn đến Datamart rủi ro và tập mẫu mô hình: đối soát, kiểm tra định nghĩa vỡ nợ, tính toàn vẹn thời gian và xử lý thủ công."

date: 2026-12-14 11:10:00 +0700

lines: [1, 2, 3]

topic: "Kiểm toán \& Đảm bảo mô hình"

tags: \[Data Quality, Risk Datamart, Internal Audit, Data Lineage, Default Definition]

---



Trong kiểm toán mô hình rủi ro tín dụng, chất lượng dữ liệu quan trọng không kém phương pháp xây dựng mô hình. Dữ liệu thiếu các khoản vay đã tất toán, ghi nhận sai ngày quá hạn hoặc không lưu được lịch sử thay đổi có thể làm sai lệch kết quả ước lượng rủi ro và ảnh hưởng đến những quyết định sử dụng mô hình.



Nếu Tuyến 1 chịu trách nhiệm xây dựng, vận hành và kiểm soát dữ liệu; Tuyến 2 thực hiện quản trị rủi ro và kiểm định độc lập; thì \*\*Kiểm toán nội bộ — Tuyến 3\*\* đánh giá độc lập tính đầy đủ và hiệu quả của toàn bộ khung kiểm soát.



Câu hỏi trọng tâm là: \*\*Dữ liệu đưa vào xây dựng và vận hành mô hình có thể được truy vết, đối soát và tái lập một cách đáng tin cậy từ hệ thống nguồn hay không?\*\*



\## 1. Lập bản đồ chuỗi dữ liệu



Trước khi kiểm tra chi tiết, kiểm toán viên cần nắm được luồng dữ liệu từ hệ thống nguồn đến mô hình. Một chuỗi dữ liệu điển hình gồm:



1\. \*\*Hệ thống nguồn:\*\* Core Banking, hệ thống thẻ, hệ thống khởi tạo khoản vay (LOS), dữ liệu CIC và các nguồn liên quan.

2\. \*\*Tầng tích hợp và chuyển đổi:\*\* Các quy trình trích xuất, chuyển đổi và nạp dữ liệu — thường được gọi là ETL.

3\. \*\*Datamart rủi ro:\*\* Nơi tổng hợp dữ liệu phục vụ quản trị rủi ro, chẳng hạn số ngày quá hạn, dư nợ và trạng thái khách hàng.

4\. \*\*Tập dữ liệu phân tích — Analytical Base Table (ABT):\*\* Dữ liệu được chuẩn bị để xây dựng, kiểm định hoặc hiệu chỉnh mô hình.



Ở mỗi tầng, cần xác định nguồn dữ liệu, chủ sở hữu, quy tắc chuyển đổi, tần suất cập nhật và các kiểm soát liên quan.



> \*\*L3 · Kiểm toán:\*\* Các bước xử lý ngoài hệ thống tập trung — chẳng hạn tải dữ liệu về Excel hoặc CSV rồi chỉnh sửa thủ công — cần được đặc biệt chú ý. Kiểm toán viên nên yêu cầu bằng chứng về mã xử lý, phiên bản dữ liệu, lý do điều chỉnh và phê duyệt, để có thể tái lập tập mẫu đã sử dụng.

{: .callout .l3}



\## 2. Năm trọng tâm kiểm toán chất lượng dữ liệu



\### 2.1. Tính đầy đủ và đối soát tổng thể



Dữ liệu Datamart cần được đối soát với hệ thống nguồn và các báo cáo liên quan tại cùng thời điểm, trên cùng phạm vi dữ liệu.



\- \*\*Đối soát số lượng và giá trị:\*\* So sánh số hợp đồng, số khách hàng và tổng dư nợ giữa Datamart, hệ thống nguồn và sổ cái kế toán khi phù hợp.

\- \*\*Giải trình chênh lệch:\*\* Xác định nguyên nhân chênh lệch do phạm vi sản phẩm, thời điểm ghi nhận, bút toán kế toán hoặc quy tắc chuyển đổi dữ liệu.

\- \*\*Kiểm tra dữ liệu lịch sử:\*\* Đánh giá khả năng mất dữ liệu hoặc ánh xạ sai khi ngân hàng chuyển đổi Core Banking, LOS hoặc hệ thống khác.

\- \*\*Kiểm tra các khoản vay không còn hiện hành:\*\* Xem xét khả năng truy xuất lịch sử của khoản đã tất toán, bán nợ hoặc xử lý rủi ro, tùy phạm vi mô hình.



\### 2.2. Định nghĩa và ghi nhận sự kiện vỡ nợ



Định nghĩa vỡ nợ ảnh hưởng trực tiếp đến nhãn mục tiêu và kết quả ước lượng của nhiều mô hình rủi ro. Kiểm toán viên cần đối chiếu tài liệu phương pháp luận, quy định áp dụng, chính sách nội bộ và mã xử lý thực tế.



Một số nội dung cần kiểm tra:



\- \*\*Cấp độ áp dụng:\*\* Vỡ nợ được xác định theo khoản vay, khách hàng hay một cấp độ khác? Quy tắc áp dụng có nhất quán với mục đích sử dụng mô hình không?

\- \*\*Quy tắc lan truyền trạng thái:\*\* Nếu chính sách yêu cầu áp dụng ở cấp khách hàng, hệ thống có ghi nhận nhất quán khi một khoản vay đáp ứng điều kiện vỡ nợ không?

\- \*\*Các sự kiện liên quan:\*\* Nợ cơ cấu, nợ đã xử lý rủi ro hoặc nợ đã bán có được lưu giữ và đánh giá theo định nghĩa mô hình không? Những sự kiện này không nhất thiết tự động mang cùng một nhãn trong mọi trường hợp.

\- \*\*Chuyển lại trạng thái bình thường:\*\* Hệ thống có áp dụng đúng điều kiện và thời gian theo dõi theo chính sách, phương pháp luận và quy định áp dụng không?



> \*\*L1 · Thực thi:\*\* Nên lưu riêng các dấu hiệu và lý do liên quan đến sự kiện vỡ nợ, sau đó xác định nhãn mục tiêu theo quy tắc được phê duyệt. Việc lưu vết này giúp giải thích kết quả và đối chiếu từng trường hợp với hệ thống nguồn.

{: .callout .l1}



\### 2.3. Tính toàn vẹn theo thời gian



Dữ liệu lịch sử cần phản ánh thông tin \*\*thực sự có tại thời điểm quan sát\*\*, thay vì thông tin được cập nhật về sau.



Ví dụ, một khách hàng khai báo thu nhập 20 triệu đồng/tháng vào năm 2023 và cập nhật lên 45 triệu đồng/tháng vào năm 2025. Nếu dữ liệu năm 2023 bị ghi đè bởi giá trị mới nhất, mô hình huấn luyện trên kỳ 2023 có thể sử dụng nhầm thông tin từ tương lai.



Kiểm toán viên có thể:



\- Kiểm tra cơ chế lưu lịch sử và thời điểm hiệu lực của dữ liệu.

\- Đối chiếu ngày phát sinh, ngày cập nhật và ngày thông tin thực sự sẵn có cho mô hình.

\- Chọn mẫu khách hàng tại nhiều thời điểm để đối chiếu với hồ sơ và hệ thống nguồn.

\- Kiểm tra cách xử lý dữ liệu đến muộn hoặc được điều chỉnh hồi tố.



Cơ chế lưu lịch sử có thể sử dụng nhiều phương pháp khác nhau, bao gồm SCD Type 2 hoặc các bảng snapshot. Điều quan trọng là khả năng tái lập đúng dữ liệu tại thời điểm cần kiểm tra.



\### 2.4. Dữ liệu bên ngoài và tính hợp lý nghiệp vụ



\- \*\*Tỷ lệ thiếu dữ liệu:\*\* Theo dõi tỷ lệ thiếu của các biến quan trọng theo tháng, sản phẩm và phân khúc. Biến động bất thường có thể xuất phát từ lỗi tích hợp, thay đổi quy trình hoặc thay đổi phạm vi thu thập.

\- \*\*Độ trễ dữ liệu:\*\* Kiểm tra ngày tra cứu, ngày nhận và tần suất cập nhật dữ liệu CIC hoặc nguồn bên ngoài khác.

\- \*\*Tính hợp lý:\*\* Rà soát các giá trị bất thường như dư nợ âm, ngày giải ngân không hợp lý hoặc thông tin khách hàng không nhất quán. Các trường hợp này cần được đối chiếu theo ngữ cảnh trước khi kết luận là sai.

\- \*\*Dữ liệu phi cấu trúc:\*\* Nếu mô hình sử dụng tài liệu, văn bản hoặc nguồn tin khác, cần kiểm tra nguồn gốc, thời điểm thu thập và khả năng truy vết thông tin.



\### 2.5. Kiểm soát truy cập và thay đổi



Kiểm toán viên cần đánh giá quyền truy cập theo nguyên tắc \*\*phù hợp với nhiệm vụ và hạn chế quyền không cần thiết\*\*:



\- Rà soát các tài khoản có quyền đọc, thêm, sửa hoặc xóa dữ liệu trên Datamart.

\- Kiểm tra việc phân tách giữa môi trường dữ liệu chuẩn, môi trường phát triển và môi trường vận hành.

\- Đánh giá quy trình phê duyệt thay đổi ETL, mã xử lý và cấu trúc dữ liệu.

\- Kiểm tra nhật ký truy cập, thay đổi dữ liệu và xử lý ngoại lệ.



> \*\*L2 · Rủi ro \& Kiểm định:\*\* Chất lượng và tính phù hợp của dữ liệu cần được đánh giá trước khi kết luận về kết quả kiểm định mô hình. Các sai lệch trọng yếu cần được ghi nhận, khắc phục hoặc xử lý theo quy trình quản trị mô hình của ngân hàng.

{: .callout .l2}



\## 3. Truy vấn SQL minh họa



Hai truy vấn dưới đây giúp xác định các trường hợp cần kiểm tra thêm. Tên bảng, cấu trúc dữ liệu và cú pháp cần được điều chỉnh theo hệ quản trị cơ sở dữ liệu thực tế.



\### 3.1. Kiểm tra tính nhất quán của cờ vỡ nợ



Truy vấn sau chỉ phù hợp khi \*\*chính sách yêu cầu cờ vỡ nợ được áp dụng đồng nhất cho các khoản vay của cùng khách hàng\*\* trong phạm vi kiểm tra:



```sql  

SELECT  

&#x20;   snapshot\_date,  

&#x20;   customer\_id,  

&#x20;   COUNT(DISTINCT loan\_id) AS total\_loans,  

&#x20;   MIN(default\_flag) AS min\_flag,  

&#x20;   MAX(default\_flag) AS max\_flag  

FROM risk\_datamart.credit\_portfolio\_monthly  

WHERE default\_flag IN (0, 1)  

GROUP BY snapshot\_date, customer\_id  

HAVING MIN(default\_flag) = 0  

&#x20;  AND MAX(default\_flag) = 1;  

```



Kết quả là danh sách cần điều tra, không tự động khẳng định có sai sót. Các giá trị `default\_flag` bị thiếu cần được kiểm tra riêng; đồng thời cần xác định phạm vi khoản vay và thời điểm áp dụng quy tắc trước khi kết luận.



\### 3.2. Kiểm tra nhãn đối với khoản vay có sự kiện write-off



Ví dụ dưới đây kiểm tra các dòng đã có trong tập mẫu mà khoản vay phát sinh write-off \*\*sau ngày quan sát và trong vòng 12 tháng\*\*. Giả định rằng, theo định nghĩa đã được phê duyệt, sự kiện write-off trong khoảng thời gian này phải dẫn đến nhãn mục tiêu bằng `1`.



```sql  

SELECT  

&#x20;   m.loan\_id,  

&#x20;   m.customer\_id,  

&#x20;   m.snapshot\_date,  

&#x20;   w.writeoff\_date,  

&#x20;   m.target\_flag  

FROM risk\_datamart.model\_training\_sample m  

JOIN core\_banking.writeoff\_register w  

&#x20;   ON m.loan\_id = w.loan\_id  

&#x20;  AND w.writeoff\_date > m.snapshot\_date  

&#x20;  AND w.writeoff\_date <= ADD\_MONTHS(m.snapshot\_date, 12)  

WHERE m.target\_flag IS NULL  

&#x20;  OR m.target\_flag <> 1;  

```



`ADD\_MONTHS` có thể cần thay thế tùy hệ quản trị cơ sở dữ liệu. Cũng cần xác định rõ quy tắc xử lý sự kiện xảy ra đúng ngày quan sát.



Truy vấn này \*\*không phát hiện các khoản vay hoàn toàn vắng mặt khỏi tập mẫu\*\*. Để kiểm tra trường hợp đó, cần đối chiếu tập mẫu với danh sách khoản vay đủ điều kiện tại từng điểm quan sát, có xét đến phạm vi, quy tắc loại trừ và cửa sổ kết quả của mô hình.



\## 4. Tóm tắt chương trình kiểm toán



| Hạng mục | Bằng chứng cần thu thập | Nội dung đánh giá |

|---|---|---|

| \*\*Chuỗi dữ liệu và xử lý thủ công\*\* | Sơ đồ luồng dữ liệu, mã ETL, mã tạo mẫu, nhật ký điều chỉnh. | Có thể truy vết và tái lập tập dữ liệu; các điều chỉnh được giải trình và phê duyệt. |

| \*\*Đối soát tổng thể\*\* | Báo cáo đối chiếu giữa hệ thống nguồn, Datamart và sổ cái khi phù hợp. | Phạm vi và thời điểm nhất quán; chênh lệch được điều tra và giải trình. |

| \*\*Định nghĩa vỡ nợ\*\* | Phương pháp luận, chính sách, mã tạo nhãn và dữ liệu sự kiện. | Logic triển khai nhất quán với định nghĩa được phê duyệt và yêu cầu áp dụng. |

| \*\*Tính toàn vẹn theo thời gian\*\* | Lịch sử dữ liệu, snapshot và hồ sơ nguồn theo mẫu kiểm tra. | Thông tin sử dụng phản ánh đúng dữ liệu sẵn có tại thời điểm quan sát. |

| \*\*Phân quyền và thay đổi\*\* | Danh sách quyền truy cập, nhật ký hệ thống và hồ sơ phê duyệt thay đổi. | Quyền phù hợp với nhiệm vụ; thay đổi được kiểm soát và có thể truy vết. |



Chất lượng dữ liệu không chỉ là vấn đề kỹ thuật của Datamart. Đây là nền tảng để cả ba tuyến phòng thủ có thể tin cậy vào kết quả mô hình và các quyết định dựa trên mô hình đó.

