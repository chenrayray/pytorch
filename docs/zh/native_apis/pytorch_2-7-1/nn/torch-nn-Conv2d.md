# torch.nn.Conv2d

## 原生文档

- [torch.nn.Conv2d](https://pytorch.org/docs/2.7/generated/torch.nn.Conv2d.html)

## 是否支持

是

## 限制与说明

支持bf16，fp16，fp32<br><term>Atlas A2 训练系列产品</term>默认场景下，如果频繁触发编译，建议手动设置torch.npu.config.allow_internal_format为False，控制入参不使能内部格式，避免在线编译
