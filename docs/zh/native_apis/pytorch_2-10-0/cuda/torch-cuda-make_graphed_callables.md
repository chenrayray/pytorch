# torch.cuda.make_graphed_callables

> [!NOTE]
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。
>
> 在使用支持的cuda接口时，需要将API名称中的cuda替换为NPU形式才能使用：torch.cuda.替换为torch_npu.npu.或torch.npu.。torch_npu.npu.和torch.npu.两种调用方式，功能一致。
>
> 原生文档：[torch.cuda.make_graphed_callables](https://pytorch.org/docs/2.10/generated/torch.cuda.make_graphed_callables.html)

**NPU接口**：torch.npu.make_graphed_callables

**是否支持**：是

**限制与说明**：当前仅支持推理场景，不支持训练场景
