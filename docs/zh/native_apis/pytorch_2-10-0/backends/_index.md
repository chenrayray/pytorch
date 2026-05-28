# torch.backends

> [!NOTE]   
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。

| API | NPU接口 | 是否支持 | 备注 |
|-----|---------|:-------:|------|
| [torch.backends.cpu.get_cpu_capability](torch-backends-cpu-get_cpu_capability.md) | - | 是 | - |
| [torch.backends.cuda.is_built](torch-backends-cuda-is_built.md) | - | 是 | - |
| [torch.backends.cuda.matmul.allow_tf32](torch-backends-cuda-matmul-allow_tf32.md) | - | 是 | 支持fp32 |
| [torch.backends.cuda.cufft_plan_cache](torch-backends-cuda-cufft_plan_cache.md) | torch.npu.backends.fft_plan_cache | 是 | - |
| [torch.backends.cuda.cufft_plan_cache.size](torch-backends-cuda-cufft_plan_cache-size.md) | torch.npu.backends.fft_plan_cache.size | 是 | - |
| [torch.backends.cuda.cufft_plan_cache.max_size](torch-backends-cuda-cufft_plan_cache-max_size.md) | torch.npu.backends.fft_plan_cache.max_size | 是 | 输入范围为1-99 |
| [torch.backends.cuda.cufft_plan_cache.clear](torch-backends-cuda-cufft_plan_cache-clear.md) | torch.npu.backends.fft_plan_cache.clear | 是 | - |
| [torch.backends.cuda.preferred_linalg_library](torch-backends-cuda-preferred_linalg_library.md) | - | 否 | - |
| [torch.backends.cuda.flash_sdp_enabled](torch-backends-cuda-flash_sdp_enabled.md) | - | 否 | - |
| [torch.backends.cuda.enable_mem_efficient_sdp](torch-backends-cuda-enable_mem_efficient_sdp.md) | - | 否 | - |
| [torch.backends.cuda.mem_efficient_sdp_enabled](torch-backends-cuda-mem_efficient_sdp_enabled.md) | - | 否 | - |
| [torch.backends.cuda.enable_flash_sdp](torch-backends-cuda-enable_flash_sdp.md) | - | 否 | - |
| [torch.backends.cuda.math_sdp_enabled](torch-backends-cuda-math_sdp_enabled.md) | - | 否 | - |
| [torch.backends.cuda.enable_math_sdp](torch-backends-cuda-enable_math_sdp.md) | - | 否 | - |
| [torch.backends.cuda.sdp_kernel](torch-backends-cuda-sdp_kernel.md) | - | 否 | - |
| [torch.backends.cudnn.is_available](torch-backends-cudnn-is_available.md) | - | 是 | 支持fp32 |
| [torch.backends.cudnn.enabled](torch-backends-cudnn-enabled.md) | - | 是 | 支持fp32 |
| [torch.backends.cudnn.allow_tf32](torch-backends-cudnn-allow_tf32.md) | - | 是 | 支持fp32 |
| [torch.backends.cudnn.deterministic](torch-backends-cudnn-deterministic.md) | - | 是 | - |
| [torch.backends.cudnn.benchmark](torch-backends-cudnn-benchmark.md) | - | 是 | 支持fp32 |
| [torch.backends.cudnn.benchmark_limit](torch-backends-cudnn-benchmark_limit.md) | - | 否 | - |
| [torch.backends.mps.is_available](torch-backends-mps-is_available.md) | - | 是 | - |
| [torch.backends.mps.is_built](torch-backends-mps-is_built.md) | - | 是 | - |
| [torch.backends.mkl.is_available](torch-backends-mkl-is_available.md) | - | 是 | - |
| [torch.backends.mkl.verbose](torch-backends-mkl-verbose.md) | - | 是 | - |
| [torch.backends.mkldnn.verbose](torch-backends-mkldnn-verbose.md) | - | 是 | - |
| [torch.backends.openmp.is_available](torch-backends-openmp-is_available.md) | - | 是 | 支持fp32 |
| [torch.backends.opt_einsum.is_available](torch-backends-opt_einsum-is_available.md) | - | 是 | 支持fp32 |
| [torch.backends.opt_einsum.get_opt_einsum](torch-backends-opt_einsum-get_opt_einsum.md) | - | 是 | 支持fp32 |
| [torch.backends.opt_einsum.enabled](torch-backends-opt_einsum-enabled.md) | - | 否 | - |
| [torch.backends.opt_einsum.strategy](torch-backends-opt_einsum-strategy.md) | - | 否 | - |
