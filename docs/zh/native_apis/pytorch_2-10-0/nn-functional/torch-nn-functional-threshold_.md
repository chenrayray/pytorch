# torch.nn.functional.threshold_

> [!NOTE]   
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。
>
> 原生文档：[torch.nn.functional.threshold_](https://pytorch.org/docs/2.10/generated/torch.nn.functional.threshold_.html)

**NPU接口**：

**是否支持**：：是

**限制与说明**：：支持fp16，fp32，uint8，int8，int16，int32，int64<br>当输入为超过16,777,216（即2<sup>24</sup>）的int32类型时，精度会有损失
