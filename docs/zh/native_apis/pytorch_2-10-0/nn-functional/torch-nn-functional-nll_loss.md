# torch.nn.functional.nll_loss

> [!NOTE]   
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。
>
> 原生文档：[torch.nn.functional.nll_loss](https://pytorch.org/docs/2.10/generated/torch.nn.functional.nll_loss.html)

**NPU接口**：

**是否支持**：：是

**限制与说明**：：支持fp32<br>target每一维的维度应该大于等于0且小于input的类别数
