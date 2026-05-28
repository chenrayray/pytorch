# torch.nn.functional.max_unpool2d

## 原生文档

- [torch.nn.functional.max_unpool2d](https://pytorch.org/docs/2.7/generated/torch.nn.functional.max_unpool2d.html)

## 是否支持

是

## 限制与说明

支持fp16，fp32，fp64，uint8，int8，int32，int64<br>jit_compile=False即二进制模式时，output_size的乘积需要大于等于input的H，W的乘积
