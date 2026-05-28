# torch.jit

> [!NOTE]   
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。

## Scripting

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.jit.is_scripting](torch-jit-is_scripting.md) | 是 | - |
| [torch.jit.script](torch-jit-script.md) | 是 | - |
| [torch.jit.trace](torch-jit-trace.md) | 是 | 支持fp32 |
| [torch.jit.trace_module](torch-jit-trace_module.md) | 是 | 支持fp32 |
| [torch.jit.ScriptModule](torch-jit-ScriptModule.md) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.add_module](torch-jit-ScriptModule-add_module.md) | 否 | - |
| [torch.jit.ScriptModule.apply](torch-jit-ScriptModule-apply.md) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.bfloat16](torch-jit-ScriptModule-bfloat16.md) | 否 | - |
| [torch.jit.ScriptModule.buffers](torch-jit-ScriptModule-buffers.md) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.children](torch-jit-ScriptModule-children.md) | 是 | - |
| [torch.jit.ScriptModule.code](torch-jit-ScriptModule-code.md) | 否 | - |
| [torch.jit.ScriptModule.code_with_constants](torch-jit-ScriptModule-code_with_constants.md) | 否 | - |
| [torch.jit.ScriptModule.compile](torch-jit-ScriptModule-compile.md) | 否 | - |
| [torch.jit.ScriptModule.cpu](torch-jit-ScriptModule-cpu.md) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.cuda](torch-jit-ScriptModule-cuda.md) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.double](torch-jit-ScriptModule-double.md) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.eval](torch-jit-ScriptModule-eval.md) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.extra_repr](torch-jit-ScriptModule-extra_repr.md) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.float](torch-jit-ScriptModule-float.md) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.get_buffer](torch-jit-ScriptModule-get_buffer.md) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.get_extra_state](torch-jit-ScriptModule-get_extra_state.md) | 否 | - |
| [torch.jit.ScriptModule.get_parameter](torch-jit-ScriptModule-get_parameter.md) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.get_submodule](torch-jit-ScriptModule-get_submodule.md) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.graph](torch-jit-ScriptModule-graph.md) | 否 | - |
| [torch.jit.ScriptModule.half](torch-jit-ScriptModule-half.md) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.inlined_graph](torch-jit-ScriptModule-inlined_graph.md) | 否 | - |
| [torch.jit.ScriptModule.ipu](torch-jit-ScriptModule-ipu.md) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.load_state_dict](torch-jit-ScriptModule-load_state_dict.md) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.modules](torch-jit-ScriptModule-modules.md) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.named_buffers](torch-jit-ScriptModule-named_buffers.md) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.named_children](torch-jit-ScriptModule-named_children.md) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.named_modules](torch-jit-ScriptModule-named_modules.md) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.named_parameters](torch-jit-ScriptModule-named_parameters.md) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.parameters](torch-jit-ScriptModule-parameters.md) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.register_backward_hook](torch-jit-ScriptModule-register_backward_hook.md) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.register_buffer](torch-jit-ScriptModule-register_buffer.md) | 否 | - |
| [torch.jit.ScriptModule.register_forward_hook](torch-jit-ScriptModule-register_forward_hook.md) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.register_forward_pre_hook](torch-jit-ScriptModule-register_forward_pre_hook.md) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.register_full_backward_hook](torch-jit-ScriptModule-register_full_backward_hook.md) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.register_full_backward_pre_hook](torch-jit-ScriptModule-register_full_backward_pre_hook.md) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.register_load_state_dict_pre_hook](torch-jit-ScriptModule-register_load_state_dict_pre_hook.md) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.register_load_state_dict_post_hook](torch-jit-ScriptModule-register_load_state_dict_post_hook.md) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.register_module](torch-jit-ScriptModule-register_module.md) | 否 | - |
| [torch.jit.ScriptModule.register_parameter](torch-jit-ScriptModule-register_parameter.md) | 否 | - |
| [torch.jit.ScriptModule.register_state_dict_pre_hook](torch-jit-ScriptModule-register_state_dict_pre_hook.md) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.register_state_dict_post_hook](torch-jit-ScriptModule-register_state_dict_post_hook.md) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.requires_grad_](torch-jit-ScriptModule-requires_grad_.md) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.save](torch-jit-ScriptModule-save.md) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.set_extra_state](torch-jit-ScriptModule-set_extra_state.md) | 否 | - |
| [torch.jit.ScriptModule.share_memory](torch-jit-ScriptModule-share_memory.md) | 否 | - |
| [torch.jit.ScriptModule.state_dict](torch-jit-ScriptModule-state_dict.md) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.to](torch-jit-ScriptModule-to.md) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.to_empty](torch-jit-ScriptModule-to_empty.md) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.train](torch-jit-ScriptModule-train.md) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.type](torch-jit-ScriptModule-type.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.jit.ScriptModule.xpu](torch-jit-ScriptModule-xpu.md) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.zero_grad](torch-jit-ScriptModule-zero_grad.md) | 是 | 支持fp32 |
| [torch.jit.ScriptFunction](torch-jit-ScriptFunction.md) | 是 | 支持fp32 |
| [torch.jit.ScriptFunction.get_debug_state](torch-jit-ScriptFunction-get_debug_state.md) | 是 | 支持fp32 |
| [torch.jit.ScriptFunction.save](torch-jit-ScriptFunction-save.md) | 是 | 支持fp32 |
| [torch.jit.ScriptFunction.save_to_buffer](torch-jit-ScriptFunction-save_to_buffer.md) | 是 | - |

## Tracing

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.jit.is_tracing](torch-jit-is_tracing.md) | 是 | 支持fp32 |

## Serialization

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.jit.save](torch-jit-save.md) | 是 | - |
| [torch.jit.load](torch-jit-load.md) | 是 | - |

## Utilities

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.jit.export](torch-jit-export.md) | 是 | - |
| [torch.jit.fork](torch-jit-fork.md) | 是 | - |
| [torch.jit.wait](torch-jit-wait.md) | 是 | - |
| [torch.jit.freeze](torch-jit-freeze.md) | 是 | - |
| [torch.jit.optimize_for_inference](torch-jit-optimize_for_inference.md) | 是 | - |
| [torch.jit.strict_fusion](torch-jit-strict_fusion.md) | 是 | - |
| [torch.jit.ignore](torch-jit-ignore.md) | 是 | - |
| [torch.jit.unused](torch-jit-unused.md) | 是 | - |
| [torch.jit.isinstance](torch-jit-isinstance.md) | 是 | - |
| [torch.jit.Attribute](torch-jit-Attribute.md) | 是 | 支持fp32 |
| [torch.jit.Attribute.count](torch-jit-Attribute-count.md) | 是 | 支持fp32 |
| [torch.jit.Attribute.index](torch-jit-Attribute-index.md) | 是 | 支持fp32 |
| [torch.jit.Attribute.type](torch-jit-Attribute-type.md) | 否 | - |
| [torch.jit.Attribute.value](torch-jit-Attribute-value.md) | 否 | - |
| [torch.jit.annotate](torch-jit-annotate.md) | 是 | 支持fp32 |

## 其他

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.jit.script_if_tracing](torch-jit-script_if_tracing.md) | 是 | 支持fp32 |
| [torch.jit.enable_onednn_fusion](torch-jit-enable_onednn_fusion.md) | 是 | - |
| [torch.jit.onednn_fusion_enabled](torch-jit-onednn_fusion_enabled.md) | 是 | - |
| [torch.jit.set_fusion_strategy](torch-jit-set_fusion_strategy.md) | 是 | - |
