# torch.utils.data

> [!NOTE]   
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.utils.data.DataLoader](torch-utils-data-DataLoader.md) | 是 | 支持fp32<br>不支持多进程加载NPU数据，num_workers仅支持0 |
| [torch.utils.data.Dataset](torch-utils-data-Dataset.md) | 是 | 支持fp16，fp32，fp64，uint8，int8，int16，int32，int64 |
| [torch.utils.data.IterableDataset](torch-utils-data-IterableDataset.md) | 是 | - |
| [torch.utils.data.TensorDataset](torch-utils-data-TensorDataset.md) | 是 | - |
| [torch.utils.data.StackDataset](torch-utils-data-StackDataset.md) | 是 | - |
| [torch.utils.data.ConcatDataset](torch-utils-data-ConcatDataset.md) | 是 | - |
| [torch.utils.data.ChainDataset](torch-utils-data-ChainDataset.md) | 是 | - |
| [torch.utils.data.Subset](torch-utils-data-Subset.md) | 是 | 支持int64 |
| [torch.utils.data._utils.collate.collate](torch-utils-data-_utils-collate-collate.md) | 是 | 支持int64 |
| [torch.utils.data.default_collate](torch-utils-data-default_collate.md) | 是 | 支持fp64，int64，bool |
| [torch.utils.data.default_convert](torch-utils-data-default_convert.md) | 是 | - |
| [torch.utils.data.get_worker_info](torch-utils-data-get_worker_info.md) | 是 | - |
| [torch.utils.data.random_split](torch-utils-data-random_split.md) | 是 | - |
| [torch.utils.data.Sampler](torch-utils-data-Sampler.md) | 是 | 支持int64 |
| [torch.utils.data.SequentialSampler](torch-utils-data-SequentialSampler.md) | 是 | 支持fp32 |
| [torch.utils.data.RandomSampler](torch-utils-data-RandomSampler.md) | 是 | 支持fp32 |
| [torch.utils.data.SubsetRandomSampler](torch-utils-data-SubsetRandomSampler.md) | 是 | 支持fp32 |
| [torch.utils.data.WeightedRandomSampler](torch-utils-data-WeightedRandomSampler.md) | 是 | 支持fp32 |
| [torch.utils.data.BatchSampler](torch-utils-data-BatchSampler.md) | 是 | 支持fp32 |
| [torch.utils.data.distributed.DistributedSampler](torch-utils-data-distributed-DistributedSampler.md) | 是 | 支持int32 |
