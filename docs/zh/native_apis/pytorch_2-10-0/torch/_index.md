# torch

> [!NOTE]
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。

## Generators

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.Generator](torch-Generator.md) | 是 | - |
| [torch.Generator.device](torch-Generator-device.md) | 是 | - |
| [torch.Generator.get_state](torch-Generator-get_state.md) | 是 | - |
| [torch.Generator.initial_seed](torch-Generator-initial_seed.md) | 是 | - |
| [torch.Generator.manual_seed](torch-Generator-manual_seed.md) | 是 | - |
| [torch.Generator.seed](torch-Generator-seed.md) | 是 | - |
| [torch.Generator.set_state](torch-Generator-set_state.md) | 是 | - |

## Random sampling

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.seed](torch-seed.md) | 是 | - |
| [torch.manual_seed](torch-manual_seed.md) | 是 | - |
| [torch.initial_seed](torch-initial_seed.md) | 是 | - |
| [torch.get_rng_state](torch-get_rng_state.md) | 是 | - |
| [torch.set_rng_state](torch-set_rng_state.md) | 是 | - |

## Serialization

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.save](torch-save.md) | 是 | - |
| [torch.load](torch-load.md) | 是 | - |

## Parallelism

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.get_num_threads](torch-get_num_threads.md) | 是 | - |
| [torch.set_num_threads](torch-set_num_threads.md) | 是 | - |
| [torch.get_num_interop_threads](torch-get_num_interop_threads.md) | 是 | - |
| [torch.set_num_interop_threads](torch-set_num_interop_threads.md) | 是 | - |

## Locally disabling gradient computation

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.no_grad](torch-no_grad.md) | 是 | - |
| [torch.enable_grad](torch-enable_grad.md) | 是 | - |
| [torch.autograd.grad_mode.set_grad_enabled](torch-autograd-grad_mode-set_grad_enabled.md) | 是 | - |
| [torch.is_grad_enabled](torch-is_grad_enabled.md) | 是 | - |
| [torch.autograd.grad_mode.inference_mode](torch-autograd-grad_mode-inference_mode.md) | 是 | - |

## Math operations

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.abs](torch-abs.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.absolute](torch-absolute.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64 |
| [torch.acos](torch-acos.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.acosh](torch-acosh.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128<br>可能回退至CPU执行 |
| [torch.add](torch-add.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.addcdiv](torch-addcdiv.md) | 是 | 支持fp16，fp32，int64<br>在int64类型不支持三个tensor同时广播 |
| [torch.addcmul](torch-addcmul.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int32，int64<br>在fp64，uint8，int8，int64类型不支持三个tensor同时广播 |
| [torch.angle](torch-angle.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64 |
| [torch.asin](torch-asin.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.asinh](torch-asinh.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.atan](torch-atan.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.atanh](torch-atanh.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.atan2](torch-atan2.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.bitwise_not](torch-bitwise_not.md) | 是 | 支持uint8，int8，int16，int32，int64，bool |
| [torch.bitwise_and](torch-bitwise_and.md) | 是 | 支持uint8，int8，int16，int32，int64，bool |
| [torch.bitwise_or](torch-bitwise_or.md) | 是 | 支持uint8，int8，int16，int32，int64，bool |
| [torch.bitwise_xor](torch-bitwise_xor.md) | 是 | 支持uint8，int8，int16，int32，int64，bool |
| [torch.bitwise_left_shift](torch-bitwise_left_shift.md) | 是 | 支持uint8，int8，int16，int32，int64 |
| [torch.ceil](torch-ceil.md) | 是 | 支持fp16，fp32 |
| [torch.clamp](torch-clamp.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64 |
| [torch.clip](torch-clip.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64 |
| [torch.copysign](torch-copysign.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool<br>可能回退至CPU执行 |
| [torch.cos](torch-cos.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.cosh](torch-cosh.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.deg2rad](torch-deg2rad.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.div](torch-div.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.divide](torch-divide.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.erf](torch-erf.md) | 是 | 支持bf16，fp16，fp32，fp64，int64，bool |
| [torch.erfc](torch-erfc.md) | 是 | 支持fp16，fp32，int64，bool |
| [torch.erfinv](torch-erfinv.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.exp](torch-exp.md) | 是 | 支持bf16，fp16，fp32，fp64，int64，bool，complex64，complex128 |
| [torch.exp2](torch-exp2.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.expm1](torch-expm1.md) | 是 | 支持bf16，fp16，fp32，fp64，int64，bool |
| [torch.fix](torch-fix.md) | 是 | 支持bf16，fp16，fp32 |
| [torch.float_power](torch-float_power.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex128 |
| [torch.floor](torch-floor.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64 |
| [torch.floor_divide](torch-floor_divide.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64 |
| [torch.fmod](torch-fmod.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int32，int64 |
| [torch.gradient](torch-gradient.md) | 是 | 支持bf16，fp16，fp32，int8，int16，int32，int64 |
| [torch.ldexp](torch-ldexp.md) | 是 | 支持fp16，fp64，complex64 |
| [torch.lerp](torch-lerp.md) | 是 | 支持fp16，fp32 |
| [torch.log](torch-log.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.log10](torch-log10.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128<br>当输入input为uint8，int8，int16，int32，int64，bool时，输出out必须为fp32<br>其余支持数据类型输出out和输入input保持一致 |
| [torch.log1p](torch-log1p.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.log2](torch-log2.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.logaddexp](torch-logaddexp.md) | 是 | 不支持double数据类型 |
| [torch.logaddexp2](torch-logaddexp2.md) | 是 | 不支持double数据类型 |
| [torch.logical_and](torch-logical_and.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.logical_not](torch-logical_not.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.logical_or](torch-logical_or.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.logical_xor](torch-logical_xor.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.logit](torch-logit.md) | 是 | 支持bf16，fp16，fp32<br>eps取值大于1时输出为nan，eps取值为1时输出为inf |
| [torch.mul](torch-mul.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.multiply](torch-multiply.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.nan_to_num](torch-nan_to_num.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.neg](torch-neg.md) | 是 | 支持bf16，fp16，fp32，int8，int32，int64，complex64，complex128 |
| [torch.negative](torch-negative.md) | 是 | 支持bf16，fp16，fp32，int8，int32，int64，complex64，complex128 |
| [torch.positive](torch-positive.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，complex64，complex128 |
| [torch.pow](torch-pow.md) | 是 | 支持bf16，fp16，fp32，fp64，int16，int64 |
| [torch.rad2deg](torch-rad2deg.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.real](torch-real.md) | 是 | 支持fp16，fp32，complex64，complex128 |
| [torch.reciprocal](torch-reciprocal.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.remainder](torch-remainder.md) | 是 | 支持fp16，fp32，int16，int32，int64 |
| [torch.round](torch-round.md) | 是 | 支持bf16，fp16，fp32，fp64，int32，int64 |
| [torch.rsqrt](torch-rsqrt.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.sigmoid](torch-sigmoid.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.sign](torch-sign.md) | 是 | 支持bf16，fp16，fp32，int32，int64，bool |
| [torch.sin](torch-sin.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.sinh](torch-sinh.md) | 是 | 支持fp16，fp32，fp64 |
| [torch.softmax](torch-softmax.md) | 是 | 支持fp32<br>支持Named Tensor |
| [torch.sqrt](torch-sqrt.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.square](torch-square.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.sub](torch-sub.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64 |
| [torch.tan](torch-tan.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128<br>取值范围[-65504,65504] |
| [torch.tanh](torch-tanh.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.true_divide](torch-true_divide.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.trunc](torch-trunc.md) | 是 | 支持fp16，fp32<br>可能回退至CPU执行 |
| [torch.xlogy](torch-xlogy.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.argmax](torch-argmax.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64 |
| [torch.argmin](torch-argmin.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64 |
| [torch.amax](torch-amax.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.amin](torch-amin.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.all](torch-all.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.any](torch-any.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.max](torch-max.md) | 是 | 支持bf16，fp16，fp32，int64，bool |
| [torch.min](torch-min.md) | 是 | 支持bf16，fp16，fp32，int64，bool |
| [torch.dist](torch-dist.md) | 是 | 支持bf16，fp16，fp32 |
| [torch.mean](torch-mean.md) | 是 | 支持bf16，fp16，fp32，complex64，complex128 |
| [torch.median](torch-median.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64 |
| [torch.nansum](torch-nansum.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.prod](torch-prod.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.std](torch-std.md) | 是 | 可能回退至CPU执行 |
| [torch.std_mean](torch-std_mean.md) | 否 | - |
| [torch.sum](torch-sum.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool<br>不支持dtype参数 |
| [torch.unique](torch-unique.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool<br>带dim场景不支持fp16<br>在输入包含0的情况下，输出中可能会包含正0和负0，而非只输出一个0 |
| [torch.unique_consecutive](torch-unique_consecutive.md) | 否 | - |
| [torch.var](torch-var.md) | 是 | 支持fp16，fp32 |
| [torch.var_mean](torch-var_mean.md) | 否 | - |
| [torch.count_nonzero](torch-count_nonzero.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.allclose](torch-allclose.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.eq](torch-eq.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.equal](torch-equal.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.ge](torch-ge.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.greater_equal](torch-greater_equal.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.gt](torch-gt.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.greater](torch-greater.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.isclose](torch-isclose.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.isfinite](torch-isfinite.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.isinf](torch-isinf.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.isposinf](torch-isposinf.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.isneginf](torch-isneginf.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.isnan](torch-isnan.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.le](torch-le.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.less_equal](torch-less_equal.md) | 是 | 支持fp16，fp32，fp64，uint8，int8，int16，int32，int64 |
| [torch.lt](torch-lt.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.less](torch-less.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.ne](torch-ne.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.not_equal](torch-not_equal.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.stft](torch-stft.md) | 是 | 支持fp32，fp64，complex64，complex128<br>若算子超时，需要用官方接口set_op_execute_time_out进行设置，调高超时阈值判断时间 |
| [torch.hann_window](torch-hann_window.md) | 是 | 支持bf16，fp16，fp32<br>数据类型为fp32时，参数window_length在大于10000的情况下，计算结果可能存在误差 |
| [torch.bincount](torch-bincount.md) | 是 | 支持uint8，int8，int16，int32，int64<br>weights维度需与input维度一致 |
| [torch.broadcast_tensors](torch-broadcast_tensors.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.broadcast_to](torch-broadcast_to.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.cdist](torch-cdist.md) | 是 | 支持bf16，fp16，fp32<br>当 p=2.0 时，"compute_mode"仅支持"donot_use_mm_for_euclid_dist"模式，传入其他值会自动修改为此模式 |
| [torch.clone](torch-clone.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.combinations](torch-combinations.md) | 是 | 支持fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.cov](torch-cov.md) | 是 | 支持fp32 |
| [torch.cross](torch-cross.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，complex64，complex128<br>两个输入的shape要保持一致 |
| [torch.cummax](torch-cummax.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.cummin](torch-cummin.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool<br>输入为int32时，数值范围在[-16777216, 16777216]内 |
| [torch.cumprod](torch-cumprod.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64 |
| [torch.cumsum](torch-cumsum.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128<br>支持Named Tensor |
| [torch.diff](torch-diff.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.einsum](torch-einsum.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.kron](torch-kron.md) | 是 | 不支持5维度及以上输入 |
| [torch.histc](torch-histc.md) | 是 | 支持fp16，fp32<br>当输入tensor值处于计数区间交界时，归于左区间计数还是右区间计数可能存在误差 |
| [torch.roll](torch-roll.md) | 是 | 支持fp16，fp32，int32，int64，bool |
| [torch.searchsorted](torch-searchsorted.md) | 是 | 支持fp16，fp32，fp64，uint8，int8，int16，int32，int64 |
| [torch.tensordot](torch-tensordot.md) | 是 | 支持fp16，fp32 |
| [torch.tril](torch-tril.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.tril_indices](torch-tril_indices.md) | 是 | - |
| [torch.triu](torch-triu.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.triu_indices](torch-triu_indices.md) | 是 | - |
| [torch.unflatten](torch-unflatten.md) | 是 | - |
| [torch.view_as_real](torch-view_as_real.md) | 是 | 支持complex64，complex128 |
| [torch.view_as_complex](torch-view_as_complex.md) | 是 | 支持fp32，fp64 |
| [torch.addbmm](torch-addbmm.md) | 是 | 支持fp16，fp32 |
| [torch.addmm](torch-addmm.md) | 是 | 支持fp16，fp32 |
| [torch.addmv](torch-addmv.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64 |
| [torch.addr](torch-addr.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.baddbmm](torch-baddbmm.md) | 是 | 支持bf16，fp16，fp32 |
| [torch.bmm](torch-bmm.md) | 是 | 支持fp16，fp32 |
| [torch.dot](torch-dot.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int32 |
| [torch.slogdet](torch-slogdet.md) | 是 | 支持fp32，complex64，complex128<br>可能回退至CPU执行 |
| [torch.matmul](torch-matmul.md) | 是 | 支持fp16，fp32<br>支持Named Tensor<br>输入最大支持6维 |
| [torch.mm](torch-mm.md) | 是 | 支持fp16，fp32 |
| [torch.outer](torch-outer.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.qr](torch-qr.md) | 是 | - |
| [torch.trapezoid](torch-trapezoid.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64 |
| [torch.bucketize](torch-bucketize.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64 |
| [torch.cartesian_prod](torch-cartesian_prod.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.mv](torch-mv.md) | 是 | 支持fp16，fp32 |

## Utilities

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.set_default_dtype](torch-set_default_dtype.md) | 是 | - |
| [torch.get_default_dtype](torch-get_default_dtype.md) | 是 | - |
| [torch.set_default_device](torch-set_default_device.md) | 是 | - |
| [torch.compiled_with_cxx11_abi](torch-compiled_with_cxx11_abi.md) | 是 | - |
| [torch.result_type](torch-result_type.md) | 是 | 支持fp32 |
| [torch.can_cast](torch-can_cast.md) | 是 | - |
| [torch.promote_types](torch-promote_types.md) | 是 | - |
| [torch.use_deterministic_algorithms](torch-use_deterministic_algorithms.md) | 是 | 同时设置HCCL_DETERMINISTIC和torch.use_deterministic_algorithms时，若HCCL_DETERMINISTIC开启确定性则hccl接口启用确定性，否则hccl确定性由torch.use_deterministic_algorithms接口控制 |
| [torch.are_deterministic_algorithms_enabled](torch-are_deterministic_algorithms_enabled.md) | 是 | - |
| [torch.is_deterministic_algorithms_warn_only_enabled](torch-is_deterministic_algorithms_warn_only_enabled.md) | 否 | - |
| [torch.set_warn_always](torch-set_warn_always.md) | 是 | - |
| [torch.is_warn_always_enabled](torch-is_warn_always_enabled.md) | 是 | - |
| [torch._assert](torch-_assert.md) | 是 | - |

## Creation Ops

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.tensor](torch-tensor.md) | 是 | - |
| [torch.sparse_coo_tensor](torch-sparse_coo_tensor.md) | 是 | indices支持int32，int64<br>values支持fp16，fp32，int32<br>dtype参数与values的dtype保持一致 |
| [torch.sparse_csr_tensor](torch-sparse_csr_tensor.md) | 否 | - |
| [torch.sparse_csc_tensor](torch-sparse_csc_tensor.md) | 否 | - |
| [torch.sparse_bsr_tensor](torch-sparse_bsr_tensor.md) | 否 | - |
| [torch.sparse_bsc_tensor](torch-sparse_bsc_tensor.md) | 否 | - |
| [torch.asarray](torch-asarray.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.as_tensor](torch-as_tensor.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.as_strided](torch-as_strided.md) | 是 | 支持fp32 |
| [torch.from_numpy](torch-from_numpy.md) | 是 | 支持输出fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.from_dlpack](torch-from_dlpack.md) | 否 | - |
| [torch.frombuffer](torch-frombuffer.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.zeros](torch-zeros.md) | 是 | - |
| [torch.zeros_like](torch-zeros_like.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.ones](torch-ones.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.ones_like](torch-ones_like.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.arange](torch-arange.md) | 是 | 支持bf16，fp16，fp32，fp64，int32，int64 |
| [torch.range](torch-range.md) | 是 | - |
| [torch.linspace](torch-linspace.md) | 是 | 支持bf16，fp16，fp32，fp64，int16，int32，int64，bool，complex64，complex128<br>创建序列大小为steps的1维向量 |
| [torch.eye](torch-eye.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.empty](torch-empty.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.empty_like](torch-empty_like.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.empty_strided](torch-empty_strided.md) | 是 | - |
| [torch.full](torch-full.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.full_like](torch-full_like.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.quantize_per_tensor](torch-quantize_per_tensor.md) | 否 | - |
| [torch.quantize_per_channel](torch-quantize_per_channel.md) | 否 | - |
| [torch.dequantize](torch-dequantize.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.complex](torch-complex.md) | 是 | - |
| [torch.polar](torch-polar.md) | 是 | 支持fp32<br>入参abs和angle的维度需相等 |
| [torch.heaviside](torch-heaviside.md) | 否 | - |
| [torch.bernoulli](torch-bernoulli.md) | 是 | 支持fp16，fp32，fp64 |
| [torch.multinomial](torch-multinomial.md) | 是 | 支持fp16，fp32 |
| [torch.normal](torch-normal.md) | 是 | 支持fp16，fp32 |
| [torch.poisson](torch-poisson.md) | 否 | - |
| [torch.rand](torch-rand.md) | 是 | - |
| [torch.rand_like](torch-rand_like.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64<br>遵循PyTorch社区规范，不再支持对bool类型数据进行处理。针对存量bool类型数据可以通过如下方案进行替换：如果需要输出全True，可以采用torch.bernoulli(input, 1)。如果需要输出均匀分布的bool类型，则采用torch.bernoulli(input, 0.5) |
| [torch.randint](torch-randint.md) | 是 | - |
| [torch.randint_like](torch-randint_like.md) | 是 | 支持fp16，fp32，int64 |
| [torch.randn](torch-randn.md) | 是 | - |
| [torch.randn_like](torch-randn_like.md) | 是 | 支持fp32 |
| [torch.randperm](torch-randperm.md) | 是 | - |

## Indexing, Slicing, Joining, Mutating Ops

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.cat](torch-cat.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.concat](torch-concat.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64 |
| [torch.conj](torch-conj.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.chunk](torch-chunk.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.dstack](torch-dstack.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64 |
| [torch.gather](torch-gather.md) | 是 | 支持fp16，fp32，int16，int32，int64，bool<br>index维度需与input维度一致 |
| [torch.hstack](torch-hstack.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64 |
| [torch.index_add](torch-index_add.md) | 是 | 支持fp16，fp32，int64，bool |
| [torch.index_copy](torch-index_copy.md) | 是 | 支持fp32 |
| [torch.index_reduce](torch-index_reduce.md) | 是 | 可能回退至CPU执行 |
| [torch.index_select](torch-index_select.md) | 是 | 支持bf16，fp16，fp32，int16，int32，int64，bool |
| [torch.masked_select](torch-masked_select.md) | 是 | 支持fp16，fp32，int16，int32，int64，bool |
| [torch.movedim](torch-movedim.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.moveaxis](torch-moveaxis.md) | 是 | 支持fp32，int64，complex128 |
| [torch.narrow](torch-narrow.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.narrow_copy](torch-narrow_copy.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool<br>可能回退至CPU执行 |
| [torch.nonzero](torch-nonzero.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.permute](torch-permute.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.reshape](torch-reshape.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.row_stack](torch-row_stack.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64 |
| [torch.scatter](torch-scatter.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128<br>可能回退至CPU执行 |
| [torch.scatter_reduce](torch-scatter_reduce.md) | 否 | - |
| [torch.split](torch-split.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.squeeze](torch-squeeze.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.stack](torch-stack.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.swapaxes](torch-swapaxes.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.swapdims](torch-swapdims.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.t](torch-t.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.take](torch-take.md) | 是 | 支持fp16，fp32，int16，int32，int64，bool |
| [torch.take_along_dim](torch-take_along_dim.md) | 是 | 支持fp32 |
| [torch.tensor_split](torch-tensor_split.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.tile](torch-tile.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128<br>若入参dims的长度小于input.shape的长度，则会在dims前自动补全1，使其长度与 input.shape对齐。补全后的dims，需要满足如下限制：<br>- 当需要对第一根轴进行重复时，最多允许同时对4个维度进行重复操作（即dims中大于1的元素个数 ≤ 4），例如：不支持torch.tile(input, [2, 3, 4, 5, 6]) ，支持torch.tile(input, [2, 3, 1, 5, 6])<br>- 当不需要对第一根轴进行重复时，最多允许同时对3个维度进行重复操作（即dims中大于1的元素个数 ≤ 3），例如：不支持torch.tile(input, [1, 3, 4, 5, 6]) ，支持torch.tile(input, [1, 3, 1, 5, 6])<br>- 若执行反向计算，输入Tensor的维度数与入参dims中大于1的元素个数之和不得超过8 |
| [torch.transpose](torch-transpose.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.unsqueeze](torch-unsqueeze.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.vstack](torch-vstack.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64 |
| [torch.where](torch-where.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool<br>不支持8维度的shape |
| [torch.diag](torch-diag.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64 |
| [torch.diag_embed](torch-diag_embed.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.diagonal](torch-diagonal.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.flatten](torch-flatten.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.flip](torch-flip.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.fliplr](torch-fliplr.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.flipud](torch-flipud.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.meshgrid](torch-meshgrid.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.ravel](torch-ravel.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.repeat_interleave](torch-repeat_interleave.md) | 是 | 支持fp16，fp32，int16，int32，int64，bool<br>输入张量在重复后得到输出，输出中元素个数需小于$2^{22}$ |
| [torch.resolve_conj](torch-resolve_conj.md) | 是 | 支持fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.resolve_neg](torch-resolve_neg.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |

## Reduction Ops

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.logsumexp](torch-logsumexp.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.norm](torch-norm.md) | 是 | 支持bf16，fp16，fp32，fp64<br>参数p为负数时，计算结果可能存在精度误差<br>参数dim指定为输入tensor中shape维度值为1的轴时，计算结果可能存在精度误差 |
| [torch.nanquantile](torch-nanquantile.md) | 否 | - |

## Comparison Ops

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.argsort](torch-argsort.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64 |
| [torch.kthvalue](torch-kthvalue.md) | 是 | 支持fp16，fp32，int32 |
| [torch.sort](torch-sort.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64 |
| [torch.topk](torch-topk.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64<br>不支持sorted=False场景 |
| [torch.msort](torch-msort.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64 |

## BLAS and LAPACK Operations

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.vdot](torch-vdot.md) | 是 | 支持fp16，fp32 |

## Other Operations

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.broadcast_shapes](torch-broadcast_shapes.md) | 是 | - |

## Other

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.default_generator](torch-default_generator.md) | 是 | - |
| [torch.SymInt](torch-SymInt.md) | 是 | 支持fp32 |
| [torch.SymFloat](torch-SymFloat.md) | 是 | 支持fp32 |
| [torch.SymBool](torch-SymBool.md) | 是 | 支持fp32 |
| [torch.Tag](torch-Tag.md) | 是 | - |
| [torch.Tag.name](torch-Tag-name.md) | 是 | - |
| [torch.is_tensor](torch-is_tensor.md) | 是 | - |
| [torch.is_storage](torch-is_storage.md) | 是 | - |
| [torch.is_complex](torch-is_complex.md) | 是 | 支持complex64，complex128 |
| [torch.is_conj](torch-is_conj.md) | 是 | - |
| [torch.is_floating_point](torch-is_floating_point.md) | 是 | - |
| [torch.is_nonzero](torch-is_nonzero.md) | 是 | - |
| [torch.set_default_tensor_type](torch-set_default_tensor_type.md) | 是 | 不支持传入torch.npu.DtypeTensor类型 |
| [torch.numel](torch-numel.md) | 是 | - |
| [torch.set_printoptions](torch-set_printoptions.md) | 是 | - |
| [torch.set_flush_denormal](torch-set_flush_denormal.md) | 是 | - |
| [torch.argwhere](torch-argwhere.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.concatenate](torch-concatenate.md) | 是 | 支持bf16，fp16，fp32，int64，bool，complex64 |
| [torch.dsplit](torch-dsplit.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.hsplit](torch-hsplit.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.diagonal_scatter](torch-diagonal_scatter.md) | 是 | 支持bf16，fp16，fp32，int16，int32，int64，bool |
| [torch.select_scatter](torch-select_scatter.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.slice_scatter](torch-slice_scatter.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.vsplit](torch-vsplit.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.is_inference_mode_enabled](torch-is_inference_mode_enabled.md) | 是 | - |
| [torch.arccos](torch-arccos.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.arccosh](torch-arccosh.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.arcsin](torch-arcsin.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.arcsinh](torch-arcsinh.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.arctan](torch-arctan.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.arctanh](torch-arctanh.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.arctan2](torch-arctan2.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.sgn](torch-sgn.md) | 是 | 支持bf16，fp16，fp32，int32，int64，bool，complex64，complex128 |
| [torch.aminmax](torch-aminmax.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.isin](torch-isin.md) | 是 | 双tensor输入的场景约束如下：<br>- 支持fp16，fp32，uint8，int8，int16，int32，int64<br>- 第一个输入tensor维度不能大于7维，第二个输入tensor维度不能大于8维<br>单tensor输入的场景约束如下：<br>- 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64<br>- 输入tensor的维度不大于8维 |
| [torch.maximum](torch-maximum.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.minimum](torch-minimum.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.atleast_1d](torch-atleast_1d.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.atleast_2d](torch-atleast_2d.md) | 是 | 支持fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.atleast_3d](torch-atleast_3d.md) | 是 | 支持fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.block_diag](torch-block_diag.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.cumulative_trapezoid](torch-cumulative_trapezoid.md) | 是 | 支持fp16，fp32，fp64，uint8，int8，int16，int32，int64 |
| [torch.set_deterministic_debug_mode](torch-set_deterministic_debug_mode.md) | 是 | - |
| [torch.get_deterministic_debug_mode](torch-get_deterministic_debug_mode.md) | 是 | - |
| [torch.set_float32_matmul_precision](torch-set_float32_matmul_precision.md) | 是 | - |
| [torch.get_float32_matmul_precision](torch-get_float32_matmul_precision.md) | 是 | - |
| [torch.vmap](torch-vmap.md) | 是 | - |
| [torch.sym_float](torch-sym_float.md) | 是 | 支持fp32 |
| [torch.sym_int](torch-sym_int.md) | 是 | 支持fp32 |
| [torch.sym_max](torch-sym_max.md) | 是 | 支持fp32 |
| [torch.sym_min](torch-sym_min.md) | 是 | 支持fp32 |
| [torch.sym_not](torch-sym_not.md) | 是 | 支持fp32 |
| [torch.compile](torch-compile.md) | 是 | backend可支持npugraphs，整体功能与backend="cudagraphs"一致 |
| [torch.quasirandom.SobolEngine.draw](torch-quasirandom-SobolEngine-draw.md) | 是 | 支持fp32，fp64 |
| [torch._foreach_sqrt](torch-_foreach_sqrt.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch._foreach_asin](torch-_foreach_asin.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.\_foreach\_neg\_](torch-\_foreach\_neg\_.md) | 是 | 支持bf16，fp16，fp32，int8，int32，int64 |
