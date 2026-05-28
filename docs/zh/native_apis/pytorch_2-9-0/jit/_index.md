# torch.jit

> [!NOTE]
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。

## Scripting

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.jit.script](torch-jit-script.md) | 是 | - |
| [torch.jit.trace](torch-jit-trace.md) | 是 | 支持fp32 |
| [torch.jit.trace_module](torch-jit-trace_module.md) | 是 | 支持fp32 |
| [torch.jit.ScriptModule](torch-jit-ScriptModule.md) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.add_module](torch-jit-ScriptModule.md#add_module) | 否 | - |
| [torch.jit.ScriptModule.apply](torch-jit-ScriptModule.md#apply) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.bfloat16](torch-jit-ScriptModule.md#bfloat16) | 否 | - |
| [torch.jit.ScriptModule.buffers](torch-jit-ScriptModule.md#buffers) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.children](torch-jit-ScriptModule.md#children) | 是 | - |
| [torch.jit.ScriptModule.code](torch-jit-ScriptModule.md#code) | 否 | - |
| [torch.jit.ScriptModule.code_with_constants](torch-jit-ScriptModule.md#code_with_constants) | 否 | - |
| [torch.jit.ScriptModule.compile](torch-jit-ScriptModule.md#compile) | 否 | - |
| [torch.jit.ScriptModule.cpu](torch-jit-ScriptModule.md#cpu) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.cuda](torch-jit-ScriptModule.md#cuda) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.double](torch-jit-ScriptModule.md#double) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.eval](torch-jit-ScriptModule.md#eval) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.extra_repr](torch-jit-ScriptModule.md#extra_repr) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.float](torch-jit-ScriptModule.md#float) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.get_buffer](torch-jit-ScriptModule.md#get_buffer) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.get_extra_state](torch-jit-ScriptModule.md#get_extra_state) | 否 | - |
| [torch.jit.ScriptModule.get_parameter](torch-jit-ScriptModule.md#get_parameter) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.get_submodule](torch-jit-ScriptModule.md#get_submodule) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.graph](torch-jit-ScriptModule.md#graph) | 否 | - |
| [torch.jit.ScriptModule.half](torch-jit-ScriptModule.md#half) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.inlined_graph](torch-jit-ScriptModule.md#inlined_graph) | 否 | - |
| [torch.jit.ScriptModule.ipu](torch-jit-ScriptModule.md#ipu) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.load_state_dict](torch-jit-ScriptModule.md#load_state_dict) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.modules](torch-jit-ScriptModule.md#modules) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.named_buffers](torch-jit-ScriptModule.md#named_buffers) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.named_children](torch-jit-ScriptModule.md#named_children) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.named_modules](torch-jit-ScriptModule.md#named_modules) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.named_parameters](torch-jit-ScriptModule.md#named_parameters) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.parameters](torch-jit-ScriptModule.md#parameters) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.register_backward_hook](torch-jit-ScriptModule.md#register_backward_hook) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.register_buffer](torch-jit-ScriptModule.md#register_buffer) | 否 | - |
| [torch.jit.ScriptModule.register_forward_hook](torch-jit-ScriptModule.md#register_forward_hook) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.register_forward_pre_hook](torch-jit-ScriptModule.md#register_forward_pre_hook) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.register_full_backward_hook](torch-jit-ScriptModule.md#register_full_backward_hook) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.register_full_backward_pre_hook](torch-jit-ScriptModule.md#register_full_backward_pre_hook) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.register_load_state_dict_pre_hook](torch-jit-ScriptModule.md#register_load_state_dict_pre_hook) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.register_load_state_dict_post_hook](torch-jit-ScriptModule.md#register_load_state_dict_post_hook) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.register_module](torch-jit-ScriptModule.md#register_module) | 否 | - |
| [torch.jit.ScriptModule.register_parameter](torch-jit-ScriptModule.md#register_parameter) | 否 | - |
| [torch.jit.ScriptModule.register_state_dict_pre_hook](torch-jit-ScriptModule.md#register_state_dict_pre_hook) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.register_state_dict_post_hook](torch-jit-ScriptModule.md#register_state_dict_post_hook) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.requires_grad_](torch-jit-ScriptModule.md#requires_grad_) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.save](torch-jit-ScriptModule.md#save) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.set_extra_state](torch-jit-ScriptModule.md#set_extra_state) | 否 | - |
| [torch.jit.ScriptModule.share_memory](torch-jit-ScriptModule.md#share_memory) | 否 | - |
| [torch.jit.ScriptModule.state_dict](torch-jit-ScriptModule.md#state_dict) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.to](torch-jit-ScriptModule.md#to) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.to_empty](torch-jit-ScriptModule.md#to_empty) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.train](torch-jit-ScriptModule.md#train) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.type](torch-jit-ScriptModule.md#type) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.jit.ScriptModule.xpu](torch-jit-ScriptModule.md#xpu) | 是 | 支持fp32 |
| [torch.jit.ScriptModule.zero_grad](torch-jit-ScriptModule.md#zero_grad) | 是 | 支持fp32 |
| [torch.jit.ScriptFunction](torch-jit-ScriptFunction.md) | 是 | 支持fp32 |
| [torch.jit.ScriptFunction.get_debug_state](torch-jit-ScriptFunction.md#get_debug_state) | 是 | 支持fp32 |
| [torch.jit.ScriptFunction.save](torch-jit-ScriptFunction.md#save) | 是 | 支持fp32 |
| [torch.jit.ScriptFunction.save_to_buffer](torch-jit-ScriptFunction.md#save_to_buffer) | 是 | - |

## Serialization

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.jit.save](torch-jit-save.md) | 是 | - |
| [torch.jit.load](torch-jit-load.md) | 是 | - |

## Utilities

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.jit.fork](torch-jit-fork.md) | 是 | - |
| [torch.jit.wait](torch-jit-wait.md) | 是 | - |
| [torch.jit.freeze](torch-jit-freeze.md) | 是 | - |
| [torch.jit.optimize_for_inference](torch-jit-optimize_for_inference.md) | 是 | - |
| [torch.jit.strict_fusion](torch-jit-strict_fusion.md) | 是 | - |
| [torch.jit.ignore](torch-jit-ignore.md) | 是 | - |
| [torch.jit.unused](torch-jit-unused.md) | 是 | - |
| [torch.jit.isinstance](torch-jit-isinstance.md) | 是 | - |
| [torch.jit.Attribute](torch-jit-Attribute.md) | 是 | 支持fp32 |
| [torch.jit.Attribute.count](torch-jit-Attribute.md#count) | 是 | 支持fp32 |
| [torch.jit.Attribute.index](torch-jit-Attribute.md#index) | 是 | 支持fp32 |
| [torch.jit.Attribute.type](torch-jit-Attribute.md#type) | 否 | - |
| [torch.jit.Attribute.value](torch-jit-Attribute.md#value) | 否 | - |
| [torch.jit.annotate](torch-jit-annotate.md) | 是 | 支持fp32 |

## Other

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.jit.script_if_tracing](torch-jit-script_if_tracing.md) | 是 | 支持fp32 |
| [torch.jit.enable_onednn_fusion](torch-jit-enable_onednn_fusion.md) | 是 | - |
| [torch.jit.onednn_fusion_enabled](torch-jit-onednn_fusion_enabled.md) | 是 | - |
| [torch.jit.set_fusion_strategy](torch-jit-set_fusion_strategy.md) | 是 | - |
