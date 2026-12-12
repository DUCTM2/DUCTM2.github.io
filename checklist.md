---
layout: default
title: Checklist kiểm định mô hình tín dụng
description: Checklist 7 nhóm kiểm định mô hình rủi ro tín dụng — dữ liệu, phương pháp, hiệu năng, calibration, triển khai, giám sát, quản trị.
permalink: /checklist/
---
{%- assign ck_items = 0 -%}{%- for g in site.data.checklist -%}{%- assign ck_items = ck_items | plus: g.items.size -%}{%- endfor -%}
<section class="page-head"><div class="wrap"><p class="eyebrow">Công cụ</p><h1>Checklist kiểm định mô hình tín dụng</h1><p class="lead">{{ site.data.checklist.size }} nhóm, {{ ck_items }} câu hỏi dùng cho tự đánh giá (tuyến 1), kiểm định độc lập (tuyến 2) và kiểm toán mô hình (tuyến 3). Đánh dấu trực tiếp trên trang hoặc in ra (Ctrl + P).</p>
<div class="jump">{%- for g in site.data.checklist -%}<a href="#ck-{{ forloop.index }}"><span class="mono">{{ forloop.index | prepend: '0' }}</span> {{ g.name }}</a>{%- endfor -%}</div>
</div></section>
<div class="wrap page-body checklist">
<div class="ck-bar"><div class="ck-prog"><span id="ck-progress" class="mono"></span><span class="ck-meter"><span id="ck-meter"></span></span></div><button type="button" id="ck-reset">Bỏ chọn tất cả</button><button type="button" onclick="window.print()">In checklist</button></div>
{%- for g in site.data.checklist -%}
<section class="ck" id="ck-{{ forloop.index }}"><h2><span class="mono">{{ forloop.index | prepend: '0' }}</span>{{ g.name }}<small class="mono" data-ck-count></small></h2><ul>
{%- for it in g.items -%}
<li><label><input type="checkbox"><span>{{ it }}</span></label></li>
{%- endfor -%}
</ul></section>
{%- endfor -%}
<p class="muted">Tham chiếu: Thông tư 83/2025/TT-NHNN, IFRS 9, SR 11-7 của Fed/OCC (Fed đã thay bằng SR 26-2 từ 04/2026). Xem thêm bài <a href="{{ '/topics/' | relative_url }}#validation">Kiểm định &amp; Giám sát</a> và <a href="{{ '/topics/' | relative_url }}#lifecycle">Vòng đời &amp; Quản trị</a>.</p>
</div>
