---
layout: default
title: Tất cả bài viết
description: Danh sách đầy đủ bài viết về mô hình rủi ro tín dụng, có tìm kiếm và lọc theo chủ đề.
permalink: /posts/
redirect_from:
  - "/posts.html"
---
<section class="page-head"><div class="wrap"><p class="eyebrow">Thư viện</p><h1>Tất cả bài viết</h1><p class="lead">{{ site.posts.size }} bài · tìm theo từ khóa (gõ không dấu cũng được) hoặc lọc theo chủ đề.</p>
<input class="search" type="search" placeholder="Tìm: calibration, PSI, IFRS 9, XGBoost…" data-filter=".post-list li" data-empty="#no-post">
<div class="filters"><button class="on" data-topic-btn="all">Tất cả</button>{%- for t in site.data.topics -%}<button data-topic-btn="{{ t.id }}">{{ t.name }}</button>{%- endfor -%}</div>
</div></section>
<div class="wrap page-body">
<ul class="post-list">
{%- for post in site.posts -%}
{%- assign t = site.data.topics | where: "id", post.topic | first -%}
<li data-topic="{{ post.topic }}"><time>{{ post.date | date: "%d/%m/%Y" }}</time><div><a href="{{ post.url | relative_url }}">{{ post.title }}</a><p>{{ post.description }}</p><span class="chip">{{ t.name }}</span>{% for c in post.categories %}<span class="tag">{{ c }}</span>{% endfor %}</div></li>
{%- endfor -%}
</ul>
<p id="no-post" class="muted" style="display:none">Không tìm thấy bài phù hợp.</p>
</div>
