---
layout: default
title: Tất cả bài viết
description: Danh sách đầy đủ bài viết về mô hình ngân hàng, tìm kiếm và lọc theo tuyến phòng thủ hoặc chủ đề.
permalink: /posts/
redirect_from:
  - "/posts.html"
---
<div data-filter-scope data-sync-url>
<section class="page-head"><div class="wrap"><p class="eyebrow">Thư viện</p><h1>Tất cả bài viết</h1><p class="lead">{{ site.posts.size }} bài · tìm theo từ khóa (gõ không dấu cũng được), lọc theo tuyến hoặc chủ đề.</p>
<input class="search" type="search" placeholder="Tìm: calibration, PSI, IFRS 9, ICAAP…" data-q aria-label="Tìm bài viết">
<div class="filter-row"><span class="filter-lbl mono">Tuyến</span><div class="seg" role="group" aria-label="Lọc theo tuyến"><button type="button" class="on" data-line-btn="all">Tất cả</button>{%- for l in site.data.lines -%}<button type="button" data-line-btn="{{ l.id }}" class="sb-{{ l.id }}">L{{ l.id }} · {{ l.en }}</button>{%- endfor -%}</div></div>
<div class="filter-row"><span class="filter-lbl mono">Chủ đề</span><div class="filters"><button type="button" class="on" data-topic-btn="all">Tất cả</button>{%- for t in site.data.topics -%}<button type="button" data-topic-btn="{{ t.id }}">{{ t.name }}</button>{%- endfor -%}</div></div>
</div></section>
<div class="wrap page-body">
<p class="list-status" data-count aria-live="polite"></p>
<ul class="elist">
{%- for post in site.posts -%}
{% include post-row.html post=post %}
{%- endfor -%}
</ul>
<p class="muted" data-empty hidden>Không tìm thấy bài phù hợp.</p>
</div>
</div>
