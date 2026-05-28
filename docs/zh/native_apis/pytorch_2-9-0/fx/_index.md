# torch.fx

> [!NOTE]   
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。

## Core APIs

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.fx.symbolic_trace](torch-fx-symbolic_trace.md) | 是 | 支持fp32 |
| [torch.fx.wrap](torch-fx-wrap.md) | 是 | 支持fp32 |

## Graph

| API                                                                         | 是否支持 | 备注 |
|-----------------------------------------------------------------------------|:-------:|------|
| [torch.fx.Graph](torch-fx-Graph.md)                                         | 是 | - |
| [torch.fx.Graph.\_\_init\_\_](torch-fx-Graph.md#__init__)                   | 是 | - |
| [torch.fx.Graph.call_function](torch-fx-Graph.md#call_function)             | 是 | - |
| [torch.fx.Graph.call_method](torch-fx-Graph.md#call_method)                 | 是 | - |
| [torch.fx.Graph.call_module](torch-fx-Graph.md#call_module)                 | 是 | - |
| [torch.fx.Graph.create_node](torch-fx-Graph.md#create_node)                 | 是 | - |
| [torch.fx.Graph.eliminate_dead_code](torch-fx-Graph.md#eliminate_dead_code) | 是 | - |
| [torch.fx.Graph.erase_node](torch-fx-Graph.md#erase_node)                   | 是 | - |
| [torch.fx.Graph.get_attr](torch-fx-Graph.md#get_attr)                       | 是 | - |
| [torch.fx.Graph.graph_copy](torch-fx-Graph.md#graph_copy)                   | 是 | - |
| [torch.fx.Graph.inserting_after](torch-fx-Graph.md#inserting_after)         | 是 | - |
| [torch.fx.Graph.inserting_before](torch-fx-Graph.md#inserting_before)       | 是 | - |
| [torch.fx.Graph.lint](torch-fx-Graph.md#lint)                               | 是 | 支持fp32 |
| [torch.fx.Graph.node_copy](torch-fx-Graph.md#node_copy)                     | 是 | 支持fp32 |
| [torch.fx.Graph.nodes](torch-fx-Graph.md#nodes)                             | 否 | - |
| [torch.fx.Graph.on_generate_code](torch-fx-Graph.md#on_generate_code)       | 是 | 支持fp32 |
| [torch.fx.Graph.output](torch-fx-Graph.md#output)                           | 是 | - |
| [torch.fx.Graph.output_node](torch-fx-Graph.md#output_node)                 | 是 | - |
| [torch.fx.Graph.placeholder](torch-fx-Graph.md#placeholder)                 | 是 | - |
| [torch.fx.Graph.print_tabular](torch-fx-Graph.md#print_tabular)             | 是 | 支持fp32 |
| [torch.fx.Graph.process_inputs](torch-fx-Graph.md#process_inputs)           | 是 | - |
| [torch.fx.Graph.process_outputs](torch-fx-Graph.md#process_outputs)         | 是 | - |
| [torch.fx.Graph.python_code](torch-fx-Graph.md#python_code)                 | 是 | 支持fp32 |
| [torch.fx.Graph.set_codegen](torch-fx-Graph.md#set_codegen)                 | 是 | - |

## GraphModule

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.fx.GraphModule](torch-fx-GraphModule.md) | 是 | 支持fp32 |
| [torch.fx.GraphModule.\_\_init\_\_](torch-fx-GraphModule.md#__init__) | 是 | 支持fp32 |
| [torch.fx.GraphModule.add_submodule](torch-fx-GraphModule.md#add_submodule) | 是 | 支持fp32 |
| [torch.fx.GraphModule.code](torch-fx-GraphModule.md#code) | 否 | - |
| [torch.fx.GraphModule.delete_all_unused_submodules](torch-fx-GraphModule.md#delete_all_unused_submodules) | 是 | 支持fp32 |
| [torch.fx.GraphModule.delete_submodule](torch-fx-GraphModule.md#delete_submodule) | 是 | 支持fp32 |
| [torch.fx.GraphModule.graph](torch-fx-GraphModule.md#graph) | 否 | - |
| [torch.fx.GraphModule.print_readable](torch-fx-GraphModule.md#print_readable) | 是 | - |
| [torch.fx.GraphModule.recompile](torch-fx-GraphModule.md#recompile) | 是 | - |
| [torch.fx.GraphModule.to_folder](torch-fx-GraphModule.md#to_folder) | 是 | 支持fp32 |

## Node

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.fx.Node](torch-fx-Node.md) | 是 | 支持fp32 |
| [torch.fx.Node.all_input_nodes](torch-fx-Node.md#all_input_nodes) | 否 | - |
| [torch.fx.Node.append](torch-fx-Node.md#append) | 是 | 支持fp32 |
| [torch.fx.Node.args](torch-fx-Node.md#args) | 否 | - |
| [torch.fx.Node.format_node](torch-fx-Node.md#format_node) | 是 | 支持fp32 |
| [torch.fx.Node.is_impure](torch-fx-Node.md#is_impure) | 是 | 支持fp32 |
| [torch.fx.Node.kwargs](torch-fx-Node.md#kwargs) | 否 | - |
| [torch.fx.Node.next](torch-fx-Node.md#next) | 否 | - |
| [torch.fx.Node.normalized_arguments](torch-fx-Node.md#normalized_arguments) | 是 | - |
| [torch.fx.Node.prepend](torch-fx-Node.md#prepend) | 是 | - |
| [torch.fx.Node.prev](torch-fx-Node.md#prev) | 否 | - |
| [torch.fx.Node.replace_all_uses_with](torch-fx-Node.md#replace_all_uses_with) | 是 | - |
| [torch.fx.Node.replace_input_with](torch-fx-Node.md#replace_input_with) | 是 | 支持fp32 |
| [torch.fx.Node.stack_trace](torch-fx-Node.md#stack_trace) | 是 | - |
| [torch.fx.Node.update_arg](torch-fx-Node.md#update_arg) | 是 | 支持fp32 |
| [torch.fx.Node.update_kwarg](torch-fx-Node.md#update_kwarg) | 是 | 支持fp32 |

## Interpreter

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.fx.Interpreter](torch-fx-Interpreter.md) | 是 | - |
| [torch.fx.Interpreter.call_function](torch-fx-Interpreter.md#call_function) | 是 | 支持fp32 |
| [torch.fx.Interpreter.call_method](torch-fx-Interpreter.md#call_method) | 是 | 支持fp32 |
| [torch.fx.Interpreter.call_module](torch-fx-Interpreter.md#call_module) | 是 | 支持fp32 |
| [torch.fx.Interpreter.fetch_args_kwargs_from_env](torch-fx-Interpreter.md#fetch_args_kwargs_from_env) | 是 | 支持fp32 |
| [torch.fx.Interpreter.fetch_attr](torch-fx-Interpreter.md#fetch_attr) | 是 | 支持fp32 |
| [torch.fx.Interpreter.get_attr](torch-fx-Interpreter.md#get_attr) | 是 | 支持fp32 |
| [torch.fx.Interpreter.map_nodes_to_values](torch-fx-Interpreter.md#map_nodes_to_values) | 是 | 支持fp32 |
| [torch.fx.Interpreter.output](torch-fx-Interpreter.md#output) | 是 | 支持fp32 |
| [torch.fx.Interpreter.placeholder](torch-fx-Interpreter.md#placeholder) | 是 | 支持fp32 |
| [torch.fx.Interpreter.run](torch-fx-Interpreter.md#run) | 是 | - |
| [torch.fx.Interpreter.run_node](torch-fx-Interpreter.md#run_node) | 是 | 支持fp32 |

## Proxy

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.fx.Proxy](torch-fx-Proxy.md) | 是 | - |

## Tracer

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.fx.Tracer](torch-fx-Tracer.md) | 是 | - |
| [torch.fx.Tracer.call_module](torch-fx-Tracer.md#call_module) | 是 | 支持fp32 |
| [torch.fx.Tracer.create_arg](torch-fx-Tracer.md#create_arg) | 是 | - |
| [torch.fx.Tracer.create_args_for_root](torch-fx-Tracer.md#create_args_for_root) | 是 | 支持fp32 |
| [torch.fx.Tracer.create_node](torch-fx-Tracer.md#create_node) | 是 | - |
| [torch.fx.Tracer.create_proxy](torch-fx-Tracer.md#create_proxy) | 是 | 支持fp32 |
| [torch.fx.Tracer.getattr](torch-fx-Tracer.md#getattr) | 是 | - |
| [torch.fx.Tracer.is_leaf_module](torch-fx-Tracer.md#is_leaf_module) | 是 | - |
| [torch.fx.Tracer.iter](torch-fx-Tracer.md#iter) | 是 | 支持fp32 |
| [torch.fx.Tracer.keys](torch-fx-Tracer.md#keys) | 是 | 支持fp32 |
| [torch.fx.Tracer.path_of_module](torch-fx-Tracer.md#path_of_module) | 是 | - |
| [torch.fx.Tracer.proxy](torch-fx-Tracer.md#proxy) | 是 | 支持fp32 |
| [torch.fx.Tracer.to_bool](torch-fx-Tracer.md#to_bool) | 是 | 支持fp32 |
| [torch.fx.Tracer.trace](torch-fx-Tracer.md#trace) | 是 | - |

## Transformer

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.fx.Transformer](torch-fx-Transformer.md) | 是 | - |
| [torch.fx.Transformer.call_function](torch-fx-Transformer.md#call_function) | 是 | 支持fp32 |
| [torch.fx.Transformer.call_module](torch-fx-Transformer.md#call_module) | 是 | 支持fp32 |
| [torch.fx.Transformer.get_attr](torch-fx-Transformer.md#get_attr) | 是 | 支持fp32 |
| [torch.fx.Transformer.placeholder](torch-fx-Transformer.md#placeholder) | 是 | 支持fp32 |
| [torch.fx.Transformer.transform](torch-fx-Transformer.md#transform) | 是 | - |

## Pattern Matching

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.fx.replace_pattern](torch-fx-replace_pattern.md) | 是 | - |

## 其他

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.fx.proxy.ParameterProxy](torch-fx-proxy-ParameterProxy.md) | 是 | - |
| [torch.fx.experimental.symbolic_shapes.compute_unbacked_bindings](torch-fx-experimental-symbolic_shapes-compute_unbacked_bindings.md) | 是 | - |
| [torch.fx.experimental.symbolic_shapes.constrain_range](torch-fx-experimental-symbolic_shapes-constrain_range.md) | 是 | 需通过torch.compile获取SymInt |
| [torch.fx.experimental.symbolic_shapes.constrain_unify](torch-fx-experimental-symbolic_shapes-constrain_unify.md) | 是 | 需通过torch.compile获取SymInt |
| [torch.fx.experimental.symbolic_shapes.ConvertIntKey](torch-fx-experimental-symbolic_shapes-ConvertIntKey.md) | 是 | - |
| [torch.fx.experimental.symbolic_shapes.ConvertIntKey.get](torch-fx-experimental-symbolic_shapes-ConvertIntKey.md#get) | 是 | - |
