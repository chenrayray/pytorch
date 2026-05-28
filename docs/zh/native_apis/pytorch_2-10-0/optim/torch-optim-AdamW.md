# torch.optim.AdamW

> [!NOTE]
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。
>
> 原生文档：[torch.optim.AdamW](https://pytorch.org/docs/2.10/generated/torch.optim.AdamW.html)

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，complex64<br>优化器在启动foreach的情况下（默认情况foreach=None或foreach=True），当被优化的参数分组过多时由于foreach算子的特性会导致性能下降。这种情况建议设置为foreach=False<br>优化器在启动fused的情况下（fused=True），暂不支持grad_scale和found_inf参数。对标_single_tensor_adamw实现，fp32与cpu/cuda一致，fp16和bf16采用升精度实现，与cpu/cuda不一致

## add_param_group

**是否支持**：是

**限制与说明**：-

## load_state_dict

**是否支持**：是

**限制与说明**：-

## register_load_state_dict_post_hook

**是否支持**：是

**限制与说明**：-

## register_load_state_dict_pre_hook

**是否支持**：是

**限制与说明**：-

## register_state_dict_post_hook

**是否支持**：是

**限制与说明**：-

## register_state_dict_pre_hook

**是否支持**：是

**限制与说明**：-

## register_step_post_hook

**是否支持**：是

**限制与说明**：-

## register_step_pre_hook

**是否支持**：是

**限制与说明**：-

## state_dict

**是否支持**：是

**限制与说明**：-

## step

**是否支持**：是

**限制与说明**：支持fp16，fp32

## zero_grad

**是否支持**：是

**限制与说明**：支持fp16，fp32
