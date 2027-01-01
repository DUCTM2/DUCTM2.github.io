---
layout: default
title: Tài liệu & Dữ liệu thực hành
permalink: /tai-lieu/
---

<section class="sec">
  <div class="container">
    <div class="sec-head">
      <span class="eyebrow">Tài nguyên</span>
      <h1>Tài liệu & Dữ liệu thực hành</h1>
      <p>Văn bản pháp quy, tài liệu tham khảo và dữ liệu mẫu đi kèm các bài viết chuyên sâu.</p>
    </div>

    {% for group in site.data.resources %}
      <h2>{{ group.category }}</h2>
      <div class="resource-list">
        {% for item in group.items %}
          <div class="resource-item">
            <strong>[{{ item.type }}] {{ item.title }}</strong>
            <p>{{ item.desc }}</p>
            <a href="{{ item.url | relative_url }}" download>Tải xuống →</a>
          </div>
        {% endfor %}
      </div>
    {% endfor %}
  </div>
</section>

