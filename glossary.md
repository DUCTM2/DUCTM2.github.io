---
layout: default
title: Thuật ngữ mô hình rủi ro tín dụng
description: Từ điển Việt – Anh các thuật ngữ mô hình ngân hàng — PD, LGD, EAD, IFRS 9, WOE, PSI, MRM, ICAAP.
permalink: /glossary/
---
{%- assign groups = site.data.glossary | group_by: "grp" -%}
<div data-filter-scope>
<section class="page-head"><div class="wrap"><p class="eyebrow">Thuật ngữ</p><h1>Từ điển mô hình ngân hàng</h1><p class="lead">{{ site.data.glossary.size }} thuật ngữ thường dùng, định nghĩa ngắn gọn Việt – Anh. Bấm <kbd class="kbd-mod">Ctrl K</kbd> để tra từ bất kỳ trang nào.</p>
<input class="search" type="search" placeholder="Tìm thuật ngữ: PSI, SICR, WOE…" data-q aria-label="Tìm thuật ngữ">
<div class="jump">{%- for g in groups -%}<a href="#g-{{ forloop.index }}">{{ g.name }}</a>{%- endfor -%}</div>
</div></section>
<div class="wrap page-body">
{%- for g in groups -%}
<section class="grp" data-group id="g-{{ forloop.index }}">
<h2 class="grp-title">{{ g.name }}<span class="mono">{{ g.items.size }}</span></h2>
<div class="terms">
{%- for x in g.items -%}
<div class="term" data-item id="t-{{ x.term | slugify }}"><p class="term-name">{{ x.term }}</p><p class="term-en">{{ x.en }}</p><p>{{ x.def }}</p></div>
{%- endfor -%}
</div>
</section>
{%- endfor -%}
<p class="muted" data-empty hidden>Không tìm thấy thuật ngữ.</p>
</div>
</div>
