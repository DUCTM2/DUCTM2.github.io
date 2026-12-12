---
layout: default
title: Chủ đề
description: Bài viết về mô hình rủi ro tín dụng được nhóm theo 6 mảng chuyên môn.
permalink: /topics/
---
<section class="page-head"><div class="wrap"><p class="eyebrow">Chủ đề</p><h1>Tra cứu theo mảng chuyên môn</h1><p class="lead">Sáu mảng: từ phát triển, kiểm định và quản trị mô hình tín dụng đến vốn và ICAAP.</p>
<div class="jump">{%- for t in site.data.topics -%}<a href="#{{ t.id }}">{{ t.num }} · {{ t.name }}</a>{%- endfor -%}</div>
</div></section>
<div class="wrap page-body">
{%- for t in site.data.topics -%}
{%- assign tp = site.posts | where: "topic", t.id | sort: "date" -%}
<section class="topic-block" id="{{ t.id }}">
<div class="topic-side"><span class="tcard-no">{{ t.num }}</span><h2>{{ t.name }}</h2><p>{{ t.desc }}</p></div>
<div class="pcards">
{%- for post in tp -%}
{% include post-card.html post=post %}
{%- endfor -%}
{%- if tp.size == 0 -%}<p class="muted">Bài viết đang được biên soạn.</p>{%- endif -%}
</div>
</section>
{%- endfor -%}
</div>
