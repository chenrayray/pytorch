# torch.log10

> [!NOTE]
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。
>
> 原生文档：[torch.log10](https://pytorch.org/docs/2.10/generated/torch.log10.html)

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128<br>当输入input为uint8，int8，int16，int32，int64，bool时，输出out必须为fp32<br>其余支持数据类型输出out和输入input保持一致
