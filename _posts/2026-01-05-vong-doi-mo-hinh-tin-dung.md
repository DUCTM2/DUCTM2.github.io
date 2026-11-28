---
layout: post
title: "Vòng đời mô hình tín dụng trong ngân hàng: từ dữ liệu đến LOS"
date: 2026-01-05 09:00:00 +0700
description: "Tổng quan 8 bước vòng đời, vai trò tuyến 1/2/3 theo TT83."
categories:
  - Vòng đời mô hình
  - MRM
---

*Tổng quan 8 bước vòng đời, vai trò tuyến 1/2/3 theo TT83.*

## 1. Vì sao phải nói vòng đời, không phải build model?
Nhiều ngân hàng chỉ nghĩ model = chạy code. Thực tế model sống 5-10 năm, qua 8 bước: nhu cầu - phân cấp - phát triển - kiểm định độc lập - phê duyệt - triển khai LOS - sử dụng/giám sát - thay đổi/ngừng.
## 2. Sơ đồ 8 bước (viết tiếp)
- Chèn sơ đồ tự vẽ: data -> build -> validate -> approve -> deploy LOS -> monitor
## 3. Bài học SeABank của tôi (viết tiếp, che số nhạy cảm)
- Datamart cùng IT, tích hợp LOS, auto-approval theo cut-off
## 4. Checklist mang đi phỏng vấn
- [ ] Inventory có đủ 12 trường? [ ] Tier 1/2/3? [ ] Ai approve ngoại lệ?

