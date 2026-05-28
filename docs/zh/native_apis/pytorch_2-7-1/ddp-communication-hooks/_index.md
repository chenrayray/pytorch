# torch.ddp_communication_hooks

> [!NOTE]   
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.distributed.GradBucket](torch-ddp-communication-hooks-distributed-GradBucket.md) | 是 | 支持fp32 |
| [torch.distributed.GradBucket.index](torch-ddp-communication-hooks-distributed-GradBucket-index.md) | 是 | 支持fp32 |
| [torch.distributed.GradBucket.buffer](torch-ddp-communication-hooks-distributed-GradBucket-buffer.md) | 是 | 支持fp32 |
| [torch.distributed.GradBucket.gradients](torch-ddp-communication-hooks-distributed-GradBucket-gradients.md) | 是 | 支持fp32 |
| [torch.distributed.GradBucket.is_last](torch-ddp-communication-hooks-distributed-GradBucket-is_last.md) | 是 | - |
| [torch.distributed.GradBucket.set_buffer](torch-ddp-communication-hooks-distributed-GradBucket-set_buffer.md) | 是 | - |
| [torch.distributed.GradBucket.parameters](torch-ddp-communication-hooks-distributed-GradBucket-parameters.md) | 是 | - |
| [torch.distributed.algorithms.ddp_comm_hooks.default_hooks.allreduce_hook](torch-ddp-communication-hooks-distributed-algorithms-ddp_comm_hooks-default_hooks-allreduce_hook.md) | 是 | 支持fp32 |
| [torch.distributed.algorithms.ddp_comm_hooks.default_hooks.fp16_compress_hook](torch-ddp-communication-hooks-distributed-algorithms-ddp_comm_hooks-default_hooks-fp16_compress_hook.md) | 是 | 支持fp32 |
| [torch.distributed.algorithms.ddp_comm_hooks.default_hooks.bf16_compress_hook](torch-ddp-communication-hooks-distributed-algorithms-ddp_comm_hooks-default_hooks-bf16_compress_hook.md) | 是 | - |
| [torch.distributed.algorithms.ddp_comm_hooks.default_hooks.fp16_compress_wrapper](torch-ddp-communication-hooks-distributed-algorithms-ddp_comm_hooks-default_hooks-fp16_compress_wrapper.md) | 是 | 支持fp32 |
| [torch.distributed.algorithms.ddp_comm_hooks.default_hooks.bf16_compress_wrapper](torch-ddp-communication-hooks-distributed-algorithms-ddp_comm_hooks-default_hooks-bf16_compress_wrapper.md) | 是 | - |
| [torch.distributed.algorithms.ddp_comm_hooks.powerSGD_hook.PowerSGDState](torch-ddp-communication-hooks-distributed-algorithms-ddp_comm_hooks-powerSGD_hook-PowerSGDState.md) | 是 | 支持bf16，fp16，fp32 |
| [torch.distributed.algorithms.ddp_comm_hooks.powerSGD_hook.powerSGD_hook](torch-ddp-communication-hooks-distributed-algorithms-ddp_comm_hooks-powerSGD_hook-powerSGD_hook.md) | 是 | - |
| [torch.distributed.algorithms.ddp_comm_hooks.powerSGD_hook.batched_powerSGD_hook](torch-ddp-communication-hooks-distributed-algorithms-ddp_comm_hooks-powerSGD_hook-batched_powerSGD_hook.md) | 是 | - |
| [torch.distributed.algorithms.ddp_comm_hooks.debugging_hooks.noop_hook](torch-ddp-communication-hooks-distributed-algorithms-ddp_comm_hooks-debugging_hooks-noop_hook.md) | 是 | 支持fp32 |
