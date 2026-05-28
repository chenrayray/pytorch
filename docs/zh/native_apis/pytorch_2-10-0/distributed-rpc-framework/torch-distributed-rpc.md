# torch.distributed.rpc

> [!NOTE]
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。
>
> 原生文档：[torch.distributed.rpc](https://pytorch.org/docs/2.10/distributed.html#torch.distributed.rpc)

**是否支持**：是

**限制与说明**：-

## init_rpc

**是否支持**：是

**限制与说明**：NPU设备启用rpc时需要在init_rpc中进行特定的设置：backend绑定rpc.backend_registry.BackendType.NPU_TENSORPIPE；<br>options绑定NPUTensorPipeRpcBackendOptions，需要from torch_npu.distributed.rpc.options import NPUTensorPipeRpcBackendOptions并设置option选项，参数格式和原版TensorPipeRpcBackendOptions相同。

## rpc_sync

**是否支持**：是

**限制与说明**：-

## rpc_async

**是否支持**：是

**限制与说明**：-

## remote

**是否支持**：是

**限制与说明**：-

## get_worker_info

**是否支持**：是

**限制与说明**：-

## shutdown

**是否支持**：是

**限制与说明**：-

## WorkerInfo

**是否支持**：是

**限制与说明**：-

## BackendType

**是否支持**：是

**限制与说明**：-

## RpcBackendOptions

**是否支持**：是

**限制与说明**：-

## TensorPipeRpcBackendOptions

**是否支持**：是

**限制与说明**：建议使用已适配的torch.distributed.rpc.NPUTensorPipeRpcBackendOptions

## PyRRef

**是否支持**：是

**限制与说明**：-