# torch.isin

## 原生文档

- [torch.isin](https://pytorch.org/docs/2.7/generated/torch.isin.html)

## 是否支持

是

## 限制与说明

双tensor输入的场景约束如下：<br>- 支持fp16，fp32，uint8，int8，int16，int32，int64<br>- 第一个输入tensor维度不能大于7维，第二个输入tensor维度不能大于8维<br>单tensor输入的场景约束如下：<br>- 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64<br>- 输入tensor的维度不大于8维
