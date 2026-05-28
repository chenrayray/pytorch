# torch.histc

> [!NOTE]
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。
>
> 原生文档：[torch.histc](https://pytorch.org/docs/2.10/generated/torch.histc.html)

**是否支持**：是

**限制与说明**：支持fp16，fp32<br>当输入tensor值处于计数区间交界时，归于左区间计数还是右区间计数可能存在误差
