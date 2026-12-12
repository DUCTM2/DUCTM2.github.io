---
layout: post
title: "Hiệu chỉnh PD: reliability, Brier, O/E"
date: 2026-02-02 09:00:00 +0700
description: "Calibration quyết định vốn và dự phòng, không phải Gini."
categories:
  - Calibration
  - Validation
lines: [2, 1]
topic: validation
stage: "Kiểm định"
redirect_from:
  - "/calibration/validation/2026/02/02/calibration-pd-brier-oe.html"
---

*Gini cao mà calibration sai thì vốn sai, dự phòng sai — đây là điểm kiểm toán và kiểm định soi kỹ nhất.*

## 1. Vì sao Gini cao vẫn sai vốn?

Gini/AUC chỉ đo xếp hạng: ai rủi ro hơn ai. Calibration đo chuẩn xác: nhóm PD 3% thì default thực tế có đúng 3% không.

Ví dụ: Model Gini 65% rất đẹp nhưng PD bình quân 2% trong khi default thực 4%. Vốn thiếu một nửa. Ngược lại PD 6% mà thực 3% thì từ chối oan khách tốt, mất lợi nhuận.

XGBoost hay mắc bệnh này vì output dồn về 0 và 1. Logistic thường calibration tự nhiên tốt hơn.

## 2. Ba đồ thị bắt buộc

1. **Reliability diagram:** Chia 10 decile theo PD, vẽ PD dự báo vs default thực. Đường chéo là hoàn hảo. XGBoost chưa hiệu chỉnh thường cong chữ S.
2. **O/E theo nhóm:** Observed/Expected theo phân khúc KHCN/KHDN, vùng, vintage. O/E 1.5 nghĩa là thiếu 50%.
3. **Brier score:** Trung bình bình phương sai số. Càng thấp càng tốt. Dùng so Logistic vs XGBoost sau hiệu chỉnh.

Hiệu chỉnh: Platt scaling (Logistic trên output) cho sai lệch đơn điệu, Isotonic cho sai lệch phức tạp nhưng cần nhiều dữ liệu. Sau hiệu chỉnh phải kiểm lại OOT, không kiểm trên Train.

## 3. Khi nào recalibrate, retrain, rebuild?

- **Recalibrate:** Phân biệt còn tốt (Gini giữ), calibration trôi (O/E lệch). Chỉ chỉnh ánh xạ PD, giữ nguyên biến và hệ số. Nhanh nhất, 2 tuần.
- **Retrain:** Gini tụt nhẹ, phân phối thay đổi (PSI 0.1–0.25). Giữ khung biến, ước lượng lại trên dữ liệu mới. 1–2 tháng.
- **Rebuild:** Gini tụt mạnh, PSI > 0.25, chính sách/sản phẩm đổi căn bản. Làm lại từ định nghĩa. 3–6 tháng.

Nguyên tắc: recalibrate được thì không retrain, retrain được thì không rebuild. Mỗi lần đổi phải qua cổng kiểm định champion-challenger (Bài 6).
