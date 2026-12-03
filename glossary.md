---
layout: default
title: Thuật ngữ mô hình rủi ro tín dụng
description: Từ điển Việt – Anh các thuật ngữ mô hình rủi ro tín dụng — PD, LGD, EAD, IFRS 9, WOE, PSI, MRM.
permalink: /glossary/
---
{%- assign groups = site.data.glossary | group_by: "grp" -%}
<section class="page-head"><div class="wrap"><p class="eyebrow">Thuật ngữ</p><h1>Từ điển mô hình rủi ro tín dụng</h1><p class="lead">{{ site.data.glossary.size }} thuật ngữ thường dùng, định nghĩa ngắn gọn Việt – Anh.</p>
<input class="search" type="search" placeholder="Tìm thuật ngữ: PSI, SICR, WOE…" data-filter=".term" data-empty="#no-term">
<div class="jump">{%- for g in groups -%}<a href="#g-{{ forloop.index }}">{{ g.name }}</a>{%- endfor -%}</div>
</div></section>
<div class="wrap page-body">
{%- for g in groups -%}
<h2 class="grp-title" id="g-{{ forloop.index }}">{{ g.name }}</h2>
<div class="terms">
{%- for x in g.items -%}
<div class="term"><p class="term-name">{{ x.term }}<small>{{ x.en }}</small></p><p>{{ x.def }}</p></div>
{%- endfor -%}
</div>
{%- endfor -%}
<p id="no-term" class="muted" style="display:none">Không tìm thấy thuật ngữ.</p>
</div>
