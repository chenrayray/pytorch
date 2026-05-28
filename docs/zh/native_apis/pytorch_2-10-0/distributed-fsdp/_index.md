# torch.distributed.fsdp

> [!NOTE]   
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。

## FullyShardedDataParallel

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.distributed.fsdp.FullyShardedDataParallel](torch-distributed-fsdp-FullyShardedDataParallel.md) | 是 | 支持bf16，fp16，fp32<br>在昇腾NPU场景中使用FSDP，推荐传入“device_id=torch.device("npu:0")”设备相关参数 |
| [torch.distributed.fsdp.FullyShardedDataParallel.apply](torch-distributed-fsdp-FullyShardedDataParallel-apply.md) | 是 | - |
| [torch.distributed.fsdp.FullyShardedDataParallel.check_is_root](torch-distributed-fsdp-FullyShardedDataParallel-check_is_root.md) | 是 | - |
| [torch.distributed.fsdp.FullyShardedDataParallel.clip_grad_norm_](torch-distributed-fsdp-FullyShardedDataParallel-clip_grad_norm_.md) | 是 | - |
| [torch.distributed.fsdp.FullyShardedDataParallel.flatten_sharded_optim_state_dict](torch-distributed-fsdp-FullyShardedDataParallel-flatten_sharded_optim_state_dict.md) | 否 | - |
| [torch.distributed.fsdp.FullyShardedDataParallel.forward](torch-distributed-fsdp-FullyShardedDataParallel-forward.md) | 是 | - |
| [torch.distributed.fsdp.FullyShardedDataParallel.fsdp_modules](torch-distributed-fsdp-FullyShardedDataParallel-fsdp_modules.md) | 是 | - |
| [torch.distributed.fsdp.FullyShardedDataParallel.full_optim_state_dict](torch-distributed-fsdp-FullyShardedDataParallel-full_optim_state_dict.md) | 是 | - |
| [torch.distributed.fsdp.FullyShardedDataParallel.get_state_dict_type](torch-distributed-fsdp-FullyShardedDataParallel-get_state_dict_type.md) | 否 | - |
| [torch.distributed.fsdp.FullyShardedDataParallel.module](torch-distributed-fsdp-FullyShardedDataParallel-module.md) | 否 | - |
| [torch.distributed.fsdp.FullyShardedDataParallel.named_buffers](torch-distributed-fsdp-FullyShardedDataParallel-named_buffers.md) | 是 | - |
| [torch.distributed.fsdp.FullyShardedDataParallel.named_parameters](torch-distributed-fsdp-FullyShardedDataParallel-named_parameters.md) | 是 | - |
| [torch.distributed.fsdp.FullyShardedDataParallel.no_sync](torch-distributed-fsdp-FullyShardedDataParallel-no_sync.md) | 是 | - |
| [torch.distributed.fsdp.FullyShardedDataParallel.optim_state_dict](torch-distributed-fsdp-FullyShardedDataParallel-optim_state_dict.md) | 否 | - |
| [torch.distributed.fsdp.FullyShardedDataParallel.optim_state_dict_to_load](torch-distributed-fsdp-FullyShardedDataParallel-optim_state_dict_to_load.md) | 是 | - |
| [torch.distributed.fsdp.FullyShardedDataParallel.register_comm_hook](torch-distributed-fsdp-FullyShardedDataParallel-register_comm_hook.md) | 是 | - |
| [torch.distributed.fsdp.FullyShardedDataParallel.rekey_optim_state_dict](torch-distributed-fsdp-FullyShardedDataParallel-rekey_optim_state_dict.md) | 否 | - |
| [torch.distributed.fsdp.FullyShardedDataParallel.scatter_full_optim_state_dict](torch-distributed-fsdp-FullyShardedDataParallel-scatter_full_optim_state_dict.md) | 否 | - |
| [torch.distributed.fsdp.FullyShardedDataParallel.set_state_dict_type](torch-distributed-fsdp-FullyShardedDataParallel-set_state_dict_type.md) | 否 | - |
| [torch.distributed.fsdp.FullyShardedDataParallel.shard_full_optim_state_dict](torch-distributed-fsdp-FullyShardedDataParallel-shard_full_optim_state_dict.md) | 否 | - |
| [torch.distributed.fsdp.FullyShardedDataParallel.sharded_optim_state_dict](torch-distributed-fsdp-FullyShardedDataParallel-sharded_optim_state_dict.md) | 否 | - |
| [torch.distributed.fsdp.FullyShardedDataParallel.state_dict_type](torch-distributed-fsdp-FullyShardedDataParallel-state_dict_type.md) | 是 | - |
| [torch.distributed.fsdp.FullyShardedDataParallel.summon_full_params](torch-distributed-fsdp-FullyShardedDataParallel-summon_full_params.md) | 否 | - |

## FSDP Configuration

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.distributed.fsdp.BackwardPrefetch](torch-distributed-fsdp-BackwardPrefetch.md) | 是 | - |
| [torch.distributed.fsdp.ShardingStrategy](torch-distributed-fsdp-ShardingStrategy.md) | 是 | - |
| [torch.distributed.fsdp.MixedPrecision](torch-distributed-fsdp-MixedPrecision.md) | 是 | - |
| [torch.distributed.fsdp.CPUOffload](torch-distributed-fsdp-CPUOffload.md) | 是 | - |

## State Dict Config

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.distributed.fsdp.StateDictConfig](torch-distributed-fsdp-StateDictConfig.md) | 是 | - |
| [torch.distributed.fsdp.FullStateDictConfig](torch-distributed-fsdp-FullStateDictConfig.md) | 是 | - |
| [torch.distributed.fsdp.ShardedStateDictConfig](torch-distributed-fsdp-ShardedStateDictConfig.md) | 是 | - |
| [torch.distributed.fsdp.LocalStateDictConfig](torch-distributed-fsdp-LocalStateDictConfig.md) | 是 | - |
| [torch.distributed.fsdp.OptimStateDictConfig](torch-distributed-fsdp-OptimStateDictConfig.md) | 是 | - |
| [torch.distributed.fsdp.FullOptimStateDictConfig](torch-distributed-fsdp-FullOptimStateDictConfig.md) | 是 | - |
| [torch.distributed.fsdp.ShardedOptimStateDictConfig](torch-distributed-fsdp-ShardedOptimStateDictConfig.md) | 是 | - |
| [torch.distributed.fsdp.LocalOptimStateDictConfig](torch-distributed-fsdp-LocalOptimStateDictConfig.md) | 是 | - |
| [torch.distributed.fsdp.StateDictSettings](torch-distributed-fsdp-StateDictSettings.md) | 是 | - |
