---
layout: default
title: Bai viet chuyen mon
---
<div class="card">
<h2>Tat ca bai viet</h2>
<ul>
{% for post in site.posts %}
<li><a href="{{ post.url | relative_url }}">{{ post.title }}</a></li>
{% endfor %}
</ul>
</div>
