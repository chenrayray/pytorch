# TORCHINDUCTOR\_COMPILE\_THREADS

## 功能描述

通过此环境变量可配置并发编译的进程数量。Inductor在编译时会使用多个进程并行编译kernel，以加速编译过程。

- 未配置时使用所配套PyTorch的默认并发度，通常根据可用CPU数量确定，上限为32；并非在所有机器上固定为32。
- 配置为正整数：使用指定的进程数进行并发编译。

> [!NOTE]
>
> - 增大线程数可加速编译，但会增加内存占用。
> - 建议不超过机器CPU核心数。

## 与PyTorch上游的对比

- **上游配置**：`TORCHINDUCTOR_COMPILE_THREADS`（环境变量）
- **异同说明**：变量名称一致。默认策略由配套PyTorch的[Inductor配置](https://github.com/pytorch/pytorch/blob/main/torch/_inductor/config.py)决定。

## 配置示例

```bash
export TORCHINDUCTOR_COMPILE_THREADS=16
```

## 使用约束

需在导入`torch_npu`之前设置。

## 支持的型号

- <term>Atlas 训练系列产品</term>
- <term>Atlas A2 训练系列产品</term>
- <term>Atlas A3 训练系列产品</term>
- <term>Ascend 950DT</term>
