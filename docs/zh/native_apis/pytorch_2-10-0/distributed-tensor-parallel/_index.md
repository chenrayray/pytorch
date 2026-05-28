# torch.distributed.tensor.parallel

> [!NOTE]   
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.distributed.tensor.parallel.parallelize_module](torch-distributed-tensor-parallel-parallelize_module.md) | 否 | - |
| [torch.distributed.tensor.parallel.ColwiseParallel](torch-distributed-tensor-parallel-ColwiseParallel.md) | 是 | 支持bf16，fp16，fp32 |
| [torch.distributed.tensor.parallel.RowwiseParallel](torch-distributed-tensor-parallel-RowwiseParallel.md) | 否 | - |
| [torch.distributed.tensor.parallel.PrepareModuleInput](torch-distributed-tensor-parallel-PrepareModuleInput.md) | 否 | - |
| [torch.distributed.tensor.parallel.PrepareModuleOutput](torch-distributed-tensor-parallel-PrepareModuleOutput.md) | 是 | - |
| [torch.distributed.tensor.parallel.loss_parallel](torch-distributed-tensor-parallel-loss_parallel.md) | 是 | 支持bf16，fp16，fp32，int64 |
