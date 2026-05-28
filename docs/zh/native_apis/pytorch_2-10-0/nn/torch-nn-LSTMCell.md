# torch.nn.LSTMCell

> [!NOTE]
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。
>
> 原生文档：[torch.nn.LSTMCell](https://pytorch.org/docs/2.10/generated/torch.nn.LSTMCell.html)

**是否支持**：是

**限制与说明**：接口暂不支持jit_compile=False，需要在该模式下使用时请将"DynamicGRUV2"添加至"NPU_FUZZY_COMPILE_BLACKLIST"选项内，具体操作可参考[添加二进制黑名单示例](../../example_of_adding_a_binary_blocklist.md)
