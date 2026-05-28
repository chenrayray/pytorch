# torch.utils.data

> [!NOTE]
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。
>
> 原生文档：[torch.utils.data](https://pytorch.org/docs/2.10/data.html#torch.utils.data)

**是否支持**：是

**限制与说明**：-

## DataLoader

**是否支持**：是

**限制与说明**：支持fp32<br>不支持多进程加载NPU数据，num_workers仅支持0

## Dataset

**是否支持**：是

**限制与说明**：支持fp16，fp32，fp64，uint8，int8，int16，int32，int64

## IterableDataset

**是否支持**：是

**限制与说明**：-

## TensorDataset

**是否支持**：是

**限制与说明**：-

## StackDataset

**是否支持**：是

**限制与说明**：-

## ConcatDataset

**是否支持**：是

**限制与说明**：-

## ChainDataset

**是否支持**：是

**限制与说明**：-

## Subset

**是否支持**：是

**限制与说明**：支持int64

## default_collate

**是否支持**：是

**限制与说明**：支持fp64，int64，bool

## default_convert

**是否支持**：是

**限制与说明**：-

## get_worker_info

**是否支持**：是

**限制与说明**：-

## random_split

**是否支持**：是

**限制与说明**：-

## Sampler

**是否支持**：是

**限制与说明**：支持int64

## SequentialSampler

**是否支持**：是

**限制与说明**：支持fp32

## RandomSampler

**是否支持**：是

**限制与说明**：支持fp32

## SubsetRandomSampler

**是否支持**：是

**限制与说明**：支持fp32

## WeightedRandomSampler

**是否支持**：是

**限制与说明**：支持fp32

## BatchSampler

**是否支持**：是

**限制与说明**：支持fp32