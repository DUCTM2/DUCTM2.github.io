---
layout: post
title: "Quản trị rủi ro mô hình theo TT 83 và SR 11-7: Inventory và Tiering"
date: 2026-05-23 09:00:00 +0700
description: "12 trường Inventory, phân cấp, 7 mục báo cáo kiểm định."
categories:
  - MRM
  - TT83
lines: [2]
topic: lifecycle
stage: "Quản trị"
redirect_from:
  - "/mrm/tt83/2026/02/16/mrm-tt83-sr117-inventory-tiering.html"
---

*Năm trụ cột quản trị rủi ro mô hình theo SR 11-7 và cách áp dụng vào Model Inventory, phân cấp Tier và báo cáo kiểm định theo TT 83/2025.*

## 1. Model Risk là gì?

Rủi ro mô hình = thiệt hại vì model sai hoặc dùng sai. Không chỉ Gini thấp mà còn: dữ liệu sai, triển khai IT sai, business lạm dụng ngoại lệ, vendor black-box.

SR 11-7 yêu cầu 5 trụ: Governance, Inventory & Tiering, Phát triển & Tài liệu, Kiểm định độc lập, Giám sát & Kiểm toán. Thiếu 1 trụ là không đạt.

Nguyên tắc vàng: **Owner ≠ Developer ≠ Validator.** Đơn vị phát triển mô hình không nên tự kiểm định mô hình của chính mình: kiểm định phải do bộ phận độc lập thực hiện, và kiểm toán nội bộ đánh giá cả hai tuyến.

## 2. 12 trường Model Inventory

Mỗi model 1 hồ sơ:

1. ID/Tên/Phiên bản (VD: PD_KHCN_v3.2_2024)
2. Mục đích và phạm vi sử dụng
3. Owner / Developer / Validator
4. Tier 1/2/3
5. Dữ liệu: CIC/datamart/bureau, giai đoạn, định nghĩa default
6. Phương pháp: Logistic/XGBoost + lý do chọn
7. Triển khai: LOS/T24/BPM, ngày go-live
8. Kết quả kiểm định gần nhất: Pass/Conditional/Fail + hạn
9. Finding mở + hạn khắc phục + ngoại lệ
10. Thay đổi gần nhất
11. Vendor: tên đơn vị, hợp đồng, phạm vi bàn giao
12. Trạng thái: Development/In-use/Restricted/Retired

Với 100–200 model toàn hàng, thường chỉ 20–30 Tier 1 (PD/LGD/EAD, IFRS 9, scorecard phê duyệt).

## 3. Cách chấm Tier

Chấm 3 trục Materiality (ảnh hưởng vốn/dự phòng) + Complexity (Logistic minh bạch điểm thấp, XGBoost/LLM điểm cao) + Uncertainty (ít dữ liệu, mới triển khai điểm cao).

- Tier 1: kiểm định đầy đủ trước go-live + review hàng năm + báo cáo HĐQT.
- Tier 2: rút gọn + 18–24 tháng.
- Tier 3: checklist + khi có thay đổi.

## 4. 7 mục báo cáo kiểm định chuẩn

1. Kết luận: Approve / Conditional / Reject + Tier đề xuất
2. Phạm vi và phương pháp
3. Dữ liệu và giả định
4. Phương pháp và tái thực hiện độc lập (SQL/Python)
5. Kết quả: Gini/KS/PSI/calibration/backtest
6. Triển khai IT và kiểm soát sử dụng
7. Finding + kiến nghị SMART + hạn + người chịu trách nhiệm

Kiểm toán gọi đây là 5Cs: Condition – Criteria – Cause – Consequence – Corrective action.

## 5. Kết nối ba tuyến

Tuyến 1 xây và dùng mô hình, tuyến 2 thách thức độc lập, tuyến 3 kiểm tra cả hai. Hiểu trọn vòng đời — dữ liệu, phương pháp, triển khai, giám sát — là nền tảng để mỗi tuyến làm đúng vai trò của mình.
