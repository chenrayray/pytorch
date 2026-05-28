# torch.optim

> [!NOTE]
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。
>
> 原生文档：[torch.optim](https://pytorch.org/docs/2.10/optim.html#torch.optim)

**是否支持**：是

**限制与说明**：-

## Optimizer

**是否支持**：是

**限制与说明**：-

## Adadelta

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32<br>优化器在启动foreach的情况下（默认情况foreach=None或foreach=True），当被优化的参数分组过多时由于foreach算子的特性会导致性能下降。这种情况建议设置为foreach=False

## Adagrad

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32<br>优化器在启动foreach的情况下（默认情况foreach=None或foreach=True），当被优化的参数分组过多时由于foreach算子的特性会导致性能下降。这种情况建议设置为foreach=False

## Adam

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32<br>优化器在启动foreach的情况下（默认情况foreach=None或foreach=True），当被优化的参数分组过多时由于foreach算子的特性会导致性能下降。这种情况建议设置为foreach=False<br>在某些情况下可能回退至CPU执行

## AdamW

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，complex64<br>优化器在启动foreach的情况下（默认情况foreach=None或foreach=True），当被优化的参数分组过多时由于foreach算子的特性会导致性能下降。这种情况建议设置为foreach=False<br>优化器在启动fused的情况下（fused=True），暂不支持grad_scale和found_inf参数。对标_single_tensor_adamw实现，fp32与cpu/cuda一致，fp16和bf16采用升精度实现，与cpu/cuda不一致

## Adamax

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32<br>优化器在启动foreach的情况下（默认情况foreach=None或foreach=True），当被优化的参数分组过多时由于foreach算子的特性会导致性能下降。这种情况建议设置为foreach=False

## ASGD

**是否支持**：是

**限制与说明**：支持fp16，fp32

## LBFGS

**是否支持**：是

**限制与说明**：-

## NAdam

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32<br>优化器在启动foreach的情况下（默认情况foreach=None或foreach=True），当被优化的参数分组过多时由于foreach算子的特性会导致性能下降。这种情况建议设置为foreach=False

## RAdam

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32<br>优化器在启动foreach的情况下（默认情况foreach=None或foreach=True），当被优化的参数分组过多时由于foreach算子的特性会导致性能下降。这种情况建议设置为foreach=False

## RMSprop

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32<br>优化器在启动foreach的情况下（默认情况foreach=None或foreach=True），当被优化的参数分组过多时由于foreach算子的特性会导致性能下降。这种情况建议设置为foreach=False

## Rprop

**是否支持**：是

**限制与说明**：-

## SGD

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32<br>优化器在启动foreach的情况下（默认情况foreach=None或foreach=True），当被优化的参数分组过多时由于foreach算子的特性会导致性能下降。这种情况建议设置为foreach=False
