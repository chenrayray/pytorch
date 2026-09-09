# PYTORCH_HAL_BASED_NPU_CHECK

## 功能描述

通过此环境变量可选择`torch_npu.npu.is_available()`检测NPU可用性时获取设备数量的路径。

- 配置为字符串“1”时：通过`torch_npu.npu.device_count()`优先使用Ascend HAL查询设备数量。该路径解析`ASCEND_RT_VISIBLE_DEVICES`环境变量，并动态加载`libascend_hal.so`探测设备数量；HAL查询失败时，回退到Runtime路径。
- 未配置或配置为其他值时：通过Runtime路径获取设备数量。首次查询到的非零设备数会在Runtime查询封装层缓存，后续查询复用该结果，减少NPU初始化前频繁调用`is_available()`的开销。

此环境变量默认未配置。可用性检测根据获取的设备数量是否大于0返回结果。

## 与PyTorch上游的对比

- **上游配置**：[PYTORCH_NVML_BASED_CUDA_CHECK](https://docs.pytorch.org/docs/stable/cuda_environment_variables.html)（环境变量）
- **异同说明**：用途相近，均用于驱动层可用性检测；变量名称和底层实现不同。TorchNPU使用Ascend HAL，PyTorch CUDA使用NVML。

## 配置示例

```bash
export PYTORCH_HAL_BASED_NPU_CHECK=1
```

## 使用约束

- 建议在启动Python进程前配置，至少应在首次调用`torch_npu.npu.is_available()`前设置。
- 仅字符串“1”开启HAL检测路径，“true”、“on”等其他值均不启用。
- 设备数量查询仍受设备可见性配置影响；NPU初始化后，`device_count()`可能返回已缓存的设备数量。

## 支持的型号

- <term>Atlas 训练系列产品</term>
- <term>Atlas A2 训练系列产品</term>
- <term>Atlas A3 训练系列产品</term>
- <term>Ascend 950DT</term>
