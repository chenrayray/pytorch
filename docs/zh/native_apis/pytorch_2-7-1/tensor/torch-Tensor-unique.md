# torch.Tensor.unique

## 原生文档

- [torch.Tensor.unique](https://pytorch.org/docs/2.7/generated/torch.Tensor.unique.html)

## 是否支持

是

## 限制与说明

支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool<br>在输入包含0的情况下，输出中可能会包含正0和负0，而非只输出一个0
