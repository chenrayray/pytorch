# torch.fx

> [!NOTE]   
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。

## Core APIs

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.fx.symbolic_trace](torch-fx-symbolic_trace.md) | 是 | 支持fp32 |
| [torch.fx.wrap](torch-fx-wrap.md) | 是 | 支持fp32 |

## Graph

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.fx.Graph](torch-fx-Graph.md) | 是 | - |
| [torch.fx.Graph.__init__](torch-fx-Graph-__init__.md) | 是 | - |
| [torch.fx.Graph.call_function](torch-fx-Graph-call_function.md) | 是 | - |
| [torch.fx.Graph.call_method](torch-fx-Graph-call_method.md) | 是 | - |
| [torch.fx.Graph.call_module](torch-fx-Graph-call_module.md) | 是 | - |
| [torch.fx.Graph.create_node](torch-fx-Graph-create_node.md) | 是 | - |
| [torch.fx.Graph.eliminate_dead_code](torch-fx-Graph-eliminate_dead_code.md) | 是 | - |
| [torch.fx.Graph.erase_node](torch-fx-Graph-erase_node.md) | 是 | - |
| [torch.fx.Graph.get_attr](torch-fx-Graph-get_attr.md) | 是 | - |
| [torch.fx.Graph.graph_copy](torch-fx-Graph-graph_copy.md) | 是 | - |
| [torch.fx.Graph.inserting_after](torch-fx-Graph-inserting_after.md) | 是 | - |
| [torch.fx.Graph.inserting_before](torch-fx-Graph-inserting_before.md) | 是 | - |
| [torch.fx.Graph.lint](torch-fx-Graph-lint.md) | 是 | 支持fp32 |
| [torch.fx.Graph.node_copy](torch-fx-Graph-node_copy.md) | 是 | 支持fp32 |
| [torch.fx.Graph.nodes](torch-fx-Graph-nodes.md) | 否 | - |
| [torch.fx.Graph.on_generate_code](torch-fx-Graph-on_generate_code.md) | 是 | 支持fp32 |
| [torch.fx.Graph.output](torch-fx-Graph-output.md) | 是 | - |
| [torch.fx.Graph.output_node](torch-fx-Graph-output_node.md) | 是 | - |
| [torch.fx.Graph.placeholder](torch-fx-Graph-placeholder.md) | 是 | - |
| [torch.fx.Graph.print_tabular](torch-fx-Graph-print_tabular.md) | 是 | 支持fp32 |
| [torch.fx.Graph.process_inputs](torch-fx-Graph-process_inputs.md) | 是 | - |
| [torch.fx.Graph.process_outputs](torch-fx-Graph-process_outputs.md) | 是 | - |
| [torch.fx.Graph.python_code](torch-fx-Graph-python_code.md) | 是 | 支持fp32 |
| [torch.fx.Graph.set_codegen](torch-fx-Graph-set_codegen.md) | 是 | - |

## GraphModule

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.fx.GraphModule](torch-fx-GraphModule.md) | 是 | 支持fp32 |
| [torch.fx.GraphModule.__init__](torch-fx-GraphModule-__init__.md) | 是 | 支持fp32 |
| [torch.fx.GraphModule.add_submodule](torch-fx-GraphModule-add_submodule.md) | 是 | 支持fp32 |
| [torch.fx.GraphModule.code](torch-fx-GraphModule-code.md) | 否 | - |
| [torch.fx.GraphModule.delete_all_unused_submodules](torch-fx-GraphModule-delete_all_unused_submodules.md) | 是 | 支持fp32 |
| [torch.fx.GraphModule.delete_submodule](torch-fx-GraphModule-delete_submodule.md) | 是 | 支持fp32 |
| [torch.fx.GraphModule.graph](torch-fx-GraphModule-graph.md) | 否 | - |
| [torch.fx.GraphModule.print_readable](torch-fx-GraphModule-print_readable.md) | 是 | - |
| [torch.fx.GraphModule.recompile](torch-fx-GraphModule-recompile.md) | 是 | - |
| [torch.fx.GraphModule.to_folder](torch-fx-GraphModule-to_folder.md) | 是 | 支持fp32 |

## Node

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.fx.Node](torch-fx-Node.md) | 是 | 支持fp32 |
| [torch.fx.Node.all_input_nodes](torch-fx-Node-all_input_nodes.md) | 否 | - |
| [torch.fx.Node.append](torch-fx-Node-append.md) | 是 | 支持fp32 |
| [torch.fx.Node.args](torch-fx-Node-args.md) | 否 | - |
| [torch.fx.Node.format_node](torch-fx-Node-format_node.md) | 是 | 支持fp32 |
| [torch.fx.Node.is_impure](torch-fx-Node-is_impure.md) | 是 | 支持fp32 |
| [torch.fx.Node.kwargs](torch-fx-Node-kwargs.md) | 否 | - |
| [torch.fx.Node.next](torch-fx-Node-next.md) | 否 | - |
| [torch.fx.Node.normalized_arguments](torch-fx-Node-normalized_arguments.md) | 是 | - |
| [torch.fx.Node.prepend](torch-fx-Node-prepend.md) | 是 | - |
| [torch.fx.Node.prev](torch-fx-Node-prev.md) | 否 | - |
| [torch.fx.Node.replace_all_uses_with](torch-fx-Node-replace_all_uses_with.md) | 是 | - |
| [torch.fx.Node.replace_input_with](torch-fx-Node-replace_input_with.md) | 是 | 支持fp32 |
| [torch.fx.Node.stack_trace](torch-fx-Node-stack_trace.md) | 是 | - |
| [torch.fx.Node.update_arg](torch-fx-Node-update_arg.md) | 是 | 支持fp32 |
| [torch.fx.Node.update_kwarg](torch-fx-Node-update_kwarg.md) | 是 | 支持fp32 |

## Interpreter

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.fx.Interpreter](torch-fx-Interpreter.md) | 是 | - |
| [torch.fx.Interpreter.call_function](torch-fx-Interpreter-call_function.md) | 是 | 支持fp32 |
| [torch.fx.Interpreter.call_method](torch-fx-Interpreter-call_method.md) | 是 | 支持fp32 |
| [torch.fx.Interpreter.call_module](torch-fx-Interpreter-call_module.md) | 是 | 支持fp32 |
| [torch.fx.Interpreter.fetch_args_kwargs_from_env](torch-fx-Interpreter-fetch_args_kwargs_from_env.md) | 是 | 支持fp32 |
| [torch.fx.Interpreter.fetch_attr](torch-fx-Interpreter-fetch_attr.md) | 是 | 支持fp32 |
| [torch.fx.Interpreter.get_attr](torch-fx-Interpreter-get_attr.md) | 是 | 支持fp32 |
| [torch.fx.Interpreter.map_nodes_to_values](torch-fx-Interpreter-map_nodes_to_values.md) | 是 | 支持fp32 |
| [torch.fx.Interpreter.output](torch-fx-Interpreter-output.md) | 是 | 支持fp32 |
| [torch.fx.Interpreter.placeholder](torch-fx-Interpreter-placeholder.md) | 是 | 支持fp32 |
| [torch.fx.Interpreter.run](torch-fx-Interpreter-run.md) | 是 | - |
| [torch.fx.Interpreter.run_node](torch-fx-Interpreter-run_node.md) | 是 | 支持fp32 |

## Proxy

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.fx.Proxy](torch-fx-Proxy.md) | 是 | - |

## Tracer

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.fx.Tracer](torch-fx-Tracer.md) | 是 | - |
| [torch.fx.Tracer.call_module](torch-fx-Tracer-call_module.md) | 是 | 支持fp32 |
| [torch.fx.Tracer.create_arg](torch-fx-Tracer-create_arg.md) | 是 | - |
| [torch.fx.Tracer.create_args_for_root](torch-fx-Tracer-create_args_for_root.md) | 是 | 支持fp32 |
| [torch.fx.Tracer.create_node](torch-fx-Tracer-create_node.md) | 是 | - |
| [torch.fx.Tracer.create_proxy](torch-fx-Tracer-create_proxy.md) | 是 | 支持fp32 |
| [torch.fx.Tracer.getattr](torch-fx-Tracer-getattr.md) | 是 | - |
| [torch.fx.Tracer.is_leaf_module](torch-fx-Tracer-is_leaf_module.md) | 是 | - |
| [torch.fx.Tracer.iter](torch-fx-Tracer-iter.md) | 是 | 支持fp32 |
| [torch.fx.Tracer.keys](torch-fx-Tracer-keys.md) | 是 | 支持fp32 |
| [torch.fx.Tracer.path_of_module](torch-fx-Tracer-path_of_module.md) | 是 | - |
| [torch.fx.Tracer.proxy](torch-fx-Tracer-proxy.md) | 是 | 支持fp32 |
| [torch.fx.Tracer.to_bool](torch-fx-Tracer-to_bool.md) | 是 | 支持fp32 |
| [torch.fx.Tracer.trace](torch-fx-Tracer-trace.md) | 是 | - |

## Transformer

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.fx.Transformer](torch-fx-Transformer.md) | 是 | - |
| [torch.fx.Transformer.call_function](torch-fx-Transformer-call_function.md) | 是 | 支持fp32 |
| [torch.fx.Transformer.call_module](torch-fx-Transformer-call_module.md) | 是 | 支持fp32 |
| [torch.fx.Transformer.get_attr](torch-fx-Transformer-get_attr.md) | 是 | 支持fp32 |
| [torch.fx.Transformer.placeholder](torch-fx-Transformer-placeholder.md) | 是 | 支持fp32 |
| [torch.fx.Transformer.transform](torch-fx-Transformer-transform.md) | 是 | - |

## Pattern Matching

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.fx.replace_pattern](torch-fx-replace_pattern.md) | 是 | - |

## 其他

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.fx.proxy.ParameterProxy](torch-fx-proxy-ParameterProxy.md) | 是 | - |
| [torch.fx.passes.regional_inductor.regional_inductor](torch-fx-passes-regional_inductor-regional_inductor.md) | 是 | - |
| [torch.fx.experimental.symbolic_shapes.compute_unbacked_bindings](torch-fx-experimental-symbolic_shapes-compute_unbacked_bindings.md) | 是 | - |
| [torch.fx.experimental.symbolic_shapes.constrain_range](torch-fx-experimental-symbolic_shapes-constrain_range.md) | 是 | 需通过torch.compile获取SymInt |
| [torch.fx.experimental.symbolic_shapes.constrain_unify](torch-fx-experimental-symbolic_shapes-constrain_unify.md) | 是 | 需通过torch.compile获取SymInt |
| [torch.fx.experimental.symbolic_shapes.ConvertIntKey](torch-fx-experimental-symbolic_shapes-ConvertIntKey.md) | 是 | - |
| [torch.fx.experimental.symbolic_shapes.ConvertIntKey.get](torch-fx-experimental-symbolic_shapes-ConvertIntKey-get.md) | 是 | - |
