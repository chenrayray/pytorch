# torch.distributed.fsdp

> [!NOTE]
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。
>
> 原生文档：[torch.distributed.fsdp](https://pytorch.org/docs/2.10/distributed.html#torch.distributed.fsdp)

**是否支持**：是

**限制与说明**：-

## FullyShardedDataParallel

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32<br>在昇腾NPU场景中使用FSDP，推荐传入“device_id=torch.device("npu:0")”设备相关参数

## BackwardPrefetch

**是否支持**：是

**限制与说明**：-

## ShardingStrategy

**是否支持**：是

**限制与说明**：-

## MixedPrecision

**是否支持**：是

**限制与说明**：-

## CPUOffload

**是否支持**：是

**限制与说明**：-

## StateDictConfig

**是否支持**：是

**限制与说明**：-

## FullStateDictConfig

**是否支持**：是

**限制与说明**：-

## ShardedStateDictConfig

**是否支持**：是

**限制与说明**：-

## LocalStateDictConfig

**是否支持**：是

**限制与说明**：-

## OptimStateDictConfig

**是否支持**：是

**限制与说明**：-

## FullOptimStateDictConfig

**是否支持**：是

**限制与说明**：-

## ShardedOptimStateDictConfig

**是否支持**：是

**限制与说明**：-

## LocalOptimStateDictConfig

**是否支持**：是

**限制与说明**：-

## StateDictSettings

**是否支持**：是

**限制与说明**：-