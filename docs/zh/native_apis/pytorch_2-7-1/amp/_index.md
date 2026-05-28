# torch.amp

> [!NOTE]   
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。

## Automatic Mixed Precision

| API | NPU接口 | 是否支持 | 备注 |
|-----|---------|:-------:|------|
| [torch.autocast](torch-amp-autocast.md) | torch.autocast | 是 | - |
| [torch.cuda.amp.autocast](torch-amp-cuda-amp-autocast.md) | torch_npu.npu.amp.autocast | 是 | - |
| [torch.cuda.amp.custom_fwd](torch-amp-cuda-amp-custom_fwd.md) | torch_npu.npu.amp.custom_fwd | 是 | - |
| [torch.cuda.amp.custom_bwd](torch-amp-cuda-amp-custom_bwd.md) | torch_npu.npu.amp.custom_bwd | 是 | - |
| [torch.cpu.amp.autocast](torch-amp-cpu-amp-autocast.md) | torch.cpu.amp.autocast | 是 | - |
| [torch.cuda.amp.GradScaler](torch-amp-cuda-amp-GradScaler.md) | torch_npu.npu.amp.GradScaler | 是 | - |
