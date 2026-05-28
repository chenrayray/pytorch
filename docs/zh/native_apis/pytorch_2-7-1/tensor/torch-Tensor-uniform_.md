# torch.Tensor.uniform_

## 原生文档

- [torch.Tensor.uniform_](https://pytorch.org/docs/2.7/generated/torch.Tensor.uniform_.html)

## 是否支持

是

## 限制与说明

支持fp16，fp32，fp64，uint8，int8，int16，int32，int64<br>遵循PyTorch社区规范，不再支持对bool类型数据进行处理。针对存量bool类型数据可以通过如下方案进行替换：如果需要输出全True，可以采用Tensor.bernoulli_(p=1.0)。如果需要输出均匀分布的bool类型，则采用Tensor.bernoulli_(p=0.5)
