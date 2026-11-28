---
layout: default
title: Trinh Minh Duc - Credit Risk Model Lifecycle Expert
---
<div class="card">
<h2>Xin chao, toi la Duc</h2>
<p>Gan 20 nam ngan hang, hon 12 nam chuyen sau <b>mo hinh rui ro tin dung</b>: Chuyen gia mo hinh VPBank (2013-2017), Giam doc Phong Mo hinh RRTD SeABank (2018-2026).</p>
<p>The manh: <b>full vong doi mo hinh</b> - du lieu, xay dung, kiem dinh, trien khai LOS, giam sat - voi A-Score/B-Score/EWS, PD/LGD/EAD, IFRS 9, datamart, vendor Deloitte va Raffles VN.</p>
<p><a href="{{ '/about.html' | relative_url }}">Xem About</a> - <a href="{{ '/posts.html' | relative_url }}">Xem 7 bai viet</a></p>
</div>
<div class="grid">
<div class="card"><h3>01 - Logistic truyen thong</h3><p>WOE, Scorecard, cut-off theo loi nhuan, LOS, auto-approval.</p></div>
<div class="card"><h3>02 - AI/ML trong tin dung</h3><p>XGBoost/LightGBM vs Logistic, chong leakage, Train/Test/OOT.</p></div>
<div class="card"><h3>03 - Kiem dinh va MRM</h3><p>Gini/KS/PSI/CSI, calibration, champion-challenger, Inventory, Tiering TT83/SR11-7.</p></div>
</div>
<div class="card">
<h2>Bai viet moi nhat</h2>
<ul>
{% for post in site.posts limit:7 %}
<li><a href="{{ post.url | relative_url }}">{{ post.title }}</a></li>
{% endfor %}
</ul>
</div>
