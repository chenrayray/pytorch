# torch.nn.functional.max_unpool2d

> [!NOTE]   
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。
>
> 原生文档：[torch.nn.functional.max_unpool2d](https://pytorch.org/docs/2.10/generated/torch.nn.functional.max_unpool2d.html)

**NPU接口**：

**是否支持**：：是

**限制与说明**：：支持fp16，fp32，fp64，uint8，int8，int32，int64<br>jit_compile=False即二进制模式时，output_size的乘积需要大于等于input的H，W的乘积
