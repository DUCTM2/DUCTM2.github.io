---
layout: default
title: Bản đồ 3 tuyến phòng thủ
description: "Đọc theo vai trò — Tuyến 1 Build & Operate, Tuyến 2 Validate & Govern, Tuyến 3 Audit & Assure: ai làm gì, câu hỏi then chốt và bài viết liên quan."
permalink: /ban-do-3-tuyen/
---
<section class="page-head"><div class="wrap"><p class="eyebrow">Bản đồ 3 tuyến</p><h1>Cùng một mô hình, ba câu hỏi khác nhau</h1><p class="lead">Tuyến 1 hỏi “mô hình có chạy đúng không?”, tuyến 2 hỏi “có đáng tin không?”, tuyến 3 hỏi “khung kiểm soát có vận hành thật không?”. Trang này gom bài viết, câu hỏi và công cụ theo từng góc nhìn.</p></div></section>
<div class="wrap page-body">
<section class="map-flow">
<p class="eyebrow">Vòng đời mô hình × tuyến chủ trì</p>
<ol class="flow">
{%- for s in site.data.lifecycle -%}
<li><a href="{{ '/topics/' | relative_url }}#{{ s.topic }}"><span class="flow-no mono">{{ forloop.index | prepend: '0' }}</span><b>{{ s.step }}</b><small>{{ s.text }}</small><span class="flow-lines">{% include line-badges.html lines=s.lines %}</span></a></li>
{%- endfor -%}
</ol>
</section>
<div class="lanes">
{%- for l in site.data.lines -%}
{%- assign lp = site.posts | where_exp: "x", "x.lines contains l.id" -%}
<section class="lane lane-{{ l.id }}" id="line-{{ l.id }}">
<header class="lane-head"><span class="lane-code mono">L{{ l.id }}</span><div><h2>{{ l.en }}</h2><p>{{ l.name }} · {{ l.role }}</p></div></header>
<p class="lane-who"><span class="mono">Ai&nbsp;làm</span>{{ l.who }}</p>
<h3>Trách nhiệm chính</h3>
<ul class="lane-list">{%- for d in l.duties -%}<li>{{ d }}</li>{%- endfor -%}</ul>
<h3>Câu hỏi then chốt</h3>
<ul class="lane-q">{%- for q in l.questions -%}<li>{{ q }}</li>{%- endfor -%}</ul>
<h3>Bài viết <span class="mono">{{ lp.size }}</span></h3>
<ol class="lane-posts">
{%- assign lp_asc = lp | sort: "date" -%}
{%- for x in lp_asc -%}
{%- assign xl = x.lines | first -%}
<li><a href="{{ x.url | relative_url }}">{{ x.title }}</a>{% if xl == l.id %}<span class="lane-main mono">chính</span>{% endif %}</li>
{%- endfor -%}
</ol>
<a class="lane-cta" href="{{ '/posts/' | relative_url }}?line={{ l.id }}">Lọc bài L{{ l.id }} →</a>
</section>
{%- endfor -%}
</div>
<p class="note">Cách phân tuyến thực tế phụ thuộc cơ cấu tổ chức từng ngân hàng. Ví dụ, ở nhiều ngân hàng bộ phận xây dựng mô hình nằm trong khối quản trị rủi ro nhưng vẫn phải tách khỏi bộ phận kiểm định độc lập. Nhãn L1/L2/L3 trên trang này thể hiện <b>góc nhìn chính của bài viết</b>, không thay cho quy định phân công nội bộ của đơn vị.</p>
</div>
