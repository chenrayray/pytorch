# torch.nn.functional

> [!NOTE]   
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。

## Convolution functions

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.nn.functional.conv1d](torch-nn-functional-conv1d.md) | 是 | 支持fp16，fp32 |
| [torch.nn.functional.conv2d](torch-nn-functional-conv2d.md) | 是 | 支持bf16，fp16，fp32 |
| [torch.nn.functional.conv3d](torch-nn-functional-conv3d.md) | 是 | 支持bf16，fp16，fp32，complex64 |
| [torch.nn.functional.conv_transpose1d](torch-nn-functional-conv_transpose1d.md) | 是 | 支持fp32 |
| [torch.nn.functional.conv_transpose2d](torch-nn-functional-conv_transpose2d.md) | 是 | 支持fp16，fp32 |
| [torch.nn.functional.conv_transpose3d](torch-nn-functional-conv_transpose3d.md) | 是 | 支持bf16，fp16，fp32 |
| [torch.nn.functional.unfold](torch-nn-functional-unfold.md) | 是 | 支持bf16，fp16，fp32 |
| [torch.nn.functional.fold](torch-nn-functional-fold.md) | 是 | 支持fp16，fp32 |

## Pooling functions

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.nn.functional.avg_pool1d](torch-nn-functional-avg_pool1d.md) | 是 | 支持bf16，fp16，fp32 |
| [torch.nn.functional.avg_pool2d](torch-nn-functional-avg_pool2d.md) | 是 | 支持bf16，fp16，fp32 |
| [torch.nn.functional.avg_pool3d](torch-nn-functional-avg_pool3d.md) | 否 | - |
| [torch.nn.functional.max_pool1d](torch-nn-functional-max_pool1d.md) | 否 | - |
| [torch.nn.functional.max_pool2d](torch-nn-functional-max_pool2d.md) | 是 | 支持bf16，fp16，fp32<br>通过设置torch_npu.npu.use_compatible_impl(True)，保证与社区同名接口在内存一致性上对齐 |
| [torch.nn.functional.max_pool3d](torch-nn-functional-max_pool3d.md) | 是 | 支持bf16，fp16，fp32<br>dilation的值目前在NPU上仅支持设置为1或(1,1,1)<br>return_indices为true时，返回的argmax的数据类型为int32 |
| [torch.nn.functional.max_unpool1d](torch-nn-functional-max_unpool1d.md) | 是 | 支持fp16，fp32，fp64，uint8，int8，int32，int64 |
| [torch.nn.functional.max_unpool2d](torch-nn-functional-max_unpool2d.md) | 是 | 支持fp16，fp32，fp64，uint8，int8，int32，int64<br>jit_compile=False即二进制模式时，output_size的乘积需要大于等于input的H，W的乘积 |
| [torch.nn.functional.max_unpool3d](torch-nn-functional-max_unpool3d.md) | 否 | - |
| [torch.nn.functional.lp_pool1d](torch-nn-functional-lp_pool1d.md) | 是 | 支持fp16，fp32 |
| [torch.nn.functional.lp_pool2d](torch-nn-functional-lp_pool2d.md) | 是 | 支持fp16，fp32 |
| [torch.nn.functional.adaptive_max_pool1d](torch-nn-functional-adaptive_max_pool1d.md) | 否 | - |
| [torch.nn.functional.adaptive_max_pool2d](torch-nn-functional-adaptive_max_pool2d.md) | 否 | - |
| [torch.nn.functional.adaptive_max_pool3d](torch-nn-functional-adaptive_max_pool3d.md) | 是 | 支持fp32，fp64 |
| [torch.nn.functional.adaptive_avg_pool1d](torch-nn-functional-adaptive_avg_pool1d.md) | 是 | 支持fp16，fp32 |
| [torch.nn.functional.adaptive_avg_pool2d](torch-nn-functional-adaptive_avg_pool2d.md) | 是 | 支持bf16，fp16，fp32 |
| [torch.nn.functional.adaptive_avg_pool3d](torch-nn-functional-adaptive_avg_pool3d.md) | 是 | 支持bf16，fp16，fp32 |
| [torch.nn.functional.fractional_max_pool2d](torch-nn-functional-fractional_max_pool2d.md) | 是 | 可能回退至CPU执行 |
| [torch.nn.functional.fractional_max_pool3d](torch-nn-functional-fractional_max_pool3d.md) | 是 | - |

## Non-linear activation functions

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.nn.functional.threshold](torch-nn-functional-threshold.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64<br>当输入为超过16,777,216（即2<sup>24</sup>）的int32类型时，精度会有损失 |
| [torch.nn.functional.threshold_](torch-nn-functional-threshold_.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64<br>当输入为超过16,777,216（即2<sup>24</sup>）的int32类型时，精度会有损失 |
| [torch.nn.functional.relu](torch-nn-functional-relu.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int32，int64 |
| [torch.nn.functional.relu_](torch-nn-functional-relu_.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int32，int64 |
| [torch.nn.functional.hardtanh](torch-nn-functional-hardtanh.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64 |
| [torch.nn.functional.hardtanh_](torch-nn-functional-hardtanh_.md) | 是 | 支持fp16，fp32，int8，int16，int32，int64 |
| [torch.nn.functional.hardswish](torch-nn-functional-hardswish.md) | 是 | 支持fp16，fp32<br>可能回退至CPU执行 |
| [torch.nn.functional.relu6](torch-nn-functional-relu6.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64 |
| [torch.nn.functional.elu](torch-nn-functional-elu.md) | 是 | 支持bf16，fp16，fp32，fp64 |
| [torch.nn.functional.elu_](torch-nn-functional-elu_.md) | 是 | 支持fp16，fp32 |
| [torch.nn.functional.selu](torch-nn-functional-selu.md) | 是 | 支持fp16，fp32<br>fp16的反向场景下对比GPU存在精度累加误差，可以通过如下方式进行规避：<br>将正向调用的torch.nn.functional.selu替换成torch.ops.aten.elu，例如：将torch.nn.functional.selu(input_x)替换为torch.ops.aten.elu(input_x, 1.6732632423543772848170429916717, 1.0507009873554804934193349852946) |
| [torch.nn.functional.celu](torch-nn-functional-celu.md) | 是 | 支持fp16，fp32 |
| [torch.nn.functional.leaky_relu](torch-nn-functional-leaky_relu.md) | 是 | 支持bf16，fp16，fp32，fp64 |
| [torch.nn.functional.leaky_relu_](torch-nn-functional-leaky_relu_.md) | 是 | 支持fp16，fp32，fp64 |
| [torch.nn.functional.prelu](torch-nn-functional-prelu.md) | 是 | 支持fp16，fp32<br>input仅支持1-8维 |
| [torch.nn.functional.rrelu](torch-nn-functional-rrelu.md) | 是 | 支持bf16，fp16，fp32 |
| [torch.nn.functional.glu](torch-nn-functional-glu.md) | 是 | 支持bf16，fp16，fp32，fp64 |
| [torch.nn.functional.gelu](torch-nn-functional-gelu.md) | 是 | 支持bf16，fp16，fp32<br>approximate参数仅支持设置为tanh |
| [torch.nn.functional.logsigmoid](torch-nn-functional-logsigmoid.md) | 是 | 支持fp16，fp32 |
| [torch.nn.functional.hardshrink](torch-nn-functional-hardshrink.md) | 是 | 支持fp16，fp32 |
| [torch.nn.functional.softsign](torch-nn-functional-softsign.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64 |
| [torch.nn.functional.softplus](torch-nn-functional-softplus.md) | 是 | 支持bf16，fp16，fp32 |
| [torch.nn.functional.softshrink](torch-nn-functional-softshrink.md) | 是 | 支持fp16，fp32 |
| [torch.nn.functional.tanh](torch-nn-functional-tanh.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.nn.functional.sigmoid](torch-nn-functional-sigmoid.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.nn.functional.hardsigmoid](torch-nn-functional-hardsigmoid.md) | 是 | 支持fp16，fp32 |
| [torch.nn.functional.silu](torch-nn-functional-silu.md) | 是 | 支持fp16，fp32 |
| [torch.nn.functional.mish](torch-nn-functional-mish.md) | 是 | 支持fp16，fp32 |

## Normalization functions

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.nn.functional.batch_norm](torch-nn-functional-batch_norm.md) | 是 | 支持fp16，fp32<br>weight和bias仅支持一维场景<br>bias的shape为1维，长度与input入参中channel轴的长度相等 |
| [torch.nn.functional.group_norm](torch-nn-functional-group_norm.md) | 是 | 支持bf16，fp16，fp32<br>该API仅支持2维及以上的输入input<br>eps参数需大于0 |
| [torch.nn.functional.layer_norm](torch-nn-functional-layer_norm.md) | 是 | 支持bf16，fp16，fp32 |
| [torch.nn.functional.normalize](torch-nn-functional-normalize.md) | 是 | 支持bf16，fp16，fp32，fp64 |

## Linear functions

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.nn.functional.linear](torch-nn-functional-linear.md) | 是 | 支持bf16，fp16，fp32 |
| [torch.nn.functional.bilinear](torch-nn-functional-bilinear.md) | 是 | 支持bf16，fp16，fp32 |

## Dropout functions

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.nn.functional.dropout](torch-nn-functional-dropout.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.nn.functional.alpha_dropout](torch-nn-functional-alpha_dropout.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.nn.functional.feature_alpha_dropout](torch-nn-functional-feature_alpha_dropout.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.nn.functional.dropout2d](torch-nn-functional-dropout2d.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |

## Sparse functions

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.nn.functional.embedding](torch-nn-functional-embedding.md) | 是 | 支持bf16，fp16，fp32，int32，int64<br>属性max_norm仅支持非负值 |
| [torch.nn.functional.embedding_bag](torch-nn-functional-embedding_bag.md) | 否 | - |
| [torch.nn.functional.one_hot](torch-nn-functional-one_hot.md) | 是 | 支持int32，int64 |

## Distance functions

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.nn.functional.cosine_similarity](torch-nn-functional-cosine_similarity.md) | 是 | 支持fp16，fp32 |
| [torch.nn.functional.pdist](torch-nn-functional-pdist.md) | 否 | - |

## Loss functions

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.nn.functional.binary_cross_entropy](torch-nn-functional-binary_cross_entropy.md) | 是 | 支持bf16，fp16，fp32 |
| [torch.nn.functional.binary_cross_entropy_with_logits](torch-nn-functional-binary_cross_entropy_with_logits.md) | 是 | 支持bf16，fp16，fp32 |
| [torch.nn.functional.poisson_nll_loss](torch-nn-functional-poisson_nll_loss.md) | 是 | 支持bf16，fp16，fp32，int64<br>可能回退至CPU执行 |
| [torch.nn.functional.cross_entropy](torch-nn-functional-cross_entropy.md) | 是 | 支持fp16，fp32 |
| [torch.nn.functional.ctc_loss](torch-nn-functional-ctc_loss.md) | 是 | 支持fp32，fp64<br>目标序列的长度不支持0，即属性target_lengths的取值不能包含0 |
| [torch.nn.functional.gaussian_nll_loss](torch-nn-functional-gaussian_nll_loss.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64 |
| [torch.nn.functional.kl_div](torch-nn-functional-kl_div.md) | 是 | 支持bf16，fp16，fp32<br>当前log_target参数仅支持False<br>当前target不支持求导 |
| [torch.nn.functional.l1_loss](torch-nn-functional-l1_loss.md) | 是 | 支持bf16，fp16，fp32，int64 |
| [torch.nn.functional.mse_loss](torch-nn-functional-mse_loss.md) | 是 | 支持fp16，fp32 |
| [torch.nn.functional.margin_ranking_loss](torch-nn-functional-margin_ranking_loss.md) | 是 | 支持bf16，fp16，fp32 |
| [torch.nn.functional.multilabel_margin_loss](torch-nn-functional-multilabel_margin_loss.md) | 是 | 支持fp16，fp32<br>输入tensor的元素个数不能超过10万 |
| [torch.nn.functional.multilabel_soft_margin_loss](torch-nn-functional-multilabel_soft_margin_loss.md) | 否 | - |
| [torch.nn.functional.nll_loss](torch-nn-functional-nll_loss.md) | 是 | 支持fp32<br>target每一维的维度应该大于等于0且小于input的类别数 |
| [torch.nn.functional.smooth_l1_loss](torch-nn-functional-smooth_l1_loss.md) | 是 | 支持bf16，fp16，fp32 |
| [torch.nn.functional.soft_margin_loss](torch-nn-functional-soft_margin_loss.md) | 是 | 支持bf16，fp16，fp32，不支持double，complex64，complex128数据类型 |
| [torch.nn.functional.triplet_margin_loss](torch-nn-functional-triplet_margin_loss.md) | 否 | - |
| [torch.nn.functional.triplet_margin_with_distance_loss](torch-nn-functional-triplet_margin_with_distance_loss.md) | 否 | - |

## Vision functions

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.nn.functional.pixel_shuffle](torch-nn-functional-pixel_shuffle.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.nn.functional.pixel_unshuffle](torch-nn-functional-pixel_unshuffle.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.nn.functional.pad](torch-nn-functional-pad.md) | 是 | 属性mode为constant时，支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool<br>属性mode非constant时，支持fp16，fp32，fp64<br>在输入x为六维以上时可能会出现性能下降问题 |
| [torch.nn.functional.interpolate](torch-nn-functional-interpolate.md) | 是 | 支持bf16，fp16，fp32，fp64<br>支持nearest，linear，bilinear，bicubic，trilinear， area<br>不支持scale_factors |
| [torch.nn.functional.grid_sample](torch-nn-functional-grid_sample.md) | 是 | 支持fp16，fp32，fp64 |
| [torch.nn.functional.affine_grid](torch-nn-functional-affine_grid.md) | 是 | 支持fp16，fp32 |

## DataParallel functions (multi-GPU, distributed)

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.nn.parallel.data_parallel](torch-nn-parallel-data_parallel.md) | 否 | - |

## 其他

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.nn.functional.softmax](torch-nn-functional-softmax.md) | 是 | 支持bf16，fp16，fp32，fp64 |
| [torch.nn.functional.gumbel_softmax](torch-nn-functional-gumbel_softmax.md) | 否 | - |
| [torch.nn.functional.log_softmax](torch-nn-functional-log_softmax.md) | 是 | 支持bf16，fp16，fp32 |
| [torch.nn.functional.upsample](torch-nn-functional-upsample.md) | 是 | 支持fp16，fp32，fp64<br>只支持mode = nearest |
| [torch.nn.functional.upsample_nearest](torch-nn-functional-upsample_nearest.md) | 是 | 支持fp16，fp32，fp64<br>只支持3-5维 |
| [torch.nn.functional.upsample_bilinear](torch-nn-functional-upsample_bilinear.md) | 是 | 支持fp16，fp32 |
