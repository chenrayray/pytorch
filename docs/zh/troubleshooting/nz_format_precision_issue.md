# 使用NZ格式后精度异常

## 背景说明

Ascend NPU 内部支持两种张量数据排布格式：

- **ND（N-Dimensional）**：标准的多维排布格式，与 PyTorch 原生格式一致，通用性好。
- **NZ（Z-order）**：一种分形排布格式，将数据按 16×16 的小块重新组织，能提升部分算子的访存效率，常用于网络调优场景。

当输入数据为 NZ 格式时，PTA 默认会隐式将其转换为 ND 格式再参与计算，保证用户无感知。

## 问题现象描述

在网络调优时，用户开启`torch.npu.config.allow_internal_format = True`后，模型的计算结果出现精度异常。

## 原因分析

用户代码中存在 NZ 格式的 tensor 输入。在未启用该开关（默认值`False`）时，PTA 侧会隐式地将 NZ 格式转换为 ND 格式后再进行计算，用户使用上无感知。

开启该开关后，PTA 侧不再进行隐式格式转换，NZ 格式的 tensor 直接参与算子计算。由于部分算子在 NZ 格式下的计算路径与 ND 格式存在数值差异，导致最终结果精度异常。

## 解决措施

根据实际场景选择以下方式之一：

1. **推荐**：将 NZ 格式的输入数据转换为 ND 格式后再传入模型，例如：

   ```python
   input_tensor = input_tensor.float().npu_format_cast(2)  # 2 即 ND 格式
   ```

2. 继续关闭`torch.npu.config.allow_internal_format`开关（保持默认值`False`）。
