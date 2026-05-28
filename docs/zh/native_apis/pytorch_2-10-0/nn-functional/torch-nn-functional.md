# torch.nn.functional

> [!NOTE]
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。
>
> 原生文档：[torch.nn.functional](https://pytorch.org/docs/2.10/nn.html#torch.nn.functional)

**是否支持**：是

**限制与说明**：-

## conv1d

**是否支持**：是

**限制与说明**：支持fp16，fp32

## conv2d

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32

## conv3d

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，complex64

## conv_transpose1d

**是否支持**：是

**限制与说明**：支持fp32

## conv_transpose2d

**是否支持**：是

**限制与说明**：支持fp16，fp32

## conv_transpose3d

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32

## unfold

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32

## fold

**是否支持**：是

**限制与说明**：支持fp16，fp32

## avg_pool1d

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32

## avg_pool2d

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32

## avg_pool3d

**是否支持**：否

**限制与说明**：-

## max_pool1d

**是否支持**：否

**限制与说明**：-

## max_pool2d

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32<br>通过设置torch_npu.npu.use_compatible_impl(True)，保证与社区同名接口在内存一致性上对齐

## max_pool3d

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32<br>dilation的值目前在NPU上仅支持设置为1或(1,1,1)<br>return_indices为true时，返回的argmax的数据类型为int32

## max_unpool1d

**是否支持**：是

**限制与说明**：支持fp16，fp32，fp64，uint8，int8，int32，int64

## max_unpool2d

**是否支持**：是

**限制与说明**：支持fp16，fp32，fp64，uint8，int8，int32，int64<br>jit_compile=False即二进制模式时，output_size的乘积需要大于等于input的H，W的乘积

## max_unpool3d

**是否支持**：否

**限制与说明**：-

## lp_pool1d

**是否支持**：是

**限制与说明**：支持fp16，fp32

## lp_pool2d

**是否支持**：是

**限制与说明**：支持fp16，fp32

## adaptive_max_pool1d

**是否支持**：否

**限制与说明**：-

## adaptive_max_pool2d

**是否支持**：否

**限制与说明**：-

## adaptive_max_pool3d

**是否支持**：是

**限制与说明**：支持fp32，fp64

## adaptive_avg_pool1d

**是否支持**：是

**限制与说明**：支持fp16，fp32

## adaptive_avg_pool2d

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32

## adaptive_avg_pool3d

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32

## fractional_max_pool2d

**是否支持**：是

**限制与说明**：可能回退至CPU执行

## fractional_max_pool3d

**是否支持**：是

**限制与说明**：-

## threshold

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64<br>当输入为超过16,777,216（即2<sup>24</sup>）的int32类型时，精度会有损失

## threshold_

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64<br>当输入为超过16,777,216（即2<sup>24</sup>）的int32类型时，精度会有损失

## relu

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int32，int64

## relu_

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int32，int64

## hardtanh

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64

## hardtanh_

**是否支持**：是

**限制与说明**：支持fp16，fp32，int8，int16，int32，int64

## hardswish

**是否支持**：是

**限制与说明**：支持fp16，fp32<br>可能回退至CPU执行

## relu6

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64

## elu

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64

## elu_

**是否支持**：是

**限制与说明**：支持fp16，fp32

## selu

**是否支持**：是

**限制与说明**：支持fp16，fp32<br>fp16的反向场景下对比GPU存在精度累加误差，可以通过如下方式进行规避：<br>将正向调用的torch.nn.functional.selu替换成torch.ops.aten.elu，例如：将torch.nn.functional.selu(input_x)替换为torch.ops.aten.elu(input_x, 1.6732632423543772848170429916717, 1.0507009873554804934193349852946)

## celu

**是否支持**：是

**限制与说明**：支持fp16，fp32

## leaky_relu

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64

## leaky_relu_

**是否支持**：是

**限制与说明**：支持fp16，fp32，fp64

## prelu

**是否支持**：是

**限制与说明**：支持fp16，fp32<br>input仅支持1-8维

## rrelu

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32

## glu

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64

## gelu

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32<br>approximate参数仅支持设置为tanh

## logsigmoid

**是否支持**：是

**限制与说明**：支持fp16，fp32

## hardshrink

**是否支持**：是

**限制与说明**：支持fp16，fp32

## softsign

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int16，int32，int64

## softplus

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32

## softshrink

**是否支持**：是

**限制与说明**：支持fp16，fp32

## tanh

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool

## sigmoid

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128

## hardsigmoid

**是否支持**：是

**限制与说明**：支持fp16，fp32

## silu

**是否支持**：是

**限制与说明**：支持fp16，fp32

## mish

**是否支持**：是

**限制与说明**：支持fp16，fp32

## batch_norm

**是否支持**：是

**限制与说明**：支持fp16，fp32<br>weight和bias仅支持一维场景<br>bias的shape为1维，长度与input入参中channel轴的长度相等

## group_norm

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32<br>该API仅支持2维及以上的输入input<br>eps参数需大于0

## layer_norm

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32

## normalize

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64

## linear

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32

## bilinear

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32

## dropout

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## alpha_dropout

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128

## feature_alpha_dropout

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128

## dropout2d

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## embedding

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，int32，int64<br>属性max_norm仅支持非负值

## embedding_bag

**是否支持**：否

**限制与说明**：-

## one_hot

**是否支持**：是

**限制与说明**：支持int32，int64

## cosine_similarity

**是否支持**：是

**限制与说明**：支持fp16，fp32

## pdist

**是否支持**：否

**限制与说明**：-

## binary_cross_entropy

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32

## binary_cross_entropy_with_logits

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32

## poisson_nll_loss

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，int64<br>可能回退至CPU执行

## cross_entropy

**是否支持**：是

**限制与说明**：支持fp16，fp32

## ctc_loss

**是否支持**：是

**限制与说明**：支持fp32，fp64<br>目标序列的长度不支持0，即属性target_lengths的取值不能包含0

## gaussian_nll_loss

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int16，int32，int64

## kl_div

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32<br>当前log_target参数仅支持False<br>当前target不支持求导

## l1_loss

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，int64

## mse_loss

**是否支持**：是

**限制与说明**：支持fp16，fp32

## margin_ranking_loss

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32

## multilabel_margin_loss

**是否支持**：是

**限制与说明**：支持fp16，fp32<br>输入tensor的元素个数不能超过10万

## multilabel_soft_margin_loss

**是否支持**：否

**限制与说明**：-

## nll_loss

**是否支持**：是

**限制与说明**：支持fp32<br>target每一维的维度应该大于等于0且小于input的类别数

## smooth_l1_loss

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32

## soft_margin_loss

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，不支持double，complex64，complex128数据类型

## triplet_margin_loss

**是否支持**：否

**限制与说明**：-

## triplet_margin_with_distance_loss

**是否支持**：否

**限制与说明**：-

## pixel_shuffle

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128

## pixel_unshuffle

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool

## pad

**是否支持**：是

**限制与说明**：属性mode为constant时，支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool<br>属性mode非constant时，支持fp16，fp32，fp64<br>在输入x为六维以上时可能会出现性能下降问题

## interpolate

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64<br>支持nearest，linear，bilinear，bicubic，trilinear， area<br>不支持scale_factors

## grid_sample

**是否支持**：是

**限制与说明**：支持fp16，fp32，fp64

## affine_grid

**是否支持**：是

**限制与说明**：支持fp16，fp32

## softmax

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64

## gumbel_softmax

**是否支持**：否

**限制与说明**：-

## log_softmax

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32

## upsample

**是否支持**：是

**限制与说明**：支持fp16，fp32，fp64<br>只支持mode = nearest

## upsample_nearest

**是否支持**：是

**限制与说明**：支持fp16，fp32，fp64<br>只支持3-5维

## upsample_bilinear

**是否支持**：是

**限制与说明**：支持fp16，fp32