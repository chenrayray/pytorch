# torch.cuda

> [!NOTE]
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。
>
> 在使用支持的cuda接口时，需要将API名称中的cuda替换为NPU形式才能使用：torch.cuda.替换为torch_npu.npu.或torch.npu.。torch_npu.npu.和torch.npu.两种调用方式，功能一致。
>
> 原生文档：[torch.cuda](https://pytorch.org/docs/2.10/cuda.html#torch.cuda)

**NPU接口**：torch_npu.npu

**是否支持**：是

**限制与说明**：-

## StreamContext

**是否支持**：torch.npu.StreamContext

**限制与说明**：是

## can_device_access_peer

**是否支持**：torch_npu.npu.can_device_access_peer

**限制与说明**：是

## current_blas_handle

**是否支持**：torch_npu.npu.current_blas_handle

**限制与说明**：是

## current_device

**是否支持**：torch_npu.npu.current_device

**限制与说明**：是

## current_stream

**是否支持**：torch_npu.npu.current_stream

**限制与说明**：是

## default_stream

**是否支持**：torch_npu.npu.default_stream

**限制与说明**：是

## device

**是否支持**：torch_npu.npu.device

**限制与说明**：是

## device_count

**是否支持**：torch_npu.npu.device_count

**限制与说明**：是

## device_of

**是否支持**：torch_npu.npu.device_of

**限制与说明**：是

## get_device_capability

**是否支持**：torch_npu.npu.get_device_capability

**限制与说明**：是

## get_device_name

**是否支持**：torch_npu.npu.get_device_name

**限制与说明**：是

## get_device_properties

**是否支持**：torch_npu.npu.get_device_properties

**限制与说明**：是

## get_sync_debug_mode

**是否支持**：torch_npu.npu.get_sync_debug_mode

**限制与说明**：是

## init

**是否支持**：torch_npu.npu.init

**限制与说明**：是

## ipc_collect

**是否支持**：torch_npu.npu.ipc_collect

**限制与说明**：是

## is_available

**是否支持**：torch_npu.npu.is_available

**限制与说明**：是

## is_initialized

**是否支持**：torch_npu.npu.is_initialized

**限制与说明**：是

## memory_usage

**是否支持**：-

**限制与说明**：否

## set_device

**是否支持**：torch_npu.npu.set_device

**限制与说明**：是

## set_stream

**是否支持**：torch_npu.npu.set_stream

**限制与说明**：是

## set_sync_debug_mode

**是否支持**：torch_npu.npu.set_sync_debug_mode

**限制与说明**：是

## stream

**是否支持**：torch_npu.npu.stream

**限制与说明**：是

## synchronize

**是否支持**：torch_npu.npu.synchronize

**限制与说明**：是

## utilization

**是否支持**：torch_npu.npu.utilization

**限制与说明**：是

## is_current_stream_capturing

**是否支持**：torch.npu.is_current_stream_capturing

**限制与说明**：是

## make_graphed_callables

**是否支持**：torch.npu.make_graphed_callables

**限制与说明**：是

## get_rng_state

**是否支持**：torch_npu.npu.get_rng_state

**限制与说明**：是

## set_rng_state

**是否支持**：torch_npu.npu.set_rng_state

**限制与说明**：是

## set_rng_state_all

**是否支持**：torch_npu.npu.set_rng_state_all

**限制与说明**：是

## manual_seed

**是否支持**：torch_npu.npu.manual_seed

**限制与说明**：是

## manual_seed_all

**是否支持**：torch_npu.npu.manual_seed_all

**限制与说明**：是

## seed

**是否支持**：torch_npu.npu.seed

**限制与说明**：是

## seed_all

**是否支持**：torch_npu.npu.seed_all

**限制与说明**：是

## initial_seed

**是否支持**：torch_npu.npu.initial_seed

**限制与说明**：是

## Stream

**是否支持**：torch_npu.npu.Stream

**限制与说明**：是

## Event

**是否支持**：torch_npu.npu.Event

**限制与说明**：是

## graph_pool_handle

**是否支持**：torch.npu.graph_pool_handle

**限制与说明**：是

## CUDAGraph

**是否支持**：torch.npu.NPUGraph

**限制与说明**：是

## graph

**是否支持**：torch.npu.graph

**限制与说明**：是

## empty_cache

**是否支持**：torch_npu.npu.empty_cache

**限制与说明**：是

## mem_get_info

**是否支持**：torch_npu.npu.mem_get_info

**限制与说明**：是

## memory_stats

**是否支持**：torch_npu.npu.memory_stats

**限制与说明**：是

## memory_summary

**是否支持**：torch_npu.npu.memory_summary

**限制与说明**：是

## memory_allocated

**是否支持**：torch_npu.npu.memory_allocated

**限制与说明**：是

## max_memory_allocated

**是否支持**：torch_npu.npu.max_memory_allocated

**限制与说明**：是

## reset_max_memory_allocated

**是否支持**：torch_npu.npu.reset_max_memory_allocated

**限制与说明**：是

## memory_reserved

**是否支持**：torch_npu.npu.memory_reserved

**限制与说明**：是

## max_memory_reserved

**是否支持**：torch_npu.npu.max_memory_reserved

**限制与说明**：是

## set_per_process_memory_fraction

**是否支持**：torch_npu.npu.set_per_process_memory_fraction

**限制与说明**：是

## memory_cached

**是否支持**：torch_npu.npu.memory_cached

**限制与说明**：是

## max_memory_cached

**是否支持**：torch_npu.npu.max_memory_cached

**限制与说明**：是

## reset_max_memory_cached

**是否支持**：torch_npu.npu.reset_max_memory_cached

**限制与说明**：是

## reset_peak_memory_stats

**是否支持**：torch_npu.npu.reset_peak_memory_stats

**限制与说明**：是

## caching_allocator_alloc

**是否支持**：torch_npu.npu.caching_allocator_alloc

**限制与说明**：是

## caching_allocator_delete

**是否支持**：torch_npu.npu.caching_allocator_delete

**限制与说明**：是

## get_allocator_backend

**是否支持**：torch_npu.npu.get_allocator_backend

**限制与说明**：是

## CUDAPluggableAllocator

**是否支持**：torch_npu.npu.NPUPluggableAllocator

**限制与说明**：是

## change_current_allocator

**是否支持**：torch_npu.npu.change_current_allocator

**限制与说明**：是

## reset_accumulated_host_memory_stats

**是否支持**：torch_npu.npu.reset_accumulated_host_memory_stats

**限制与说明**：是

## reset_peak_host_memory_stats

**是否支持**：torch_npu.npu.reset_peak_host_memory_stats

**限制与说明**：是

## host_memory_stats_as_nested_dict

**是否支持**：torch_npu.npu.host_memory_stats_as_nested_dict

**限制与说明**：是

## host_memory_stats

**是否支持**：torch_npu.npu.host_memory_stats

**限制与说明**：是
