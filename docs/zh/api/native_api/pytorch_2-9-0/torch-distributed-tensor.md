# torch.distributed.tensor

> [!NOTE]
>
> - 若API标注有“限制与说明”，表示该API在昇腾NPU上的支持度和原生版本存在差异，请务必查阅具体说明，以确保适配昇腾NPU平台。
> - 部分API虽在[PyTorch社区文档](https://pytorch.org/docs/2.9/)中存在，但未收录于本支持清单。此类API尚未验证，请谨慎使用。我们将持续进行验证工作，并在验证完成后更新文档。
> - 产品支持范围说明：文档中仅提供已验证的产品信息，未经过验证产品暂不纳入。
> - 目录下罗列的模块和原生文档一致，对于模块的相关说明请查看原生文档[LINK](https://pytorch.org/docs/2.9/distributed.tensor.html)。

<div style="border:1px solid #d1d5da;margin:10px 0;padding:16px 20px;background-color:#f3f4f5;border-radius:.25rem">
<div style="margin: 8px 0"><font size="5"><b>目录</b></font></div>

- [PyTorch DTensor (Distributed Tensor)](#pytorch-dtensor-distributed-tensor)
- [Different ways to create a DTensor](#different-ways-to-create-a-dtensor)
- [Experimental Features](#experimental-features)

</div>

<div style="display:none;">

## &#8203;torch.distributed.tensor

</div>

## PyTorch DTensor (Distributed Tensor)

### <code><i>class</i></code> torch.distributed.tensor.DTensor

<div style="margin-left: 2em">

**原生文档**：[torch.distributed.tensor.DTensor](https://pytorch.org/docs/2.9/distributed.tensor.html#torch.distributed.tensor.DTensor)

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

**限制与说明**：`input`仅支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

> <font size="3">__create_chunk_list__()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.distributed.tensor.DTensor.__create_chunk_list__](https://docs.pytorch.org/docs/2.9/distributed.tensor.html#torch.distributed.tensor.DTensor.__create_chunk_list__)

**产品支持情况**：

<!-- npu="910b" id91 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id91 -->
<!-- npu="A3" id92 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id92 -->
<!-- npu="950" id93 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id93 -->

</div>

> <font size="3">from_local()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.distributed.tensor.DTensor.from_local](https://pytorch.org/docs/2.9/distributed.tensor.html#torch.distributed.tensor.DTensor.from_local)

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

**限制与说明**：`local_tensor`仅支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

</div>

> <font size="3">full_tensor()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.distributed.tensor.DTensor.full_tensor](https://docs.pytorch.org/docs/2.9/distributed.tensor.html#torch.distributed.tensor.DTensor.full_tensor)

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

> <font size="3">redistribute()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.distributed.tensor.DTensor.redistribute](https://pytorch.org/docs/2.9/distributed.tensor.html#torch.distributed.tensor.DTensor.redistribute)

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

**限制与说明**：`input`仅支持bf16，fp16，fp32，fp64，uint8，int8，int32，int64，bool

</div>

> <font size="3">to_local()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.distributed.tensor.DTensor.to_local](https://docs.pytorch.org/docs/2.9/distributed.tensor.html#torch.distributed.tensor.DTensor.to_local)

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

> <font size="3">device_mesh</font>

<div style="margin-left: 2em">

**原生文档**：[torch.distributed.tensor.DTensor.device_mesh](https://docs.pytorch.org/docs/2.9/distributed.tensor.html#torch.distributed.tensor.DTensor.device_mesh)

**产品支持情况**：

<!-- npu="910b" id97 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id97 -->
<!-- npu="A3" id98 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id98 -->
<!-- npu="950" id99 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id99 -->

</div>

> <font size="3">placements</font>

<div style="margin-left: 2em">

**原生文档**：[torch.distributed.tensor.DTensor.placements](https://docs.pytorch.org/docs/2.9/distributed.tensor.html#torch.distributed.tensor.DTensor.placements)

**产品支持情况**：

<!-- npu="910b" id100 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id100 -->
<!-- npu="A3" id101 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id101 -->
<!-- npu="950" id102 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id102 -->

</div>

</div>

### <code><i>class</i></code> torch.distributed.tensor.placement_types.Shard

<div style="margin-left: 2em">

**原生文档**：[torch.distributed.tensor.placement_types.Shard](https://pytorch.org/docs/2.9/distributed.tensor.html#torch.distributed.tensor.placement_types.Shard)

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

**限制与说明**：`input`仅支持bf16，fp16，fp32，fp64，uint8，int8，int32，int64，bool，complex64，complex128

> <font size="3">dim</font>

<div style="margin-left: 2em">

**原生文档**：[torch.distributed.tensor.placement_types.Shard.dim](https://docs.pytorch.org/docs/2.9/distributed.tensor.html#torch.distributed.tensor.placement_types.Shard.dim)

**产品支持情况**：

<!-- npu="910b" id103 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id103 -->
<!-- npu="A3" id104 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id104 -->
<!-- npu="950" id105 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id105 -->

</div>

</div>

### <code><i>class</i></code> torch.distributed.tensor.placement_types.Placement

<div style="margin-left: 2em">

**原生文档**：[torch.distributed.tensor.placement_types.Placement](https://pytorch.org/docs/2.9/distributed.tensor.html#torch.distributed.tensor.placement_types.Placement)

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

> <font size="3">is_partial()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.distributed.tensor.placement_types.Placement.is_partial](https://docs.pytorch.org/docs/2.9/distributed.tensor.html#torch.distributed.tensor.placement_types.Placement.is_partial)

**产品支持情况**：

<!-- npu="910b" id106 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id106 -->
<!-- npu="A3" id107 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id107 -->
<!-- npu="950" id108 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id108 -->

</div>

> <font size="3">is_replicate()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.distributed.tensor.placement_types.Placement.is_replicate](https://pytorch.org/docs/2.9/distributed.tensor.html#torch.distributed.tensor.placement_types.Placement.is_replicate)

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

> <font size="3">is_shard()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.distributed.tensor.placement_types.Placement.is_shard](https://docs.pytorch.org/docs/2.9/distributed.tensor.html#torch.distributed.tensor.placement_types.Placement.is_shard)

**产品支持情况**：

<!-- npu="910b" id109 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id109 -->
<!-- npu="A3" id110 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id110 -->
<!-- npu="950" id111 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id111 -->

</div>

</div>

### torch.distributed.tensor.empty

<div style="margin-left: 2em">

**原生文档**：[torch.distributed.tensor.empty](https://docs.pytorch.org/docs/2.9/distributed.tensor.html#torch.distributed.tensor.empty)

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

### <code><i>class</i></code> torch.distributed.tensor.placement_types.Replicate

<div style="margin-left: 2em">

**原生文档**：[torch.distributed.tensor.placement_types.Replicate](https://docs.pytorch.org/docs/2.9/distributed.tensor.html#torch.distributed.tensor.placement_types.Replicate)

**产品支持情况**：

<!-- npu="910b" id31 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id31 -->
<!-- npu="A3" id32 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id32 -->
<!-- npu="950" id33 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id33 -->

</div>

### <code><i>class</i></code> torch.distributed.tensor.placement_types.Partial

<div style="margin-left: 2em">

**原生文档**：[torch.distributed.tensor.placement_types.Partial](https://docs.pytorch.org/docs/2.9/distributed.tensor.html#torch.distributed.tensor.placement_types.Partial)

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

> <font size="3">reduce_op</font>

<div style="margin-left: 2em">

**原生文档**：[torch.distributed.tensor.placement_types.Partial.reduce_op](https://docs.pytorch.org/docs/2.9/distributed.tensor.html#torch.distributed.tensor.placement_types.Partial.reduce_op)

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

</div>

### torch.distributed.tensor.zeros

<div style="margin-left: 2em">

**原生文档**：[torch.distributed.tensor.zeros](https://docs.pytorch.org/docs/2.9/distributed.tensor.html#torch.distributed.tensor.zeros)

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

### torch.distributed.tensor.ones

<div style="margin-left: 2em">

**原生文档**：[torch.distributed.tensor.ones](https://docs.pytorch.org/docs/2.9/distributed.tensor.html#torch.distributed.tensor.ones)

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

### torch.distributed.tensor.full

<div style="margin-left: 2em">

**原生文档**：[torch.distributed.tensor.full](https://docs.pytorch.org/docs/2.9/distributed.tensor.html#torch.distributed.tensor.full)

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

### torch.distributed.tensor.rand

<div style="margin-left: 2em">

**原生文档**：[torch.distributed.tensor.rand](https://docs.pytorch.org/docs/2.9/distributed.tensor.html#torch.distributed.tensor.rand)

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

### torch.distributed.tensor.randn

<div style="margin-left: 2em">

**原生文档**：[torch.distributed.tensor.randn](https://docs.pytorch.org/docs/2.9/distributed.tensor.html#torch.distributed.tensor.randn)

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

### <code><i>class</i></code> torch.distributed.tensor.debug.CommDebugMode

<div style="margin-left: 2em">

**原生文档**：[torch.distributed.tensor.debug.CommDebugMode](https://docs.pytorch.org/docs/2.9/distributed.tensor.html#torch.distributed.tensor.debug.CommDebugMode)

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

> <font size="3">generate_comm_debug_tracing_table()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.distributed.tensor.debug.CommDebugMode.generate_comm_debug_tracing_table](https://docs.pytorch.org/docs/2.9/distributed.tensor.html#torch.distributed.tensor.debug.CommDebugMode.generate_comm_debug_tracing_table)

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

</div>

> <font size="3">generate_json_dump()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.distributed.tensor.debug.CommDebugMode.generate_json_dump](https://docs.pytorch.org/docs/2.9/distributed.tensor.html#torch.distributed.tensor.debug.CommDebugMode.generate_json_dump)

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

> <font size="3">get_comm_counts()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.distributed.tensor.debug.CommDebugMode.get_comm_counts](https://docs.pytorch.org/docs/2.9/distributed.tensor.html#torch.distributed.tensor.debug.CommDebugMode.get_comm_counts)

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

> <font size="3">get_parameter_info()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.distributed.tensor.debug.CommDebugMode.get_parameter_info](https://docs.pytorch.org/docs/2.9/distributed.tensor.html#torch.distributed.tensor.debug.CommDebugMode.get_parameter_info)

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

> <font size="3">get_sharding_info()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.distributed.tensor.debug.CommDebugMode.get_sharding_info](https://docs.pytorch.org/docs/2.9/distributed.tensor.html#torch.distributed.tensor.debug.CommDebugMode.get_sharding_info)

**产品支持情况**：

<!-- npu="910b" id70 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id70 -->
<!-- npu="A3" id71 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id71 -->
<!-- npu="950" id72 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id72 -->

</div>

> <font size="3">get_total_counts()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.distributed.tensor.debug.CommDebugMode.get_total_counts](https://docs.pytorch.org/docs/2.9/distributed.tensor.html#torch.distributed.tensor.debug.CommDebugMode.get_total_counts)

**产品支持情况**：

<!-- npu="910b" id73 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id73 -->
<!-- npu="A3" id74 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id74 -->
<!-- npu="950" id75 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id75 -->

</div>

> <font size="3">log_comm_debug_tracing_table_to_file()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.distributed.tensor.debug.CommDebugMode.log_comm_debug_tracing_table_to_file](https://docs.pytorch.org/docs/2.9/distributed.tensor.html#torch.distributed.tensor.debug.CommDebugMode.log_comm_debug_tracing_table_to_file)

**产品支持情况**：

<!-- npu="910b" id76 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id76 -->
<!-- npu="A3" id77 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id77 -->
<!-- npu="950" id78 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id78 -->

</div>

</div>

### torch.distributed.tensor.debug.visualize_sharding

<div style="margin-left: 2em">

**原生文档**：[torch.distributed.tensor.debug.visualize_sharding](https://docs.pytorch.org/docs/2.9/distributed.tensor.html#torch.distributed.tensor.debug.visualize_sharding)

**产品支持情况**：

<!-- npu="910b" id79 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id79 -->
<!-- npu="A3" id80 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id80 -->
<!-- npu="950" id81 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id81 -->

</div>

## Different ways to create a DTensor

### torch.distributed.tensor.distribute_module

<div style="margin-left: 2em">

**原生文档**：[torch.distributed.tensor.distribute_module](https://pytorch.org/docs/2.9/distributed.tensor.html#torch.distributed.tensor.distribute_module)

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

**限制与说明**： `input`仅支持bf16，fp16，fp32

</div>

### torch.distributed.tensor.distribute_tensor

<div style="margin-left: 2em">

**原生文档**：[torch.distributed.tensor.distribute_tensor](https://pytorch.org/docs/2.9/distributed.tensor.html#torch.distributed.tensor.distribute_tensor)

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

**限制与说明**： `tensor`仅支持bf16，fp16，fp32，fp64，uint8，int8，int32，int64，bool

</div>

## Experimental Features

### torch.distributed.tensor.experimental.context_parallel

<div style="margin-left: 2em">

**原生文档**：[torch.distributed.tensor.experimental.context_parallel](https://pytorch.org/docs/2.9/distributed.tensor.html#torch.distributed.tensor.experimental.context_parallel)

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

**限制与说明**： 仅支持NPU fused SDPA路径；`q`/`k`/`v`仅支持BNSD布局；暂不支持`pse`、`padding_mask`、`prefix`、`actual_seq_qlen`、`actual_seq_kvlen`、`sink`以及任意非causal的attention mask；启用load balance时要求使用causal attention；暂不支持通过`torch.compile`编译为计算图

</div>

### torch.distributed.tensor.experimental.local_map

<div style="margin-left: 2em">

**原生文档**：[torch.distributed.tensor.experimental.local_map](https://docs.pytorch.org/docs/2.9/distributed.tensor.html#torch.distributed.tensor.experimental.local_map)

**产品支持情况**：

<!-- npu="910b" id82 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id82 -->
<!-- npu="A3" id83 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id83 -->
<!-- npu="950" id84 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id84 -->

</div>

### torch.distributed.tensor.experimental.register_sharding

<div style="margin-left: 2em">

**原生文档**：[torch.distributed.tensor.experimental.register_sharding](https://docs.pytorch.org/docs/2.9/distributed.tensor.html#torch.distributed.tensor.experimental.register_sharding)

**产品支持情况**：

<!-- npu="910b" id85 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id85 -->
<!-- npu="A3" id86 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id86 -->
<!-- npu="950" id87 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id87 -->

</div>
