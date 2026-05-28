# torch.Tensor

> [!NOTE]
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。
>
> 原生文档：[torch.Tensor](https://pytorch.org/docs/2.10/tensors.html)

**是否支持**：是

**限制与说明**：-

## T

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## H

**是否支持**：是

**限制与说明**：-

## mT

**是否支持**：是

**限制与说明**：-

## mH

**是否支持**：是

**限制与说明**：-

## new_tensor

**是否支持**：是

**限制与说明**：-

## new_full

**是否支持**：是

**限制与说明**：支持int64

## new_empty

**是否支持**：是

**限制与说明**：支持fp32

## new_ones

**是否支持**：是

**限制与说明**：支持fp32

## new_zeros

**是否支持**：是

**限制与说明**：支持fp32

## is_cuda

**是否支持**：是

**限制与说明**：-

## is_quantized

**是否支持**：是

**限制与说明**：-

## is_meta

**是否支持**：是

**限制与说明**：-

## device

**是否支持**：是

**限制与说明**：-

## grad

**是否支持**：是

**限制与说明**：支持fp32

## ndim

**是否支持**：是

**限制与说明**：支持fp32

## real

**是否支持**：是

**限制与说明**：-

## imag

**是否支持**：是

**限制与说明**：-

## nbytes

**是否支持**：是

**限制与说明**：-

## itemsize

**是否支持**：是

**限制与说明**：-

## abs

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool

## abs_

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int16，int32，int64

## absolute

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool

## absolute_

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64

## acos

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool 可能回退至CPU执行

## acos_

**是否支持**：是

**限制与说明**：支持fp16，fp32

## arccos

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool

## arccos_

**是否支持**：是

**限制与说明**：支持fp16，fp32

## add

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool

## add_

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool

## addbmm

**是否支持**：是

**限制与说明**：支持fp16，fp32

## addbmm_

**是否支持**：是

**限制与说明**：支持fp16，fp32

## addcdiv

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，int64 int64类型不支持三个tensor同时广播

## addcdiv_

**是否支持**：是

**限制与说明**：<term>Atlas A2 训练系列产品</term>/<term>Atlas A3 训练系列产品</term>：支持bf16，fp16，fp32，fp64 ...

## addcmul

**是否支持**：是

**限制与说明**：支持fp16，fp32，int64 int64类型不支持三个tensor同时广播

## addcmul_

**是否支持**：是

**限制与说明**：<term>Atlas A2 训练系列产品</term>/<term>Atlas A3 训练系列产品</term>：支持bf16，fp16，fp32，fp64，...

## addmm

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32

## addmm_

**是否支持**：是

**限制与说明**：支持fp16，fp32

## sspaddmm

**是否支持**：否

**限制与说明**：-

## addmv

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64

## addmv_

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64

## addr

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool

## addr_

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool

## adjoint

**是否支持**：是

**限制与说明**：-

## allclose

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool

## amax

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool

## amin

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool

## aminmax

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool

## angle

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64

## apply_

**是否支持**：是

**限制与说明**：仅CPU支持

## argmax

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64

## argmin

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64

## argsort

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64

## argwhere

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool

## asin

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool

## asin_

**是否支持**：是

**限制与说明**：支持fp16，fp32

## arcsin

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool

## arcsin_

**是否支持**：是

**限制与说明**：支持fp16，fp32

## as_strided

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## atan

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool

## atan_

**是否支持**：是

**限制与说明**：支持fp16，fp32

## arctan

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool

## arctan_

**是否支持**：是

**限制与说明**：支持fp16，fp32

## atan2

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool

## atan2_

**是否支持**：是

**限制与说明**：支持fp16，fp32 可能回退至CPU执行

## arctan2

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool

## arctan2_

**是否支持**：是

**限制与说明**：支持fp16，fp32

## all

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool

## any

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool

## backward

**是否支持**：是

**限制与说明**：支持fp32

## baddbmm

**是否支持**：是

**限制与说明**：支持fp16，fp32

## baddbmm_

**是否支持**：是

**限制与说明**：支持fp16，fp32

## bernoulli

**是否支持**：是

**限制与说明**：支持fp16，fp32 可能回退至CPU执行

## bernoulli_

**是否支持**：是

**限制与说明**：可能回退至CPU执行

## bfloat16

**是否支持**：是

**限制与说明**：支持fp16，fp32

## bincount

**是否支持**：是

**限制与说明**：支持uint8，int8，int16，int32，int64 weights维度需与input维度一致

## bitwise_not

**是否支持**：是

**限制与说明**：支持uint8，int8，int16，int32，int64，bool

## bitwise_not_

**是否支持**：是

**限制与说明**：支持uint8，int8，int16，int32，int64，bool

## bitwise_and

**是否支持**：是

**限制与说明**：支持uint8，int8，int16，int32，int64，bool

## bitwise_and_

**是否支持**：是

**限制与说明**：支持uint8，int8，int16，int32，int64，bool

## bitwise_or

**是否支持**：是

**限制与说明**：支持uint8，int8，int16，int32，int64，bool

## bitwise_or_

**是否支持**：是

**限制与说明**：支持uint8，int8，int16，int32，int64，bool

## bitwise_xor

**是否支持**：是

**限制与说明**：支持uint8，int8，int16，int32，int64，bool

## bitwise_xor_

**是否支持**：是

**限制与说明**：支持uint8，int8，int16，int32，int64，bool

## bmm

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32

## bool

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128

## byte

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool

## broadcast_to

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool

## ceil

**是否支持**：是

**限制与说明**：支持fp16，fp32

## ceil_

**是否支持**：是

**限制与说明**：支持fp16，fp32

## char

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128

## chunk

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## clamp

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64

## clamp_

**是否支持**：是

**限制与说明**：可能回退至CPU执行

## clip

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64

## clip_

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64

## clone

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## contiguous

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128

## copy_

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 int...

## conj

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## resolve_conj

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128

## resolve_neg

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128

## copysign

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool 可能回退至CPU执行

## cos

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## cos_

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，complex64，complex128

## cosh

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## cosh_

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，complex64，complex128

## count_nonzero

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128

## cov

**是否支持**：是

**限制与说明**：支持fp16，fp32，int16，int32，int64

## acosh

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 可能回...

## acosh_

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，complex64，complex128

## arccosh

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## arccosh_

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，complex64，complex128

## cpu

**是否支持**：是

**限制与说明**：-

## cross

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，complex64，complex128 两个输入的shape要保持一致

## cuda

**是否支持**：是

**限制与说明**：NPU对应接口为Tensor.npu，memory_format仅支持传入torch.contiguous_format

## cummax

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool 可能回退至CPU执行

## cummin

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool

## cumsum

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 支持N...

## cumsum_

**是否支持**：是

**限制与说明**：支持fp16，fp32，int64，bool

## chalf

**是否支持**：否

**限制与说明**：-

## cfloat

**是否支持**：是

**限制与说明**：-

## cdouble

**是否支持**：是

**限制与说明**：-

## data_ptr

**是否支持**：是

**限制与说明**：支持fp32

## deg2rad

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool

## dequantize

**是否支持**：是

**限制与说明**：支持fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool

## dense_dim

**是否支持**：是

**限制与说明**：-

## detach

**是否支持**：是

**限制与说明**：支持fp32

## detach_

**是否支持**：是

**限制与说明**：支持fp32

## diag

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64

## diag_embed

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool

## diagflat

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64

## diagonal

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## diagonal_scatter

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool

## fill_diagonal_

**是否支持**：是

**限制与说明**：支持fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool

## diff

**是否支持**：是

**限制与说明**：支持fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool

## dim

**是否支持**：是

**限制与说明**：支持fp32

## dim_order

**是否支持**：是

**限制与说明**：-

## dist

**是否支持**：是

**限制与说明**：-

## div

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## div_

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64

## divide

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool

## divide_

**是否支持**：是

**限制与说明**：支持fp16，fp32

## dot

**是否支持**：是

**限制与说明**：支持fp16，fp32

## double

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 当前部分NPU接...

## dsplit

**是否支持**：是

**限制与说明**：支持fp32

## element_size

**是否支持**：是

**限制与说明**：支持fp32

## eq

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## eq_

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128

## equal

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool

## erf

**是否支持**：是

**限制与说明**：支持fp16，fp32，int64，bool

## erf_

**是否支持**：是

**限制与说明**：支持fp16，fp32

## erfc

**是否支持**：是

**限制与说明**：支持fp16，fp32，int64，bool

## erfc_

**是否支持**：是

**限制与说明**：支持fp16，fp32

## erfinv

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool

## erfinv_

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32

## exp

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，int64，bool

## exp_

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，complex64，complex128

## expm1

**是否支持**：是

**限制与说明**：支持fp16，fp32，int64，bool

## expm1_

**是否支持**：是

**限制与说明**：支持fp16，fp32

## expand

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## expand_as

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## exponential_

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64

## fix

**是否支持**：是

**限制与说明**：支持fp16，fp32

## fix_

**是否支持**：是

**限制与说明**：支持fp16，fp32

## fill_

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## flatten

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## flip

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128

## fliplr

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128

## flipud

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128

## float

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## float_power

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex128

## float_power_

**是否支持**：是

**限制与说明**：支持double

## floor

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64

## floor_

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64

## floor_divide

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64

## floor_divide_

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64

## fmod

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int32，int64

## fmod_

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int32，int64

## frac

**是否支持**：是

**限制与说明**：支持fp16，fp32

## frac_

**是否支持**：是

**限制与说明**：支持fp16，fp32

## gather

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool index维度需与input维度一致

## ge

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool

## ge_

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool

## greater_equal

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool

## greater_equal_

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool

## geometric_

**是否支持**：是

**限制与说明**：-

## ger

**是否支持**：是

**限制与说明**：-

## get_device

**是否支持**：是

**限制与说明**：-

## gt

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool

## gt_

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool

## greater

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool

## greater_

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool

## half

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128

## hardshrink

**是否支持**：是

**限制与说明**：支持fp16，fp32

## heaviside

**是否支持**：是

**限制与说明**：可能回退至CPU执行

## histc

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64

## hsplit

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128

## index_add_

**是否支持**：是

**限制与说明**：支持fp16，fp32，int64，bool

## index_add

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool

## index_copy_

**是否支持**：是

**限制与说明**：支持fp16，fp32，int16，int32，bool

## index_copy

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128

## index_fill_

**是否支持**：是

**限制与说明**：支持fp16，fp32，int32，int64，bool

## index_fill

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，int32，int64，bool

## index_put_

**是否支持**：是

**限制与说明**：支持int64

## index_put

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool

## index_reduce_

**是否支持**：是

**限制与说明**：可能回退至CPU执行

## index_reduce

**是否支持**：是

**限制与说明**：可能回退至CPU执行

## index_select

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## indices

**是否支持**：是

**限制与说明**：-

## inner

**是否支持**：是

**限制与说明**：支持fp16，fp32

## int

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128

## int_repr

**是否支持**：否

**限制与说明**：-

## isclose

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int32，int64，bool

## isfinite

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool

## isinf

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## isposinf

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool

## isneginf

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool

## isnan

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## is_contiguous

**是否支持**：是

**限制与说明**：支持fp32

## is_complex

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## is_conj

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## is_floating_point

**是否支持**：是

**限制与说明**：支持fp32

## is_inference

**是否支持**：是

**限制与说明**：支持fp32

## is_leaf

**是否支持**：是

**限制与说明**：-

## is_pinned

**是否支持**：是

**限制与说明**：支持fp32

## is_set_to

**是否支持**：是

**限制与说明**：支持fp32

## is_shared

**是否支持**：否

**限制与说明**：-

## is_signed

**是否支持**：是

**限制与说明**：支持fp32

## is_sparse

**是否支持**：是

**限制与说明**：支持fp32

## isreal

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128

## item

**是否支持**：是

**限制与说明**：支持fp32

## kthvalue

**是否支持**：是

**限制与说明**：支持fp16，fp32，int32

## ldexp

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128

## ldexp_

**是否支持**：是

**限制与说明**：支持fp16，fp32，complex64，complex128

## le

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool

## le_

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool

## less_equal

**是否支持**：是

**限制与说明**：支持fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool

## less_equal_

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool

## lerp

**是否支持**：是

**限制与说明**：支持fp16，fp32

## lerp_

**是否支持**：是

**限制与说明**：支持fp16，fp32

## log

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool

## log_

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，complex64，complex128

## log10

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## log10_

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，complex64，complex128

## log1p

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool

## log1p_

**是否支持**：是

**限制与说明**：支持fp16，fp32

## log2

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## log2_

**是否支持**：是

**限制与说明**：支持fp16，fp32，complex64，complex128

## logaddexp

**是否支持**：是

**限制与说明**：支持fp16，fp32，int16，int32，int64，bool

## logaddexp2

**是否支持**：是

**限制与说明**：支持fp16，fp32

## logsumexp

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool

## logical_and

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128

## logical_and_

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## logical_not

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool

## logical_not_

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool

## logical_or

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128

## logical_or_

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128

## logical_xor

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 可能回退至CPU执行

## logical_xor_

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128

## logit

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32 eps取值大于1时输出为nan，eps取值为1时输出为inf

## logit_

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32 eps取值大于1时输出为nan，eps取值为1时输出为inf

## long

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128

## lt

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool

## lt_

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool

## less

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool

## less_

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool

## as_subclass

**是否支持**：是

**限制与说明**：-

## map_

**是否支持**：是

**限制与说明**：仅CPU支持

## masked_scatter_

**是否支持**：是

**限制与说明**：支持fp32，int64，bool

## masked_scatter

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool

## masked_fill_

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，int8，int32，int64，bool

## masked_fill

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，int8，int32，int64，bool

## masked_select

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool

## matmul

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32 支持Named Tensor

## matrix_power

**是否支持**：是

**限制与说明**：支持fp16，fp32

## max

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，int64，bool

## maximum

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool

## mean

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，complex64，complex128

## nanmean

**是否支持**：是

**限制与说明**：支持fp16，fp32

## median

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int16，int32，int64 input为bf16时，dim不取input轴值为1的维度

## min

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，int64，bool

## minimum

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool

## mm

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32

## smm

**是否支持**：否

**限制与说明**：-

## mode

**是否支持**：否

**限制与说明**：-

## movedim

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128

## moveaxis

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128

## msort

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64

## mul

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## mul_

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool

## multiply

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128

## multiply_

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128

## multinomial

**是否支持**：是

**限制与说明**：支持fp16，fp32

## nansum

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool

## narrow

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## narrow_copy

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128

## ndimension

**是否支持**：是

**限制与说明**：支持fp32

## nan_to_num

**是否支持**：是

**限制与说明**：-

## nan_to_num_

**是否支持**：是

**限制与说明**：-

## ne

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## ne_

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128

## nextafter_

**是否支持**：是

**限制与说明**：回退至CPU执行

## not_equal

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 可能回退至CPU...

## not_equal_

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128

## neg

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，int8，int32，int64

## neg_

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，int8，int32，int64，complex64，complex128 可能回退至CPU执行

## negative

**是否支持**：是

**限制与说明**：支持fp16，fp32，int8，int32，int64，complex64，complex128

## negative_

**是否支持**：是

**限制与说明**：支持fp16，fp32，int8，int32，int64，complex64，complex128

## nelement

**是否支持**：是

**限制与说明**：支持fp32

## nonzero

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool 不支持nan场景

## norm

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64

## normal_

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32 可能回退至CPU执行

## numel

**是否支持**：是

**限制与说明**：支持fp32

## numpy

**是否支持**：是

**限制与说明**：支持fp32

## outer

**是否支持**：是

**限制与说明**：支持fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool

## permute

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## positive

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，complex64，complex128

## pow

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64

## pow_

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，int64

## prod

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128

## put_

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，complex64，complex128

## qscheme

**是否支持**：否

**限制与说明**：-

## quantile

**是否支持**：是

**限制与说明**：-

## rad2deg

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool

## random_

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool

## ravel

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## reciprocal

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## reciprocal_

**是否支持**：是

**限制与说明**：支持fp16，fp32，complex64，complex128

## record_stream

**是否支持**：是

**限制与说明**：支持fp32

## register_hook

**是否支持**：是

**限制与说明**：支持fp32

## register_post_accumulate_grad_hook

**是否支持**：是

**限制与说明**：-

## remainder

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，int32，int64

## remainder_

**是否支持**：是

**限制与说明**：支持fp16，fp32，int32，int64

## repeat

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## repeat_interleave

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool 输入张量在重复后得到输出，输出中元素个数需小于$2^{22...

## requires_grad

**是否支持**：是

**限制与说明**：-

## requires_grad_

**是否支持**：是

**限制与说明**：支持fp32

## reshape

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## reshape_as

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## resize_

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 memory_f...

## resize_as_

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 memory_format...

## retain_grad

**是否支持**：是

**限制与说明**：支持fp32

## retains_grad

**是否支持**：是

**限制与说明**：支持fp32

## roll

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int32，int64，bool

## rot90

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128

## round

**是否支持**：是

**限制与说明**：支持fp16，fp32

## round_

**是否支持**：是

**限制与说明**：支持fp16，fp32

## rsqrt

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## rsqrt_

**是否支持**：是

**限制与说明**：支持fp16，fp32，complex64，complex128

## scatter

**是否支持**：是

**限制与说明**：支持fp16，fp32，fp64，int8，int16，int32，int64，bool

## scatter_

**是否支持**：是

**限制与说明**：tensor、index、src参数不能为空且不能为scalar 可能回退至CPU执行

## scatter_add_

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool

## scatter_add

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## scatter_reduce

**是否支持**：是

**限制与说明**：支持fp32，int64 可能回退至CPU执行

## select

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## select_scatter

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool 可能回退至CPU执行

## set_

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128

## share_memory_

**是否支持**：否

**限制与说明**：-

## short

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128

## sigmoid

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## sigmoid_

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，complex64，complex128

## sign

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，int32，int64，bool

## sign_

**是否支持**：是

**限制与说明**：支持fp16，fp32，int32，int64，bool

## sgn

**是否支持**：是

**限制与说明**：支持fp16，fp32，int32，int64，bool，complex64，complex128

## sgn_

**是否支持**：是

**限制与说明**：支持fp16，fp32，fp64，int32，int64，bool

## sin

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool

## sin_

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，complex64，complex128

## sinh

**是否支持**：是

**限制与说明**：支持fp16，fp32，fp64

## sinh_

**是否支持**：是

**限制与说明**：支持fp16，fp32，fp64

## asinh

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128

## asinh_

**是否支持**：是

**限制与说明**：支持fp16，fp32，complex64，complex128

## arcsinh

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128

## arcsinh_

**是否支持**：是

**限制与说明**：支持fp16，fp32，complex64，complex128

## shape

**是否支持**：是

**限制与说明**：-

## size

**是否支持**：是

**限制与说明**：支持fp32

## slogdet

**是否支持**：是

**限制与说明**：支持fp32，complex64，complex128

## slice_scatter

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool

## sort

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int16，int32，int64

## split

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## sparse_mask

**是否支持**：否

**限制与说明**：-

## sparse_dim

**是否支持**：是

**限制与说明**：-

## sqrt

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool

## sqrt_

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，complex64，complex128

## square

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## square_

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，complex64，complex128

## squeeze

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## squeeze_

**是否支持**：是

**限制与说明**：支持fp32

## std

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32 input不支持标量tensor correction不大于int32的范围

## storage

**是否支持**：是

**限制与说明**：支持fp32

## untyped_storage

**是否支持**：是

**限制与说明**：支持fp32

## storage_offset

**是否支持**：是

**限制与说明**：支持fp32

## storage_type

**是否支持**：是

**限制与说明**：支持fp32

## stride

**是否支持**：是

**限制与说明**：支持fp32

## sub

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64

## sub_

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，complex64，complex128

## subtract_

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64

## sum

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool

## sum_to_size

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128

## swapaxes

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## swapdims

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128

## t

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，complex64，complex128

## t_

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64

## tensor_split

**是否支持**：是

**限制与说明**：仅CPU支持

## tile

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 若入参...

## to

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 当前NPU设备仅...

## to

**是否支持**：是

**限制与说明**：-

## to_mkldnn

**是否支持**：否

**限制与说明**：-

## take

**是否支持**：是

**限制与说明**：支持fp16，fp32，int16，int32，bool

## take_along_dim

**是否支持**：是

**限制与说明**：支持fp16，fp32，int16，int32，int64，bool

## tan

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128取值范围...

## tan_

**是否支持**：是

**限制与说明**：支持fp16，fp32，complex64，complex128

## tanh

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64

## tanh_

**是否支持**：是

**限制与说明**：支持fp16，fp32

## atanh

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128

## atanh_

**是否支持**：是

**限制与说明**：支持fp16，fp32，complex64，complex128

## arctanh

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128

## arctanh_

**是否支持**：是

**限制与说明**：支持fp16，fp32，complex64，complex128

## tolist

**是否支持**：是

**限制与说明**：支持fp32

## topk

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64 由于硬件差异，npu topk索引结果与gpu/cpu不一...

## to_dense

**是否支持**：否

**限制与说明**：-

## to_sparse

**是否支持**：否

**限制与说明**：-

## to_sparse

**是否支持**：否

**限制与说明**：-

## to_sparse_csr

**是否支持**：否

**限制与说明**：-

## to_sparse_csc

**是否支持**：否

**限制与说明**：-

## to_sparse_bsr

**是否支持**：否

**限制与说明**：-

## to_sparse_bsc

**是否支持**：否

**限制与说明**：-

## transpose

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## transpose_

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## tril

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool

## tril_

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool

## triu

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool

## triu_

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool

## true_divide

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool

## true_divide_

**是否支持**：是

**限制与说明**：支持fp16，fp32

## trunc

**是否支持**：是

**限制与说明**：支持fp16，fp32

## trunc_

**是否支持**：是

**限制与说明**：支持fp16，fp32

## type

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128

## type_as

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## unbind

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## unflatten

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## unfold

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool

## uniform_

**是否支持**：是

**限制与说明**：支持fp16，fp32，fp64，uint8，int8，int16，int32，int64 遵循PyTorch社区规范，不再支持对bool类型数据进行处理。针对...

## unique

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool 在输入包含0的情况下，输出中可能会包含正0和负0...

## unique_consecutive

**是否支持**：是

**限制与说明**：支持fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool

## unsqueeze

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## unsqueeze_

**是否支持**：是

**限制与说明**：支持fp32

## values

**是否支持**：是

**限制与说明**：依赖稀疏tensor

## var

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32 correction不大于int32的范围

## view

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## view

**是否支持**：是

**限制与说明**：-

## view_as

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## vsplit

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128

## where

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool

## xlogy

**是否支持**：是

**限制与说明**：支持fp16，fp32

## xlogy_

**是否支持**：是

**限制与说明**：支持fp16，fp32

## zero_

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128
