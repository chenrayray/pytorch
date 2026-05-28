# torch.fft

> [!NOTE]   
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。

## FFT Functions

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.fft.rfftn](torch-fft-rfftn.md) | 是 | 支持fp32 支持1-8维。2维维度为(batch, n)， 1维维度为(n) 1. batch维度：[1, 8, 16, 24, 32, 64] 2. n维度... |
| [torch.fft.hfft](torch-fft-hfft.md) | 是 | - |
| [torch.fft.ihfft](torch-fft-ihfft.md) | 是 | - |
| [torch.fft.hfft2](torch-fft-hfft2.md) | 是 | - |
| [torch.fft.ihfft2](torch-fft-ihfft2.md) | 否 | - |
| [torch.fft.hfftn](torch-fft-hfftn.md) | 是 | - |
| [torch.fft.ihfftn](torch-fft-ihfftn.md) | 否 | - |
| [torch.fft.fftfreq](torch-fft-fftfreq.md) | 否 | - |
| [torch.fft.rfftfreq](torch-fft-rfftfreq.md) | 否 | - |
| [torch.fft.fftshift](torch-fft-fftshift.md) | 否 | - |
| [torch.fft.ifftshift](torch-fft-ifftshift.md) | 否 | - |
