# torch.repeat_interleave

> [!NOTE]
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。
>
> 原生文档：[torch.repeat_interleave](https://pytorch.org/docs/2.10/generated/torch.repeat_interleave.html)

**是否支持**：是

**限制与说明**：支持fp16，fp32，int16，int32，int64，bool<br>输入张量在重复后得到输出，输出中元素个数需小于$2^{22}$
