# torch.linalg

> [!NOTE]
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。
>
> 原生文档：[torch.linalg](https://pytorch.org/docs/2.10/linalg.html#torch.linalg)

**是否支持**：是

**限制与说明**：-

## cholesky

**是否支持**：是

**限制与说明**：支持fp32

## matmul

**是否支持**：是

**限制与说明**：支持fp16，fp32<br>输入最大支持6维

## qr

**是否支持**：是

**限制与说明**：支持fp32，fp64，complex64，complex128

## lstsq

**是否支持**：是

**限制与说明**：可能回退至CPU执行

## solve_triangular

**是否支持**：是

**限制与说明**：支持fp32，fp64，complex64，complex128

## norm

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32

## ldl_factor

**是否支持**：否

**限制与说明**：-
