# DDP Communication Hooks

> [!NOTE]   
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.distributed.GradBucket](torch-distributed-GradBucket.md) | 是 | 支持fp32 |
| [torch.distributed.GradBucket.index](torch-distributed-GradBucket.md#index) | 是 | 支持fp32 |
| [torch.distributed.GradBucket.buffer](torch-distributed-GradBucket.md#buffer) | 是 | 支持fp32 |
| [torch.distributed.GradBucket.gradients](torch-distributed-GradBucket.md#gradients) | 是 | 支持fp32 |
| [torch.distributed.GradBucket.is_last](torch-distributed-GradBucket.md#is_last) | 是 | - |
| [torch.distributed.GradBucket.set_buffer](torch-distributed-GradBucket.md#set_buffer) | 是 | - |
| [torch.distributed.GradBucket.parameters](torch-distributed-GradBucket.md#parameters) | 是 | - |
| [torch.distributed.algorithms.ddp_comm_hooks.default_hooks.allreduce_hook](torch-distributed-algorithms-ddp_comm_hooks-default_hooks-allreduce_hook.md) | 是 | 支持fp32 |
| [torch.distributed.algorithms.ddp_comm_hooks.default_hooks.fp16_compress_hook](torch-distributed-algorithms-ddp_comm_hooks-default_hooks-fp16_compress_hook.md) | 是 | 支持fp32 |
| [torch.distributed.algorithms.ddp_comm_hooks.default_hooks.bf16_compress_hook](torch-distributed-algorithms-ddp_comm_hooks-default_hooks-bf16_compress_hook.md) | 是 | - |
| [torch.distributed.algorithms.ddp_comm_hooks.default_hooks.fp16_compress_wrapper](torch-distributed-algorithms-ddp_comm_hooks-default_hooks-fp16_compress_wrapper.md) | 是 | 支持fp32 |
| [torch.distributed.algorithms.ddp_comm_hooks.default_hooks.bf16_compress_wrapper](torch-distributed-algorithms-ddp_comm_hooks-default_hooks-bf16_compress_wrapper.md) | 是 | - |
| [torch.distributed.algorithms.ddp_comm_hooks.powerSGD_hook.PowerSGDState](torch-distributed-algorithms-ddp_comm_hooks-powerSGD_hook-PowerSGDState.md) | 是 | 支持bf16，fp16，fp32 |
| [torch.distributed.algorithms.ddp_comm_hooks.powerSGD_hook.powerSGD_hook](torch-distributed-algorithms-ddp_comm_hooks-powerSGD_hook-powerSGD_hook.md) | 是 | - |
| [torch.distributed.algorithms.ddp_comm_hooks.powerSGD_hook.batched_powerSGD_hook](torch-distributed-algorithms-ddp_comm_hooks-powerSGD_hook-batched_powerSGD_hook.md) | 是 | - |
| [torch.distributed.algorithms.ddp_comm_hooks.debugging_hooks.noop_hook](torch-distributed-algorithms-ddp_comm_hooks-debugging_hooks-noop_hook.md) | 是 | 支持fp32 |
