# PYTORCH_ALLOC_CONF

## 功能描述

通过此环境变量可配置TorchNPU缓存分配器行为。此变量在TorchNPU中与[PYTORCH_NPU_ALLOC_CONF](PYTORCH_NPU_ALLOC_CONF.md)使用相同的参数解析逻辑。

默认未配置，使用分配器默认配置。参数说明、默认值及各产品的支持范围请参见[PYTORCH_NPU_ALLOC_CONF](PYTORCH_NPU_ALLOC_CONF.md)。

## 与PyTorch上游的对比

- **上游配置**：`PYTORCH_ALLOC_CONF`（环境变量）
- **异同说明**：变量名称一致。TorchNPU中与[PYTORCH_NPU_ALLOC_CONF](PYTORCH_NPU_ALLOC_CONF.md)使用相同的参数解析逻辑，二者不能同时设置。参数支持范围以TorchNPU文档为准，不能直接套用PyTorch CUDA的全部参数。

## 配置示例

开启虚拟内存功能：

```bash
export PYTORCH_ALLOC_CONF=expandable_segments:True
```

## 使用约束

- 从TorchNPU 26.2.0版本且PyTorch 2.10.0及以上版本开始支持，建议优先使用此变量。
- 与`PYTORCH_NPU_ALLOC_CONF`互斥，同时设置两者会报错并退出程序，即使配置值相同也不能同时设置。
- 需在启动Python进程前配置；分配器首次初始化后不会重新读取环境变量。
- 配置会改变内存占用量，可能造成性能波动。参数支持范围以TorchNPU文档为准，不能直接套用PyTorch CUDA的全部参数。

## 支持的型号

与[PYTORCH_NPU_ALLOC_CONF](PYTORCH_NPU_ALLOC_CONF.md#支持的型号)相同，各参数的产品约束也与该变量一致。
