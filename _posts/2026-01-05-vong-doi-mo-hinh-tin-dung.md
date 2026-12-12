---
layout: post
title: "Vòng đời mô hình tín dụng trong ngân hàng: từ dữ liệu đến LOS"
date: 2026-01-05 09:00:00 +0700
description: "Tổng quan 8 bước vòng đời, vai trò tuyến 1/2/3 theo TT83."
categories:
  - Vòng đời mô hình
  - MRM
lines: [1, 2, 3]
topic: lifecycle
stage: "Tổng quan"
redirect_from:
  - "/vòng đời mô hình/mrm/2026/01/05/vong-doi-mo-hinh-tin-dung.html"
---

*Tổng quan 8 bước vòng đời và vai trò tuyến 1/2/3 theo Thông tư 83/2025/TT-NHNN. Bài mở đầu cho chuỗi bài về mô hình rủi ro tín dụng.*

## 1. Vì sao phải nói vòng đời, không phải build model?

Nhiều ngân hàng Việt Nam vẫn nghĩ model = chạy code ra Gini cao. Thực tế vận hành cho thấy một mô hình sống 5–10 năm, và 80% rủi ro nằm ngoài code: dữ liệu, triển khai IT, sử dụng sai, không giám sát.

Một A-Score khách hàng cá nhân (KHCN) Gini 55% lúc mới build có thể tụt còn 45% sau 18 tháng vì chính sách thay đổi, bureau thay đổi, hành vi vay thay đổi. Nếu không có vòng đời, không ai chịu trách nhiệm.

Thông tư 83/2025/TT-NHNN hiệu lực từ 01/07/2026 chốt lại bằng mô hình 3 tuyến bảo vệ:

- **Tuyến 1:** Đơn vị sở hữu và phát triển mô hình, đơn vị kinh doanh sử dụng mô hình để phê duyệt, định giá.
- **Tuyến 2:** Quản trị rủi ro và kiểm định độc lập, quản trị rủi ro mô hình (Model Risk Management – MRM).
- **Tuyến 3:** Kiểm toán nội bộ, kiểm toán lại cả tuyến 1 và tuyến 2.

Bài này đúc kết 8 bước vòng đời từ góc nhìn thực hành của cả tuyến 1 (phát triển) và tuyến 2 (kiểm định, giám sát danh mục).

## 2. Sơ đồ 8 bước vòng đời

```
1. Nhu cầu → 2. Phân cấp Tier → 3. Phát triển → 4. Kiểm định độc lập
→ 5. Phê duyệt → 6. Triển khai LOS/IT → 7. Sử dụng & Giám sát → 8. Thay đổi/Ngừng
```

**Bước 1 – Nhu cầu:** Ai yêu cầu? Ví dụ: Khối Bán lẻ cần A-Score mới vì bad rate tăng, hay Khối Rủi ro cần EWS bao phủ 95% danh mục. Phải ghi rõ mục tiêu kinh doanh, không build vì thích.

**Bước 2 – Phân cấp Tier:** Tier 1 (ảnh hưởng vốn, dự phòng lớn như PD/LGD/EAD, IFRS 9, scorecard phê duyệt), Tier 2, Tier 3. Tier quyết định mức độ kiểm định. Với 100–200 model toàn hàng, không tiering thì team 5 người không bao giờ kiểm hết.

**Bước 3 – Phát triển:** Định nghĩa nợ xấu (bad), cửa sổ quan sát/hiệu năng (observation/performance window), chia Train/Test/OOT, feature engineering, chọn Logistic hay XGBoost. Chi tiết ở Bài 2 và Bài 4.

**Bước 4 – Kiểm định độc lập:** Người khác team tái thực hiện, thách thức dữ liệu, phương pháp, calibration. Nguyên tắc vàng: Owner ≠ Developer ≠ Validator.

**Bước 5 – Phê duyệt:** Hội đồng rủi ro phê duyệt Tier, cut-off, điều kiện sử dụng có thời hạn, ngoại lệ cho phép.

**Bước 6 – Triển khai LOS/IT:** Tích hợp lên hệ thống khởi tạo khoản vay (LOS), core T24, BPM. Khớp logic chấm điểm batch và real-time có thể mất nhiều tháng. Đây là nơi model hay chết nhất.

**Bước 7 – Sử dụng & Giám sát:** Theo dõi Gini/KS/PSI/CSI, calibration, override rate hàng tháng. Xem Bài 6.

**Bước 8 – Thay đổi/Ngừng:** Recalibrate, retrain, rebuild hay retire. Phải qua cổng kiểm định lại (champion-challenger), không tự ý thay.

> Trước khi gửi kiểm định, tự chạy lại toàn bộ code từ dữ liệu gốc trên một môi trường sạch và lưu phiên bản dữ liệu, code, tham số. Nếu chính nhóm phát triển không tái lập được kết quả, tuyến 2 cũng sẽ không làm được.
{: .callout .l1}

> Kiểm định không dừng ở Gini. Ưu tiên thách thức định nghĩa default, rủi ro leakage, calibration và việc logic chấm điểm trên LOS có khớp với bản được phê duyệt hay không.
{: .callout .l2}

> Có bằng chứng nào cho thấy mô hình đang chạy trên hệ thống chính là phiên bản đã được kiểm định và phê duyệt? Ai phê duyệt override, và tỷ lệ override có được báo cáo định kỳ không?
{: .callout .l3}

## 3. Bài học thực tế

Ba việc làm thay đổi hiệu quả nhất:

1. **Datamart Khối QTRR cùng IT:** Không có datamart, mỗi lần kiểm định phải đi xin dữ liệu hàng tuần. Có datamart, việc đối soát CIC/datamart/bureau rút xuống còn vài ngày và báo cáo giám sát được tự động hóa.
2. **Tích hợp LOS + auto-approval theo cut-off:** Mô hình không nằm trên giấy mà chạy thật trong quy trình, đồng thời đo được override rate của kinh doanh.
3. **Quản lý vendor (KHCN, KHDN):** Soát điều khoản, nghiệm thu phương pháp luận, yêu cầu bàn giao đủ để tái chạy khi hết hợp đồng. Vendor giỏi nhưng nếu định nghĩa default lệch là model sai từ gốc.

## 4. Checklist tự đánh giá vòng đời mô hình

- [ ] Danh mục mô hình (Inventory) có đủ 12 trường: ID, mục đích, Owner/Developer/Validator, Tier, dữ liệu, phương pháp, ngày go-live, kết quả validation, finding mở, thay đổi, vendor, trạng thái?
- [ ] Tier 1 có validation đầy đủ + review hàng năm + báo cáo HĐQT không?
- [ ] Ai phê duyệt ngoại lệ và override? Tỷ lệ bao nhiêu?
- [ ] Model bên thứ ba có due-diligence và tài liệu tái thực hiện không?

Nắm được 8 bước này, các bài tiếp theo sẽ đi sâu vào từng bước.
