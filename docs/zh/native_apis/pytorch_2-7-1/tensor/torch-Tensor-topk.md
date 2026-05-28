# torch.Tensor.topk

## 原生文档

- [torch.Tensor.topk](https://pytorch.org/docs/2.7/generated/torch.Tensor.t.htmlopk)

## 是否支持

是

## 限制与说明

支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64<br>由于硬件差异，npu topk索引结果与gpu/cpu不一致。当前npu仅支持返回sorted为true的计算结果<br>不支持标量tensor
