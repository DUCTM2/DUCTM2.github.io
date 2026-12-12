---
layout: post
title: "Giám sát PSI/CSI/Gini: khi nào recalibrate, retrain, rebuild?"
date: 2026-02-09 09:00:00 +0700
description: "Monitoring hàng tháng, champion-challenger, cổng kiểm định."
categories:
  - Monitoring
lines: [2, 1]
topic: validation
stage: "Giám sát"
redirect_from:
  - "/monitoring/2026/02/09/psi-csi-gini-monitoring.html"
---

*Khung giám sát hàng tháng cho danh mục mô hình và cách ra quyết định khi mô hình suy giảm.*

## 1. Ngưỡng PSI/CSI thực tế

- **PSI (ổn định quần thể):** So phân phối điểm hiện tại vs lúc build. < 0.1 ổn định, 0.1–0.25 cảnh báo, > 0.25 vỡ.
- **CSI (ổn định từng biến):** PSI cho từng biến đầu vào. CSI vỡ mà PSI còn ổn nghĩa là biến bù trừ nhau, vẫn phải điều tra.
- **Gini/KS theo cohort:** Theo dõi từng vintage giải ngân. Gini toàn hàng giữ mà Gini vintage mới tụt là chính sách mới có vấn đề, không phải model cũ hỏng.

4 chỉ số cốt lõi hàng tháng: Gini, PSI, O/E, override rate. Chỉ cần 1 trang A4 cho CRO, không cần 50 trang.

## 2. Quy trình champion-challenger

- **Champion:** Model đang chạy trên LOS, ra quyết định thật.
- **Challenger:** 1–2 model mới (ví dụ XGBoost hiệu chỉnh) chạy ngầm (shadow), không ảnh hưởng phê duyệt.
- Mỗi tháng so Gini + calibration + lợi nhuận giả định trên cùng hồ sơ mới.
- Challenger thắng ổn định 6 tháng OOT mới đề xuất thay. Thay phải qua kiểm định độc lập, phê duyệt lại cut-off.

Cách này giúp tránh thay mô hình vội: challenger thắng Test nhưng thua OOT là tín hiệu không được thay.

## 3. Template báo cáo 1 trang cho CRO

```
1. Trạng thái: Xanh/Vàng/Đỏ cho từng Tier 1 model
2. Gini OOT tháng này vs tháng trước vs lúc build
3. PSI/CSI vỡ ở biến nào, nguyên nhân (chính sách/bureau/mùa vụ)
4. O/E theo phân khúc KHCN/KHDN
5. Override rate và ngoại lệ chờ xử lý
6. Đề xuất: theo dõi / recalibrate / retrain / rebuild + thời hạn
```
