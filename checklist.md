---
layout: default
title: Checklist kiểm định mô hình tín dụng
description: Checklist 7 nhóm kiểm định mô hình rủi ro tín dụng — dữ liệu, phương pháp, hiệu năng, calibration, triển khai, giám sát, quản trị.
permalink: /checklist/
---
<section class="page-head"><div class="wrap"><p class="eyebrow">Công cụ</p><h1>Checklist kiểm định mô hình tín dụng</h1><p class="lead">Bộ câu hỏi dùng cho kiểm định độc lập (tuyến 2) và kiểm toán mô hình (tuyến 3). Đánh dấu trực tiếp trên trang hoặc in ra (Ctrl + P).</p></div></section>
<div class="wrap page-body checklist">
<div class="ck-bar"><span id="ck-progress"></span><button type="button" id="ck-reset">Bỏ chọn tất cả</button><button type="button" onclick="window.print()">In checklist</button></div>
<section class="ck"><h2><span>1</span>Dữ liệu</h2><ul>
<li><label><input type="checkbox">Nguồn dữ liệu (CIC, datamart, core, bureau) được mô tả và đối soát với số liệu kế toán.</label></li>
<li><label><input type="checkbox">Định nghĩa default/bad thống nhất với quy định và chính sách nội bộ (ví dụ 90+ DPD).</label></li>
<li><label><input type="checkbox">Cửa sổ quan sát và hiệu năng rõ ràng; không có biến dùng thông tin sau thời điểm quyết định (leakage).</label></li>
<li><label><input type="checkbox">Tỷ lệ thiếu, ngoại lai và quy tắc xử lý được ghi nhận; mẫu bao gồm ít nhất một giai đoạn kinh tế kém.</label></li>
</ul></section>
<section class="ck"><h2><span>2</span>Phương pháp</h2><ul>
<li><label><input type="checkbox">Lý do chọn phương pháp (Logistic, XGBoost…) được giải trình so với phương án thay thế.</label></li>
<li><label><input type="checkbox">Chọn biến có kiểm tra IV, ổn định (CSI), tương quan/đa cộng tuyến và ý nghĩa kinh tế.</label></li>
<li><label><input type="checkbox">Chia mẫu Train / Test / OOT đúng thời gian; siêu tham số không được tinh chỉnh trên OOT.</label></li>
<li><label><input type="checkbox">Kết quả tái thực hiện độc lập (SQL/Python) khớp với tài liệu phát triển.</label></li>
</ul></section>
<section class="ck"><h2><span>3</span>Hiệu năng phân biệt</h2><ul>
<li><label><input type="checkbox">Gini/AUC, KS trên Train, Test, OOT; mức suy giảm OOT trong ngưỡng chấp nhận.</label></li>
<li><label><input type="checkbox">Hiệu năng được đánh giá theo phân khúc (sản phẩm, kênh, ngành), không chỉ toàn danh mục.</label></li>
<li><label><input type="checkbox">Rank-ordering bad rate theo nhóm điểm đơn điệu.</label></li>
</ul></section>
<section class="ck"><h2><span>4</span>Calibration &amp; Backtest</h2><ul>
<li><label><input type="checkbox">O/E, Brier score, biểu đồ reliability theo nhóm điểm và phân khúc.</label></li>
<li><label><input type="checkbox">Kiểm định thống kê (binomial, Jeffreys, traffic light) cho từng nhóm hạng.</label></li>
<li><label><input type="checkbox">Phân biệt rõ PD cho vốn (TTC) và PD cho IFRS 9 (PIT, forward-looking).</label></li>
</ul></section>
<section class="ck"><h2><span>5</span>Triển khai</h2><ul>
<li><label><input type="checkbox">Logic chấm điểm trên LOS/core khớp với mô hình được phê duyệt (test song song batch và real-time).</label></li>
<li><label><input type="checkbox">Cut-off, quy tắc chính sách và thẩm quyền override được cấu hình đúng, có kiểm soát thay đổi.</label></li>
<li><label><input type="checkbox">Phân quyền truy cập, log và lưu vết phiên bản mô hình đầy đủ.</label></li>
</ul></section>
<section class="ck"><h2><span>6</span>Giám sát</h2><ul>
<li><label><input type="checkbox">Báo cáo định kỳ: Gini, PSI/CSI, O/E, override rate, với ngưỡng cảnh báo và người chịu trách nhiệm.</label></li>
<li><label><input type="checkbox">Quy tắc kích hoạt recalibrate / retrain / rebuild được ban hành.</label></li>
<li><label><input type="checkbox">Challenger chỉ thay champion khi thắng ổn định trên OOT và đạt calibration.</label></li>
</ul></section>
<section class="ck"><h2><span>7</span>Quản trị</h2><ul>
<li><label><input type="checkbox">Mô hình có trong Inventory với đủ thông tin: chủ sở hữu, developer, validator, Tier, trạng thái.</label></li>
<li><label><input type="checkbox">Tách bạch Owner ≠ Developer ≠ Validator; báo cáo kiểm định có kết luận Approve / Conditional / Reject.</label></li>
<li><label><input type="checkbox">Finding có kế hoạch khắc phục, hạn và đầu mối (Condition – Criteria – Cause – Consequence – Corrective action).</label></li>
<li><label><input type="checkbox">Mô hình của vendor có due-diligence và bàn giao đủ để tái thực hiện độc lập.</label></li>
</ul></section>
<p class="muted">Tham chiếu: SR 11-7 (Fed/OCC), Thông tư 83/2025/TT-NHNN, IFRS 9. Xem thêm bài <a href="{{ '/topics/' | relative_url }}#validation">Kiểm định &amp; Giám sát</a> và <a href="{{ '/topics/' | relative_url }}#lifecycle">Vòng đời &amp; Quản trị</a>.</p>
</div>
