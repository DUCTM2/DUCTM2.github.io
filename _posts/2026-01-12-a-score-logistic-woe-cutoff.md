---
layout: post
title: "A-Score Logistic truyền thống: WOE, Scorecard và cut-off theo lợi nhuận"
date: 2026-01-12 09:00:00 +0700
description: "WOE, Information Value, quy đổi điểm, chọn điểm cắt theo approval/bad rate/lợi nhuận."
categories:
  - Scorecard
  - Logistic
lines: [1]
topic: scorecard
stage: "Phát triển"
redirect_from:
  - "/scorecard/logistic/2026/01/12/a-score-logistic-woe-cutoff.html"
---

*Logistic vẫn là baseline bắt buộc trong mô hình tín dụng vì minh bạch và giải trình được với NHNN và kiểm toán.*

## 1. Định nghĩa bad và cửa sổ quan sát

Mọi scorecard bắt đầu từ định nghĩa, không phải code:

- **Bad:** Quá hạn 90+ trong 12 tháng sau quan sát. KHCN tín chấp và thế chấp nên tách định nghĩa riêng.
- **Observation window:** 12 tháng lấy đặc trưng. **Performance window:** 12 tháng tiếp theo đo bad. Giữa hai cửa sổ không được rò rỉ dữ liệu tương lai (leakage).
- **Chia mẫu:** Train (xây), Test (chọn biến), OOT – ngoài thời gian (kiểm tra cuối, ví dụ 6 tháng gần nhất). Model chỉ đạt khi OOT Gini không tụt quá 3–5% so với Train.

Sai lầm thường gặp: lấy bureau cập nhật sau thời điểm giải ngân làm biến đầu vào. Gini lên 70% rất đẹp nhưng production tụt ngay.

## 2. WOE và chọn biến

Với biến rời rạc hóa thành từng nhóm:

```
WOE = ln(%Good / %Bad), IV = sum((%Good - %Bad) * WOE)
```

- IV < 0.02: bỏ. 0.02–0.1: yếu. 0.1–0.3: trung bình. > 0.3: mạnh nhưng coi chừng overfit.
- Quy trình tham khảo: lọc thiếu (missing) > 30% bỏ → tính IV → kiểm PSI ổn định qua thời gian → kiểm tương quan, loại đa cộng tuyến → hồi quy Logistic stepwise có kiểm soát ý nghĩa kinh tế.

Biến mạnh kinh điển KHCN: số tháng quá hạn 12 tháng gần nhất, utilization thẻ, thâm niên quan hệ, bureau score. Biến mạnh nhưng dễ vỡ: nghề nghiệp tự khai, mục đích vay.

## 3. Quy đổi điểm và chọn cut-off

Hồi quy cho ra log-odds, phải quy về điểm dễ dùng:

```
Score = Offset + Factor × ln(odds), thường PDO = 20, base 500 tại odds 1:1
```

Chọn cut-off không phải chọn Gini cao nhất mà chọn theo kinh doanh:

| Cut-off | Approval rate | Bad rate | Lợi nhuận |
|---|---|---|---|
| Thấp | Cao, tăng trưởng nhanh | Cao | Rủi ro vỡ |
| Cao | Thấp, từ chối nhiều | Thấp | Mất khách tốt |

Cách trình bày hiệu quả là 3 kịch bản cho CRO: Base (giữ bad rate), Growth (+10% approval, chấp nhận bad +0.3%), Strict (giảm bad 0.5%, mất 15% approval). Kèm tổn thất dự kiến = PD × LGD × EAD cho từng kịch bản. Đó là cách Head mô hình nói chuyện với kinh doanh, không phải nói Gini.

## 4. Code minh họa

```python
import pandas as pd
# WOE/IV tối giản
def woe_iv(df, col, target='bad'):
    g = df.groupby(col)[target].agg(['count','mean'])
    g['good'] = g['count']*(1-g['mean']); g['bad'] = g['count']*g['mean']
    g['pct_good'] = g['good']/g['good'].sum(); g['pct_bad'] = g['bad']/g['bad'].sum()
    g['woe'] = (g['pct_good']/g['pct_bad']).apply(lambda x: 0 if x<=0 else __import__('math').log(x))
    g['iv'] = (g['pct_good']-g['pct_bad'])*g['woe']
    return g[['woe','iv']], g['iv'].sum()
```
