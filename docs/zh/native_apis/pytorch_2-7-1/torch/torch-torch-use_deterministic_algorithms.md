# torch.use_deterministic_algorithms

## 原生文档

- [torch.use_deterministic_algorithms](https://pytorch.org/docs/2.7/generated/torch.use_deterministic_algorithms.html)

## 是否支持

是

## 限制与说明

同时设置HCCL_DETERMINISTIC和torch.use_deterministic_algorithms时，若HCCL_DETERMINISTIC开启确定性则hccl接口启用确定性，否则hccl确定性由torch.use_deterministic_algorithms接口控制
