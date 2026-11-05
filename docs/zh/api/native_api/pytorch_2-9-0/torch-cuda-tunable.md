# TunableOp

> [!NOTE]
>
> - 若API标注有“限制与说明”，表示该API在昇腾NPU上的支持度和原生版本存在差异，请务必查阅具体说明，以确保适配昇腾NPU平台。
> - 本支持清单的范围以[PyTorch社区文档](https://pytorch.org/docs/2.9/)为准，社区文档中未列出的接口不在本清单范围内；已在社区文档中存在但未收录于本清单的API尚未验证，请谨慎使用，我们将在验证完成后更新文档。
> - 产品支持范围说明：文档中仅提供已验证的产品信息，未经过验证产品暂不纳入。
> - 目录下罗列的模块和原生文档一致，对于模块的相关说明请查看原生文档[LINK](https://docs.pytorch.org/docs/2.9/cuda.tunable.html)。

## API Reference

### torch.cuda.tunable.is\_enabled

<div style="margin-left: 2em">

**原生文档**：[torch.cuda.tunable.is\_enabled](https://docs.pytorch.org/docs/2.9/cuda.tunable.html#torch.cuda.tunable.is_enabled)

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

</div>

### torch.cuda.tunable.tuning\_is\_enabled

<div style="margin-left: 2em">

**原生文档**：[torch.cuda.tunable.tuning\_is\_enabled](https://docs.pytorch.org/docs/2.9/cuda.tunable.html#torch.cuda.tunable.tuning_is_enabled)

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

### torch.cuda.tunable.record\_untuned\_enable

<div style="margin-left: 2em">

**原生文档**：[torch.cuda.tunable.record\_untuned\_enable](https://docs.pytorch.org/docs/2.9/cuda.tunable.html#torch.cuda.tunable.record_untuned_enable)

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

### torch.cuda.tunable.record\_untuned\_is\_enabled

<div style="margin-left: 2em">

**原生文档**：[torch.cuda.tunable.record\_untuned\_is\_enabled](https://docs.pytorch.org/docs/2.9/cuda.tunable.html#torch.cuda.tunable.record_untuned_is_enabled)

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

</div>

### torch.cuda.tunable.get\_max\_tuning\_duration

<div style="margin-left: 2em">

**原生文档**：[torch.cuda.tunable.get\_max\_tuning\_duration](https://docs.pytorch.org/docs/2.9/cuda.tunable.html#torch.cuda.tunable.get_max_tuning_duration)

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

### torch.cuda.tunable.get\_max\_tuning\_iterations

<div style="margin-left: 2em">

**原生文档**：[torch.cuda.tunable.get\_max\_tuning\_iterations](https://docs.pytorch.org/docs/2.9/cuda.tunable.html#torch.cuda.tunable.get_max_tuning_iterations)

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

### torch.cuda.tunable.set\_filename

<div style="margin-left: 2em">

**原生文档**：[torch.cuda.tunable.set\_filename](https://docs.pytorch.org/docs/2.9/cuda.tunable.html#torch.cuda.tunable.set_filename)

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

### torch.cuda.tunable.get\_filename

<div style="margin-left: 2em">

**原生文档**：[torch.cuda.tunable.get\_filename](https://docs.pytorch.org/docs/2.9/cuda.tunable.html#torch.cuda.tunable.get_filename)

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

### torch.cuda.tunable.get\_validators

<div style="margin-left: 2em">

**原生文档**：[torch.cuda.tunable.get\_validators](https://docs.pytorch.org/docs/2.9/cuda.tunable.html#torch.cuda.tunable.get_validators)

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

### torch.cuda.tunable.write\_file\_on\_exit

<div style="margin-left: 2em">

**原生文档**：[torch.cuda.tunable.write\_file\_on\_exit](https://docs.pytorch.org/docs/2.9/cuda.tunable.html#torch.cuda.tunable.write_file_on_exit)

**产品支持情况**：

<!-- npu="910b" id28 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id28 -->
<!-- npu="A3" id29 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id29 -->
<!-- npu="950" id30 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id30 -->

</div>

### torch.cuda.tunable.tune\_gemm\_in\_file

<div style="margin-left: 2em">

**原生文档**：[torch.cuda.tunable.tune\_gemm\_in\_file](https://docs.pytorch.org/docs/2.9/cuda.tunable.html#torch.cuda.tunable.tune_gemm_in_file)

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

### torch.cuda.tunable.get\_rotating\_buffer\_size

<div style="margin-left: 2em">

**原生文档**：[torch.cuda.tunable.get\_rotating\_buffer\_size](https://docs.pytorch.org/docs/2.9/cuda.tunable.html#torch.cuda.tunable.get_rotating_buffer_size)

**产品支持情况**：

<!-- npu="910b" id34 -->
- <term>Atlas A2训练系列产品</term>：支持
<!-- end id34 -->
<!-- npu="A3" id35 -->
- <term>Atlas A3训练系列产品</term>：支持
<!-- end id35 -->
<!-- npu="950" id36 -->
- <term>Ascend 950DT系列产品</term>：支持
<!-- end id36 -->

</div>
