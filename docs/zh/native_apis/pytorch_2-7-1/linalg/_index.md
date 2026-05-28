# torch.linalg

> [!NOTE]   
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。

## Matrix Functions

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.linalg.cholesky](torch-linalg-cholesky.md) | 是 | 支持fp32 |
| [torch.linalg.matmul](torch-linalg-matmul.md) | 是 | 支持fp16，fp32 输入最大支持6维 |
| [torch.linalg.qr](torch-linalg-qr.md) | 是 | 支持fp32，fp64，complex64，complex128 |

## Linear System Solvers

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.linalg.lstsq](torch-linalg-lstsq.md) | 是 | 可能回退至CPU执行 |
| [torch.linalg.solve_triangular](torch-linalg-solve_triangular.md) | 是 | 支持fp32，fp64，complex64，complex128 |

## Matrix Norms

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.linalg.norm](torch-linalg-norm.md) | 是 | 支持bf16，fp16，fp32 |
| [torch.linalg.vector_norm](torch-linalg-vector_norm.md) | 是 | 支持bf16，fp16，fp32 |

## 其他

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.linalg.ldl_factor](torch-linalg-ldl_factor.md) | 否 | - |
