# torch.autograd

> [!NOTE]
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。

## Default gradient layouts

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.autograd.grad_mode.set_multithreading_enabled](torch-autograd-grad_mode-set_multithreading_enabled.md) | 是 | - |

## Tensor autograd functions

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.autograd.backward](torch-autograd-backward.md) | 是 | 支持bf16，fp16，fp32，fp64 不支持稀疏张量 |
| [torch.autograd.grad](torch-autograd-grad.md) | 是 | - |
| [torch.autograd.Function.backward](torch-autograd-Function-backward.md) | 是 | - |

## Context method mixins

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.autograd.function.FunctionCtx.mark_dirty](torch-autograd-FunctionCtx-mark_dirty.md) | 是 | - |
| [torch.autograd.function.FunctionCtx.mark_non_differentiable](torch-autograd-FunctionCtx-mark_non_differentiable.md) | 是 | - |
| [torch.autograd.function.FunctionCtx.save_for_backward](torch-autograd-FunctionCtx-save_for_backward.md) | 是 | - |
| [torch.autograd.function.FunctionCtx.set_materialize_grads](torch-autograd-FunctionCtx-set_materialize_grads.md) | 是 | - |

## Custom Function utilities

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.autograd.Function](torch-autograd-Function.md) | 是 | - |
| [torch.autograd.Function.forward](torch-autograd-Function-forward.md) | 是 | - |
| [torch.autograd.Function.jvp](torch-autograd-Function-jvp.md) | 是 | - |
| [torch.autograd.Function.vmap](torch-autograd-Function-vmap.md) | 是 | - |

## Profiler

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.autograd.profiler.profile](torch-autograd-profiler-profile.md) | 是 | 采集NPU上的profiling数据时，“use_device”需设置为“npu” |
| [torch.autograd.profiler.emit_nvtx](torch-autograd-profiler-emit_nvtx.md) | 否 | - |
| [torch.autograd.profiler.emit_itt](torch-autograd-profiler-emit_itt.md) | 否 | - |
| [torch.autograd.profiler.profile.export_chrome_trace](torch-autograd-profiler-profile-export_chrome_trace.md) | 是 | - |
| [torch.autograd.profiler.profile.key_averages](torch-autograd-profiler-profile-key_averages.md) | 是 | - |
| [torch.autograd.profiler.profile.self_cpu_time_total](torch-autograd-profiler-profile-self_cpu_time_total.md) | 是 | - |
| [torch.autograd.profiler.profile.total_average](torch-autograd-profiler-profile-total_average.md) | 是 | - |
| [torch.autograd.profiler.load_nvprof](torch-autograd-profiler-load_nvprof.md) | 否 | - |

## Debugging and anomaly detection

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.autograd.detect_anomaly](torch-autograd-detect_anomaly.md) | 是 | - |
| [torch.autograd.set_detect_anomaly](torch-autograd-set_detect_anomaly.md) | 是 | - |

## Gradcheck mechanics

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.autograd.gradcheck.gradcheck](torch-autograd-gradcheck-gradcheck.md) | 是 | - |
| [torch.autograd.gradcheck.gradgradcheck](torch-autograd-gradcheck-gradgradcheck.md) | 是 | - |

## Saved tensors default hooks

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.autograd.graph.saved_tensors_hooks](torch-autograd-graph-saved_tensors_hooks.md) | 是 | - |
| [torch.autograd.graph.save_on_cpu](torch-autograd-graph-save_on_cpu.md) | 是 | - |
| [torch.autograd.graph.disable_saved_tensors_hooks](torch-autograd-graph-disable_saved_tensors_hooks.md) | 是 | - |
| [torch.autograd.graph.register_multi_grad_hook](torch-autograd-graph-register_multi_grad_hook.md) | 是 | - |
| [torch.autograd.graph.allow_mutation_on_saved_tensors](torch-autograd-graph-allow_mutation_on_saved_tensors.md) | 是 | 支持fp32 |
| [torch.autograd.graph.Node.name](torch-autograd-graph-Node-name.md) | 是 | - |
| [torch.autograd.graph.Node.metadata](torch-autograd-graph-Node-metadata.md) | 是 | - |
| [torch.autograd.graph.Node.next_functions](torch-autograd-graph-Node-next_functions.md) | 是 | - |
| [torch.autograd.graph.Node.register_hook](torch-autograd-graph-Node-register_hook.md) | 是 | - |
| [torch.autograd.graph.Node.register_prehook](torch-autograd-graph-Node-register_prehook.md) | 是 | - |

## Other

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.autograd.forward_ad.dual_level](torch-autograd-forward_ad-dual_level.md) | 是 | - |
| [torch.autograd.forward_ad.make_dual](torch-autograd-forward_ad-make_dual.md) | 是 | 支持fp32 |
| [torch.autograd.forward_ad.unpack_dual](torch-autograd-forward_ad-unpack_dual.md) | 是 | 支持fp32 |
| [torch.autograd.functional.jacobian](torch-autograd-functional-jacobian.md) | 是 | 支持fp32 |
| [torch.autograd.functional.hessian](torch-autograd-functional-hessian.md) | 是 | 支持fp32 |
| [torch.autograd.functional.vjp](torch-autograd-functional-vjp.md) | 是 | 支持fp32 |
| [torch.autograd.functional.jvp](torch-autograd-functional-jvp.md) | 是 | 支持fp32 |
| [torch.autograd.functional.vhp](torch-autograd-functional-vhp.md) | 是 | 支持fp32 |
| [torch.autograd.functional.hvp](torch-autograd-functional-hvp.md) | 是 | 支持fp32 |
