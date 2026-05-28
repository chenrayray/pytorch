# torch.nn

> [!NOTE]
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。
>
> 原生文档：[torch.nn](https://pytorch.org/docs/2.10/nn.html#torch.nn)

**是否支持**：是

**限制与说明**：-

## Module

**是否支持**：是

**限制与说明**：支持fp32

## Sequential

**是否支持**：是

**限制与说明**：支持fp32

## ModuleList

**是否支持**：是

**限制与说明**：支持fp32

## ModuleDict

**是否支持**：是

**限制与说明**：支持fp32

## ParameterList

**是否支持**：是

**限制与说明**：支持fp32

## ParameterDict

**是否支持**：是

**限制与说明**：支持fp32

## Conv1d

**是否支持**：是

**限制与说明**：支持fp16，fp32

## Conv2d

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32<br><term>Atlas A2 训练系列产品</term>默认场景下，如果频繁触发编译，建议手动设置torch.npu.config.allow_internal_format为False，控制入参不使能内部格式，避免在线编译

## Conv3d

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32

## ConvTranspose1d

**是否支持**：是

**限制与说明**：支持fp32

## ConvTranspose2d

**是否支持**：是

**限制与说明**：支持fp16，fp32<br><term>Atlas 训练系列产品</term>/<term>Atlas A2 训练系列产品</term>，需手动设置torch.npu.config.allow_internal_format为False，才可支持3维输入

## ConvTranspose3d

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32

## LazyConv1d

**是否支持**：是

**限制与说明**：支持fp16，fp32

## LazyConv2d

**是否支持**：是

**限制与说明**：支持fp16，fp32

## LazyConvTranspose1d

**是否支持**：是

**限制与说明**：支持fp16

## LazyConvTranspose2d

**是否支持**：是

**限制与说明**：支持fp16，fp32

## Unfold

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32

## Fold

**是否支持**：是

**限制与说明**：支持fp16

## MaxPool1d

**是否支持**：否

**限制与说明**：-

## MaxPool2d

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32<br>通过设置torch_npu.npu.use_compatible_impl(True)，保证与社区同名接口在内存一致性上对齐

## MaxPool3d

**是否支持**：否

**限制与说明**：-

## MaxUnpool1d

**是否支持**：是

**限制与说明**：支持fp16，fp32

## MaxUnpool2d

**是否支持**：是

**限制与说明**：支持fp16，fp32

## MaxUnpool3d

**是否支持**：否

**限制与说明**：-

## AvgPool1d

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32

## AvgPool2d

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32

## AvgPool3d

**是否支持**：否

**限制与说明**：-

## LPPool1d

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool

## LPPool2d

**是否支持**：是

**限制与说明**：支持fp16，fp32，int16，int32，int64，bool

## AdaptiveMaxPool1d

**是否支持**：否

**限制与说明**：-

## AdaptiveMaxPool2d

**是否支持**：否

**限制与说明**：-

## AdaptiveMaxPool3d

**是否支持**：是

**限制与说明**：支持fp32，fp64

## AdaptiveAvgPool1d

**是否支持**：是

**限制与说明**：支持fp16，fp32

## AdaptiveAvgPool2d

**是否支持**：是

**限制与说明**：支持fp16，fp32

## AdaptiveAvgPool3d

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32

## ReflectionPad1d

**是否支持**：是

**限制与说明**：支持fp16，fp32

## ReflectionPad2d

**是否支持**：是

**限制与说明**：支持fp16，fp32

## ReflectionPad3d

**是否支持**：否

**限制与说明**：-

## ReplicationPad1d

**是否支持**：是

**限制与说明**：支持fp16，fp32，complex64，complex128

## ReplicationPad2d

**是否支持**：是

**限制与说明**：支持fp16，fp32，complex64，complex128

## ReplicationPad3d

**是否支持**：否

**限制与说明**：-

## ZeroPad1d

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，complex64，complex128<br>支持2-3维

## ZeroPad2d

**是否支持**：是

**限制与说明**：可能回退至CPU执行

## ZeroPad3d

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，complex64，complex128<br>支持5-6维

## ConstantPad1d

**是否支持**：是

**限制与说明**：支持int8，bool<br>在输入x为六维以上时可能会出现性能下降问题

## ConstantPad2d

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128<br>在输入x为六维以上时可能会出现性能下降问题

## ConstantPad3d

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128<br>在输入x为六维以上时可能会出现性能下降问题

## ELU

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64

## Hardshrink

**是否支持**：是

**限制与说明**：支持fp16，fp32<br>可能回退至CPU执行

## Hardsigmoid

**是否支持**：是

**限制与说明**：支持fp16，fp32，int32<br>可能回退至CPU执行

## Hardtanh

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64

## Hardswish

**是否支持**：是

**限制与说明**：支持fp16，fp32

## LeakyReLU

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64

## LogSigmoid

**是否支持**：是

**限制与说明**：支持fp16，fp32

## MultiheadAttention

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32

## PReLU

**是否支持**：是

**限制与说明**：支持fp32

## ReLU

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int32，int64

## ReLU6

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64

## RReLU

**是否支持**：否

**限制与说明**：-

## SELU

**是否支持**：是

**限制与说明**：支持fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool

## CELU

**是否支持**：是

**限制与说明**：支持fp16，fp32

## GELU

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32<br>approximate参数仅支持设置为tanh

## Sigmoid

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128

## SiLU

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32

## Mish

**是否支持**：是

**限制与说明**：支持fp16，fp32

## Softplus

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32

## Softshrink

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32

## Softsign

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int16，int32，int64

## Tanh

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool

## Tanhshrink

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64<br>可能回退至CPU执行

## Threshold

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64

## GLU

**是否支持**：是

**限制与说明**：支持fp16，fp32

## Softmin

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32

## Softmax

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64

## Softmax2d

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32

## LogSoftmax

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32

## AdaptiveLogSoftmaxWithLoss

**是否支持**：否

**限制与说明**：-

## BatchNorm1d

**是否支持**：是

**限制与说明**：支持fp16，fp32

## BatchNorm2d

**是否支持**：是

**限制与说明**：支持fp16，fp32

## BatchNorm3d

**是否支持**：是

**限制与说明**：支持fp16，fp32

## GroupNorm

**是否支持**：是

**限制与说明**：支持fp32<br>eps参数需大于0<br>不支持jit_compile=True的场景<br>该API仅支持2维及以上的输入input。该API反向不支持输入input不为4维，或输入num_groups非32整除，或C轴维度非(10 * num_groups)整除的场景

## SyncBatchNorm

**是否支持**：是

**限制与说明**：支持fp16，fp32

## LayerNorm

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32<br>通过torch_npu.npu.use_compatible_impl(True)，设置该接口从aclnnLayerNorm算子切换为aclnnFastLayerNorm算子，保证与社区同名接口在内存一致性上对齐。

## RNNBase

**是否支持**：否

**限制与说明**：-

## RNN

**是否支持**：否

**限制与说明**：-

## LSTM

**是否支持**：是

**限制与说明**：支持fp32<br>不支持proj_size参数<br>不支持dropout参数<br>入参input不支持2维

## GRU

**是否支持**：否

**限制与说明**：-

## RNNCell

**是否支持**：否

**限制与说明**：-

## LSTMCell

**是否支持**：是

**限制与说明**：接口暂不支持jit_compile=False，需要在该模式下使用时请将"DynamicGRUV2"添加至"NPU_FUZZY_COMPILE_BLACKLIST"选项内，具体操作可参考[添加二进制黑名单示例](../../example_of_adding_a_binary_blocklist.md)

## GRUCell

**是否支持**：是

**限制与说明**：支持fp16，fp32

## Transformer

**是否支持**：是

**限制与说明**：支持fp16，fp32

## TransformerEncoder

**是否支持**：否

**限制与说明**：-

## TransformerDecoder

**是否支持**：否

**限制与说明**：-

## Identity

**是否支持**：是

**限制与说明**：支持fp32

## Linear

**是否支持**：是

**限制与说明**：支持fp16，fp32

## Bilinear

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32

## LazyLinear

**是否支持**：是

**限制与说明**：支持fp16，fp32

## Dropout

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32

## Dropout2d

**是否支持**：是

**限制与说明**：支持fp16，fp32，int64，bool

## AlphaDropout

**是否支持**：是

**限制与说明**：支持fp16，fp32

## FeatureAlphaDropout

**是否支持**：是

**限制与说明**：支持fp16，fp32

## Embedding

**是否支持**：是

**限制与说明**：支持int32，int64<br>属性max_norm不支持nan，仅支持非负值

## EmbeddingBag

**是否支持**：是

**限制与说明**：支持int32，int64<br>仅支持max_norm大于等于0

## L1Loss

**是否支持**：是

**限制与说明**：支持fp16，fp32，int64

## MSELoss

**是否支持**：是

**限制与说明**：支持fp16，fp32

## CrossEntropyLoss

**是否支持**：是

**限制与说明**：支持fp16，fp32

## CTCLoss

**是否支持**：是

**限制与说明**：支持fp32，fp64<br>不支持log_probs 2D输入

## NLLLoss

**是否支持**：是

**限制与说明**：支持fp16，fp32<br>target每一维的维度应该大于等于0且小于input的类别数

## PoissonNLLLoss

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，int64

## GaussianNLLLoss

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，int16，int32，int64

## KLDivLoss

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32<br>当前log_target参数仅支持False

## BCELoss

**是否支持**：是

**限制与说明**：支持fp16，fp32

## BCEWithLogitsLoss

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32<br>入参target不支持反向计算

## MarginRankingLoss

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，int8，int32，int64

## HingeEmbeddingLoss

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int16，int32，int64

## MultiLabelMarginLoss

**是否支持**：否

**限制与说明**：-

## HuberLoss

**是否支持**：是

**限制与说明**：input支持fp32，fp64<br>target支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool<br>可能回退至CPU执行

## SmoothL1Loss

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32

## MultiLabelSoftMarginLoss

**是否支持**：是

**限制与说明**：支持fp16，fp32

## CosineEmbeddingLoss

**是否支持**：否

**限制与说明**：-

## MultiMarginLoss

**是否支持**：是

**限制与说明**：input支持fp32，fp64<br>target支持int64<br>可能回退至CPU执行

## TripletMarginLoss

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8，int8，int16，int32，int64<br>可能回退至CPU执行

## TripletMarginWithDistanceLoss

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32

## PixelShuffle

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool

## PixelUnshuffle

**是否支持**：是

**限制与说明**：支持fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool

## Upsample

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，fp64

## UpsamplingNearest2d

**是否支持**：是

**限制与说明**：支持fp16，fp32，uint8<br>可能回退至CPU执行

## ChannelShuffle

**是否支持**：是

**限制与说明**：支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128

## DataParallel

**是否支持**：否

**限制与说明**：-
