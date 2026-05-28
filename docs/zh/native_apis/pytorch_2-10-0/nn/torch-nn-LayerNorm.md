# torch.nn.LayerNorm

> [!NOTE]
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。
>
> 原生文档：[torch.nn.LayerNorm](https://pytorch.org/docs/2.10/generated/torch.nn.LayerNorm.html)

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32<br>通过torch_npu.npu.use_compatible_impl(True)，设置该接口从aclnnLayerNorm算子切换为aclnnFastLayerNorm算子，保证与社区同名接口在内存一致性上对齐。
