---
layout: default
title: Banking Models — Across 3 Lines
description: Ghi chép thực chiến về xây dựng, giám sát và kiểm định mô hình ngân hàng xuyên suốt 3 tuyến phòng thủ — Scorecard, PD/LGD/EAD, IFRS 9, AI/ML, MRM và ICAAP theo TT 83/2025.
---

{%- comment -%}
================================================================================
0. XỬ LÝ DỮ LIỆU LIQUID (LỌC BÀI VIẾT & TÍNH TỔNG SỐ MỤC CHECKLIST)
================================================================================
{%- endcomment -%}
{%- assign main_posts = site.posts | where_exp: "x", "x.series != 'Line1-build'" -%}
{%- assign l1_track = site.posts | where: "series", "Line1-build" | sort: "series_order" -%}
{%- assign series = main_posts | sort: "date" -%}
{%- assign ck_items = 0 -%}
{%- for g in site.data.checklist -%}
  {%- assign ck_items = ck_items | plus: g.items.size -%}
{%- endfor -%}


<!-- ===========================================================================
1. HERO BANNER (KHỐI ĐẦU TRANG: TIÊU ĐỀ, THỐNG KÊ, PHẠM VI GHI CHÉP & 3 TUYẾN)
   - Class chính: .hero
============================================================================ -->
<section class="hero">
  <div class="wrap">
    <div class="hero-grid">
      
      <!-- 1.1. Cột trái Hero: Huy hiệu, Tiêu đề chính (H1), Mô tả & 4 chỉ số thống kê (.stats) -->
      <div class="hero-top">
        <div class="hero-badge">Model Risk &amp; Governance Notes</div>
        <h1>Xây dựng, giám sát và kiểm định mô hình ngân hàng — <span class="hl">xuyên suốt 3 tuyến phòng thủ.</span></h1>
        <p class="hero-lead">Ghi chép thực chiến về Scorecard, PD/LGD/EAD, IFRS 9, AI/ML, quản trị rủi ro mô hình và ICAAP.</p>
        <dl class="stats">
          <div><dt>Bài chuyên sâu</dt><dd>{{ site.posts.size | prepend: '0' | slice: -2, 2 }}</dd></div>
          <div><dt>Chủ đề</dt><dd>{{ site.data.topics.size | prepend: '0' | slice: -2, 2 }}</dd></div>
          <div><dt>Thuật ngữ</dt><dd>{{ site.data.glossary.size }}</dd></div>
          <div><dt>Mục checklist</dt><dd>{{ ck_items }}</dd></div>
        </dl>
      </div>

      <!-- 1.2. Cột phải Hero: Hộp kính mờ "PHẠM VI GHI CHÉP" (.hero-panel) -->
      <aside class="hero-panel" aria-label="Tóm tắt phạm vi">
        <div class="hp-head">PHẠM VI GHI CHÉP</div>
        <ul class="hp-list">
          <li><span class="lb lb-1">L1</span><span>Phát triển, hiệu chỉnh &amp; vận hành mô hình trên LOS</span></li>
          <li><span class="lb lb-2">L2</span><span>Kiểm định độc lập (Validation), giám sát PSI &amp; khung MRM</span></li>
          <li><span class="lb lb-3">L3</span><span>Kiểm toán nội bộ, đánh giá tuân thủ &amp; chất lượng dữ liệu</span></li>
        </ul>
        <div class="hp-foot">Tham chiếu: <code>Basel III</code> · <code>IFRS 9</code> · <code>TT 83</code> · <code>SR 26-2</code></div>
      </aside>
    </div>

    <!-- 1.3. Hàng 3 thẻ chọn nhanh tuyến phòng thủ L1, L2, L3 (.line-cards / .line-card) -->
    <div class="line-cards" role="group" aria-label="Lọc bài theo tuyến">
      {%- for l in site.data.lines -%}
      {%- assign lp = site.posts | where_exp: "x", "x.lines contains l.id" -%}
      <a class="line-card lc-{{ l.id }}" href="{{ '/posts/' | relative_url }}?line={{ l.id }}" data-line-card="{{ l.id }}" aria-pressed="false">
        <span class="lc-top"><span class="lc-code">L{{ l.id }}</span><span class="lc-count">{{ lp.size }} bài</span></span>
        <span class="lc-en">{{ l.en }}</span>
        <span class="lc-vi">{{ l.name }} · {{ l.role }}</span>
        <span class="lc-desc">{{ l.short }}</span>
        <span class="lc-cta">Lọc góc nhìn này <span aria-hidden="true">→</span></span>
      </a>
      {%- endfor -%}
    </div>

    <!-- 1.4. Liên kết điều hướng sang trang Bản đồ 3 tuyến (.hero-note) -->
    <p class="hero-note"><a href="{{ '/ban-do-3-tuyen/' | relative_url }}">Xem bản đồ 3 tuyến: ai làm gì, hỏi gì, đọc bài nào →</a></p>
  </div>
</section>


<!-- ===========================================================================
2. CÔNG CỤ TRA CỨU NHANH (CHECKLIST KIỂM ĐỊNH & TỪ ĐIỂN THUẬT NGỮ)
   - Section ID: #tai-nguyen | Class chính: .sec-tools, .tools
============================================================================ -->
<section class="sec sec-tools" id="tai-nguyen">
  <div class="wrap">
    <div class="sec-head">
      <p class="eyebrow">Tài nguyên thực hành</p>
      <h2>Công cụ tra cứu nhanh</h2>
      <p>Dùng trực tiếp trong công việc kiểm định, chuẩn bị hồ sơ hoặc làm việc với đoàn kiểm toán.</p>
    </div>

    <div class="tools">
      <!-- 2.1. Thẻ bên trái: Checklist kiểm định mô hình (.tool-ck) -->
      <div class="tool-card tool-ck">
        <div class="tool-head">
          <span class="tool-ico mono">✓</span>
          <div>
            <h3><a href="{{ '/checklist/' | relative_url }}">Checklist kiểm định mô hình</a></h3>
            <p>{{ site.data.checklist.size }} nhóm · {{ ck_items }} mục · tiến độ được lưu trên trình duyệt của bạn</p>
          </div>
        </div>
        <div class="ck-meter"><span id="home-ck-bar" style="width:0"></span></div>
        <p class="ck-meter-txt mono" id="home-ck-txt">0/{{ ck_items }} mục đã kiểm</p>
        <ol class="ck-groups">
          {%- for g in site.data.checklist -%}
          <li><a href="{{ '/checklist/' | relative_url }}#ck-{{ forloop.index }}"><span class="mono">{{ forloop.index | prepend: '0' | slice: -2, 2 }}</span>{{ g.name }}<small class="mono">{{ g.items.size }}</small></a></li>
          {%- endfor -%}
        </ol>
        <a class="tool-cta" href="{{ '/checklist/' | relative_url }}">Mở checklist →</a>
      </div>

      <!-- 2.2. Thẻ bên phải: Từ điển thuật ngữ Việt – Anh & Bảng công thức nhanh (.tool-gl) -->
      <div class="tool-card tool-gl">
        <div class="tool-head">
          <span class="tool-ico mono">Aa</span>
          <div>
            <h3><a href="{{ '/glossary/' | relative_url }}">Từ điển thuật ngữ Việt – Anh</a></h3>
            <p>{{ site.data.glossary.size }} thuật ngữ từ tham số rủi ro, IFRS 9 đến MRM và ICAAP</p>
          </div>
        </div>
        <button type="button" class="fake-search" data-open-search data-scope="Thuật ngữ">
          <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="m20 20-3.5-3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
          Tra nhanh: PSI, SICR, vốn mục tiêu…<kbd class="kbd-mod">Ctrl K</kbd>
        </button>
        <div class="term-chips">
          {%- assign hot = "PD,LGD,EAD,PSI,Gini,WOE,SICR,ICAAP,MRM,Tiering" | split: "," -%}
          {%- for h in hot -%}
            {%- assign x = site.data.glossary | where: "term", h | first -%}
            {%- if x -%}<a class="mono" href="{{ '/glossary/' | relative_url }}#t-{{ x.term | slugify }}" title="{{ x.en }}">{{ x.term }}</a>{%- endif -%}
          {%- endfor -%}
        </div>
        <table class="quick">
          <caption>Công thức &amp; ngưỡng hay dùng</caption>
          <tr><th scope="row">PSI</th><td>&lt; 0.10 ổn định · 0.10–0.25 cảnh báo · &gt; 0.25 dịch chuyển lớn</td></tr>
          <tr><th scope="row">IV</th><td>&lt; 0.02 loại · 0.02–0.1 yếu · 0.1–0.3 trung bình · &gt; 0.3 mạnh</td></tr>
          <tr><th scope="row">Gini</th><td>= 2 × AUC − 1</td></tr>
          <tr><th scope="row">O/E</th><td>≈ 1 là chuẩn; lệch ngoài khoảng tin cậy → hiệu chỉnh</td></tr>
          <tr><th scope="row">EL</th><td>= PD × LGD × EAD</td></tr>
          <tr><th scope="row">C<sub>Target</sub></th><td>= Max(C<sub>R</sub>, C<sub>E</sub>) · TT 83, Phụ lục III</td></tr>
        </table>
        <a class="tool-cta" href="{{ '/glossary/' | relative_url }}">Mở từ điển →</a>
      </div>
    </div>
  </div>
</section>


<!-- ===========================================================================
3. LỘ TRÌNH THỰC HÀNH LINE 1 (CHUỖI BÀI XÂY DỰNG DATAMART & MÔ HÌNH)
   - Section ID: #line1-build | Class chính: .sec-track, .track-list
============================================================================ -->
{%- if site.data.line1_track.size > 0 -%}
<section class="sec sec-track" id="line1-build">
  <div class="wrap">
    <div class="sec-head">
      <p class="eyebrow">Lộ trình thực hành · Line 1</p>
      <h2>Xây dựng Datamart, Mô hình Scorecard, EWS và Fintech</h2>
      <p>Đọc tuần tự: Xây Datamart → Nền tảng Scorecard (KHCN) → A-Score (KHCN / KHDN / KHDNL) → B-Score → EWS → AI/ML & Consumer Finance.</p>
    </div>
    <ul class="track-list">
      {%- for item in site.data.line1_track -%}
      <li class="{% if item.url == '' %}track-upcoming{% endif %}">
        <span class="mono track-step">{{ item.step }}</span>
        {%- if item.url != "" -%}
          <a href="{{ item.url | relative_url }}">{{ item.title }}</a>
        {%- else -%}
          <span class="track-title-muted">{{ item.title }}</span>
          <span class="track-badge mono">Sắp ra mắt</span>
        {%- endif -%}
      </li>
      {%- endfor -%}
    </ul>
  </div>
</section>
{%- endif -%}


<!-- ===========================================================================
4. THƯ VIỆN BÀI VIẾT THEO GÓC NHÌN (BỘ LỌC L1/L2/L3 & DANH SÁCH BÀI CHUYÊN SÂU)
   - Section ID: #bai-viet | Class chính: .sec-list, .seg, .elist
============================================================================ -->
<section class="sec sec-list" id="bai-viet">
  <div class="wrap" data-filter-scope>
    <!-- 4.1. Tiêu đề & Thanh nút bấm lọc bài viết theo tuyến (.seg) -->
    <div class="list-head">
      <div><p class="eyebrow">Thư viện</p><h2>Bài viết theo góc nhìn</h2></div>
      <div class="seg" role="group" aria-label="Lọc theo tuyến">
        <button type="button" class="on" data-line-btn="all">Tất cả <span class="mono">{{ main_posts.size }}</span></button>
        {%- for l in site.data.lines -%}
        {%- assign lp = main_posts | where_exp: "x", "x.lines contains l.id" -%}
<button type="button" data-line-btn="{{ l.id }}" class="sb-{{ l.id }}">L{{ l.id }} · {{ l.en }} <span class="mono">{{ lp.size }}</span></button>
{%- endfor -%}
</div>
</div>
<p class="list-status" data-count aria-live="polite"></p>
<ul class="elist">
{%- for post in main_posts -%}
{% include post-row.html post=post %}
{%- endfor -%}
</ul>
<p class="muted" data-empty hidden>Chưa có bài cho góc nhìn này.</p>
<p class="list-more"><a href="{{ '/posts/' | relative_url }}">Tìm &amp; lọc tất cả bài viết →</a><a href="{{ '/topics/' | relative_url }}">Xem theo {{ site.data.topics.size }} chủ đề →</a><a href="{{ series.first.url | relative_url }}">Đọc từ bài 01 →</a></p>
</div>
</section>
