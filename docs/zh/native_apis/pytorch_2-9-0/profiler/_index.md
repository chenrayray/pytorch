# torch.profiler

> [!NOTE]
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。

## Profiler API

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.profiler.profile](torch-profiler-profile.md) | 是 | - |
| [torch.profiler.profile.step](torch-profiler-profile-step.md) | 是 | - |
| [torch.profiler.ProfilerAction](torch-profiler-ProfilerAction.md) | 是 | - |

## Scheduler

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.profiler.schedule](torch-profiler-schedule.md) | 是 | - |

## TensorBoard

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.profiler.tensorboard_trace_handler](torch-profiler-tensorboard_trace_handler.md) | 是 | - |

## ITT

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.profiler.itt.is_available](torch-profiler-itt-is_available.md) | 否 | - |
| [torch.profiler.itt.mark](torch-profiler-itt-mark.md) | 否 | - |
| [torch.profiler.itt.range_push](torch-profiler-itt-range_push.md) | 否 | - |
| [torch.profiler.itt.range_pop](torch-profiler-itt-range_pop.md) | 否 | - |

## Other

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.profiler._KinetoProfile](torch-profiler-_KinetoProfile.md) | 是 | - |
| [torch.profiler._KinetoProfile.add_metadata](torch-profiler-_KinetoProfile.md#add_metadata) | 是 | - |
| [torch.profiler._KinetoProfile.add_metadata_json](torch-profiler-_KinetoProfile.md#add_metadata_json) | 是 | - |
| [torch.profiler._KinetoProfile.events](torch-profiler-_KinetoProfile.md#events) | 否 | - |
| [torch.profiler._KinetoProfile.export_chrome_trace](torch-profiler-_KinetoProfile.md#export_chrome_trace) | 是 | - |
| [torch.profiler._KinetoProfile.export_memory_timeline](torch-profiler-_KinetoProfile.md#export_memory_timeline) | 是 | - |
| [torch.profiler._KinetoProfile.export_stacks](torch-profiler-_KinetoProfile.md#export_stacks) | 是 | - |
| [torch.profiler._KinetoProfile.key_averages](torch-profiler-_KinetoProfile.md#key_averages) | 否 | - |
| [torch.profiler.ProfilerActivity](torch-profiler-ProfilerActivity.md) | 是 | - |
| [torch.profiler.ProfilerActivity.name](torch-profiler-ProfilerActivity.md#name) | 是 | - |
