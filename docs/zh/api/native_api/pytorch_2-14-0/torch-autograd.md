# torch.autograd

> [!NOTE]
>
> - 若API标注有“限制与说明”，表示该API在昇腾NPU上的支持度和原生版本存在差异，请务必查阅具体说明，以确保适配昇腾NPU平台。
> - 部分API虽在[PyTorch社区文档](https://pytorch.org/docs/2.14/)中存在，但未收录于本支持清单。此类API尚未验证，请谨慎使用。我们将持续进行验证工作，并在验证完成后更新文档。
> - 产品支持范围说明：文档中仅提供已验证的产品信息，未经过验证产品暂不纳入。
> - 目录下罗列的模块和原生文档一致，对于模块的相关说明请查看原生文档[LINK](https://pytorch.org/docs/2.14/autograd.html)。

<div style="border:1px solid #d1d5da;margin:10px 0;padding:16px 20px;background-color:#f3f4f5;border-radius:.25rem">
<div style="margin: 8px 0"><font size="5"><b>目录</b></font></div>

- [Forward-mode Automatic Differentiation](#forward-mode-automatic-differentiation)
- [Functional higher level API](#functional-higher-level-api)
- [Function](#function)
- [Context method mixins](#context-method-mixins)
- [Custom Function utilities](#custom-function-utilities)
- [Numerical gradient checking](#numerical-gradient-checking)
- [Profiler](#profiler)
- [Debugging and anomaly detection](#debugging-and-anomaly-detection)
- [Autograd graph](#autograd-graph)

</div>

<div style="display:none;">

## &#8203;torch.autograd

</div>

### torch.autograd.backward

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.backward](https://pytorch.org/docs/2.14/generated/torch.autograd.backward.html)

**产品支持情况**：

<!-- npu="910b" id1 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id1 -->
<!-- npu="A3" id2 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id2 -->
<!-- npu="950" id3 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id3 -->

**限制与说明**：

- `tensors`仅支持bf16，fp16，fp32，fp64
- 不支持稀疏张量

</div>

### torch.autograd.grad

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.grad](https://pytorch.org/docs/2.14/generated/torch.autograd.grad.html)

**产品支持情况**：

<!-- npu="910b" id4 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id4 -->
<!-- npu="A3" id5 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id5 -->
<!-- npu="950" id6 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id6 -->

</div>

## Forward-mode Automatic Differentiation

### torch.autograd.forward_ad.dual_level

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.forward_ad.dual_level](https://pytorch.org/docs/2.14/generated/torch.autograd.forward_ad.dual_level.html)

**产品支持情况**：

<!-- npu="910b" id7 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id7 -->
<!-- npu="A3" id8 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id8 -->
<!-- npu="950" id9 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id9 -->

</div>

### torch.autograd.forward_ad.make_dual

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.forward_ad.make_dual](https://pytorch.org/docs/2.14/generated/torch.autograd.forward_ad.make_dual.html)

**产品支持情况**：

<!-- npu="910b" id10 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id10 -->
<!-- npu="A3" id11 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id11 -->
<!-- npu="950" id12 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id12 -->

**限制与说明**： `tensor`仅支持fp32

</div>

### torch.autograd.forward_ad.unpack_dual

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.forward_ad.unpack_dual](https://pytorch.org/docs/2.14/generated/torch.autograd.forward_ad.unpack_dual.html)

**产品支持情况**：

<!-- npu="910b" id13 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id13 -->
<!-- npu="A3" id14 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id14 -->
<!-- npu="950" id15 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id15 -->

**限制与说明**： `tensor`仅支持fp32

</div>

## Functional higher level API

### <code><i>class</i></code> torch.autograd.function.FunctionCtx

<div style="margin-left: 2em">

> <font size="3">mark_dirty()</font>

<div style="margin-left: 2em">

**原生文档**：[FunctionCtx.mark_dirty](https://pytorch.org/docs/2.14/generated/torch.autograd.function.FunctionCtx.mark_dirty.html)

**产品支持情况**：

<!-- npu="910b" id16 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id16 -->
<!-- npu="A3" id17 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id17 -->
<!-- npu="950" id18 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id18 -->

</div>

> <font size="3">mark_non_differentiable()</font>

<div style="margin-left: 2em">

**原生文档**：[FunctionCtx.mark_non_differentiable](https://pytorch.org/docs/2.14/generated/torch.autograd.function.FunctionCtx.mark_non_differentiable.html)

**产品支持情况**：

<!-- npu="910b" id19 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id19 -->
<!-- npu="A3" id20 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id20 -->
<!-- npu="950" id21 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id21 -->

</div>

> <font size="3">save_for_backward()</font>

<div style="margin-left: 2em">

**原生文档**：[FunctionCtx.save_for_backward](https://pytorch.org/docs/2.14/generated/torch.autograd.function.FunctionCtx.save_for_backward.html)

**产品支持情况**：

<!-- npu="910b" id22 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id22 -->
<!-- npu="A3" id23 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id23 -->
<!-- npu="950" id24 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id24 -->

</div>

> <font size="3">set_materialize_grads()</font>

<div style="margin-left: 2em">

**原生文档**：[FunctionCtx.set_materialize_grads](https://pytorch.org/docs/2.14/generated/torch.autograd.function.FunctionCtx.set_materialize_grads.html)

**产品支持情况**：

<!-- npu="910b" id25 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id25 -->
<!-- npu="A3" id26 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id26 -->
<!-- npu="950" id27 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id27 -->

</div>

</div>

### <code><i>class</i></code> torch.autograd.graph.Node

<div style="margin-left: 2em">

> <font size="3">name()</font>

<div style="margin-left: 2em">

**原生文档**：[Node.name](https://pytorch.org/docs/2.14/generated/torch.autograd.graph.Node.name.html)

**产品支持情况**：

<!-- npu="910b" id28 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id28 -->
<!-- npu="A3" id29 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id29 -->
<!-- npu="950" id30 -->
- <term>Ascend 950DT系列产品</term>：不支持
<!-- end id30 -->

</div>

> <font size="3">metadata()</font>

<div style="margin-left: 2em">

**原生文档**：[Node.metadata](https://pytorch.org/docs/2.14/generated/torch.autograd.graph.Node.metadata.html)

**产品支持情况**：

<!-- npu="910b" id31 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id31 -->
<!-- npu="A3" id32 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id32 -->
<!-- npu="950" id33 -->
- <term>Ascend 950DT系列产品</term>：不支持
<!-- end id33 -->

</div>

> <font size="3">next_functions()</font>

<div style="margin-left: 2em">

**原生文档**：[Node.next_functions](https://pytorch.org/docs/2.14/generated/torch.autograd.graph.Node.next_functions.html)

**产品支持情况**：

<!-- npu="910b" id34 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id34 -->
<!-- npu="A3" id35 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id35 -->
<!-- npu="950" id36 -->
- <term>Ascend 950DT系列产品</term>：不支持
<!-- end id36 -->

</div>

> <font size="3">register_hook()</font>

<div style="margin-left: 2em">

**原生文档**：[Node.register_hook](https://pytorch.org/docs/2.14/generated/torch.autograd.graph.Node.register_hook.html)

**产品支持情况**：

<!-- npu="910b" id37 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id37 -->
<!-- npu="A3" id38 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id38 -->
<!-- npu="950" id39 -->
- <term>Ascend 950DT系列产品</term>：不支持
<!-- end id39 -->

</div>

> <font size="3">register_prehook()</font>

<div style="margin-left: 2em">

**原生文档**：[Node.register_prehook](https://pytorch.org/docs/2.14/generated/torch.autograd.graph.Node.register_prehook.html)

**产品支持情况**：

<!-- npu="910b" id40 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id40 -->
<!-- npu="A3" id41 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id41 -->
<!-- npu="950" id42 -->
- <term>Ascend 950DT系列产品</term>：不支持
<!-- end id42 -->

</div>

</div>

### profile.export_chrome_trace

<div style="margin-left: 2em">

**原生文档**：[profile.export_chrome_trace](https://pytorch.org/docs/2.14/generated/torch.autograd.profiler.profile.export_chrome_trace.html)

**产品支持情况**：

<!-- npu="910b" id43 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id43 -->
<!-- npu="A3" id44 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id44 -->
<!-- npu="950" id45 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id45 -->

</div>

### profile.key_averages

<div style="margin-left: 2em">

**原生文档**：[profile.key_averages](https://pytorch.org/docs/2.14/generated/torch.autograd.profiler.profile.key_averages.html)

**产品支持情况**：

<!-- npu="910b" id46 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id46 -->
<!-- npu="A3" id47 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id47 -->
<!-- npu="950" id48 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id48 -->

</div>

### profile.self_cpu_time_total

<div style="margin-left: 2em">

**原生文档**：[profile.self_cpu_time_total](https://pytorch.org/docs/2.14/generated/torch.autograd.profiler.profile.self_cpu_time_total.html)

**产品支持情况**：

<!-- npu="910b" id49 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id49 -->
<!-- npu="A3" id50 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id50 -->
<!-- npu="950" id51 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id51 -->

</div>

### profile.total_average

<div style="margin-left: 2em">

**原生文档**：[profile.total_average](https://pytorch.org/docs/2.14/generated/torch.autograd.profiler.profile.total_average.html)

**产品支持情况**：

<!-- npu="910b" id52 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id52 -->
<!-- npu="A3" id53 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id53 -->
<!-- npu="950" id54 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id54 -->

</div>

### torch.autograd.forward_ad.enter_dual_level

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.forward_ad.enter_dual_level](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.forward_ad.enter_dual_level.html#torch.autograd.forward_ad.enter_dual_level)

**产品支持情况**：

<!-- npu="910b" id205 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id205 -->
<!-- npu="A3" id206 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id206 -->
<!-- npu="950" id207 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id207 -->

</div>

### torch.autograd.forward_ad.exit_dual_level

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.forward_ad.exit_dual_level](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.forward_ad.exit_dual_level.html#torch.autograd.forward_ad.exit_dual_level)

**产品支持情况**：

<!-- npu="910b" id208 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id208 -->
<!-- npu="A3" id209 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id209 -->
<!-- npu="950" id210 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id210 -->

</div>

### <code><i>class</i></code> torch.autograd.forward_ad.UnpackedDualTensor

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.forward_ad.UnpackedDualTensor](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.forward_ad.UnpackedDualTensor.html#torch.autograd.forward_ad.UnpackedDualTensor)

**产品支持情况**：

<!-- npu="910b" id211 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id211 -->
<!-- npu="A3" id212 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id212 -->
<!-- npu="950" id213 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id213 -->

> <font size="3">count()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.forward_ad.UnpackedDualTensor.count](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.forward_ad.UnpackedDualTensor.html#torch.autograd.forward_ad.UnpackedDualTensor.count)

**产品支持情况**：

<!-- npu="910b" id214 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id214 -->
<!-- npu="A3" id215 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id215 -->
<!-- npu="950" id216 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id216 -->

</div>

> <font size="3">index()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.forward_ad.UnpackedDualTensor.index](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.forward_ad.UnpackedDualTensor.html#torch.autograd.forward_ad.UnpackedDualTensor.index)

**产品支持情况**：

<!-- npu="910b" id217 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id217 -->
<!-- npu="A3" id218 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id218 -->
<!-- npu="950" id219 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id219 -->

</div>

> <font size="3">primal</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.forward_ad.UnpackedDualTensor.primal](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.forward_ad.UnpackedDualTensor.html#torch.autograd.forward_ad.UnpackedDualTensor.primal)

**产品支持情况**：

<!-- npu="910b" id220 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id220 -->
<!-- npu="A3" id221 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id221 -->
<!-- npu="950" id222 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id222 -->

</div>

> <font size="3">tangent</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.forward_ad.UnpackedDualTensor.tangent](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.forward_ad.UnpackedDualTensor.html#torch.autograd.forward_ad.UnpackedDualTensor.tangent)

**产品支持情况**：

<!-- npu="910b" id223 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id223 -->
<!-- npu="A3" id224 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id224 -->
<!-- npu="950" id225 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id225 -->

</div>

</div>

### torch.autograd.functional.jacobian

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.functional.jacobian](https://pytorch.org/docs/2.14/generated/torch.autograd.functional.jacobian.html)

**产品支持情况**：

<!-- npu="910b" id55 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id55 -->
<!-- npu="A3" id56 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id56 -->
<!-- npu="950" id57 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id57 -->

**限制与说明**： `inputs`仅支持fp32

</div>

### torch.autograd.functional.hessian

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.functional.hessian](https://pytorch.org/docs/2.14/generated/torch.autograd.functional.hessian.html)

**产品支持情况**：

<!-- npu="910b" id58 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id58 -->
<!-- npu="A3" id59 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id59 -->
<!-- npu="950" id60 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id60 -->

**限制与说明**： `inputs`仅支持fp32

</div>

### torch.autograd.functional.vjp

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.functional.vjp](https://pytorch.org/docs/2.14/generated/torch.autograd.functional.vjp.html)

**产品支持情况**：

<!-- npu="910b" id61 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id61 -->
<!-- npu="A3" id62 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id62 -->
<!-- npu="950" id63 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id63 -->

**限制与说明**： `inputs`仅支持fp32

</div>

### torch.autograd.functional.jvp

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.functional.jvp](https://pytorch.org/docs/2.14/generated/torch.autograd.functional.jvp.html)

**产品支持情况**：

<!-- npu="910b" id64 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id64 -->
<!-- npu="A3" id65 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id65 -->
<!-- npu="950" id66 -->
- <term>Ascend 950DT系列产品</term>：不支持
<!-- end id66 -->

**限制与说明**： `inputs`仅支持fp32

</div>

### torch.autograd.functional.vhp

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.functional.vhp](https://pytorch.org/docs/2.14/generated/torch.autograd.functional.vhp.html)

**产品支持情况**：

<!-- npu="910b" id67 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id67 -->
<!-- npu="A3" id68 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id68 -->
<!-- npu="950" id69 -->
- <term>Ascend 950DT系列产品</term>：不支持
<!-- end id69 -->

**限制与说明**： `inputs`仅支持fp32

</div>

### torch.autograd.functional.hvp

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.functional.hvp](https://pytorch.org/docs/2.14/generated/torch.autograd.functional.hvp.html)

**产品支持情况**：

<!-- npu="910b" id70 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id70 -->
<!-- npu="A3" id71 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id71 -->
<!-- npu="950" id72 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id72 -->

**限制与说明**： `inputs`仅支持fp32

</div>

## Function

### <code><i>class</i></code> torch.autograd.Function

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.Function](https://pytorch.org/docs/2.14/autograd.html#torch.autograd.Function)

**产品支持情况**：

<!-- npu="910b" id73 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id73 -->
<!-- npu="A3" id74 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id74 -->
<!-- npu="950" id75 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id75 -->

> <font size="3">forward()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.Function.forward](https://pytorch.org/docs/2.14/generated/torch.autograd.Function.forward.html)

**产品支持情况**：

<!-- npu="910b" id76 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id76 -->
<!-- npu="A3" id77 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id77 -->
<!-- npu="950" id78 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id78 -->

</div>

> <font size="3">backward()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.Function.backward](https://pytorch.org/docs/2.14/generated/torch.autograd.Function.backward.html)

**产品支持情况**：

<!-- npu="910b" id79 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id79 -->
<!-- npu="A3" id80 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id80 -->
<!-- npu="950" id81 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id81 -->

</div>

> <font size="3">jvp()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.Function.jvp](https://pytorch.org/docs/2.14/generated/torch.autograd.Function.jvp.html)

**产品支持情况**：

<!-- npu="910b" id82 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id82 -->
<!-- npu="A3" id83 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id83 -->
<!-- npu="950" id84 -->
- <term>Ascend 950DT系列产品</term>：不支持
<!-- end id84 -->

</div>

> <font size="3">vmap()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.Function.vmap](https://pytorch.org/docs/2.14/generated/torch.autograd.Function.vmap.html)

**产品支持情况**：

<!-- npu="910b" id85 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id85 -->
<!-- npu="A3" id86 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id86 -->
<!-- npu="950" id87 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id87 -->

</div>

</div>

### torch.autograd.gradcheck

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.gradcheck](https://docs.pytorch.org/docs/2.14/autograd.html#module-torch.autograd.gradcheck)

**产品支持情况**：

<!-- npu="910b" id328 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id328 -->
<!-- npu="A3" id329 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id329 -->
<!-- npu="950" id330 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id330 -->

</div>

## Context method mixins

### <code><i>class</i></code> torch.autograd.function.FunctionCtx

<div style="margin-left: 2em">

> <font size="3">mark_dirty()</font>

<div style="margin-left: 2em">

**原生文档**：[FunctionCtx.mark_dirty](https://pytorch.org/docs/2.14/generated/torch.autograd.function.FunctionCtx.mark_dirty.html)

**产品支持情况**：

<!-- npu="910b" id88 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id88 -->
<!-- npu="A3" id89 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id89 -->
<!-- npu="950" id90 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id90 -->

</div>

> <font size="3">mark_non_differentiable()</font>

<div style="margin-left: 2em">

**原生文档**：[FunctionCtx.mark_non_differentiable](https://pytorch.org/docs/2.14/generated/torch.autograd.function.FunctionCtx.mark_non_differentiable.html)

**产品支持情况**：

<!-- npu="910b" id91 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id91 -->
<!-- npu="A3" id92 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id92 -->
<!-- npu="950" id93 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id93 -->

</div>

> <font size="3">save_for_backward()</font>

<div style="margin-left: 2em">

**原生文档**：[FunctionCtx.save_for_backward](https://pytorch.org/docs/2.14/generated/torch.autograd.function.FunctionCtx.save_for_backward.html)

**产品支持情况**：

<!-- npu="910b" id94 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id94 -->
<!-- npu="A3" id95 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id95 -->
<!-- npu="950" id96 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id96 -->

</div>

> <font size="3">set_materialize_grads()</font>

<div style="margin-left: 2em">

**原生文档**：[FunctionCtx.set_materialize_grads](https://pytorch.org/docs/2.14/generated/torch.autograd.function.FunctionCtx.set_materialize_grads.html)

**产品支持情况**：

<!-- npu="910b" id97 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id97 -->
<!-- npu="A3" id98 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id98 -->
<!-- npu="950" id99 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id99 -->

</div>

</div>

## Custom Function utilities

### torch.autograd.function.once_differentiable

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.function.once_differentiable](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.function.once_differentiable.html#torch.autograd.function.once_differentiable)

**产品支持情况**：

<!-- npu="910b" id226 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id226 -->
<!-- npu="A3" id227 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id227 -->
<!-- npu="950" id228 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id228 -->

</div>

### <code><i>class</i></code> torch.autograd.function.BackwardCFunction

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.function.BackwardCFunction](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.function.BackwardCFunction.html#torch.autograd.function.BackwardCFunction)

**产品支持情况**：

<!-- npu="910b" id229 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id229 -->
<!-- npu="A3" id230 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id230 -->
<!-- npu="950" id231 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id231 -->

> <font size="3">apply()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.function.BackwardCFunction.apply](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.function.BackwardCFunction.html#torch.autograd.function.BackwardCFunction.apply)

**产品支持情况**：

<!-- npu="910b" id232 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id232 -->
<!-- npu="A3" id233 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id233 -->
<!-- npu="950" id234 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id234 -->

</div>

> <font size="3">apply_jvp()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.function.BackwardCFunction.apply_jvp](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.function.BackwardCFunction.html#torch.autograd.function.BackwardCFunction.apply_jvp)

**产品支持情况**：

<!-- npu="910b" id235 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id235 -->
<!-- npu="A3" id236 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id236 -->
<!-- npu="950" id237 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id237 -->

</div>

> <font size="3">mark_dirty()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.function.BackwardCFunction.mark_dirty](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.function.BackwardCFunction.html#torch.autograd.function.BackwardCFunction.mark_dirty)

**产品支持情况**：

<!-- npu="910b" id238 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id238 -->
<!-- npu="A3" id239 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id239 -->
<!-- npu="950" id240 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id240 -->

</div>

> <font size="3">mark_non_differentiable()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.function.BackwardCFunction.mark_non_differentiable](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.function.BackwardCFunction.html#torch.autograd.function.BackwardCFunction.mark_non_differentiable)

**产品支持情况**：

<!-- npu="910b" id241 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id241 -->
<!-- npu="A3" id242 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id242 -->
<!-- npu="950" id243 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id243 -->

</div>

> <font size="3">save_for_backward()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.function.BackwardCFunction.save_for_backward](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.function.BackwardCFunction.html#torch.autograd.function.BackwardCFunction.save_for_backward)

**产品支持情况**：

<!-- npu="910b" id244 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id244 -->
<!-- npu="A3" id245 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id245 -->
<!-- npu="950" id246 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id246 -->

</div>

> <font size="3">save_for_forward()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.function.BackwardCFunction.save_for_forward](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.function.BackwardCFunction.html#torch.autograd.function.BackwardCFunction.save_for_forward)

**产品支持情况**：

<!-- npu="910b" id247 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id247 -->
<!-- npu="A3" id248 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id248 -->
<!-- npu="950" id249 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id249 -->

</div>

> <font size="3">set_materialize_grads()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.function.BackwardCFunction.set_materialize_grads](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.function.BackwardCFunction.html#torch.autograd.function.BackwardCFunction.set_materialize_grads)

**产品支持情况**：

<!-- npu="910b" id250 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id250 -->
<!-- npu="A3" id251 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id251 -->
<!-- npu="950" id252 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id252 -->

</div>

</div>

### <code><i>class</i></code> torch.autograd.function.InplaceFunction

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.function.InplaceFunction](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.function.InplaceFunction.html#torch.autograd.function.InplaceFunction)

**产品支持情况**：

<!-- npu="910b" id253 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id253 -->
<!-- npu="A3" id254 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id254 -->
<!-- npu="950" id255 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id255 -->

> <font size="3">backward()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.function.InplaceFunction.backward](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.function.InplaceFunction.html#torch.autograd.function.InplaceFunction.backward)

**产品支持情况**：

<!-- npu="910b" id256 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id256 -->
<!-- npu="A3" id257 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id257 -->
<!-- npu="950" id258 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id258 -->

</div>

> <font size="3">forward()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.function.InplaceFunction.forward](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.function.InplaceFunction.html#torch.autograd.function.InplaceFunction.forward)

**产品支持情况**：

<!-- npu="910b" id259 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id259 -->
<!-- npu="A3" id260 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id260 -->
<!-- npu="950" id261 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id261 -->

</div>

> <font size="3">jvp()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.function.InplaceFunction.jvp](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.function.InplaceFunction.html#torch.autograd.function.InplaceFunction.jvp)

**产品支持情况**：

<!-- npu="910b" id262 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id262 -->
<!-- npu="A3" id263 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id263 -->
<!-- npu="950" id264 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id264 -->

</div>

> <font size="3">mark_dirty()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.function.InplaceFunction.mark_dirty](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.function.InplaceFunction.html#torch.autograd.function.InplaceFunction.mark_dirty)

**产品支持情况**：

<!-- npu="910b" id265 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id265 -->
<!-- npu="A3" id266 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id266 -->
<!-- npu="950" id267 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id267 -->

</div>

> <font size="3">mark_non_differentiable()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.function.InplaceFunction.mark_non_differentiable](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.function.InplaceFunction.html#torch.autograd.function.InplaceFunction.mark_non_differentiable)

**产品支持情况**：

<!-- npu="910b" id268 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id268 -->
<!-- npu="A3" id269 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id269 -->
<!-- npu="950" id270 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id270 -->

</div>

> <font size="3">save_for_backward()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.function.InplaceFunction.save_for_backward](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.function.InplaceFunction.html#torch.autograd.function.InplaceFunction.save_for_backward)

**产品支持情况**：

<!-- npu="910b" id271 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id271 -->
<!-- npu="A3" id272 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id272 -->
<!-- npu="950" id273 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id273 -->

</div>

> <font size="3">save_for_forward()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.function.InplaceFunction.save_for_forward](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.function.InplaceFunction.html#torch.autograd.function.InplaceFunction.save_for_forward)

**产品支持情况**：

<!-- npu="910b" id274 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id274 -->
<!-- npu="A3" id275 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id275 -->
<!-- npu="950" id276 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id276 -->

</div>

> <font size="3">set_materialize_grads()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.function.InplaceFunction.set_materialize_grads](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.function.InplaceFunction.html#torch.autograd.function.InplaceFunction.set_materialize_grads)

**产品支持情况**：

<!-- npu="910b" id277 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id277 -->
<!-- npu="A3" id278 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id278 -->
<!-- npu="950" id279 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id279 -->

</div>

> <font size="3">setup_context()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.function.InplaceFunction.setup_context](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.function.InplaceFunction.html#torch.autograd.function.InplaceFunction.setup_context)

**产品支持情况**：

<!-- npu="910b" id280 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id280 -->
<!-- npu="A3" id281 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id281 -->
<!-- npu="950" id282 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id282 -->

</div>

> <font size="3">vjp()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.function.InplaceFunction.vjp](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.function.InplaceFunction.html#torch.autograd.function.InplaceFunction.vjp)

**产品支持情况**：

<!-- npu="910b" id283 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id283 -->
<!-- npu="A3" id284 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id284 -->
<!-- npu="950" id285 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id285 -->

</div>

> <font size="3">vmap()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.function.InplaceFunction.vmap](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.function.InplaceFunction.html#torch.autograd.function.InplaceFunction.vmap)

**产品支持情况**：

<!-- npu="910b" id286 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id286 -->
<!-- npu="A3" id287 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id287 -->
<!-- npu="950" id288 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id288 -->

</div>

</div>

## Numerical gradient checking

### torch.autograd.gradcheck.gradcheck

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.gradcheck.gradcheck](https://pytorch.org/docs/2.14/generated/torch.autograd.gradcheck.gradcheck.html)

**产品支持情况**：

<!-- npu="910b" id100 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id100 -->
<!-- npu="A3" id101 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id101 -->
<!-- npu="950" id102 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id102 -->

</div>

### torch.autograd.gradcheck.gradgradcheck

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.gradcheck.gradgradcheck](https://pytorch.org/docs/2.14/generated/torch.autograd.gradcheck.gradgradcheck.html)

**产品支持情况**：

<!-- npu="910b" id103 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id103 -->
<!-- npu="A3" id104 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id104 -->
<!-- npu="950" id105 -->
- <term>Ascend 950DT系列产品</term>：不支持
<!-- end id105 -->

</div>

### <code><i>class</i></code> torch.autograd.function.NestedIOFunction

<div style="margin-left: 2em">

**原生文档**：[NestedIOFunction](https://pytorch.org/docs/2.14/generated/torch.autograd.function.NestedIOFunction.html)

**产品支持情况**：

<!-- npu="910b" id106 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id106 -->
<!-- npu="A3" id107 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id107 -->
<!-- npu="950" id108 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id108 -->

> <font size="3">backward()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.function.NestedIOFunction.backward](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.function.NestedIOFunction.html#torch.autograd.function.NestedIOFunction.backward)

**产品支持情况**：

<!-- npu="910b" id334 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id334 -->
<!-- npu="A3" id335 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id335 -->
<!-- npu="950" id336 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id336 -->

</div>

> <font size="3">backward_extended()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.function.NestedIOFunction.backward_extended](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.function.NestedIOFunction.html#torch.autograd.function.NestedIOFunction.backward_extended)

**产品支持情况**：

<!-- npu="910b" id337 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id337 -->
<!-- npu="A3" id338 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id338 -->
<!-- npu="950" id339 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id339 -->

</div>

> <font size="3">forward()</font>

<div style="margin-left: 2em">

**原生文档**：[NestedIOFunction.forward](https://pytorch.org/docs/2.14/generated/torch.autograd.function.NestedIOFunction.html#torch.autograd.function.NestedIOFunction.forward)

**产品支持情况**：

<!-- npu="910b" id109 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id109 -->
<!-- npu="A3" id110 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id110 -->
<!-- npu="950" id111 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id111 -->

</div>

> <font size="3">forward_extended()</font>

<div style="margin-left: 2em">

**原生文档**：[NestedIOFunction.forward_extended](https://pytorch.org/docs/2.14/generated/torch.autograd.function.NestedIOFunction.html#torch.autograd.function.NestedIOFunction.forward_extended)

**产品支持情况**：

<!-- npu="910b" id112 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id112 -->
<!-- npu="A3" id113 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id113 -->
<!-- npu="950" id114 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id114 -->

</div>

> <font size="3">jvp()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.function.NestedIOFunction.jvp](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.function.NestedIOFunction.html#torch.autograd.function.NestedIOFunction.jvp)

**产品支持情况**：

<!-- npu="910b" id340 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id340 -->
<!-- npu="A3" id341 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id341 -->
<!-- npu="950" id342 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id342 -->

</div>

> <font size="3">mark_dirty()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.function.NestedIOFunction.mark_dirty](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.function.NestedIOFunction.html#torch.autograd.function.NestedIOFunction.mark_dirty)

**产品支持情况**：

<!-- npu="910b" id343 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id343 -->
<!-- npu="A3" id344 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id344 -->
<!-- npu="950" id345 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id345 -->

</div>

> <font size="3">mark_non_differentiable()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.function.NestedIOFunction.mark_non_differentiable](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.function.NestedIOFunction.html#torch.autograd.function.NestedIOFunction.mark_non_differentiable)

**产品支持情况**：

<!-- npu="910b" id346 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id346 -->
<!-- npu="A3" id347 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id347 -->
<!-- npu="950" id348 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id348 -->

</div>

> <font size="3">save_for_backward()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.function.NestedIOFunction.save_for_backward](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.function.NestedIOFunction.html#torch.autograd.function.NestedIOFunction.save_for_backward)

**产品支持情况**：

<!-- npu="910b" id349 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id349 -->
<!-- npu="A3" id350 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id350 -->
<!-- npu="950" id351 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id351 -->

</div>

> <font size="3">save_for_forward()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.function.NestedIOFunction.save_for_forward](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.function.NestedIOFunction.html#torch.autograd.function.NestedIOFunction.save_for_forward)

**产品支持情况**：

<!-- npu="910b" id352 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id352 -->
<!-- npu="A3" id353 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id353 -->
<!-- npu="950" id354 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id354 -->

</div>

> <font size="3">saved_tensors</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.function.NestedIOFunction.saved_tensors](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.function.NestedIOFunction.html#torch.autograd.function.NestedIOFunction.saved_tensors)

**产品支持情况**：

<!-- npu="910b" id355 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id355 -->
<!-- npu="A3" id356 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id356 -->
<!-- npu="950" id357 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id357 -->

</div>

> <font size="3">set_materialize_grads()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.function.NestedIOFunction.set_materialize_grads](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.function.NestedIOFunction.html#torch.autograd.function.NestedIOFunction.set_materialize_grads)

**产品支持情况**：

<!-- npu="910b" id358 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id358 -->
<!-- npu="A3" id359 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id359 -->
<!-- npu="950" id360 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id360 -->

</div>

> <font size="3">setup_context()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.function.NestedIOFunction.setup_context](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.function.NestedIOFunction.html#torch.autograd.function.NestedIOFunction.setup_context)

**产品支持情况**：

<!-- npu="910b" id361 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id361 -->
<!-- npu="A3" id362 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id362 -->
<!-- npu="950" id363 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id363 -->

</div>

> <font size="3">vjp()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.function.NestedIOFunction.vjp](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.function.NestedIOFunction.html#torch.autograd.function.NestedIOFunction.vjp)

**产品支持情况**：

<!-- npu="910b" id364 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id364 -->
<!-- npu="A3" id365 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id365 -->
<!-- npu="950" id366 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id366 -->

</div>

> <font size="3">vmap()</font>

<div style="margin-left: 2em">

**原生文档**：[NestedIOFunction.vmap](https://pytorch.org/docs/2.14/generated/torch.autograd.function.NestedIOFunction.html#torch.autograd.function.NestedIOFunction.vmap)

**产品支持情况**：

<!-- npu="910b" id115 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id115 -->
<!-- npu="A3" id116 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id116 -->
<!-- npu="950" id117 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id117 -->

</div>

</div>

## Profiler

### torch.autograd.profiler.profile

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.profiler.profile](https://pytorch.org/docs/2.14/autograd.html#torch.autograd.profiler.profile)

**版本说明**：`use_cuda`参数已移除，请使用`use_device`；`with_modules`已废弃，动态图模块跟踪请使用`with_stack=True`。

**产品支持情况**：

<!-- npu="910b" id118 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id118 -->
<!-- npu="A3" id119 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id119 -->
<!-- npu="950" id120 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id120 -->

**限制与说明**： 采集NPU上的profiling数据时，“`use_device`”需设置为“npu”，例如：

```python
with torch.autograd.profiler.profile(use_device="npu") as prof:
    ...
```

### profile.export_chrome_trace

<div style="margin-left: 2em">

**原生文档**：[profile.export_chrome_trace](https://pytorch.org/docs/2.14/generated/torch.autograd.profiler.profile.export_chrome_trace.html)

**产品支持情况**：

<!-- npu="910b" id121 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id121 -->
<!-- npu="A3" id122 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id122 -->
<!-- npu="950" id123 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id123 -->

</div>

### profile.key_averages

<div style="margin-left: 2em">

**原生文档**：[profile.key_averages](https://pytorch.org/docs/2.14/generated/torch.autograd.profiler.profile.key_averages.html)

**产品支持情况**：

<!-- npu="910b" id124 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id124 -->
<!-- npu="A3" id125 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id125 -->
<!-- npu="950" id126 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id126 -->

</div>

### profile.self_cpu_time_total

<div style="margin-left: 2em">

**原生文档**：[profile.self_cpu_time_total](https://pytorch.org/docs/2.14/generated/torch.autograd.profiler.profile.self_cpu_time_total.html)

**产品支持情况**：

<!-- npu="910b" id127 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id127 -->
<!-- npu="A3" id128 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id128 -->
<!-- npu="950" id129 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id129 -->

</div>

### profile.total_average

<div style="margin-left: 2em">

**原生文档**：[profile.total_average](https://pytorch.org/docs/2.14/generated/torch.autograd.profiler.profile.total_average.html)

**产品支持情况**：

<!-- npu="910b" id130 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id130 -->
<!-- npu="A3" id131 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id131 -->
<!-- npu="950" id132 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id132 -->

</div>

</div>

### torch.autograd.profiler.emit_nvtx

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.profiler.emit_nvtx](https://pytorch.org/docs/2.14/autograd.html#torch.autograd.profiler.emit_nvtx)

**产品支持情况**：

<!-- npu="910b" id133 -->
- <term>Atlas A2训练系列产品</term>：不支持
<!-- end id133 -->
<!-- npu="A3" id134 -->
- <term>Atlas A3训练系列产品</term>：不支持
<!-- end id134 -->
<!-- npu="950" id135 -->
- <term>Ascend 950DT系列产品</term>：不支持
<!-- end id135 -->

</div>

### torch.autograd.profiler.emit_itt

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.profiler.emit_itt](https://pytorch.org/docs/2.14/autograd.html#torch.autograd.profiler.emit_itt)

**产品支持情况**：

<!-- npu="910b" id136 -->
- <term>Atlas A2训练系列产品</term>：不支持
<!-- end id136 -->
<!-- npu="A3" id137 -->
- <term>Atlas A3训练系列产品</term>：不支持
<!-- end id137 -->
<!-- npu="950" id138 -->
- <term>Ascend 950DT系列产品</term>：不支持
<!-- end id138 -->

</div>

### <code><i>class</i></code> torch.autograd.profiler.record_function

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.profiler.record_function](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.profiler.record_function.html#torch.autograd.profiler.record_function)

**产品支持情况**：

<!-- npu="910b" id196 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id196 -->
<!-- npu="A3" id197 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id197 -->
<!-- npu="950" id198 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id198 -->

</div>

### <code><i>class</i></code> torch.autograd.profiler_util.Interval

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.profiler_util.Interval](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.profiler_util.Interval.html#torch.autograd.profiler_util.Interval)

**产品支持情况**：

<!-- npu="910b" id295 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id295 -->
<!-- npu="A3" id296 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id296 -->
<!-- npu="950" id297 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id297 -->

> <font size="3">elapsed_us()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.profiler_util.Interval.elapsed_us](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.profiler_util.Interval.html#torch.autograd.profiler_util.Interval.elapsed_us)

**产品支持情况**：

<!-- npu="910b" id298 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id298 -->
<!-- npu="A3" id299 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id299 -->
<!-- npu="950" id300 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id300 -->

</div>

</div>

### <code><i>class</i></code> torch.autograd.profiler_util.Kernel

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.profiler_util.Kernel](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.profiler_util.Kernel.html#torch.autograd.profiler_util.Kernel)

**产品支持情况**：

<!-- npu="910b" id301 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id301 -->
<!-- npu="A3" id302 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id302 -->
<!-- npu="950" id303 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id303 -->

> <font size="3">count()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.profiler_util.Kernel.count](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.profiler_util.Kernel.html#torch.autograd.profiler_util.Kernel.count)

**产品支持情况**：

<!-- npu="910b" id304 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id304 -->
<!-- npu="A3" id305 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id305 -->
<!-- npu="950" id306 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id306 -->

</div>

> <font size="3">device</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.profiler_util.Kernel.device](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.profiler_util.Kernel.html#torch.autograd.profiler_util.Kernel.device)

**产品支持情况**：

<!-- npu="910b" id307 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id307 -->
<!-- npu="A3" id308 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id308 -->
<!-- npu="950" id309 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id309 -->

</div>

> <font size="3">duration</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.profiler_util.Kernel.duration](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.profiler_util.Kernel.html#torch.autograd.profiler_util.Kernel.duration)

**产品支持情况**：

<!-- npu="910b" id310 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id310 -->
<!-- npu="A3" id311 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id311 -->
<!-- npu="950" id312 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id312 -->

</div>

> <font size="3">index()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.profiler_util.Kernel.index](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.profiler_util.Kernel.html#torch.autograd.profiler_util.Kernel.index)

**产品支持情况**：

<!-- npu="910b" id313 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id313 -->
<!-- npu="A3" id314 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id314 -->
<!-- npu="950" id315 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id315 -->

</div>

> <font size="3">name</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.profiler_util.Kernel.name](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.profiler_util.Kernel.html#torch.autograd.profiler_util.Kernel.name)

**产品支持情况**：

<!-- npu="910b" id316 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id316 -->
<!-- npu="A3" id317 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id317 -->
<!-- npu="950" id318 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id318 -->

</div>

</div>

### <code><i>class</i></code> torch.autograd.profiler_util.MemRecordsAcc

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.profiler_util.MemRecordsAcc](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.profiler_util.MemRecordsAcc.html#torch.autograd.profiler_util.MemRecordsAcc)

**产品支持情况**：

<!-- npu="910b" id319 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id319 -->
<!-- npu="A3" id320 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id320 -->
<!-- npu="950" id321 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id321 -->

> <font size="3">in_interval()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.profiler_util.MemRecordsAcc.in_interval](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.profiler_util.MemRecordsAcc.html#torch.autograd.profiler_util.MemRecordsAcc.in_interval)

**产品支持情况**：

<!-- npu="910b" id322 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id322 -->
<!-- npu="A3" id323 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id323 -->
<!-- npu="950" id324 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id324 -->

</div>

</div>

### torch.autograd.profiler.load_nvprof

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.profiler.load_nvprof](https://pytorch.org/docs/2.14/generated/torch.autograd.profiler.load_nvprof.html)

**产品支持情况**：

<!-- npu="910b" id139 -->
- <term>Atlas A2训练系列产品</term>：不支持
<!-- end id139 -->
<!-- npu="A3" id140 -->
- <term>Atlas A3训练系列产品</term>：不支持
<!-- end id140 -->
<!-- npu="950" id141 -->
- <term>Ascend 950DT系列产品</term>：不支持
<!-- end id141 -->

</div>

### torch.autograd.profiler.parse_nvprof_trace

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.profiler.parse_nvprof_trace](https://pytorch.org/docs/2.14/generated/torch.autograd.profiler.parse_nvprof_trace.html)

**产品支持情况**：

<!-- npu="910b" id142 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id142 -->
<!-- npu="A3" id143 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id143 -->
<!-- npu="950" id144 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id144 -->

</div>

### <code><i>class</i></code> torch.autograd.profiler.EnforceUnique

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.profiler.EnforceUnique](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.profiler.EnforceUnique.html#torch.autograd.profiler.EnforceUnique)

**产品支持情况**：

<!-- npu="910b" id289 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id289 -->
<!-- npu="A3" id290 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id290 -->
<!-- npu="950" id291 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id291 -->

> <font size="3">see()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.profiler.EnforceUnique.see](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.profiler.EnforceUnique.html#torch.autograd.profiler.EnforceUnique.see)

**产品支持情况**：

<!-- npu="910b" id292 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id292 -->
<!-- npu="A3" id293 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id293 -->
<!-- npu="950" id294 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id294 -->

</div>

</div>

### <code><i>class</i></code> torch.autograd.profiler.KinetoStepTracker

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.profiler.KinetoStepTracker](https://pytorch.org/docs/2.14/generated/torch.autograd.profiler.KinetoStepTracker.html#torch.autograd.profiler.KinetoStepTracker)

**产品支持情况**：

<!-- npu="910b" id145 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id145 -->
<!-- npu="A3" id146 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id146 -->
<!-- npu="950" id147 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id147 -->

> <font size="3">erase_step_count()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.profiler.KinetoStepTracker.erase_step_count](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.profiler.KinetoStepTracker.html#torch.autograd.profiler.KinetoStepTracker.erase_step_count)

**产品支持情况**：

<!-- npu="910b" id367 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id367 -->
<!-- npu="A3" id368 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id368 -->
<!-- npu="950" id369 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id369 -->

</div>

> <font size="3">increment_step()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.profiler.KinetoStepTracker.increment_step](https://pytorch.org/docs/2.14/generated/torch.autograd.profiler.KinetoStepTracker.html#torch.autograd.profiler.KinetoStepTracker.increment_step)

**产品支持情况**：

<!-- npu="910b" id148 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id148 -->
<!-- npu="A3" id149 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id149 -->
<!-- npu="950" id150 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id150 -->

</div>

> <font size="3">current_step()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.profiler.KinetoStepTracker.current_step](https://pytorch.org/docs/2.14/generated/torch.autograd.profiler.KinetoStepTracker.html#torch.autograd.profiler.KinetoStepTracker.current_step)

**产品支持情况**：

<!-- npu="910b" id151 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id151 -->
<!-- npu="A3" id152 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id152 -->
<!-- npu="950" id153 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id153 -->

</div>

> <font size="3">init_step_count()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.profiler.KinetoStepTracker.init_step_count](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.profiler.KinetoStepTracker.html#torch.autograd.profiler.KinetoStepTracker.init_step_count)

**产品支持情况**：

<!-- npu="910b" id370 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id370 -->
<!-- npu="A3" id371 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id371 -->
<!-- npu="950" id372 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id372 -->

</div>

</div>

### <code><i>class</i></code> torch.autograd.profiler_util.StringTable

<div style="margin-left: 2em">

> <font size="3">clear()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.profiler_util.StringTable.clear](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.profiler_util.StringTable.html#torch.autograd.profiler_util.StringTable.clear)

**产品支持情况**：

<!-- npu="910b" id373 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id373 -->
<!-- npu="A3" id374 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id374 -->
<!-- npu="950" id375 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id375 -->

</div>

> <font size="3">copy()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.profiler_util.StringTable.copy](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.profiler_util.StringTable.html#torch.autograd.profiler_util.StringTable.copy)

**产品支持情况**：

<!-- npu="910b" id376 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id376 -->
<!-- npu="A3" id377 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id377 -->
<!-- npu="950" id378 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id378 -->

</div>

> <font size="3">default_factory</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.profiler_util.StringTable.default_factory](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.profiler_util.StringTable.html#torch.autograd.profiler_util.StringTable.default_factory)

**产品支持情况**：

<!-- npu="910b" id379 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id379 -->
<!-- npu="A3" id380 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id380 -->
<!-- npu="950" id381 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id381 -->

</div>

> <font size="3">fromkeys()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.profiler_util.StringTable.fromkeys](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.profiler_util.StringTable.html#torch.autograd.profiler_util.StringTable.fromkeys)

**产品支持情况**：

<!-- npu="910b" id382 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id382 -->
<!-- npu="A3" id383 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id383 -->
<!-- npu="950" id384 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id384 -->

</div>

> <font size="3">get()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.profiler_util.StringTable.get](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.profiler_util.StringTable.html#torch.autograd.profiler_util.StringTable.get)

**产品支持情况**：

<!-- npu="910b" id385 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id385 -->
<!-- npu="A3" id386 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id386 -->
<!-- npu="950" id387 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id387 -->

</div>

> <font size="3">items()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.profiler_util.StringTable.items](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.profiler_util.StringTable.html#torch.autograd.profiler_util.StringTable.items)

**产品支持情况**：

<!-- npu="910b" id388 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id388 -->
<!-- npu="A3" id389 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id389 -->
<!-- npu="950" id390 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id390 -->

</div>

> <font size="3">keys()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.profiler_util.StringTable.keys](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.profiler_util.StringTable.html#torch.autograd.profiler_util.StringTable.keys)

**产品支持情况**：

<!-- npu="910b" id391 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id391 -->
<!-- npu="A3" id392 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id392 -->
<!-- npu="950" id393 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id393 -->

</div>

> <font size="3">pop()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.profiler_util.StringTable.pop](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.profiler_util.StringTable.html#torch.autograd.profiler_util.StringTable.pop)

**产品支持情况**：

<!-- npu="910b" id394 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id394 -->
<!-- npu="A3" id395 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id395 -->
<!-- npu="950" id396 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id396 -->

</div>

> <font size="3">popitem()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.profiler_util.StringTable.popitem](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.profiler_util.StringTable.html#torch.autograd.profiler_util.StringTable.popitem)

**产品支持情况**：

<!-- npu="910b" id397 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id397 -->
<!-- npu="A3" id398 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id398 -->
<!-- npu="950" id399 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id399 -->

</div>

> <font size="3">setdefault()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.profiler_util.StringTable.setdefault](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.profiler_util.StringTable.html#torch.autograd.profiler_util.StringTable.setdefault)

**产品支持情况**：

<!-- npu="910b" id400 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id400 -->
<!-- npu="A3" id401 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id401 -->
<!-- npu="950" id402 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id402 -->

</div>

> <font size="3">update()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.profiler_util.StringTable.update](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.profiler_util.StringTable.html#torch.autograd.profiler_util.StringTable.update)

**产品支持情况**：

<!-- npu="910b" id403 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id403 -->
<!-- npu="A3" id404 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id404 -->
<!-- npu="950" id405 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id405 -->

</div>

> <font size="3">values()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.profiler_util.StringTable.values](https://pytorch.org/docs/2.14/generated/torch.autograd.profiler_util.StringTable.html#torch.autograd.profiler_util.StringTable.values)

**产品支持情况**：

<!-- npu="910b" id154 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id154 -->
<!-- npu="A3" id155 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id155 -->
<!-- npu="950" id156 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id156 -->

</div>

</div>

## Debugging and anomaly detection

### torch.autograd.detect_anomaly

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.detect_anomaly](https://pytorch.org/docs/2.14/autograd.html#torch.autograd.detect_anomaly)

**产品支持情况**：

<!-- npu="910b" id157 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id157 -->
<!-- npu="A3" id158 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id158 -->
<!-- npu="950" id159 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id159 -->

</div>

### torch.autograd.set_detect_anomaly

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.set_detect_anomaly](https://pytorch.org/docs/2.14/autograd.html#torch.autograd.set_detect_anomaly)

**产品支持情况**：

<!-- npu="910b" id160 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id160 -->
<!-- npu="A3" id161 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id161 -->
<!-- npu="950" id162 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id162 -->

</div>

### torch.autograd.grad_mode.set_multithreading_enabled

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.grad_mode.set_multithreading_enabled](https://pytorch.org/docs/2.14/generated/torch.autograd.grad_mode.set_multithreading_enabled.html)

**产品支持情况**：

<!-- npu="910b" id163 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id163 -->
<!-- npu="A3" id164 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id164 -->
<!-- npu="950" id165 -->
- <term>Ascend 950DT系列产品</term>：不支持
<!-- end id165 -->

> <font size="3">clone()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.grad_mode.set_multithreading_enabled.clone](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.grad_mode.set_multithreading_enabled.html#torch.autograd.grad_mode.set_multithreading_enabled.clone)

**产品支持情况**：

<!-- npu="910b" id406 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id406 -->
<!-- npu="A3" id407 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id407 -->
<!-- npu="950" id408 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id408 -->

</div>

</div>

## Autograd graph

### <code><i>class</i></code> torch.autograd.graph.Node

<div style="margin-left: 2em">

> <font size="3">name()</font>

<div style="margin-left: 2em">

**原生文档**：[Node.name](https://pytorch.org/docs/2.14/generated/torch.autograd.graph.Node.name.html)

**产品支持情况**：

<!-- npu="910b" id166 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id166 -->
<!-- npu="A3" id167 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id167 -->
<!-- npu="950" id168 -->
- <term>Ascend 950DT系列产品</term>：不支持
<!-- end id168 -->

</div>

> <font size="3">metadata()</font>

<div style="margin-left: 2em">

**原生文档**：[Node.metadata](https://pytorch.org/docs/2.14/generated/torch.autograd.graph.Node.metadata.html)

**产品支持情况**：

<!-- npu="910b" id169 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id169 -->
<!-- npu="A3" id170 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id170 -->
<!-- npu="950" id171 -->
- <term>Ascend 950DT系列产品</term>：不支持
<!-- end id171 -->

</div>

> <font size="3">next_functions()</font>

<div style="margin-left: 2em">

**原生文档**：[Node.next_functions](https://pytorch.org/docs/2.14/generated/torch.autograd.graph.Node.next_functions.html)

**产品支持情况**：

<!-- npu="910b" id172 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id172 -->
<!-- npu="A3" id173 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id173 -->
<!-- npu="950" id174 -->
- <term>Ascend 950DT系列产品</term>：不支持
<!-- end id174 -->

</div>

> <font size="3">register_hook()</font>

<div style="margin-left: 2em">

**原生文档**：[Node.register_hook](https://pytorch.org/docs/2.14/generated/torch.autograd.graph.Node.register_hook.html)

**产品支持情况**：

<!-- npu="910b" id175 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id175 -->
<!-- npu="A3" id176 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id176 -->
<!-- npu="950" id177 -->
- <term>Ascend 950DT系列产品</term>：不支持
<!-- end id177 -->

</div>

> <font size="3">register_prehook()</font>

<div style="margin-left: 2em">

**原生文档**：[Node.register_prehook](https://pytorch.org/docs/2.14/generated/torch.autograd.graph.Node.register_prehook.html)

**产品支持情况**：

<!-- npu="910b" id178 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id178 -->
<!-- npu="A3" id179 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id179 -->
<!-- npu="950" id180 -->
- <term>Ascend 950DT系列产品</term>：不支持
<!-- end id180 -->

</div>

</div>

### torch.autograd.graph.saved_tensors_hooks

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.graph.saved_tensors_hooks](https://pytorch.org/docs/2.14/autograd.html#torch.autograd.graph.saved_tensors_hooks)

**产品支持情况**：

<!-- npu="910b" id181 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id181 -->
<!-- npu="A3" id182 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id182 -->
<!-- npu="950" id183 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id183 -->

</div>

### torch.autograd.graph.save_on_cpu

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.graph.save_on_cpu](https://pytorch.org/docs/2.14/autograd.html#torch.autograd.graph.save_on_cpu)

**产品支持情况**：

<!-- npu="910b" id184 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id184 -->
<!-- npu="A3" id185 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id185 -->
<!-- npu="950" id186 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id186 -->

</div>

### torch.autograd.graph.disable_saved_tensors_hooks

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.graph.disable_saved_tensors_hooks](https://pytorch.org/docs/2.14/autograd.html#torch.autograd.graph.disable_saved_tensors_hooks)

**产品支持情况**：

<!-- npu="910b" id187 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id187 -->
<!-- npu="A3" id188 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id188 -->
<!-- npu="950" id189 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id189 -->

</div>

### torch.autograd.graph.register_multi_grad_hook

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.graph.register_multi_grad_hook](https://pytorch.org/docs/2.14/autograd.html#torch.autograd.graph.register_multi_grad_hook)

**产品支持情况**：

<!-- npu="910b" id190 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id190 -->
<!-- npu="A3" id191 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id191 -->
<!-- npu="950" id192 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id192 -->

</div>

### torch.autograd.graph.allow_mutation_on_saved_tensors

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.graph.allow_mutation_on_saved_tensors](https://pytorch.org/docs/2.14/autograd.html#torch.autograd.graph.allow_mutation_on_saved_tensors)

**产品支持情况**：

<!-- npu="910b" id193 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id193 -->
<!-- npu="A3" id194 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id194 -->
<!-- npu="950" id195 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id195 -->

**限制与说明**： `input`仅支持fp32

</div>

### torch.autograd.graph.increment_version

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.graph.increment_version](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.graph.increment_version.html#torch.autograd.graph.increment_version)

**产品支持情况**：

<!-- npu="910b" id325 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id325 -->
<!-- npu="A3" id326 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id326 -->
<!-- npu="950" id327 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id327 -->

</div>

### <code><i>class</i></code> torch.autograd.variable.Variable

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.variable.Variable](https://docs.pytorch.org/docs/2.14/generated/torch.autograd.variable.Variable.html#torch.autograd.variable.Variable)

**产品支持情况**：

<!-- npu="910b" id331 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id331 -->
<!-- npu="A3" id332 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id332 -->
<!-- npu="950" id333 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id333 -->

</div>

### <code><i>class</i></code> torch.autograd.graph.GradientEdge

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.graph.GradientEdge](https://docs.pytorch.org/docs/2.14/autograd.html#torch.autograd.graph.GradientEdge)

**产品支持情况**：

<!-- npu="910b" id199 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id199 -->
<!-- npu="A3" id200 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id200 -->
<!-- npu="950" id201 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id201 -->

</div>

### torch.autograd.graph.get_gradient_edge

<div style="margin-left: 2em">

**原生文档**：[torch.autograd.graph.get_gradient_edge](https://docs.pytorch.org/docs/2.14/autograd.html#torch.autograd.graph.get_gradient_edge)

**产品支持情况**：

<!-- npu="910b" id202 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id202 -->
<!-- npu="A3" id203 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id203 -->
<!-- npu="950" id204 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id204 -->

</div>
