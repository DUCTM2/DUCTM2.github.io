---
layout: default
title: Bài viết chuyên môn
---
<div class="card">
<h2>Tất cả bài viết</h2>
<ul>
{% for post in site.posts %}
<li><a href="{{ post.url | relative_url }}">{{ post.title }}</a> — {{ post.date | date: "%d/%m/%Y" }} · {{ post.description }}</li>
{% endfor %}
</ul>
</div>
