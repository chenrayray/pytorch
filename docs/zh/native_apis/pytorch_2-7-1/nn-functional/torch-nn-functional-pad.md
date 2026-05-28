# torch.nn.functional.pad

## 原生文档

- [torch.nn.functional.pad](https://pytorch.org/docs/2.7/generated/torch.nn.functional.pad.html)

## 是否支持

是

## 限制与说明

属性mode为constant时，支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool<br>属性mode非constant时，支持fp16，fp32，fp64<br>在输入x为六维以上时可能会出现性能下降问题
