# torch.distributed.rpc.init_rpc

> [!NOTE]   
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。
>
> 原生文档：[torch.distributed.rpc.init_rpc](https://pytorch.org/docs/2.10/rpc.html#torch.distributed.rpc.init_rpc)

**NPU接口**：

**是否支持**：：是

**限制与说明**：：NPU设备启用rpc时需要在init_rpc中进行特定的设置：backend绑定rpc.backend_registry.BackendType.NPU_TENSORPIPE；<br>options绑定NPUTensorPipeRpcBackendOptions，需要from torch_npu.distributed.rpc.options import NPUTensorPipeRpcBackendOptions并设置option选项，参数格式和原版TensorPipeRpcBackendOptions相同。
