---
layout: default
title: Tài liệu & Dữ liệu thực hành
description: "Văn bản pháp quy, tài liệu tham khảo và dữ liệu mẫu đi kèm các bài viết chuyên sâu."
permalink: /tai-lieu/
---
<section class="page-head"><div class="wrap"><p class="eyebrow">Tài nguyên</p><h1>Tài liệu & Dữ liệu thực hành</h1><p class="lead">Văn bản pháp quy, tài liệu tham khảo và dữ liệu mẫu đi kèm các bài viết chuyên sâu.</p></div></section>
<div class="wrap page-body">
<style>
  .res-group { margin-bottom: 2.5rem; }
  .res-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 1.25rem;
    margin-top: 1rem;
  }
  .res-card {
    background: #fff;
    border: 1px solid #e2e8f0;
    border-radius: 12px;
    padding: 1.35rem;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    transition: transform 0.15s ease, box-shadow 0.15s ease;
  }
  .res-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(15, 23, 42, 0.06);
  }
  .res-badge {
    display: inline-block;
    font-size: 0.72rem;
    font-weight: 700;
    padding: 0.18rem 0.55rem;
    border-radius: 4px;
    background: #e0f2fe;
    color: #0369a1;
    margin-bottom: 0.75rem;
    width: fit-content;
  }
  .res-badge.xlsx, .res-badge.csv {
    background: #dcfce7;
    color: #15803d;
  }
  .res-card h3 {
    font-size: 1.02rem;
    margin: 0 0 0.45rem 0;
    line-height: 1.4;
  }
  .res-card p {
    font-size: 0.88rem;
    color: #475569;
    line-height: 1.5;
    margin: 0 0 1.15rem 0;
  }
  .res-link {
    font-size: 0.85rem;
    font-weight: 600;
    color: #0d9488;
    text-decoration: none;
  }
  .res-link:hover { text-decoration: underline; }
</style>

{%- for group in site.data.resources -%}
<section class="res-group">
  <p class="eyebrow">{{ group.category }}</p>
  <div class="res-grid">
    {%- for item in group.items -%}
    <div class="res-card">
      <div>
        <span class="res-badge mono {{ item.type | downcase }}">{{ item.type }}</span>
        <h3>{{ item.title }}</h3>
        <p>{{ item.desc }}</p>
      </div>
      <a class="res-link" href="{{ item.url | relative_url }}" download>Tải xuống →</a>
    </div>
    {%- endfor -%}
  </div>
</section>
{%- endfor -%}
</div>
