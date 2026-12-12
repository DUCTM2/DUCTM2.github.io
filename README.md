# Banking Models — Across 3 Lines

Mã nguồn trang https://ductm2.github.io — ghi chép thực hành về xây dựng, giám sát và kiểm định mô hình ngân hàng xuyên suốt 3 tuyến phòng thủ (Jekyll + GitHub Pages).

## Viết bài mới

Tạo file `_posts/YYYY-MM-DD-ten-bai.md` với front matter:

```yaml
---
title: "Tiêu đề bài"
date: 2027-01-15 09:00:00 +0700
description: "Tóm tắt 1–2 dòng, hiện trên danh sách bài."
categories: [MRM, TT83]
lines: [3, 2]        # nhãn tuyến; số đầu tiên là góc nhìn chính (1 | 2 | 3)
topic: lifecycle     # lifecycle | scorecard | parameters | ml | validation | capital
stage: "Quản trị"
---
```

## Hộp callout theo tuyến

```markdown
> Nội dung góc nhìn Tuyến 1 (thực thi).
{: .callout .l1}

> Nội dung lưu ý Tuyến 2 (rủi ro / kiểm định).
{: .callout .l2}

> Câu hỏi Tuyến 3 (kiểm toán).
{: .callout .l3}
```

Nhãn tiêu đề của hộp được thêm tự động bằng CSS.

## Dữ liệu

- Tuyến phòng thủ: `_data/lines.yml` · Chủ đề: `_data/topics.yml`
- Thuật ngữ: `_data/glossary.yml` · Checklist: `_data/checklist.yml` · Vòng đời: `_data/lifecycle.yml`
- Chỉ mục tìm nhanh (Ctrl + K) được sinh tự động tại `/search.json` từ bài viết, thuật ngữ và checklist.
