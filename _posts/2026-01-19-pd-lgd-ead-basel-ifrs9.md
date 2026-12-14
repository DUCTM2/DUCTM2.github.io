---
layout: post
title: "PD/LGD/EAD và Basel/IFRS 9: kiểm định thực tế thế nào?"
date: 2026-02-21 09:00:00 +0700
description: "Phân biệt PD quy định vs IFRS 9, backtest và hiệu chỉnh."
categories:
  - Basel
  - IFRS 9
lines: [1, 2]
topic: parameters
stage: "Phát triển"
redirect_from:
  - "/basel/ifrs 9/2026/01/19/pd-lgd-ead-basel-ifrs9.html"
---

*PD Basel khác PD IFRS 9 ở đâu, và backtest thế nào cho đúng.*

## 1. PD/LGD/EAD trong 1 trang

- **PD (xác suất vỡ nợ):** Khách hàng có vỡ trong 12 tháng tới không.
- **LGD (tổn thất khi vỡ):** Vỡ rồi thu được bao nhiêu, mất bao nhiêu.
- **EAD (dư nợ tại thời điểm vỡ):** Lúc vỡ còn nợ bao nhiêu, gồm cả hạn mức chưa dùng.

Tổn thất kỳ vọng = PD × LGD × EAD. Ba tham số này nuôi vốn Basel và dự phòng IFRS 9.

Điểm mấu chốt hay nhầm:

- **PD Basel (Through-the-cycle):** Dài hạn, thận trọng, ít nhảy theo chu kỳ, dùng tính vốn.
- **PD IFRS 9 (Point-in-time + forward-looking):** Nhạy với hiện tại và vĩ mô, chia Stage 1/2/3, dùng trích lập. Khi kinh tế xấu, PD IFRS 9 nhảy trước PD Basel.

## 2. Backtest thực tế hàng tháng

Backtest nên làm 3 lớp:

1. **Vintage:** Theo dõi từng tháng giải ngân (mob 6, 12, 18), so default thực tế vs PD bình quân lúc phê duyệt.
2. **Binomial test:** Mỗi nhóm điểm, PD 3% mà default 5% trên 1.000 hồ sơ là lệch có ý nghĩa, phải hiệu chỉnh.
3. **So ECL vs thực tế:** Dự phòng trích có bao phủ tổn thất 12 tháng sau không. Lệch liên tục 2 quý là đèn đỏ.

Thực tế thường gặp: PD tổng thể đúng nhưng PD nhóm KHDN ngành đặc thù sai. Phải backtest theo phân khúc, không chỉ toàn hàng.

## 3. Sai lầm thường gặp với vendor

- **Định nghĩa default lệch:** Vendor dùng 60+ trong khi SBV/Basel yêu cầu 90+. PD thấp giả tạo.
- **Thiếu downturn LGD:** Thu hồi thời kỳ tốt 70%, suy thoái còn 40%. Không có thành phần downturn là thiếu vốn.
- **Không bàn giao tái thực hiện:** Hết hợp đồng vendor mà không có code, dữ liệu, tài liệu thì kiểm toán tuyến 3 gần như không thể kết luận đạt.

Checklist nghiệm thu vendor: định nghĩa khớp SBV, dữ liệu đủ 5 năm gồm 1 chu kỳ xấu, có OOT, có calibration (Bài 5), có tài liệu tái chạy độc lập.
