# torch.histc

## 原生文档

- [torch.histc](https://pytorch.org/docs/2.7/generated/torch.histc.html)

## 是否支持

是

## 限制与说明

支持fp16，fp32，uint8，int8，int16，int32，int64<br>当输入tensor值处于计数区间交界时，归于左区间计数还是右区间计数可能存在误差
