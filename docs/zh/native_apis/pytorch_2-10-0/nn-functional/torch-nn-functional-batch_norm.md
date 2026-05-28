# torch.nn.functional.batch_norm

> [!NOTE]   
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。
>
> 原生文档：[torch.nn.functional.batch_norm](https://pytorch.org/docs/2.10/generated/torch.nn.functional.batch_norm.html)

**NPU接口**：

**是否支持**：：是

**限制与说明**：：支持fp16，fp32<br>weight和bias仅支持一维场景<br>bias的shape为1维，长度与input入参中channel轴的长度相等
