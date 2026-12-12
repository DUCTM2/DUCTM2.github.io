---
layout: post
title: "XGBoost/LightGBM cho chấm điểm tín dụng: khi nào hơn Logistic?"
date: 2026-01-26 09:00:00 +0700
description: "So sánh công bằng, chống leakage, Train/Test/OOT."
categories:
  - AI/ML
  - XGBoost
lines: [1]
topic: ml
stage: "Phát triển"
redirect_from:
  - "/ai/ml/xgboost/2026/01/26/xgboost-vs-logistic-tin-dung.html"
---

*Khi nào học máy thực sự đáng đánh đổi độ phức tạp và khả năng giải trình so với Logistic.*

## 1. Thiết kế so sánh công bằng

Mọi so sánh XGBoost vs Logistic phải cùng:

- Cùng định nghĩa bad, cùng observation/performance window.
- Cùng tập Train/Test/OOT. OOT là 6 tháng gần nhất, không được trộn.
- Cùng metric: Gini/AUC đo phân biệt + calibration (Brier, O/E) đo chuẩn xác. XGBoost hay thắng Gini nhưng thua calibration nếu không hiệu chỉnh.

Kết quả minh họa điển hình trên KHCN: XGBoost hơn Logistic 1–3% Gini, nhưng sau hiệu chỉnh Platt/Isotonic thì chênh lệch lợi nhuận chỉ còn ~0.2%. Có đáng đánh đổi độ phức tạp và khó giải trình không? Tùy khẩu vị rủi ro ngân hàng.

## 2. Chống leakage – câu hỏi loại ứng viên

Leakage là dùng biến tương lai để dự báo quá khứ. Ba bẫy kinh điển tín dụng:

1. **Bureau cập nhật sau giải ngân:** Lấy điểm bureau hiện tại gán cho hồ sơ 2 năm trước.
2. **Hành vi sau giải ngân:** Số lần trả chậm 3 tháng đầu để dự báo bad tháng 12.
3. **Target encoding không fold:** Mã hóa trung bình bad theo nhóm trên toàn bộ Train rồi validate trên chính nó.

Cách chống: chốt thời điểm quan sát (as-of date) cho mọi nguồn, pipeline chỉ dùng dữ liệu có trước as-of, target encoding trong cross-validation, kiểm tra feature importance bất thường (1 biến chiếm 80% là nghi leakage).

## 3. Khi nào dùng XGBoost, khi nào giữ Logistic?

- **Giữ Logistic:** Scorecard phê duyệt cần giải trình SBV/kiểm toán, cut-off ổn định, team mỏng.
- **Dùng XGBoost/LightGBM:** Dữ liệu lớn, nhiều tương tác phi tuyến (bureau + hành vi thẻ + device), cần tăng 1–2% Gini ở phân khúc rủi ro cao, có MLOps giám sát drift.
- **AutoML:** Dùng để tìm baseline nhanh, không dùng blind. Phải review pipeline nó sinh ra.

Cách tiếp cận đề xuất: Logistic WOE làm chuẩn phê duyệt, XGBoost làm challenger chạy song song (Bài 6). Khi challenger thắng ổn định 6 tháng OOT + calibration đạt thì mới đề xuất thay.

## 4. Code khung

```python
# Khung so sánh công bằng
# Train/Test/OOT theo thời gian, metric kép Gini + Brier
from sklearn.linear_model import LogisticRegression
from xgboost import XGBClassifier
from sklearn.metrics import roc_auc_score, brier_score_loss

for name, model in [('logit', LogisticRegression(max_iter=1000)), ('xgb', XGBClassifier(n_estimators=300, max_depth=4, learning_rate=0.05, subsample=0.8, colsample_bytree=0.8))]:
    model.fit(X_train, y_train)
    p = model.predict_proba(X_oot)[:,1]
    print(name, 'AUC:', round(roc_auc_score(y_oot, p),4), 'Brier:', round(brier_score_loss(y_oot, p),4))
```
