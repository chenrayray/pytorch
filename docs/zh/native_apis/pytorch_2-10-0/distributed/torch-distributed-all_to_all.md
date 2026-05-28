# torch.distributed.all_to_all

> [!NOTE]
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。
>
> 原生文档：[torch.distributed.all_to_all](https://pytorch.org/docs/2.10/distributed.html#torch.distributed.all_to_all)

**是否支持**：是

**限制与说明**：支持fp32<br>通过设置torch_npu.npu.use_compatible_impl(True)，torch.distributed.all_to_all切换至与原生实现保持一致
