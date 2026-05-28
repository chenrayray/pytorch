# torch.Tensor.double

## 原生文档

- [torch.Tensor.double](https://pytorch.org/docs/2.7/generated/torch.Tensor.double.html)

## 是否支持

是

## 限制与说明

支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128<br>当前部分NPU接口暂不支持double类型，出于兼容性考虑默认返回fp32，后续完成支持后将正常返回fp64<br>可能回退至CPU执行
