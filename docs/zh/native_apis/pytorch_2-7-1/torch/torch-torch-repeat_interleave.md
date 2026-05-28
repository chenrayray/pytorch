# torch.repeat_interleave

## 原生文档

- [torch.repeat_interleave](https://pytorch.org/docs/2.7/generated/torch.repeat_interleave.html)

## 是否支持

是

## 限制与说明

支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool<br>输入张量在重复后得到输出，输出中元素个数需小于$2^{22}$
