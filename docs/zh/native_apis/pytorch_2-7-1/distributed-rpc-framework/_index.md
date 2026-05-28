# Distributed RPC Framework

> [!NOTE]   
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。

## RPC

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.distributed.rpc.init_rpc](torch-distributed-rpc-framework-distributed-rpc-init_rpc.md) | 是 | NPU设备启用rpc时需要在init_rpc中进行特定的设置：backend绑定rpc.backend_registry.BackendType.NPU_TEN... |
| [torch.distributed.rpc.rpc_sync](torch-distributed-rpc-framework-distributed-rpc-rpc_sync.md) | 是 | - |
| [torch.distributed.rpc.rpc_async](torch-distributed-rpc-framework-distributed-rpc-rpc_async.md) | 是 | - |
| [torch.distributed.rpc.remote](torch-distributed-rpc-framework-distributed-rpc-remote.md) | 是 | - |
| [torch.distributed.rpc.get_worker_info](torch-distributed-rpc-framework-distributed-rpc-get_worker_info.md) | 是 | - |
| [torch.distributed.rpc.shutdown](torch-distributed-rpc-framework-distributed-rpc-shutdown.md) | 是 | - |
| [torch.distributed.rpc.WorkerInfo](torch-distributed-rpc-framework-distributed-rpc-WorkerInfo.md) | 是 | - |
| [torch.distributed.rpc.functions.async_execution](torch-distributed-rpc-framework-distributed-rpc-functions-async_execution.md) | 是 | - |
| [torch.distributed.rpc.BackendType](torch-distributed-rpc-framework-distributed-rpc-BackendType.md) | 是 | - |
| [torch.distributed.rpc.RpcBackendOptions](torch-distributed-rpc-framework-distributed-rpc-RpcBackendOptions.md) | 是 | - |
| [torch.distributed.rpc.TensorPipeRpcBackendOptions](torch-distributed-rpc-framework-distributed-rpc-TensorPipeRpcBackendOptions.md) | 是 | 建议使用已适配的torch.distributed.rpc.NPUTensorPipeRpcBackendOptions |
| [torch.distributed.rpc.TensorPipeRpcBackendOptions.set_device_map](torch-distributed-rpc-framework-distributed-rpc-TensorPipeRpcBackendOptions-set_device_map.md) | 是 | 建议使用已适配的torch.distributed.rpc.NPUTensorPipeRpcBackendOptions.set_device_map |
| [torch.distributed.rpc.TensorPipeRpcBackendOptions.set_devices](torch-distributed-rpc-framework-distributed-rpc-TensorPipeRpcBackendOptions-set_devices.md) | 是 | 建议使用已适配的torch.distributed.rpc.NPUTensorPipeRpcBackendOptions.set_devices |
| [torch.distributed.rpc.PyRRef](torch-distributed-rpc-framework-distributed-rpc-PyRRef.md) | 是 | - |

## Remote Module

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.distributed.nn.api.remote_module.RemoteModule](torch-distributed-rpc-framework-distributed-nn-api-remote_module-RemoteModule.md) | 是 | - |
| [torch.distributed.nn.api.remote_module.RemoteModule.get_module_rref](torch-distributed-rpc-framework-distributed-nn-api-remote_module-RemoteModule-get_module_rref.md) | 是 | - |
| [torch.distributed.nn.api.remote_module.RemoteModule.remote_parameters](torch-distributed-rpc-framework-distributed-nn-api-remote_module-RemoteModule-remote_parameters.md) | 是 | - |

## Distributed Autograd

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.distributed.autograd.backward](torch-distributed-rpc-framework-distributed-autograd-backward.md) | 是 | - |
| [torch.distributed.autograd.context](torch-distributed-rpc-framework-distributed-autograd-context.md) | 是 | - |
| [torch.distributed.autograd.get_gradients](torch-distributed-rpc-framework-distributed-autograd-get_gradients.md) | 是 | - |
