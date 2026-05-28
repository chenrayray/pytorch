# torch.amp

> [!NOTE]   
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。

## Automatic Mixed Precision

| API | NPU接口 | 是否支持 | 备注 |
|-----|---------|:-------:|------|
| [torch.autocast](torch-autocast.md) | torch.autocast | 是 | - |
| [torch.cuda.amp.autocast](torch-cuda-amp.md#autocast) | torch_npu.npu.amp.autocast | 是 | - |
| [torch.cuda.amp.custom_fwd](torch-cuda-amp.md#custom_fwd) | torch_npu.npu.amp.custom_fwd | 是 | - |
| [torch.cuda.amp.custom_bwd](torch-cuda-amp.md#custom_bwd) | torch_npu.npu.amp.custom_bwd | 是 | - |
| [torch.cpu.amp.autocast](torch-cpu-amp.md#autocast) | torch.cpu.amp.autocast | 是 | - |
| [torch.cuda.amp.GradScaler](torch-cuda-amp.md#GradScaler) | torch_npu.npu.amp.GradScaler | 是 | - |
