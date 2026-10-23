# torch.nn.attention

> [!NOTE]
>
> - 若API标注有“限制与说明”，表示该API在昇腾NPU上的支持度和原生版本存在差异，请务必查阅具体说明，以确保适配昇腾NPU平台。
> - 部分API虽在[PyTorch社区文档](https://pytorch.org/docs/2.7/)中存在，但未收录于本支持清单。此类API尚未验证，请谨慎使用。我们将持续进行验证工作，并在验证完成后更新文档。
> - 产品支持范围说明：文档中仅提供已验证的产品信息，未经过验证产品暂不纳入。

<div style="border:1px solid #d1d5da;margin:10px 0;padding:16px 20px;background-color:#f3f4f5;border-radius:.25rem">
<div style="margin: 8px 0"><font size="5"><b>目录</b></font></div>

- [Utils](#utils)
- [Submodules](#submodules)

</div>

<div style="display:none;">

## &#8203;torch.nn.attention

</div>

## Utils

### <code><i>class</i></code> torch.nn.attention.SDPBackend

<div style="margin-left: 2em">

**原生文档**：[torch.nn.attention.SDPBackend](https://docs.pytorch.org/docs/2.7/generated/torch.nn.attention.SDPBackend.html)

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

> <font size="3">name</font>

<div style="margin-left: 2em">

**原生文档**：[torch.nn.attention.SDPBackend.name](https://docs.pytorch.org/docs/2.7/generated/torch.nn.attention.SDPBackend.html#torch.nn.attention.SDPBackend.name)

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

</div>

### torch.nn.attention.sdpa_kernel

<div style="margin-left: 2em">

**原生文档**：[torch.nn.attention.sdpa_kernel](https://docs.pytorch.org/docs/2.7/generated/torch.nn.attention.sdpa_kernel.html#torch.nn.attention.sdpa_kernel)

**产品支持情况**：

<!-- npu="910b" id1029 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id1029 -->
<!-- npu="A3" id1030 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id1030 -->
<!-- npu="950" id1031 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id1031 -->

</div>

## Submodules

### torch.nn.attention.flex_attention

#### BlockMask Utilities

##### torch.nn.attention.flex_attention.or_masks

<div style="margin-left: 2em">

**原生文档**：[torch.nn.attention.flex_attention.or_masks](https://docs.pytorch.org/docs/2.7/nn.attention.flex_attention.html#torch.nn.attention.flex_attention.or_masks)

**产品支持情况**：

<!-- npu="910b" id1017 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id1017 -->
<!-- npu="A3" id1018 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id1018 -->
<!-- npu="950" id1019 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id1019 -->

</div>

##### torch.nn.attention.flex_attention.noop_mask

<div style="margin-left: 2em">

**原生文档**：[torch.nn.attention.flex_attention.noop_mask](https://docs.pytorch.org/docs/2.7/nn.attention.flex_attention.html#torch.nn.attention.flex_attention.noop_mask)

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

#### BlockMask

##### <code><i>class</i></code> torch.nn.attention.flex_attention.BlockMask

<div style="margin-left: 2em">

**原生文档**：[torch.nn.attention.flex_attention.BlockMask](https://docs.pytorch.org/docs/2.7/nn.attention.flex_attention.html#torch.nn.attention.flex_attention.BlockMask)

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

**限制与说明**： -

> <font size="3">BLOCK_SIZE</font>

<div style="margin-left: 2em">

**原生文档**：[torch.nn.attention.flex_attention.BlockMask.BLOCK_SIZE](https://docs.pytorch.org/docs/2.7/nn.attention.flex_attention.html#torch.nn.attention.flex_attention.BlockMask)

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

> <font size="3">as_tuple()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.nn.attention.flex_attention.BlockMask.as_tuple](https://docs.pytorch.org/docs/2.7/nn.attention.flex_attention.html#torch.nn.attention.flex_attention.BlockMask.as_tuple)

**产品支持情况**：

<!-- npu="910b" id1056 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id1056 -->
<!-- npu="A3" id1057 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id1057 -->
<!-- npu="950" id1058 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id1058 -->

</div>

> <font size="3">from_kv_blocks()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.nn.attention.flex_attention.BlockMask.from_kv_blocks](https://docs.pytorch.org/docs/2.7/nn.attention.flex_attention.html#torch.nn.attention.flex_attention.BlockMask.from_kv_blocks)

**产品支持情况**：

<!-- npu="910b" id1059 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id1059 -->
<!-- npu="A3" id1060 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id1060 -->
<!-- npu="950" id1061 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id1061 -->

</div>

> <font size="3">full_kv_indices</font>

<div style="margin-left: 2em">

**原生文档**：[torch.nn.attention.flex_attention.BlockMask.full_kv_indices](https://docs.pytorch.org/docs/2.7/nn.attention.flex_attention.html#torch.nn.attention.flex_attention.BlockMask.full_kv_indices)

**产品支持情况**：

<!-- npu="910b" id1062 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id1062 -->
<!-- npu="A3" id1063 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id1063 -->
<!-- npu="950" id1064 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id1064 -->

</div>

> <font size="3">full_kv_num_blocks</font>

<div style="margin-left: 2em">

**原生文档**：[torch.nn.attention.flex_attention.BlockMask.full_kv_num_blocks](https://docs.pytorch.org/docs/2.7/nn.attention.flex_attention.html#torch.nn.attention.flex_attention.BlockMask.full_kv_num_blocks)

**产品支持情况**：

<!-- npu="910b" id1065 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id1065 -->
<!-- npu="A3" id1066 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id1066 -->
<!-- npu="950" id1067 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id1067 -->

</div>

> <font size="3">full_q_indices</font>

<div style="margin-left: 2em">

**原生文档**：[torch.nn.attention.flex_attention.BlockMask.full_q_indices](https://docs.pytorch.org/docs/2.7/nn.attention.flex_attention.html#torch.nn.attention.flex_attention.BlockMask.full_q_indices)

**产品支持情况**：

<!-- npu="910b" id1068 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id1068 -->
<!-- npu="A3" id1069 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id1069 -->
<!-- npu="950" id1070 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id1070 -->

</div>

> <font size="3">full_q_num_blocks</font>

<div style="margin-left: 2em">

**原生文档**：[torch.nn.attention.flex_attention.BlockMask.full_q_num_blocks](https://docs.pytorch.org/docs/2.7/nn.attention.flex_attention.html#torch.nn.attention.flex_attention.BlockMask.full_q_num_blocks)

**产品支持情况**：

<!-- npu="910b" id1071 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id1071 -->
<!-- npu="A3" id1072 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id1072 -->
<!-- npu="950" id1073 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id1073 -->

</div>

> <font size="3">kv_indices</font>

<div style="margin-left: 2em">

**原生文档**：[torch.nn.attention.flex_attention.BlockMask.kv_indices](https://docs.pytorch.org/docs/2.7/nn.attention.flex_attention.html#torch.nn.attention.flex_attention.BlockMask.kv_indices)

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

**限制与说明**： -

</div>

> <font size="3">kv_num_blocks</font>

<div style="margin-left: 2em">

**原生文档**：[torch.nn.attention.flex_attention.BlockMask.kv_num_blocks](https://docs.pytorch.org/docs/2.7/nn.attention.flex_attention.html#torch.nn.attention.flex_attention.BlockMask.kv_num_blocks)

**产品支持情况**：

<!-- npu="910b" id1074 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id1074 -->
<!-- npu="A3" id1075 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id1075 -->
<!-- npu="950" id1076 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id1076 -->

</div>

> <font size="3">mask_mod</font>

<div style="margin-left: 2em">

**原生文档**：[torch.nn.attention.flex_attention.BlockMask.mask_mod](https://docs.pytorch.org/docs/2.7/nn.attention.flex_attention.html#torch.nn.attention.flex_attention.BlockMask.mask_mod)

**产品支持情况**：

<!-- npu="910b" id1077 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id1077 -->
<!-- npu="A3" id1078 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id1078 -->
<!-- npu="950" id1079 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id1079 -->

</div>

> <font size="3">numel()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.nn.attention.flex_attention.BlockMask.numel](https://docs.pytorch.org/docs/2.7/nn.attention.flex_attention.html#torch.nn.attention.flex_attention.BlockMask.numel)

**产品支持情况**：

<!-- npu="910b" id1080 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id1080 -->
<!-- npu="A3" id1081 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id1081 -->
<!-- npu="950" id1082 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id1082 -->

</div>

> <font size="3">q_indices</font>

<div style="margin-left: 2em">

**原生文档**：[torch.nn.attention.flex_attention.BlockMask.q_indices](https://docs.pytorch.org/docs/2.7/nn.attention.flex_attention.html#torch.nn.attention.flex_attention.BlockMask.q_indices)

**产品支持情况**：

<!-- npu="910b" id1083 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id1083 -->
<!-- npu="A3" id1084 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id1084 -->
<!-- npu="950" id1085 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id1085 -->

</div>

> <font size="3">q_num_blocks</font>

<div style="margin-left: 2em">

**原生文档**：[torch.nn.attention.flex_attention.BlockMask.q_num_blocks](https://docs.pytorch.org/docs/2.7/nn.attention.flex_attention.html#torch.nn.attention.flex_attention.BlockMask.q_num_blocks)

**产品支持情况**：

<!-- npu="910b" id1086 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id1086 -->
<!-- npu="A3" id1087 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id1087 -->
<!-- npu="950" id1088 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id1088 -->

</div>

> <font size="3">seq\_lengths</font>

<div style="margin-left: 2em">

**原生文档**：[torch.nn.attention.flex_attention.BlockMask.seq_lengths](https://docs.pytorch.org/docs/2.7/nn.attention.flex_attention.html#torch.nn.attention.flex_attention.BlockMask.seq_lengths)

**产品支持情况**：

<!-- npu="910b" id1014 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id1014 -->
<!-- npu="A3" id1015 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id1015 -->
<!-- npu="950" id1016 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id1016 -->

</div>

> <font size="3"><code><i>property</i></code> shape</font>

<div style="margin-left: 2em">

**原生文档**：[torch.nn.attention.flex_attention.BlockMask.shape](https://docs.pytorch.org/docs/2.7/nn.attention.flex_attention.html#torch.nn.attention.flex_attention.BlockMask.shape)

**产品支持情况**：

<!-- npu="910b" id1020 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id1020 -->
<!-- npu="A3" id1021 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id1021 -->
<!-- npu="950" id1022 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id1022 -->

</div>

> <font size="3">sparsity()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.nn.attention.flex_attention.BlockMask.sparsity](https://docs.pytorch.org/docs/2.7/nn.attention.flex_attention.html#torch.nn.attention.flex_attention.BlockMask.sparsity)

**产品支持情况**：

<!-- npu="910b" id1089 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id1089 -->
<!-- npu="A3" id1090 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id1090 -->
<!-- npu="950" id1091 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id1091 -->

</div>

> <font size="3">to()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.nn.attention.flex_attention.BlockMask.to](https://docs.pytorch.org/docs/2.7/nn.attention.flex_attention.html#torch.nn.attention.flex_attention.BlockMask.to)

**产品支持情况**：

<!-- npu="910b" id1023 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id1023 -->
<!-- npu="A3" id1024 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id1024 -->
<!-- npu="950" id1025 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id1025 -->

</div>

> <font size="3">to_dense()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.nn.attention.flex_attention.BlockMask.to_dense](https://docs.pytorch.org/docs/2.7/nn.attention.flex_attention.html#torch.nn.attention.flex_attention.BlockMask.to_dense)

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

> <font size="3">to_string()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.nn.attention.flex_attention.BlockMask.to_string](https://docs.pytorch.org/docs/2.7/nn.attention.flex_attention.html#torch.nn.attention.flex_attention.BlockMask.to_string)

**产品支持情况**：

<!-- npu="910b" id1092 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id1092 -->
<!-- npu="A3" id1093 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id1093 -->
<!-- npu="950" id1094 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id1094 -->

</div>

</div>

### torch.nn.attention.bias

#### torch.nn.attention.bias.causal_lower_right

<div style="margin-left: 2em">

**原生文档**：[torch.nn.attention.bias.causal_lower_right](https://pytorch.org/docs/2.7/generated/torch.nn.attention.bias.causal_lower_right.html)

**产品支持情况**：

<!-- npu="910b" id1026 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id1026 -->
<!-- npu="A3" id1027 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id1027 -->
<!-- npu="950" id1028 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id1028 -->

</div>

### torch.nn.attention.flex_attention.flex_attention

<div style="margin-left: 2em">

**原生文档**：[torch.nn.attention.flex_attention.flex_attention](https://docs.pytorch.org/docs/2.7/nn.attention.flex_attention.html#torch.nn.attention.flex_attention.flex_attention)

**产品支持情况**：

<!-- npu="910b" id1032 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id1032 -->
<!-- npu="A3" id1033 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id1033 -->
<!-- npu="950" id1034 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id1034 -->

</div>

### torch.nn.attention.flex_attention.create_block_mask

<div style="margin-left: 2em">

**原生文档**：[torch.nn.attention.flex_attention.create_block_mask](https://docs.pytorch.org/docs/2.7/nn.attention.flex_attention.html#torch.nn.attention.flex_attention.create_block_mask)

**产品支持情况**：

<!-- npu="910b" id1035 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id1035 -->
<!-- npu="A3" id1036 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id1036 -->
<!-- npu="950" id1037 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id1037 -->

</div>

### torch.nn.attention.flex_attention.create_mask

<div style="margin-left: 2em">

**原生文档**：[torch.nn.attention.flex_attention.create_mask](https://docs.pytorch.org/docs/2.7/nn.attention.flex_attention.html#torch.nn.attention.flex_attention.create_mask)

**产品支持情况**：

<!-- npu="910b" id1038 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id1038 -->
<!-- npu="A3" id1039 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id1039 -->
<!-- npu="950" id1040 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id1040 -->

</div>

### torch.nn.attention.flex_attention.create_nested_block_mask

<div style="margin-left: 2em">

**原生文档**：[torch.nn.attention.flex_attention.create_nested_block_mask](https://docs.pytorch.org/docs/2.7/nn.attention.flex_attention.html#torch.nn.attention.flex_attention.create_nested_block_mask)

**产品支持情况**：

<!-- npu="910b" id1041 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id1041 -->
<!-- npu="A3" id1042 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id1042 -->
<!-- npu="950" id1043 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id1043 -->

</div>

### torch.nn.attention.flex_attention.and_masks

<div style="margin-left: 2em">

**原生文档**：[torch.nn.attention.flex_attention.and_masks](https://docs.pytorch.org/docs/2.7/nn.attention.flex_attention.html#torch.nn.attention.flex_attention.and_masks)

**产品支持情况**：

<!-- npu="910b" id1044 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id1044 -->
<!-- npu="A3" id1045 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id1045 -->
<!-- npu="950" id1046 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id1046 -->

</div>

### <code><i>class</i></code> torch.nn.attention.bias.CausalBias

<div style="margin-left: 2em">

**原生文档**：[torch.nn.attention.bias.CausalBias](https://docs.pytorch.org/docs/2.7/generated/torch.nn.attention.bias.CausalBias.html#torch.nn.attention.bias.CausalBias)

**产品支持情况**：

<!-- npu="910b" id1047 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id1047 -->
<!-- npu="A3" id1048 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id1048 -->
<!-- npu="950" id1049 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id1049 -->

</div>

### torch.nn.attention.bias.causal_upper_left

<div style="margin-left: 2em">

**原生文档**：[torch.nn.attention.bias.causal_upper_left](https://docs.pytorch.org/docs/2.7/generated/torch.nn.attention.bias.causal_upper_left.html#torch.nn.attention.bias.causal_upper_left)

**产品支持情况**：

<!-- npu="910b" id1050 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id1050 -->
<!-- npu="A3" id1051 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id1051 -->
<!-- npu="950" id1052 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id1052 -->

</div>

### <code><i>class</i></code> torch.nn.attention.bias.CausalVariant

<div style="margin-left: 2em">

**原生文档**：[torch.nn.attention.bias.CausalVariant](https://docs.pytorch.org/docs/2.7/generated/torch.nn.attention.bias.CausalVariant.html#torch.nn.attention.bias.CausalVariant)

**产品支持情况**：

<!-- npu="910b" id1053 -->
- <term>Atlas A2训练系列产品</term>：未验证
<!-- end id1053 -->
<!-- npu="A3" id1054 -->
- <term>Atlas A3训练系列产品</term>：未验证
<!-- end id1054 -->
<!-- npu="950" id1055 -->
- <term>Ascend 950DT系列产品</term>：未验证
<!-- end id1055 -->

</div>
