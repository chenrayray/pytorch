# torch.nn.functional.selu

> [!NOTE]   
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。
>
> 原生文档：[torch.nn.functional.selu](https://pytorch.org/docs/2.10/generated/torch.nn.functional.selu.html)

**NPU接口**：

**是否支持**：：是

**限制与说明**：：支持fp16，fp32<br>fp16的反向场景下对比GPU存在精度累加误差，可以通过如下方式进行规避：<br>将正向调用的torch.nn.functional.selu替换成torch.ops.aten.elu，例如：将torch.nn.functional.selu(input_x)替换为torch.ops.aten.elu(input_x, 1.6732632423543772848170429916717, 1.0507009873554804934193349852946)
