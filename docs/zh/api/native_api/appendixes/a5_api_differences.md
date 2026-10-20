# Ascend 950DT系列产品API差异说明

本文说明<term>Ascend 950DT系列产品</term>的原生API行为差异与使用限制，涉及默认计算行为、数据类型、精度、输入约束及随机数结果。各版本API的产品支持情况和其他限制仍请参见对应版本的API条目。

<!-- npu="950" id1 -->

| API名称 | 限制与说明 |
| --- | --- |
| `torch.nn.functional.gelu`<br>`torch.nn.GELU` | 在<term>Ascend 950DT系列产品</term>上，默认激活函数的近似算法与上游PyTorch社区对齐，与<term>Atlas A2训练系列产品</term>、<term>Atlas A3训练系列产品</term>的默认算法不同，默认返回结果可能存在差异。 |
| `torch.nn.MaxPool2d`<br>`torch.nn.functional.max_pool2d` | 在<term>Ascend 950DT系列产品</term>上，返回的`indices`与上游PyTorch社区对齐，与<term>Atlas A2训练系列产品</term>、<term>Atlas A3训练系列产品</term>的结果可能不完全一致。 |
| `torch.nn.Upsample`<br>`torch.nn.functional.relu`<br>`torch.nn.functional.relu_`<br>`torch.nn.ReLU`<br>`torch.std`<br>`torch.nn.functional.interpolate`<br>`torch.nn.LogSoftmax` | 在<term>Ascend 950DT系列产品</term>上，不支持`double`数据类型。 |
| `Tensor.to` | 在<term>Ascend 950DT系列产品</term>上，不支持转换为`double`数据类型。 |
| `Tensor.norm`<br>`Tensor.dist` | 在<term>Ascend 950DT系列产品</term>上，不支持`double`、`complex`、`uint8`、`int`和`bool`数据类型。 |
| `torch.concatenate`<br>`torch.atan`<br>`torch.isfinite`<br>`Tensor.any`<br>`torch.any`<br>`Tensor.frac`<br>`torch.cat`<br>`torch._foreach_abs`<br>`torch.all`<br>`Tensor.triu_`<br>`Tensor.true_divide_`<br>`torch.nn.functional.dropout1d`<br>`torch.nn.functional.dropout2d`<br>`torch.nn.Dropout2d` | 在<term>Ascend 950DT系列产品</term>上，不支持`complex`数据类型。 |
| `torch.cumprod`<br>`torch.clamp` | 在<term>Ascend 950DT系列产品</term>上，不支持`complex`和`bool`数据类型。 |
| `Tensor.nan_to_num`<br>`Tensor.logsumexp`<br>`Tensor.tanh` | 在<term>Ascend 950DT系列产品</term>上，不支持`complex`和`double`数据类型。 |
| `Tensor.sign` | 在<term>Ascend 950DT系列产品</term>上，不支持`int8`、`int16`和`uint8`数据类型。 |
| `torch.exp` | 在<term>Ascend 950DT系列产品</term>上，不支持`int8`、`int16`、`uint8`和`int32`数据类型。 |
| `Tensor.gather`<br>`Tensor.scatter`<br>`Tensor.scatter_add`<br>`Tensor.scatter_add_`<br>`torch.scatter`<br>`torch.scatter_add`<br>`Tensor.index_put_`<br>`Tensor.index_put`<br>`Tensor.scatter_`<br>`torch.index_select`<br>`torch.gather`<br>`torch.nn.MaxUnpool1d` | 在<term>Ascend 950DT系列产品</term>上，输入包含重复索引时，计算结果与GPU实现可能存在精度差异，与<term>Atlas A2训练系列产品</term>、<term>Atlas A3训练系列产品</term>的结果可能不完全一致。 |
| `torch.nn.functional.linear`<br>`torch.mm`<br>`torch.bmm`<br>`torch.nn.functional.bilinear`<br>`torch.nn.Linear`<br>`torch.addmm`<br>`Tensor.addmm`<br>`torch.matmul`<br>`Tensor.mm`<br>`torch.einsum`<br>`torch.baddbmm`<br>`Tensor.bmm`<br>`Tensor.__matmul__`<br>`torch.nn.MultiheadAttention`<br>`torch.nn.functional.conv2d`<br>`torch.nn.TransformerEncoder.forward` | 在<term>Ascend 950DT系列产品</term>上，默认高性能实现在`fp32`或`complex64`输入场景下，计算精度与GPU实现及<term>Atlas A2训练系列产品</term>、<term>Atlas A3训练系列产品</term>可能存在差异。将`cube_math_type`设置为`4`可切换至高精度模式以对齐精度，但会影响性能。 |
| `torch.nn.functional.conv2d`<br>`torch.nn.functional.conv1d`<br>`torch.ao.nn.intrinsic.ConvBn1d` | 在<term>Ascend 950DT系列产品</term>上，底层卷积计算的W维度不支持大于1000000的场景；<term>Atlas A2训练系列产品</term>、<term>Atlas A3训练系列产品</term>支持该场景。 |
| `Tensor.masked_scatter` | 在<term>Ascend 950DT系列产品</term>上，当`mask`中`True`的数量大于`source`的元素数量时会报错，该行为与GPU实现一致。 |
| `torch.distributions.Uniform`<br>`torch.distributions.Exponential`<br>`torch.distributions.Normal`<br>`torch.rand`<br>`torch.rand_like`<br>`torch.randint`<br>`torch.randint_like`<br>`torch.randn`<br>`torch.randn_like`<br>`torch.randperm`<br>`torch.normal`<br>`torch.bernoulli`<br>`torch.multinomial`<br>`Tensor.random_`<br>`Tensor.normal_`<br>`Tensor.uniform_`<br>`Tensor.exponential_`<br>`Tensor.bernoulli_` | 在<term>Ascend 950DT系列产品</term>上，随机数生成行为与GPU实现对齐，与<term>Atlas A2训练系列产品</term>、<term>Atlas A3训练系列产品</term>的随机数结果不同。 |

<!-- end id1 -->
