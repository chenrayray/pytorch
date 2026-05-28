# torch.cuda.get_device_capability

> [!NOTE]
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。
>
> 在使用支持的cuda接口时，需要将API名称中的cuda替换为NPU形式才能使用：torch.cuda.替换为torch_npu.npu.或torch.npu.。torch_npu.npu.和torch.npu.两种调用方式，功能一致。
>
> 原生文档：[torch.cuda.get_device_capability](https://pytorch.org/docs/2.10/generated/torch.cuda.get_device_capability.html)

**NPU接口**：torch_npu.npu.get_device_capability

**是否支持**：是

**限制与说明**：通过环境变量TORCH_NPU_DEVICE_CAPABILITY配置`torch_npu.npu.get_device_capability()`的返回值，仅用于兼容原生PyTorch，不代表NPU硬件实际能力
