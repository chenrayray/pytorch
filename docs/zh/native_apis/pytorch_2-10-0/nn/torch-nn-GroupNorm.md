# torch.nn.GroupNorm

> [!NOTE]
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。
>
> 原生文档：[torch.nn.GroupNorm](https://pytorch.org/docs/2.10/generated/torch.nn.GroupNorm.html)

**是否支持**：是

**限制与说明**：支持fp32<br>eps参数需大于0<br>不支持jit_compile=True的场景<br>该API仅支持2维及以上的输入input。该API反向不支持输入input不为4维，或输入num_groups非32整除，或C轴维度非(10 * num_groups)整除的场景
