# torch.nn.functional.max_pool3d

## 原生文档

- [torch.nn.functional.max_pool3d](https://pytorch.org/docs/2.7/generated/torch.nn.functional.max_pool3d.html)

## 是否支持

是

## 限制与说明

支持bf16，fp16，fp32<br>dilation的值目前在NPU上仅支持设置为1或(1,1,1)<br>return_indices为true时，返回的argmax的数据类型为int32
