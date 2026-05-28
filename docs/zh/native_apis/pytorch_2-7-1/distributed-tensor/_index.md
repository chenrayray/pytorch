# torch.distributed.tensor

> [!NOTE]   
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。

## DTensor API

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.distributed.tensor.distribute_module](torch-distributed-tensor-distribute_module.md) | 是 | 支持bf16，fp16，fp32 |
| [torch.distributed.tensor.distribute_tensor](torch-distributed-tensor-distribute_tensor.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int32，int64，bool |
| [torch.distributed.tensor.DTensor](torch-distributed-tensor-DTensor.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.distributed.tensor.DTensor.from_local](torch-distributed-tensor-DTensor-from_local.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.distributed.tensor.DTensor.redistribute](torch-distributed-tensor-DTensor-redistribute.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int32，int64，bool |

## Placement Types

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.distributed.tensor.placement_types.Shard](torch-distributed-tensor-placement_types-Shard.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int32，int64，bool，complex64，complex128 |
| [torch.distributed.tensor.placement_types._StridedShard](torch-distributed-tensor-placement_types-_StridedShard.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int32，int64，bool |

## Experimental

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.distributed.tensor.experimental.context_parallel](torch-distributed-tensor-experimental-context_parallel.md) | 是 | 仅支持NPU fused SDPA路径；q/k/v仅支持BNSD布局；暂不支持pse、padding_mask、prefix、actual_seq_qlen、a... |
