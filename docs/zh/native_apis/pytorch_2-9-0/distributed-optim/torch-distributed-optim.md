# torch.distributed.optim

> [!NOTE]
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。
>
> 原生文档：[torch.distributed.optim](https://pytorch.org/docs/2.9/distributed.optim.html#torch.distributed.optim)

**是否支持**：是

**限制与说明**：-

## DistributedOptimizer

**是否支持**：否

**限制与说明**：-

## PostLocalSGDOptimizer

**是否支持**：是

**限制与说明**：-

## ZeroRedundancyOptimizer

**是否支持**：是

**限制与说明**：支持的输入类型为torch.nn.Optimizer对象<br>不支持NPU融合优化器对象
