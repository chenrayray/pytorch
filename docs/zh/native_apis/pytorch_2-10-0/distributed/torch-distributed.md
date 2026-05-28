# torch.distributed

> [!NOTE]
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。
>
> 原生文档：[torch.distributed](https://pytorch.org/docs/2.10/distributed.html#torch.distributed)

**是否支持**：是

**限制与说明**：-

## is_available

**是否支持**：是

**限制与说明**：-

## init_process_group

**是否支持**：是

**限制与说明**：当pg_options函数传入类型为torch_npu._C._distributed_c10d.ProcessGroupHCCL.Options()时，配置该变量属性hccl_config可控制HCCL通信域缓存区大小。具体示例可参考《PyTorch 训练模型迁移调优指南》的“[hccl_buffer_size](https://gitcode.com/Ascend/docs/blob/master/FrameworkPTAdapter/26.0.0/zh/pytorch_model_migration_fine_tuning/hccl_buffer_size.md)”章节，配置变量属性hccl_config的group_name字段可以设置HCCL通信域的通信组自定义名称，取值为长度不超过32的字符串。

## is_initialized

**是否支持**：是

**限制与说明**：-

## is_mpi_available

**是否支持**：是

**限制与说明**：-

## is_nccl_available

**是否支持**：是

**限制与说明**：-

## is_gloo_available

**是否支持**：是

**限制与说明**：-

## is_torchelastic_launched

**是否支持**：是

**限制与说明**：-

## get_rank

**是否支持**：是

**限制与说明**：-

## get_world_size

**是否支持**：是

**限制与说明**：-

## Backend

**是否支持**：是

**限制与说明**：-

## send

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool

## recv

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool

## isend

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool

## irecv

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool

## broadcast

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool

## all_reduce

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，int32，int64，bool

## reduce

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int32，int64，bool

## all_gather

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，int8，int32，bool

## all_gather_into_tensor

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，int8，int32，bool<br>world size不支持3，5，6，7

## gather

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，int8，int32，bool<br>通过设置torch_npu.npu.use_compatible_impl(True)，torch.distributed.gather切换至与原生实现保持一致

## gather_object

**是否支持**：是

**限制与说明**：支持的输入类型为Python Object对象

## scatter

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool<br>通过设置torch_npu.npu.use_compatible_impl(True)，torch.distributed.scatter切换至与原生实现保持一致

## scatter_object_list

**是否支持**：是

**限制与说明**：不涉及dtype参数

## reduce_scatter

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，int8，int32

## all_to_all_single

**是否支持**：是

**限制与说明**：支持fp32

## all_to_all

**是否支持**：是

**限制与说明**：支持fp32<br>通过设置torch_npu.npu.use_compatible_impl(True)，torch.distributed.all_to_all切换至与原生实现保持一致

## barrier

**是否支持**：是

**限制与说明**：-

## batch_isend_irecv

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool

## P2POp

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool

## get_backend

**是否支持**：是

**限制与说明**：-

## new_group

**是否支持**：是

**限制与说明**：当pg_options函数传入类型为torch_npu._C._distributed_c10d.ProcessGroupHCCL.Options()时，配置该变量属性hccl_config可控制HCCL通信域缓存区大小。具体示例可参考《PyTorch 训练模型迁移调优指南》的“[hccl_buffer_size](https://gitcode.com/Ascend/docs/blob/master/FrameworkPTAdapter/26.0.0/zh/pytorch_model_migration_fine_tuning/hccl_buffer_size.md)”章节。配置变量属性hccl_config的group_name字段可以设置HCCL通信域的通信组自定义名称，取值为长度不超过32的字符串。

## get_process_group_ranks

**是否支持**：是

**限制与说明**：-

## monitored_barrier

**是否支持**：是

**限制与说明**：-

## Store

**是否支持**：是

**限制与说明**：-

## TCPStore

**是否支持**：是

**限制与说明**：-

## HashStore

**是否支持**：是

**限制与说明**：-

## FileStore

**是否支持**：是

**限制与说明**：-

## PrefixStore

**是否支持**：是

**限制与说明**：-

## get_group_rank

**是否支持**：是

**限制与说明**：-

## get_global_rank

**是否支持**：是

**限制与说明**：-

## broadcast_object_list

**是否支持**：是

**限制与说明**：-

## all_gather_object

**是否支持**：是

**限制与说明**：-

## reduce_scatter_tensor

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，int8，int32<br>world size不支持3，5，6，7<br>针对<term>Atlas A2 训练系列产品</term>，当前版本"prod"操作不支持int16、bf16数据类型

## ReduceOp

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int32，int64，bool

## reduce_op

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int32，int64

## DistBackendError

**是否支持**：是

**限制与说明**：-
