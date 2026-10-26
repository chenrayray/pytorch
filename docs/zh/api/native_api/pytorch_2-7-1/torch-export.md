# torch.export

> [!NOTE]
>
> - 若API标注有“限制与说明”，表示该API在昇腾NPU上的支持度和原生版本存在差异，请务必查阅具体说明，以确保适配昇腾NPU平台。
> - 部分API虽在[PyTorch社区文档](https://pytorch.org/docs/2.7/)中存在，但未收录于本支持清单。此类API尚未验证，请谨慎使用。我们将持续进行验证工作，并在验证完成后更新文档。
> - 产品支持范围说明：文档中仅提供已验证的产品信息，未经过验证产品暂不纳入。
> - 目录下罗列的模块和原生文档一致，对于模块的相关说明请查看原生文档[LINK](https://pytorch.org/docs/2.7/export.html)。

<div style="border:1px solid #d1d5da;margin:10px 0;padding:16px 20px;background-color:#f3f4f5;border-radius:.25rem">
<div style="margin: 8px 0"><font size="5"><b>目录</b></font></div>

- [API Reference](#api-reference)

</div>

<div style="display:none;">

## &#8203;torch.export

</div>

## API Reference

### <code><i>class</i></code> torch.export.Constraint

<div style="margin-left: 2em">

**原生文档**：[torch.export.Constraint](https://pytorch.org/docs/2.7/export.html#torch.export.Constraint)

</div>

### <code><i>class</i></code> torch.export.ExportBackwardSignature

<div style="margin-left: 2em">

**原生文档**：[torch.export.ExportBackwardSignature](https://pytorch.org/docs/2.7/export.html#torch.export.ExportBackwardSignature)

</div>

### <code><i>class</i></code> torch.export.ModuleCallEntry

<div style="margin-left: 2em">

**原生文档**：[torch.export.ModuleCallEntry](https://pytorch.org/docs/2.7/export.html#torch.export.ModuleCallEntry)

</div>

### torch.export.export

<div style="margin-left: 2em">

**原生文档**：[torch.export.export](https://pytorch.org/docs/2.7/export.html#torch.export.export)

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

### torch.export.save

<div style="margin-left: 2em">

**原生文档**：[torch.export.save](https://pytorch.org/docs/2.7/export.html#torch.export.save)

</div>

### torch.export.load

<div style="margin-left: 2em">

**原生文档**：[torch.export.load](https://pytorch.org/docs/2.7/export.html#torch.export.load)

</div>

### <code><i>class</i></code> torch.export.ExportedProgram

<div style="margin-left: 2em">

**原生文档**：[torch.export.ExportedProgram](https://pytorch.org/docs/2.7/export.html#torch.export.ExportedProgram)

> <font size="3">module()</font>

<div style="margin-left: 2em">

**原生文档**：[torch.export.ExportedProgram.module](https://pytorch.org/docs/2.7/export.html#torch.export.ExportedProgram.module)

</div>

</div>

### <code><i>class</i></code> torch.export.ExportGraphSignature

<div style="margin-left: 2em">

**原生文档**：[torch.export.ExportGraphSignature](https://pytorch.org/docs/2.7/export.html#torch.export.ExportGraphSignature)

</div>

### <code><i>class</i></code> torch.export.ModuleCallSignature

<div style="margin-left: 2em">

**原生文档**：[torch.export.ModuleCallSignature](https://pytorch.org/docs/2.7/export.html#torch.export.ModuleCallSignature)

</div>
