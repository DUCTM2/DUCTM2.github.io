---
layout: default
title: Credit Risk Modelling Notes
description: Kiến thức thực hành về mô hình rủi ro tín dụng ngân hàng — Scorecard, PD/LGD/EAD, IFRS 9, AI/ML, kiểm định và quản trị rủi ro mô hình.
---
{%- assign series = site.posts | sort: "date" -%}
<section class="hero">
<div class="wrap hero-in">
<div class="hero-text">
<p class="eyebrow light">Kiến thức thực hành · Ngân hàng Việt Nam</p>
<h1>Mô hình rủi ro tín dụng,<br>từ dữ liệu đến quản trị.</h1>
<p class="hero-lead">Ghi chép chuyên sâu về toàn bộ vòng đời mô hình: Scorecard, PD/LGD/EAD, IFRS 9, AI/ML, kiểm định độc lập, quản trị rủi ro mô hình và ICAAP theo TT 83/2025 và thông lệ quốc tế.</p>
<div class="cta">
<a class="btn btn-primary" href="{{ series.first.url | relative_url }}">Bắt đầu từ bài 1</a>
<a class="btn btn-ghost" href="{{ '/checklist/' | relative_url }}">Checklist kiểm định</a>
</div>
</div>
<div class="hero-panel">
<p class="panel-title">Tra cứu nhanh</p>
<table class="quick">
<tr><td>PSI</td><td>&lt; 0.10 ổn định · 0.10–0.25 cảnh báo · &gt; 0.25 vỡ</td></tr>
<tr><td>IV</td><td>&lt; 0.02 loại · 0.02–0.1 yếu · 0.1–0.3 trung bình · &gt; 0.3 mạnh</td></tr>
<tr><td>Gini</td><td>= 2 × AUC − 1</td></tr>
<tr><td>O/E</td><td>≈ 1 là chuẩn; lệch ngoài khoảng tin cậy → hiệu chỉnh</td></tr>
<tr><td>EL</td><td>= PD × LGD × EAD</td></tr>
</table>
<a class="panel-link" href="{{ '/glossary/' | relative_url }}">Xem đầy đủ thuật ngữ →</a>
</div>
</div>
<div class="wrap stats">
<div><b>{{ site.posts.size }}</b><span>bài chuyên sâu</span></div>
<div><b>{{ site.data.topics.size }}</b><span>chủ đề</span></div>
<div><b>{{ site.data.glossary.size }}</b><span>thuật ngữ</span></div>
<div><b>7</b><span>nhóm checklist kiểm định</span></div>
</div>
</section>

<section class="sec">
<div class="wrap">
<div class="sec-head"><p class="eyebrow">Bản đồ kiến thức</p><h2>Vòng đời mô hình tín dụng</h2><p>Mỗi bước dẫn tới nhóm bài tương ứng.</p></div>
<ol class="flow">
{%- for s in site.data.lifecycle -%}
<li><a href="{{ '/topics/' | relative_url }}#{{ s.topic }}"><span class="flow-no">{{ forloop.index }}</span><b>{{ s.step }}</b><small>{{ s.text }}</small></a></li>
{%- endfor -%}
</ol>
</div>
</section>

<section class="sec alt">
<div class="wrap">
<div class="sec-head"><p class="eyebrow">Chủ đề</p><h2>Năm mảng chuyên môn</h2></div>
<div class="topic-grid">
{%- for t in site.data.topics -%}
{%- assign tp = site.posts | where: "topic", t.id -%}
<a class="tcard" href="{{ '/topics/' | relative_url }}#{{ t.id }}">
<span class="tcard-no">{{ t.num }}</span>
<h3>{{ t.name }}</h3>
<p>{{ t.desc }}</p>
<span class="tcard-count">{{ tp.size }} bài →</span>
</a>
{%- endfor -%}
</div>
</div>
</section>

<section class="sec">
<div class="wrap">
<div class="sec-head"><p class="eyebrow">Lộ trình đọc</p><h2>Đọc theo thứ tự để nắm trọn vòng đời</h2></div>
<ol class="path">
{%- for post in series -%}
{%- assign t = site.data.topics | where: "id", post.topic | first -%}
<li><a href="{{ post.url | relative_url }}"><span class="path-no">{{ forloop.index | prepend: '0' | slice: -2, 2 }}</span><span class="path-body"><b>{{ post.title }}</b><small>{{ post.description }}</small></span><span class="chip">{{ t.name }}</span></a></li>
{%- endfor -%}
</ol>
</div>
</section>

<section class="sec alt">
<div class="wrap two-col">
<div>
<p class="eyebrow">Mới cập nhật</p>
<h2>Bài viết gần đây</h2>
<div class="pcards">
{%- for post in site.posts limit: 3 -%}
{% include post-card.html post=post %}
{%- endfor -%}
</div>
<p><a class="more" href="{{ '/posts/' | relative_url }}">Tất cả bài viết →</a></p>
</div>
<div>
<p class="eyebrow">Công cụ</p>
<h2>Dùng ngay trong công việc</h2>
<a class="tool" href="{{ '/checklist/' | relative_url }}"><b>Checklist kiểm định mô hình</b><span>7 nhóm kiểm tra từ dữ liệu đến quản trị, dùng cho tuyến 2 và tuyến 3.</span></a>
<a class="tool" href="{{ '/glossary/' | relative_url }}"><b>Từ điển thuật ngữ Việt – Anh</b><span>PD, LGD, PSI, WOE, SICR, champion-challenger… định nghĩa ngắn, dễ tra.</span></a>
<a class="tool" href="{{ '/topics/' | relative_url }}"><b>Tra theo chủ đề</b><span>Gom bài theo mảng: Scorecard, IFRS 9, AI/ML, Kiểm định, MRM, ICAAP.</span></a>
</div>
</div>
</section>

<section class="sec author-strip">
<div class="wrap author-in">
<span class="avatar-sm">TMD</span>
<p>Biên soạn bởi <b>Trịnh Minh Đức</b> — gần 20 năm trong ngân hàng, hơn 12 năm chuyên về mô hình rủi ro tín dụng. <a href="{{ '/about/' | relative_url }}">Về tác giả →</a></p>
</div>
</section>
