---
layout: default
title: Trịnh Minh Đức — Credit Risk Model Lifecycle Expert
---
<div class="card">
<h2>Xin chào, tôi là Đức</h2>
<p>Gần 20 năm ngân hàng, hơn 12 năm chuyên sâu <b>mô hình rủi ro tín dụng</b>: Chuyên gia mô hình VPBank (2013–2017), Giám đốc Phòng Mô hình RRTD SeABank (2018–2026).</p>
<p>Thế mạnh: <b>full vòng đời mô hình</b> — dữ liệu, xây dựng, kiểm định, triển khai LOS, giám sát — với A-Score/B-Score/EWS, PD/LGD/EAD, IFRS 9, datamart, vendor Deloitte và Raffles VN.</p>
<p><a href="{{ '/about.html' | relative_url }}">Xem About</a> - <a href="{{ '/posts.html' | relative_url }}">Xem 7 bài viết</a></p>
</div>
<div class="grid">
<div class="card"><h3>01 - Logistic truyền thống</h3><p>WOE, Scorecard, cut-off theo lợi nhuận, LOS, auto-approval.</p></div>
<div class="card"><h3>02 - AI/ML trong tín dụng</h3><p>XGBoost/LightGBM vs Logistic, chống leakage, Train/Test/OOT.</p></div>
<div class="card"><h3>03 - Kiểm định và MRM</h3><p>Gini/KS/PSI/CSI, calibration, champion-challenger, Inventory, Tiering TT83/SR 11-7.</p></div>
</div>
<div class="card">
<h2>Bài viết mới nhất</h2>
<ul>
{% for post in site.posts limit:7 %}
<li><a href="{{ post.url | relative_url }}">{{ post.title }}</a></li>
{% endfor %}
</ul>
</div>
