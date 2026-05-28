# torch.distributed.reduce_scatter_tensor

> [!NOTE]
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。
>
> 原生文档：[torch.distributed.reduce_scatter_tensor](https://pytorch.org/docs/2.10/distributed.html#torch.distributed.reduce_scatter_tensor)

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，int8，int32<br>world size不支持3，5，6，7<br>针对<term>Atlas A2 训练系列产品</term>，当前版本"prod"操作不支持int16、bf16数据类型
