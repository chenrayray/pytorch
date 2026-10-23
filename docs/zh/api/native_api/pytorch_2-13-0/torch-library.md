# torch.library

> [!NOTE]
>
> - 若API标注有“限制与说明”，表示该API在昇腾NPU上的支持度和原生版本存在差异，请务必查阅具体说明，以确保适配昇腾NPU平台。
> - 部分API虽在[PyTorch社区文档](https://pytorch.org/docs/2.13/)中存在，但未收录于本支持清单。此类API尚未验证，请谨慎使用。我们将持续进行验证工作，并在验证完成后更新文档。
> - 产品支持范围说明：文档中仅提供已验证的产品信息，未经过验证产品暂不纳入。
> - 目录下罗列的模块和原生文档一致，对于模块的相关说明请查看原生文档[LINK](https://pytorch.org/docs/2.13/library.html)。

<div style="border:1px solid #d1d5da;margin:10px 0;padding:16px 20px;background-color:#f3f4f5;border-radius:.25rem">
<div style="margin: 8px 0"><font size="5"><b>目录</b></font></div>

- [Low-level APIs](#low-level-apis)

</div>

<div style="display:none;">

## &#8203;torch.library

</div>

## Low-level APIs

### <code><i>class</i></code> torch.library.Library

<div style="margin-left: 2em">

**原生文档**：[torch.library.Library](https://pytorch.org/docs/2.13/library.html#torch.library.Library)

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

> <font size="3">define()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.library.Library.define](https://pytorch.org/docs/2.13/library.html#torch.library.Library.define)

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

> <font size="3">fallback()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.library.Library.fallback](https://docs.pytorch.org/docs/2.13/library.html#torch.library.Library.fallback)

**产品支持情况**：

<!-- npu="910b" id67 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id67 -->
<!-- npu="A3" id68 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id68 -->
<!-- npu="950" id69 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id69 -->

</div>

> <font size="3">impl()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.library.Library.impl](https://pytorch.org/docs/2.13/library.html#torch.library.Library.impl)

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

</div>

### torch.library.fallthrough_kernel

<div style="margin-left: 2em">

**原生文档**：[torch.library.fallthrough_kernel](https://pytorch.org/docs/2.13/library.html#torch.library.fallthrough_kernel)

**产品支持情况**：

<!-- npu="910b" id10 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id10 -->
<!-- npu="A3" id11 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id11 -->
<!-- npu="950" id12 -->
- <term>Ascend 950DT系列产品</term>：不支持
<!-- end id12 -->

</div>

### torch.library.impl

<div style="margin-left: 2em">

**原生文档**：[torch.library.impl](https://docs.pytorch.org/docs/2.13/library.html#torch.library.impl)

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

</div>

### torch.library

<div style="margin-left: 2em">

**原生文档**：[torch.library](https://docs.pytorch.org/docs/2.13/library.html#module-torch.library)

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

### torch.library.opcheck

<div style="margin-left: 2em">

**原生文档**：[torch.library.opcheck](https://docs.pytorch.org/docs/2.13/library.html#torch.library.opcheck)

**产品支持情况**：

<!-- npu="910b" id19 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id19 -->
<!-- npu="A3" id20 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id20 -->
<!-- npu="950" id21 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id21 -->

</div>

### torch.library.custom_op

<div style="margin-left: 2em">

**原生文档**：[torch.library.custom_op](https://docs.pytorch.org/docs/2.13/library.html#torch.library.custom_op)

**产品支持情况**：

<!-- npu="910b" id22 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id22 -->
<!-- npu="A3" id23 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id23 -->
<!-- npu="950" id24 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id24 -->

</div>

### torch.library.triton_op

<div style="margin-left: 2em">

**原生文档**：[torch.library.triton_op](https://docs.pytorch.org/docs/2.13/library.html#torch.library.triton_op)

**产品支持情况**：

<!-- npu="910b" id25 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id25 -->
<!-- npu="A3" id26 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id26 -->
<!-- npu="950" id27 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id27 -->

</div>

### torch.library.wrap_triton

<div style="margin-left: 2em">

**原生文档**：[torch.library.wrap_triton](https://docs.pytorch.org/docs/2.13/library.html#torch.library.wrap_triton)

**产品支持情况**：

<!-- npu="910b" id28 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id28 -->
<!-- npu="A3" id29 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id29 -->
<!-- npu="950" id30 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id30 -->

</div>

### torch.library.register_kernel

<div style="margin-left: 2em">

**原生文档**：[torch.library.register_kernel](https://docs.pytorch.org/docs/2.13/library.html#torch.library.register_kernel)

**产品支持情况**：

<!-- npu="910b" id31 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id31 -->
<!-- npu="A3" id32 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id32 -->
<!-- npu="950" id33 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id33 -->

</div>

### torch.library.register_autocast

<div style="margin-left: 2em">

**原生文档**：[torch.library.register_autocast](https://docs.pytorch.org/docs/2.13/library.html#torch.library.register_autocast)

**产品支持情况**：

<!-- npu="910b" id34 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id34 -->
<!-- npu="A3" id35 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id35 -->
<!-- npu="950" id36 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id36 -->

</div>

### torch.library.register_autograd

<div style="margin-left: 2em">

**原生文档**：[torch.library.register_autograd](https://docs.pytorch.org/docs/2.13/library.html#torch.library.register_autograd)

**产品支持情况**：

<!-- npu="910b" id37 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id37 -->
<!-- npu="A3" id38 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id38 -->
<!-- npu="950" id39 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id39 -->

</div>

### torch.library.register_fake

<div style="margin-left: 2em">

**原生文档**：[torch.library.register_fake](https://docs.pytorch.org/docs/2.13/library.html#torch.library.register_fake)

**产品支持情况**：

<!-- npu="910b" id40 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id40 -->
<!-- npu="A3" id41 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id41 -->
<!-- npu="950" id42 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id42 -->

</div>

### torch.library.register_vmap

<div style="margin-left: 2em">

**原生文档**：[torch.library.register_vmap](https://docs.pytorch.org/docs/2.13/library.html#torch.library.register_vmap)

**产品支持情况**：

<!-- npu="910b" id43 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id43 -->
<!-- npu="A3" id44 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id44 -->
<!-- npu="950" id45 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id45 -->

</div>

### torch.library.impl_abstract

<div style="margin-left: 2em">

**原生文档**：[torch.library.impl_abstract](https://docs.pytorch.org/docs/2.13/library.html#torch.library.impl_abstract)

**产品支持情况**：

<!-- npu="910b" id46 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id46 -->
<!-- npu="A3" id47 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id47 -->
<!-- npu="950" id48 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id48 -->

</div>

### torch.library.get_ctx

<div style="margin-left: 2em">

**原生文档**：[torch.library.get_ctx](https://docs.pytorch.org/docs/2.13/library.html#torch.library.get_ctx)

**产品支持情况**：

<!-- npu="910b" id49 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id49 -->
<!-- npu="A3" id50 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id50 -->
<!-- npu="950" id51 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id51 -->

</div>

### torch.library.register_torch_dispatch

<div style="margin-left: 2em">

**原生文档**：[torch.library.register_torch_dispatch](https://docs.pytorch.org/docs/2.13/library.html#torch.library.register_torch_dispatch)

**产品支持情况**：

<!-- npu="910b" id52 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id52 -->
<!-- npu="A3" id53 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id53 -->
<!-- npu="950" id54 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id54 -->

</div>

### torch.library.infer_schema

<div style="margin-left: 2em">

**原生文档**：[torch.library.infer_schema](https://docs.pytorch.org/docs/2.13/library.html#torch.library.infer_schema)

**产品支持情况**：

<!-- npu="910b" id55 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id55 -->
<!-- npu="A3" id56 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id56 -->
<!-- npu="950" id57 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id57 -->

</div>

### <code><i>class</i></code> torch._library.custom_ops.CustomOpDef

<div style="margin-left: 2em">

**原生文档**：[torch._library.custom_ops.CustomOpDef](https://docs.pytorch.org/docs/2.13/library.html#torch._library.custom_ops.CustomOpDef)

**产品支持情况**：

<!-- npu="910b" id58 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id58 -->
<!-- npu="A3" id59 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id59 -->
<!-- npu="950" id60 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id60 -->

> <font size="3">set_kernel_enabled()</font>

<div style="margin-left: 2em">

**原生文档**：[torch._library.custom_ops.CustomOpDef.set_kernel_enabled](https://docs.pytorch.org/docs/2.13/library.html#torch._library.custom_ops.CustomOpDef.set_kernel_enabled)

**产品支持情况**：

<!-- npu="910b" id61 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id61 -->
<!-- npu="A3" id62 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id62 -->
<!-- npu="950" id63 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id63 -->

</div>

</div>

### torch.library.define

<div style="margin-left: 2em">

**原生文档**：[torch.library.define](https://docs.pytorch.org/docs/2.13/library.html#torch.library.define)

**产品支持情况**：

<!-- npu="910b" id64 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id64 -->
<!-- npu="A3" id65 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id65 -->
<!-- npu="950" id66 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id66 -->

</div>
