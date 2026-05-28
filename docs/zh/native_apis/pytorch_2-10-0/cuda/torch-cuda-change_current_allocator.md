# torch.cuda.change_current_allocator

> [!NOTE]
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。
>
> 在使用支持的cuda接口时，需要将API名称中的cuda替换为NPU形式才能使用：torch.cuda.替换为torch_npu.npu.或torch.npu.。torch_npu.npu.和torch.npu.两种调用方式，功能一致。
>
> 原生文档：[torch.cuda.change_current_allocator](https://pytorch.org/docs/2.10/cuda.html#torch.cuda.change_current_allocator)

**NPU接口**：torch_npu.npu.change_current_allocator

**是否支持**：是

**限制与说明**：该接口涉及高危操作，使用请参考《Ascend Extension for PyTorch 自定义 API参考》中的“[torch_npu.npu.change_current_allocator](https://gitcode.com/Ascend/op-plugin/blob/master/docs/zh/custom_APIs/torch_npu-npu/torch-npu-npu-change_current_allocator.md)”章节。
