# torch.distributed

> [!NOTE]
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。

## Backends

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.distributed.Backend](torch-distributed-Backend.md) | 是 | - |
| [torch.distributed.Backend.register_backend](torch-distributed-Backend.md#register_backend) | 是 | - |

## Basics

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.distributed.is_available](torch-distributed-is_available.md) | 是 | - |
| [torch.distributed.init_process_group](torch-distributed-init_process_group.md) | 是 | 当pg_options函数传入类型为torch_npu._C._distributed_c10d.ProcessGroupHCCL.Options()时，配置该变量属性hccl_config可控制HCCL通信域缓存区大小。具体示例可参考《PyTorch 训练模型迁移调优指南》的“[hccl_buffer_size](https://gitcode.com/Ascend/docs/blob/master/FrameworkPTAdapter/26.0.0/zh/pytorch_model_migration_fine_tuning/hccl_buffer_size.md)”章节，配置变量属性hccl_config的group_name字段可以设置HCCL通信域的通信组自定义名称，取值为长度不超过32的字符串。 |
| [torch.distributed.is_initialized](torch-distributed-is_initialized.md) | 是 | - |
| [torch.distributed.is_mpi_available](torch-distributed-is_mpi_available.md) | 是 | - |
| [torch.distributed.is_nccl_available](torch-distributed-is_nccl_available.md) | 是 | - |
| [torch.distributed.is_gloo_available](torch-distributed-is_gloo_available.md) | 是 | - |
| [torch.distributed.is_torchelastic_launched](torch-distributed-is_torchelastic_launched.md) | 是 | - |
| [torch.distributed.get_rank](torch-distributed-get_rank.md) | 是 | - |
| [torch.distributed.get_world_size](torch-distributed-get_world_size.md) | 是 | - |
| [torch.distributed.device_mesh.DeviceMesh.get_rank](torch-distributed-device_mesh-DeviceMesh.md#get_rank) | 是 | - |

## Point-to-point communication

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.distributed.batch_isend_irecv](torch-distributed-batch_isend_irecv.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.distributed.P2POp](torch-distributed-P2POp.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |

## Collective functions

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.distributed.send](torch-distributed-send.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.distributed.recv](torch-distributed-recv.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.distributed.isend](torch-distributed-isend.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.distributed.irecv](torch-distributed-irecv.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.distributed.broadcast](torch-distributed-broadcast.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.distributed.all_reduce](torch-distributed-all_reduce.md) | 是 | 支持bf16，fp16，fp32，int32，int64，bool |
| [torch.distributed.reduce](torch-distributed-reduce.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int32，int64，bool |
| [torch.distributed.all_gather](torch-distributed-all_gather.md) | 是 | 支持bf16，fp16，fp32，int8，int32，bool |
| [torch.distributed.all_gather_into_tensor](torch-distributed-all_gather_into_tensor.md) | 是 | 支持bf16，fp16，fp32，int8，int32，bool<br>world size不支持3，5，6，7 |
| [torch.distributed.gather](torch-distributed-gather.md) | 是 | 支持bf16，fp16，fp32，int8，int32，bool<br>通过设置torch_npu.npu.use_compatible_impl(True)，torch.distributed.gather切换至与原生实现保持一致 |
| [torch.distributed.gather_object](torch-distributed-gather_object.md) | 是 | 支持的输入类型为Python Object对象 |
| [torch.distributed.scatter](torch-distributed-scatter.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool<br>通过设置torch_npu.npu.use_compatible_impl(True)，torch.distributed.scatter切换至与原生实现保持一致 |
| [torch.distributed.scatter_object_list](torch-distributed-scatter_object_list.md) | 是 | 不涉及dtype参数 |
| [torch.distributed.reduce_scatter](torch-distributed-reduce_scatter.md) | 是 | 支持bf16，fp16，fp32，int8，int32 |
| [torch.distributed.all_to_all_single](torch-distributed-all_to_all_single.md) | 是 | 支持fp32 |
| [torch.distributed.all_to_all](torch-distributed-all_to_all.md) | 是 | 支持fp32<br>通过设置torch_npu.npu.use_compatible_impl(True)，torch.distributed.all_to_all切换至与原生实现保持一致 |
| [torch.distributed.barrier](torch-distributed-barrier.md) | 是 | - |

## Profiling Collective Communication

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.distributed.monitored_barrier](torch-distributed-monitored_barrier.md) | 是 | - |

## Multi-GPU collective functions

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.distributed.get_backend](torch-distributed-get_backend.md) | 是 | - |
| [torch.distributed.new_group](torch-distributed-new_group.md) | 是 | 当pg_options函数传入类型为torch_npu._C._distributed_c10d.ProcessGroupHCCL.Options()时，配置该变量属性hccl_config可控制HCCL通信域缓存区大小。具体示例可参考《PyTorch 训练模型迁移调优指南》的“[hccl_buffer_size](https://gitcode.com/Ascend/docs/blob/master/FrameworkPTAdapter/26.0.0/zh/pytorch_model_migration_fine_tuning/hccl_buffer_size.md)”章节。配置变量属性hccl_config的group_name字段可以设置HCCL通信域的通信组自定义名称，取值为长度不超过32的字符串。 |
| [torch.distributed.get_process_group_ranks](torch-distributed-get_process_group_ranks.md) | 是 | - |

## Other

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.distributed.Store](torch-distributed-Store.md) | 是 | - |
| [torch.distributed.TCPStore](torch-distributed-TCPStore.md) | 是 | - |
| [torch.distributed.HashStore](torch-distributed-HashStore.md) | 是 | - |
| [torch.distributed.FileStore](torch-distributed-FileStore.md) | 是 | - |
| [torch.distributed.PrefixStore](torch-distributed-PrefixStore.md) | 是 | - |
| [torch.distributed.Store.\_\_init\_\_](torch-distributed-Store.md#__init__) | 是 | - |
| [torch.distributed.Store.set](torch-distributed-Store.md#set) | 是 | - |
| [torch.distributed.Store.get](torch-distributed-Store.md#get) | 是 | - |
| [torch.distributed.Store.add](torch-distributed-Store.md#add) | 是 | - |
| [torch.distributed.Store.compare_set](torch-distributed-Store.md#compare_set) | 是 | - |
| [torch.distributed.Store.wait](torch-distributed-Store.md#wait) | 是 | - |
| [torch.distributed.Store.num_keys](torch-distributed-Store.md#num_keys) | 是 | - |
| [torch.distributed.Store.delete_key](torch-distributed-Store.md#delete_key) | 是 | - |
| [torch.distributed.Store.set_timeout](torch-distributed-Store.md#set_timeout) | 是 | - |
| [torch.distributed.Store.append](torch-distributed-Store.md#append) | 是 | - |
| [torch.distributed.Store.check](torch-distributed-Store.md#check) | 是 | - |
| [torch.distributed.Store.has_extended_api](torch-distributed-Store.md#has_extended_api) | 是 | - |
| [torch.distributed.Store.multi_set](torch-distributed-Store.md#multi_set) | 是 | - |
| [torch.distributed.Store.multi_get](torch-distributed-Store.md#multi_get) | 是 | - |
| [torch.distributed.Store.timeout](torch-distributed-Store.md#timeout) | 是 | - |
| [torch.distributed.TCPStore.\_\_init\_\_](torch-distributed-TCPStore.md#__init__) | 是 | - |
| [torch.distributed.TCPStore.host](torch-distributed-TCPStore.md#host) | 是 | - |
| [torch.distributed.TCPStore.libuvBackend](torch-distributed-TCPStore.md#libuvBackend) | 是 | - |
| [torch.distributed.TCPStore.port](torch-distributed-TCPStore.md#port) | 是 | - |
| [torch.distributed.HashStore.\_\_init\_\_](torch-distributed-HashStore.md#__init__) | 是 | - |
| [torch.distributed.FileStore.\_\_init\_\_](torch-distributed-FileStore.md#__init__) | 是 | - |
| [torch.distributed.FileStore.path](torch-distributed-FileStore.md#path) | 是 | - |
| [torch.distributed.PrefixStore.\_\_init\_\_](torch-distributed-PrefixStore.md#__init__) | 是 | - |
| [torch.distributed.PrefixStore.underlying_store](torch-distributed-PrefixStore.md#underlying_store) | 是 | - |
| [torch.distributed.get_group_rank](torch-distributed-get_group_rank.md) | 是 | - |
| [torch.distributed.get_global_rank](torch-distributed-get_global_rank.md) | 是 | - |
| [torch.distributed.device_mesh.DeviceMesh](torch-distributed-device_mesh-DeviceMesh.md) | 是 | - |
| [torch.distributed.broadcast_object_list](torch-distributed-broadcast_object_list.md) | 是 | - |
| [torch.distributed.all_gather_object](torch-distributed-all_gather_object.md) | 是 | - |
| [torch.distributed.reduce_scatter_tensor](torch-distributed-reduce_scatter_tensor.md) | 是 | 支持bf16，fp16，fp32，int8，int32<br>world size不支持3，5，6，7<br>针对<term>Atlas A2 训练系列产品</term>，当前版本"prod"操作不支持int16、bf16数据类型 |
| [torch.distributed.ReduceOp](torch-distributed-ReduceOp.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int32，int64，bool |
| [torch.distributed.reduce_op](torch-distributed-reduce_op.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int32，int64 |
| [torch.distributed.DistBackendError](torch-distributed-DistBackendError.md) | 是 | - |
| [torch.distributed.device_mesh.DeviceMesh.from_group](torch-distributed-device_mesh-DeviceMesh.md#from_group) | 是 | - |
| [torch.distributed.device_mesh.DeviceMesh.get_all_groups](torch-distributed-device_mesh-DeviceMesh.md#get_all_groups) | 是 | - |
| [torch.distributed.device_mesh.DeviceMesh.get_coordinate](torch-distributed-device_mesh-DeviceMesh.md#get_coordinate) | 是 | - |
| [torch.distributed.device_mesh.DeviceMesh.get_group](torch-distributed-device_mesh-DeviceMesh.md#get_group) | 是 | - |
| [torch.distributed.device_mesh.DeviceMesh.get_local_rank](torch-distributed-device_mesh-DeviceMesh.md#get_local_rank) | 是 | - |
