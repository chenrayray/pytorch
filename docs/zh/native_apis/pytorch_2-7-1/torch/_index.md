# torch

> [!NOTE]   
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。

## Creation Ops

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.tensor](torch-torch-tensor.md) | 是 | - |
| [torch.sparse_coo_tensor](torch-torch-sparse_coo_tensor.md) | 是 | indices支持int32，int64 values支持fp16，fp32，int32 dtype参数与values的dtype保持一致 |
| [torch.sparse_csr_tensor](torch-torch-sparse_csr_tensor.md) | 否 | - |
| [torch.sparse_csc_tensor](torch-torch-sparse_csc_tensor.md) | 否 | - |
| [torch.sparse_bsr_tensor](torch-torch-sparse_bsr_tensor.md) | 否 | - |
| [torch.sparse_bsc_tensor](torch-torch-sparse_bsc_tensor.md) | 否 | - |
| [torch.asarray](torch-torch-asarray.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.as_tensor](torch-torch-as_tensor.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.as_strided](torch-torch-as_strided.md) | 是 | 支持fp32 |
| [torch.from_numpy](torch-torch-from_numpy.md) | 是 | 支持输出fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.from_dlpack](torch-torch-from_dlpack.md) | 否 | - |
| [torch.frombuffer](torch-torch-frombuffer.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.zeros](torch-torch-zeros.md) | 是 | 支持bf16，fp16，fp32，uint8，int16，int32，int64，bool，complex64，complex128 |
| [torch.zeros_like](torch-torch-zeros_like.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.ones](torch-torch-ones.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.ones_like](torch-torch-ones_like.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.arange](torch-torch-arange.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64 |
| [torch.range](torch-torch-range.md) | 是 | - |
| [torch.linspace](torch-torch-linspace.md) | 是 | 支持bf16，fp16，fp32，fp64，int16，int32，int64，bool，complex64，complex128 创建序列大小为steps的1... |
| [torch.eye](torch-torch-eye.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.empty](torch-torch-empty.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.empty_like](torch-torch-empty_like.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.empty_strided](torch-torch-empty_strided.md) | 是 | - |
| [torch.full](torch-torch-full.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.full_like](torch-torch-full_like.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.quantize_per_tensor](torch-torch-quantize_per_tensor.md) | 否 | - |
| [torch.quantize_per_channel](torch-torch-quantize_per_channel.md) | 否 | - |
| [torch.dequantize](torch-torch-dequantize.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.complex](torch-torch-complex.md) | 是 | - |
| [torch.polar](torch-torch-polar.md) | 是 | 支持fp32 入参abs和angle的维度需相等 |
| [torch.heaviside](torch-torch-heaviside.md) | 否 | - |
| [torch.bernoulli](torch-torch-bernoulli.md) | 是 | 支持fp16，fp32，fp64 |
| [torch.multinomial](torch-torch-multinomial.md) | 是 | 支持fp16，fp32 |
| [torch.normal](torch-torch-normal.md) | 是 | 支持fp16，fp32，fp64 |
| [torch.poisson](torch-torch-poisson.md) | 否 | - |
| [torch.rand](torch-torch-rand.md) | 是 | - |
| [torch.rand_like](torch-torch-rand_like.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64 遵循PyTorch社区规范，不再支持对bool类型数据进行... |
| [torch.randint](torch-torch-randint.md) | 是 | - |
| [torch.randint_like](torch-torch-randint_like.md) | 是 | 支持fp16，fp32，int64 |
| [torch.randn](torch-torch-randn.md) | 是 | - |
| [torch.randn_like](torch-torch-randn_like.md) | 是 | 支持fp32 |
| [torch.randperm](torch-torch-randperm.md) | 是 | - |

## Indexing, Slicing, Joining, Mutating Ops

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.cat](torch-torch-cat.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.concat](torch-torch-concat.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64 |
| [torch.conj](torch-torch-conj.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.chunk](torch-torch-chunk.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.dstack](torch-torch-dstack.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64 |
| [torch.gather](torch-torch-gather.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool index维度需与input维度一致 |
| [torch.hstack](torch-torch-hstack.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64 |
| [torch.index_add](torch-torch-index_add.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.index_copy](torch-torch-index_copy.md) | 是 | 支持fp32 |
| [torch.index_reduce](torch-torch-index_reduce.md) | 是 | 可能回退至CPU执行 |
| [torch.index_select](torch-torch-index_select.md) | 是 | 支持bf16，fp16，fp32，uint8，int16，int32，int64，bool，complex64，complex128 |
| [torch.masked_select](torch-torch-masked_select.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.movedim](torch-torch-movedim.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.moveaxis](torch-torch-moveaxis.md) | 是 | 支持fp32，int64，complex128 |
| [torch.narrow](torch-torch-narrow.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.narrow_copy](torch-torch-narrow_copy.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool可能回退至CPU执行 |
| [torch.nonzero](torch-torch-nonzero.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.permute](torch-torch-permute.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.reshape](torch-torch-reshape.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.row_stack](torch-torch-row_stack.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64 |
| [torch.scatter](torch-torch-scatter.md) | 是 | 支持fp16，fp32，fp64，int8，int16，int32，int64，bool 可能回退至CPU执行 |
| [torch.scatter_add](torch-torch-scatter_add.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.scatter_reduce](torch-torch-scatter_reduce.md) | 否 | - |
| [torch.split](torch-torch-split.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.squeeze](torch-torch-squeeze.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.stack](torch-torch-stack.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.swapaxes](torch-torch-swapaxes.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.swapdims](torch-torch-swapdims.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.t](torch-torch-t.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.take](torch-torch-take.md) | 是 | 支持fp16，fp32，int16，int32，int64，bool |
| [torch.take_along_dim](torch-torch-take_along_dim.md) | 是 | 支持fp32 |
| [torch.tensor_split](torch-torch-tensor_split.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.tile](torch-torch-tile.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 若入参... |
| [torch.transpose](torch-torch-transpose.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.unsqueeze](torch-torch-unsqueeze.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.vstack](torch-torch-vstack.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64 |
| [torch.where](torch-torch-where.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool 不支持8维度的shape |
| [torch.diag](torch-torch-diag.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64 |
| [torch.diag_embed](torch-torch-diag_embed.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.diagonal](torch-torch-diagonal.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.flatten](torch-torch-flatten.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.flip](torch-torch-flip.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.fliplr](torch-torch-fliplr.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.flipud](torch-torch-flipud.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.meshgrid](torch-torch-meshgrid.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.ravel](torch-torch-ravel.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.repeat_interleave](torch-torch-repeat_interleave.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool 输入张量在重复后得到输出，输出中元素个数需小于$2^{22... |
| [torch.resolve_conj](torch-torch-resolve_conj.md) | 是 | 支持fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.resolve_neg](torch-torch-resolve_neg.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |

## Generators

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.Generator](torch-torch-Generator.md) | 是 | - |
| [torch.Generator.device](torch-torch-Generator-device.md) | 是 | - |
| [torch.Generator.get_state](torch-torch-Generator-get_state.md) | 是 | - |
| [torch.Generator.initial_seed](torch-torch-Generator-initial_seed.md) | 是 | - |
| [torch.Generator.manual_seed](torch-torch-Generator-manual_seed.md) | 是 | - |
| [torch.Generator.seed](torch-torch-Generator-seed.md) | 是 | - |
| [torch.Generator.set_state](torch-torch-Generator-set_state.md) | 是 | - |

## Random sampling

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.seed](torch-torch-seed.md) | 是 | - |
| [torch.manual_seed](torch-torch-manual_seed.md) | 是 | - |
| [torch.initial_seed](torch-torch-initial_seed.md) | 是 | - |
| [torch.get_rng_state](torch-torch-get_rng_state.md) | 是 | - |
| [torch.set_rng_state](torch-torch-set_rng_state.md) | 是 | - |

## Serialization

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.save](torch-torch-save.md) | 是 | - |
| [torch.load](torch-torch-load.md) | 是 | - |

## Parallelism

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.get_num_threads](torch-torch-get_num_threads.md) | 是 | - |
| [torch.set_num_threads](torch-torch-set_num_threads.md) | 是 | - |
| [torch.get_num_interop_threads](torch-torch-get_num_interop_threads.md) | 是 | - |
| [torch.set_num_interop_threads](torch-torch-set_num_interop_threads.md) | 是 | - |

## Locally disabling gradient computation

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.no_grad](torch-torch-no_grad.md) | 是 | - |
| [torch.enable_grad](torch-torch-enable_grad.md) | 是 | - |
| [torch.autograd.grad_mode.set_grad_enabled](torch-torch-autograd-grad_mode-set_grad_enabled.md) | 是 | - |
| [torch.is_grad_enabled](torch-torch-is_grad_enabled.md) | 是 | - |
| [torch.autograd.grad_mode.inference_mode](torch-torch-autograd-grad_mode-inference_mode.md) | 是 | - |

## Math operations

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.abs](torch-torch-abs.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.absolute](torch-torch-absolute.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64 |
| [torch.acos](torch-torch-acos.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.acosh](torch-torch-acosh.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 可能回... |
| [torch.add](torch-torch-add.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.addcdiv](torch-torch-addcdiv.md) | 是 | 支持fp16，fp32，int64 在int64类型不支持三个tensor同时广播 |
| [torch.addcmul](torch-torch-addcmul.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int32，int64 在fp64，uint8，int8，int64类型不支持三个tensor... |
| [torch.angle](torch-torch-angle.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64 |
| [torch.asin](torch-torch-asin.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.asinh](torch-torch-asinh.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.atan](torch-torch-atan.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.atanh](torch-torch-atanh.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.atan2](torch-torch-atan2.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.bitwise_not](torch-torch-bitwise_not.md) | 是 | 支持uint8，int8，int16，int32，int64，bool |
| [torch.bitwise_and](torch-torch-bitwise_and.md) | 是 | 支持uint8，int8，int16，int32，int64，bool |
| [torch.bitwise_or](torch-torch-bitwise_or.md) | 是 | 支持uint8，int8，int16，int32，int64，bool |
| [torch.bitwise_xor](torch-torch-bitwise_xor.md) | 是 | 支持uint8，int8，int16，int32，int64，bool |
| [torch.bitwise_left_shift](torch-torch-bitwise_left_shift.md) | 是 | 支持uint8，int8，int16，int32，int64 |
| [torch.ceil](torch-torch-ceil.md) | 是 | 支持fp16，fp32 |
| [torch.clamp](torch-torch-clamp.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64 |
| [torch.clip](torch-torch-clip.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64 |
| [torch.copysign](torch-torch-copysign.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool 可能回退至CPU执行 |
| [torch.cos](torch-torch-cos.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.cosh](torch-torch-cosh.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.deg2rad](torch-torch-deg2rad.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.div](torch-torch-div.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.divide](torch-torch-divide.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.erf](torch-torch-erf.md) | 是 | 支持bf16，fp16，fp32，fp64，int64，bool |
| [torch.erfc](torch-torch-erfc.md) | 是 | 支持fp16，fp32，int64，bool |
| [torch.erfinv](torch-torch-erfinv.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.exp](torch-torch-exp.md) | 是 | 支持bf16，fp16，fp32，fp64，int64，bool |
| [torch.exp2](torch-torch-exp2.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.expm1](torch-torch-expm1.md) | 是 | 支持bf16，fp16，fp32，fp64，int64，bool |
| [torch.fix](torch-torch-fix.md) | 是 | 支持bf16，fp16，fp32 |
| [torch.float_power](torch-torch-float_power.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex128 |
| [torch.floor](torch-torch-floor.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64 |
| [torch.floor_divide](torch-torch-floor_divide.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64 |
| [torch.fmod](torch-torch-fmod.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int32，int64 |
| [torch.gradient](torch-torch-gradient.md) | 是 | 支持bf16，fp16，fp32，int8，int16，int32，int64 |
| [torch.ldexp](torch-torch-ldexp.md) | 是 | 支持fp16，fp64，complex64 |
| [torch.lerp](torch-torch-lerp.md) | 是 | 支持fp16，fp32 |
| [torch.log](torch-torch-log.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.log10](torch-torch-log10.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 当输入... |
| [torch.log1p](torch-torch-log1p.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.log2](torch-torch-log2.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.logaddexp](torch-torch-logaddexp.md) | 是 | 不支持double数据类型 |
| [torch.logaddexp2](torch-torch-logaddexp2.md) | 是 | 不支持double数据类型 |
| [torch.logical_and](torch-torch-logical_and.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.logical_not](torch-torch-logical_not.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.logical_or](torch-torch-logical_or.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.logical_xor](torch-torch-logical_xor.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.logit](torch-torch-logit.md) | 是 | 支持bf16，fp16，fp32 eps取值大于1时输出为nan，eps取值为1时输出为inf |
| [torch.mul](torch-torch-mul.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.multiply](torch-torch-multiply.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.nan_to_num](torch-torch-nan_to_num.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.neg](torch-torch-neg.md) | 是 | 支持bf16，fp16，fp32，int8，int32，int64 |
| [torch.negative](torch-torch-negative.md) | 是 | 支持bf16，fp16，fp32，int8，int32，int64，complex64，complex128 |
| [torch.positive](torch-torch-positive.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，complex64，complex128 |
| [torch.pow](torch-torch-pow.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64 |
| [torch.rad2deg](torch-torch-rad2deg.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.real](torch-torch-real.md) | 是 | 支持fp16，fp32，complex64，complex128 |
| [torch.reciprocal](torch-torch-reciprocal.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.remainder](torch-torch-remainder.md) | 是 | 支持bf16，fp16，fp32，fp64，int32，int64 |
| [torch.round](torch-torch-round.md) | 是 | 支持bf16，fp16，fp32，fp64，int32，int64 |
| [torch.rsqrt](torch-torch-rsqrt.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.sigmoid](torch-torch-sigmoid.md) | 是 | 支持fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.sign](torch-torch-sign.md) | 是 | 支持bf16，fp16，fp32，fp64，int32，int64，bool |
| [torch.sin](torch-torch-sin.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.sinh](torch-torch-sinh.md) | 是 | 支持fp16，fp32，fp64 |
| [torch.softmax](torch-torch-softmax.md) | 是 | 支持bf16，fp16，fp32，fp64 支持Named Tensor |
| [torch.sqrt](torch-torch-sqrt.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.square](torch-torch-square.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.sub](torch-torch-sub.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64 |
| [torch.tan](torch-torch-tan.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 取值范... |
| [torch.tanh](torch-torch-tanh.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.true_divide](torch-torch-true_divide.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.trunc](torch-torch-trunc.md) | 是 | 支持fp16，fp32 可能回退至CPU执行 |
| [torch.xlogy](torch-torch-xlogy.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.argmax](torch-torch-argmax.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64 |
| [torch.argmin](torch-torch-argmin.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64 |
| [torch.amax](torch-torch-amax.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.amin](torch-torch-amin.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.all](torch-torch-all.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.any](torch-torch-any.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.max](torch-torch-max.md) | 是 | 支持bf16，fp16，fp32，int64，bool |
| [torch.min](torch-torch-min.md) | 是 | 支持bf16，fp16，fp32，int64，bool |
| [torch.dist](torch-torch-dist.md) | 是 | 支持bf16，fp16，fp32 |
| [torch.mean](torch-torch-mean.md) | 是 | 支持bf16，fp16，fp32，fp64，complex64，complex128 |
| [torch.median](torch-torch-median.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64 |
| [torch.nansum](torch-torch-nansum.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.prod](torch-torch-prod.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.std](torch-torch-std.md) | 是 | 可能回退至CPU执行 |
| [torch.std_mean](torch-torch-std_mean.md) | 否 | - |
| [torch.sum](torch-torch-sum.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool 不支持dtype参数 |
| [torch.unique](torch-torch-unique.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool 带dim场景不支持fp16 在输入包含0的情况下... |
| [torch.unique_consecutive](torch-torch-unique_consecutive.md) | 是 | 支持fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.var](torch-torch-var.md) | 是 | 支持fp16，fp32 |
| [torch.var_mean](torch-torch-var_mean.md) | 否 | - |
| [torch.count_nonzero](torch-torch-count_nonzero.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.allclose](torch-torch-allclose.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.eq](torch-torch-eq.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.equal](torch-torch-equal.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.ge](torch-torch-ge.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.greater_equal](torch-torch-greater_equal.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.gt](torch-torch-gt.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.greater](torch-torch-greater.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.isclose](torch-torch-isclose.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.isfinite](torch-torch-isfinite.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.isinf](torch-torch-isinf.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.isposinf](torch-torch-isposinf.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.isneginf](torch-torch-isneginf.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.isnan](torch-torch-isnan.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.le](torch-torch-le.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.less_equal](torch-torch-less_equal.md) | 是 | 支持fp16，fp32，fp64，uint8，int8，int16，int32，int64 |
| [torch.lt](torch-torch-lt.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.less](torch-torch-less.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.ne](torch-torch-ne.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.not_equal](torch-torch-not_equal.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.stft](torch-torch-stft.md) | 是 | 支持fp32，fp64，complex64，complex128 若算子超时，需要用官方接口set_op_execute_time_out进行设置，调高超时阈值... |
| [torch.hann_window](torch-torch-hann_window.md) | 是 | 支持bf16，fp16，fp32 数据类型为fp32时，参数window_length在大于10000的情况下，计算结果可能存在误差 |
| [torch.bincount](torch-torch-bincount.md) | 是 | 支持uint8，int8，int16，int32，int64 weights维度需与input维度一致 |
| [torch.broadcast_tensors](torch-torch-broadcast_tensors.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.broadcast_to](torch-torch-broadcast_to.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.cdist](torch-torch-cdist.md) | 是 | 支持bf16，fp16，fp32 当 p=2.0 时，"compute_mode"仅支持"donot_use_mm_for_euclid_dist"模式，传入其... |
| [torch.clone](torch-torch-clone.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.combinations](torch-torch-combinations.md) | 是 | 支持fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.cov](torch-torch-cov.md) | 是 | 支持fp32 |
| [torch.cross](torch-torch-cross.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，complex64，complex128 两个输入的shape要保持一致 |
| [torch.cummax](torch-torch-cummax.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.cummin](torch-torch-cummin.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool 输入为int32时，数值范围在[-1677721... |
| [torch.cumprod](torch-torch-cumprod.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64 |
| [torch.cumsum](torch-torch-cumsum.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 支持N... |
| [torch.diff](torch-torch-diff.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.einsum](torch-torch-einsum.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.kron](torch-torch-kron.md) | 是 | 不支持5维度及以上输入 |
| [torch.histc](torch-torch-histc.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64 当输入tensor值处于计数区间交界时，归于左区间计数还是右区间计数可能存在误... |
| [torch.roll](torch-torch-roll.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int32，int64，bool |
| [torch.searchsorted](torch-torch-searchsorted.md) | 是 | 支持fp16，fp32，fp64，uint8，int8，int16，int32，int64 |
| [torch.tensordot](torch-torch-tensordot.md) | 是 | 支持fp16，fp32 |
| [torch.tril](torch-torch-tril.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.tril_indices](torch-torch-tril_indices.md) | 是 | - |
| [torch.triu](torch-torch-triu.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.triu_indices](torch-torch-triu_indices.md) | 是 | - |
| [torch.unflatten](torch-torch-unflatten.md) | 是 | - |
| [torch.view_as_real](torch-torch-view_as_real.md) | 是 | 支持complex64，complex128 |
| [torch.view_as_complex](torch-torch-view_as_complex.md) | 是 | 支持fp32，fp64 |
| [torch.addbmm](torch-torch-addbmm.md) | 是 | 支持fp16，fp32 |
| [torch.addmm](torch-torch-addmm.md) | 是 | 支持bf16，fp16，fp32 |
| [torch.addmv](torch-torch-addmv.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64 |
| [torch.addr](torch-torch-addr.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.baddbmm](torch-torch-baddbmm.md) | 是 | 支持bf16，fp16，fp32 |
| [torch.bmm](torch-torch-bmm.md) | 是 | 支持bf16，fp16，fp32 |
| [torch.dot](torch-torch-dot.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int32 |
| [torch.slogdet](torch-torch-slogdet.md) | 是 | 支持fp32，complex64，complex128 可能回退至CPU执行 |
| [torch.matmul](torch-torch-matmul.md) | 是 | 支持bf16，fp16，fp32 支持Named Tensor 输入最大支持6维 |
| [torch.mm](torch-torch-mm.md) | 是 | 支持bf16，fp16，fp32 |
| [torch.outer](torch-torch-outer.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.qr](torch-torch-qr.md) | 是 | - |
| [torch.trapezoid](torch-torch-trapezoid.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64 |
| [torch.bucketize](torch-torch-bucketize.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64 |
| [torch.cartesian_prod](torch-torch-cartesian_prod.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.mv](torch-torch-mv.md) | 是 | 支持fp16，fp32 |

## Utilities

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.set_default_dtype](torch-torch-set_default_dtype.md) | 是 | - |
| [torch.get_default_dtype](torch-torch-get_default_dtype.md) | 是 | - |
| [torch.set_default_device](torch-torch-set_default_device.md) | 是 | - |
| [torch.compiled_with_cxx11_abi](torch-torch-compiled_with_cxx11_abi.md) | 是 | - |
| [torch.result_type](torch-torch-result_type.md) | 是 | 支持fp32 |
| [torch.can_cast](torch-torch-can_cast.md) | 是 | - |
| [torch.promote_types](torch-torch-promote_types.md) | 是 | - |
| [torch.use_deterministic_algorithms](torch-torch-use_deterministic_algorithms.md) | 是 | 同时设置HCCL_DETERMINISTIC和torch.use_deterministic_algorithms时，若HCCL_DETERMINISTIC开启... |
| [torch.are_deterministic_algorithms_enabled](torch-torch-are_deterministic_algorithms_enabled.md) | 是 | - |
| [torch.is_deterministic_algorithms_warn_only_enabled](torch-torch-is_deterministic_algorithms_warn_only_enabled.md) | 否 | - |
| [torch.set_warn_always](torch-torch-set_warn_always.md) | 是 | - |
| [torch.is_warn_always_enabled](torch-torch-is_warn_always_enabled.md) | 是 | - |
| [torch._assert](torch-torch-_assert.md) | 是 | - |

## Reduction Ops

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.logsumexp](torch-torch-logsumexp.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.norm](torch-torch-norm.md) | 是 | 支持bf16，fp16，fp32，fp64 参数p为负数时，计算结果可能存在精度误差 参数dim指定为输入tensor中shape维度值为1的轴时，计算结果可能... |
| [torch.nanquantile](torch-torch-nanquantile.md) | 否 | - |

## Comparison Ops

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.argsort](torch-torch-argsort.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64 |
| [torch.kthvalue](torch-torch-kthvalue.md) | 是 | 支持fp16，fp32，int32 |
| [torch.sort](torch-torch-sort.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64 |
| [torch.topk](torch-torch-topk.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64 不支持sorted=False场景 |
| [torch.msort](torch-torch-msort.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64 |

## BLAS and LAPACK Operations

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.vdot](torch-torch-vdot.md) | 是 | 支持fp16，fp32 |

## Other Operations

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.broadcast_shapes](torch-torch-broadcast_shapes.md) | 是 | - |

## 其他

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.quasirandom.SobolEngine.draw](torch-torch-quasirandom-SobolEngine-draw.md) | 是 | 支持fp32，fp64 |
| [torch.default_generator](torch-torch-default_generator.md) | 是 | - |
| [torch.SymInt](torch-torch-SymInt.md) | 是 | 支持fp32 |
| [torch.SymFloat](torch-torch-SymFloat.md) | 是 | 支持fp32 |
| [torch.SymBool](torch-torch-SymBool.md) | 是 | 支持fp32 |
| [torch.Tag](torch-torch-Tag.md) | 是 | - |
| [torch.Tag.name](torch-torch-Tag-name.md) | 是 | - |
| [torch.is_tensor](torch-torch-is_tensor.md) | 是 | - |
| [torch.is_storage](torch-torch-is_storage.md) | 是 | - |
| [torch.is_complex](torch-torch-is_complex.md) | 是 | 支持complex64，complex128 |
| [torch.is_conj](torch-torch-is_conj.md) | 是 | - |
| [torch.is_floating_point](torch-torch-is_floating_point.md) | 是 | - |
| [torch.is_nonzero](torch-torch-is_nonzero.md) | 是 | - |
| [torch.set_default_tensor_type](torch-torch-set_default_tensor_type.md) | 是 | 不支持传入torch.npu.DtypeTensor类型 |
| [torch.numel](torch-torch-numel.md) | 是 | - |
| [torch.set_printoptions](torch-torch-set_printoptions.md) | 是 | - |
| [torch.set_flush_denormal](torch-torch-set_flush_denormal.md) | 是 | - |
| [torch.argwhere](torch-torch-argwhere.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.concatenate](torch-torch-concatenate.md) | 是 | 支持bf16，fp16，fp32，int64，bool，complex64 |
| [torch.dsplit](torch-torch-dsplit.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.hsplit](torch-torch-hsplit.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.diagonal_scatter](torch-torch-diagonal_scatter.md) | 是 | 支持bf16，fp16，fp32，int16，int32，int64，bool |
| [torch.select_scatter](torch-torch-select_scatter.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.slice_scatter](torch-torch-slice_scatter.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.vsplit](torch-torch-vsplit.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.is_inference_mode_enabled](torch-torch-is_inference_mode_enabled.md) | 是 | - |
| [torch.arccos](torch-torch-arccos.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.arccosh](torch-torch-arccosh.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.arcsin](torch-torch-arcsin.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.arcsinh](torch-torch-arcsinh.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.arctan](torch-torch-arctan.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.arctanh](torch-torch-arctanh.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.arctan2](torch-torch-arctan2.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.sgn](torch-torch-sgn.md) | 是 | 支持bf16，fp16，fp32，int32，int64，bool，complex64，complex128 |
| [torch.aminmax](torch-torch-aminmax.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.isin](torch-torch-isin.md) | 是 | 双tensor输入的场景约束如下： - 支持fp16，fp32，uint8，int8，int16，int32，int64 - 第一个输入tensor维度不能大于... |
| [torch.maximum](torch-torch-maximum.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.minimum](torch-torch-minimum.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.atleast_1d](torch-torch-atleast_1d.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.atleast_2d](torch-torch-atleast_2d.md) | 是 | 支持fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.atleast_3d](torch-torch-atleast_3d.md) | 是 | 支持fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.block_diag](torch-torch-block_diag.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.cumulative_trapezoid](torch-torch-cumulative_trapezoid.md) | 是 | 支持fp16，fp32，fp64，uint8，int8，int16，int32，int64 |
| [torch.set_deterministic_debug_mode](torch-torch-set_deterministic_debug_mode.md) | 是 | - |
| [torch.get_deterministic_debug_mode](torch-torch-get_deterministic_debug_mode.md) | 是 | - |
| [torch.set_float32_matmul_precision](torch-torch-set_float32_matmul_precision.md) | 是 | - |
| [torch.get_float32_matmul_precision](torch-torch-get_float32_matmul_precision.md) | 是 | - |
| [torch.vmap](torch-torch-vmap.md) | 是 | - |
| [torch.sym_float](torch-torch-sym_float.md) | 是 | 支持fp32 |
| [torch.sym_int](torch-torch-sym_int.md) | 是 | 支持fp32 |
| [torch.sym_max](torch-torch-sym_max.md) | 是 | 支持fp32 |
| [torch.sym_min](torch-torch-sym_min.md) | 是 | 支持fp32 |
| [torch.sym_not](torch-torch-sym_not.md) | 是 | 支持fp32 |
| [torch.compile](torch-torch-compile.md) | 是 | backend可支持npugraphs，整体功能与backend="cudagraphs"一致 |
| [torch._foreach_sqrt](torch-torch-_foreach_sqrt.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch._foreach_asin](torch-torch-_foreach_asin.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch._foreach_neg_](torch-torch-_foreach_neg_.md) | 是 | 支持bf16，fp16，fp32，int8，int32，int64 |
