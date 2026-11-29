---
layout: default
title: Trinh Minh Duc — Credit Risk Model Lifecycle Expert
---
<div class="card">
<h2>Xin chào, tôi là Đức</h2>
<p>Gần 20 năm ngân hàng, hơn 12 năm chuyên sâu <b>mô hình rủi ro tín dụng</b>: Chuyên gia mô hình tại VPBank (2013–2017), Giám đốc Phòng Mô hình RRTD tại SeABank (2018–2026).</p>
<p>Thế mạnh: <b>full vòng đời mô hình</b> — dữ liệu → xây dựng → kiểm định → triển khai LOS → giám sát — với A-Score/B-Score/EWS, PD/LGD/EAD, IFRS 9, quản trị datamart cùng IT, quản lý vendor Deloitte &amp; Raffles VN.</p>
<p>
<span class="badge">Scorecard</span><span class="badge">EWS</span><span class="badge">PD/LGD/EAD</span><span class="badge">IFRS 9</span><span class="badge">Validation</span><span class="badge">MRM / SR 11-7 / TT83</span><span class="badge">SQL</span><span class="badge">Python / XGBoost</span>
</p>
<p>
<a href="{{ '/about.html' | relative_url }}">→ Xem About &amp; CV</a> ·
<a href="{{ '/posts.html' | relative_url }}">→ Xem 7 bài viết chuyên môn</a>
</p>
</div>

<div class="grid">
<div class="card"><h3>01 · Logistic truyền thống</h3><p>WOE, Scorecard, cut-off theo lợi nhuận, triển khai LOS và auto-approval.</p></div>
<div class="card"><h3>02 · AI/ML trong tín dụng</h3><p>XGBoost/LightGBM vs Logistic: khi nào hơn, khi nào không, chống leakage, Train/Test/OOT.</p></div>
<div class="card"><h3>03 · Kiểm định & MRM</h3><p>Gini/KS/PSI/CSI, calibration Brier/O/E, champion-challenger, Inventory & Tiering theo TT83/SR 11-7.</p></div>
</div>

<div class="card">
<h2>Bài viết mới nhất</h2>
<ul>
{% for post in site.posts limit:7 %}
<li><a href="{{ post.url | relative_url }}">{{ post.title }}</a> — {{ post.date | date: "%d/%m/%Y" }}</li>
{% endfor %}
</ul>
<p><i>Bạn chỉ cần viết bài trong thư mục <code>_posts</code>, trang chủ tự cập nhật.</i></p>
</div>

<div class="card">
<h2>Liên hệ</h2>
<p>Email: <a href="mailto:Trinhminhduc.risk@gmail.com">Trinhminhduc.risk@gmail.com</a> · Hà Nội · Sẵn sàng Head of Modelling / MRM / Kiểm toán mô hình</p>
</div>
