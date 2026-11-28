---
layout: post
title: "XGBoost/LightGBM cho chấm điểm tín dụng: khi nào hơn Logistic?"
date: 2026-01-26 09:00:00 +0700
description: "So sánh công bằng, chống leakage, Train/Test/OOT."
categories:
  - AI/ML
  - XGBoost
---

*So sánh công bằng, chống leakage, Train/Test/OOT.*

## 1. Thiết kế so sánh công bằng
- Cùng định nghĩa bad, cùng OOT, cùng metric Gini + calibration
## 2. Chống leakage (viết tiếp - điểm Head nào cũng hỏi)
- Biến tương lai, bureau cập nhật sau disbursement...
## 3. Kết luận của tôi
- XGBoost hơn 1-3% Gini nhưng khó giải thích, Logistic vẫn là baseline phê duyệt

