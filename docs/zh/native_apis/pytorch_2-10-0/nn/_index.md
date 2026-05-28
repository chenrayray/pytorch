# torch.nn

> [!NOTE]
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。

## Containers

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.nn.parameter.Parameter](torch-nn-parameter-Parameter.md) | 是 | 支持fp32 |
| [torch.nn.parameter.Buffer](torch-nn-parameter-Buffer.md) | 是 | 支持fp32 |
| [torch.nn.parameter.UninitializedParameter](torch-nn-parameter-UninitializedParameter.md) | 是 | - |
| [torch.nn.parameter.UninitializedParameter.cls_to_become](torch-nn-parameter-UninitializedParameter.md#cls_to_become) | 是 | - |
| [torch.nn.parameter.UninitializedBuffer](torch-nn-parameter-UninitializedBuffer.md) | 是 | - |
| [torch.nn.Module](torch-nn-Module.md) | 是 | 支持fp32 |
| [torch.nn.Module.add_module](torch-nn-Module.md#add_module) | 是 | 支持fp32 |
| [torch.nn.Module.apply](torch-nn-Module.md#apply) | 是 | 支持fp32 |
| [torch.nn.Module.bfloat16](torch-nn-Module.md#bfloat16) | 是 | - |
| [torch.nn.Module.buffers](torch-nn-Module.md#buffers) | 是 | - |
| [torch.nn.Module.children](torch-nn-Module.md#children) | 是 | 支持fp32 |
| [torch.nn.Module.compile](torch-nn-Module.md#compile) | 是 | - |
| [torch.nn.Module.cpu](torch-nn-Module.md#cpu) | 是 | 支持fp32 |
| [torch.nn.Module.cuda](torch-nn-Module.md#cuda) | 是 | 支持fp32 |
| [torch.nn.Module.double](torch-nn-Module.md#double) | 是 | - |
| [torch.nn.Module.eval](torch-nn-Module.md#eval) | 是 | 支持fp32，int64 |
| [torch.nn.Module.extra_repr](torch-nn-Module.md#extra_repr) | 是 | 支持fp32 |
| [torch.nn.Module.float](torch-nn-Module.md#float) | 是 | 支持fp16，fp32 |
| [torch.nn.Module.forward](torch-nn-Module.md#forward) | 是 | 支持fp32 |
| [torch.nn.Module.get_buffer](torch-nn-Module.md#get_buffer) | 是 | - |
| [torch.nn.Module.get_extra_state](torch-nn-Module.md#get_extra_state) | 是 | - |
| [torch.nn.Module.get_parameter](torch-nn-Module.md#get_parameter) | 是 | 支持fp32 |
| [torch.nn.Module.get_submodule](torch-nn-Module.md#get_submodule) | 是 | 支持fp32 |
| [torch.nn.Module.half](torch-nn-Module.md#half) | 是 | 支持fp16，fp32 |
| [torch.nn.Module.ipu](torch-nn-Module.md#ipu) | 否 | - |
| [torch.nn.Module.load_state_dict](torch-nn-Module.md#load_state_dict) | 是 | 支持fp32 |
| [torch.nn.Module.modules](torch-nn-Module.md#modules) | 是 | 支持fp32 |
| [torch.nn.Module.named_buffers](torch-nn-Module.md#named_buffers) | 是 | - |
| [torch.nn.Module.named_children](torch-nn-Module.md#named_children) | 是 | 支持fp32 |
| [torch.nn.Module.named_modules](torch-nn-Module.md#named_modules) | 是 | 支持fp32 |
| [torch.nn.Module.named_parameters](torch-nn-Module.md#named_parameters) | 是 | - |
| [torch.nn.Module.parameters](torch-nn-Module.md#parameters) | 是 | - |
| [torch.nn.Module.register_backward_hook](torch-nn-Module.md#register_backward_hook) | 是 | 支持fp32 |
| [torch.nn.Module.register_buffer](torch-nn-Module.md#register_buffer) | 是 | 支持fp32 |
| [torch.nn.Module.register_forward_hook](torch-nn-Module.md#register_forward_hook) | 是 | 支持fp32 |
| [torch.nn.Module.register_forward_pre_hook](torch-nn-Module.md#register_forward_pre_hook) | 是 | 支持fp32 |
| [torch.nn.Module.register_full_backward_hook](torch-nn-Module.md#register_full_backward_hook) | 是 | 支持fp32 |
| [torch.nn.Module.register_full_backward_pre_hook](torch-nn-Module.md#register_full_backward_pre_hook) | 是 | 支持fp32 |
| [torch.nn.Module.register_load_state_dict_post_hook](torch-nn-Module.md#register_load_state_dict_post_hook) | 是 | 支持fp32 |
| [torch.nn.Module.register_module](torch-nn-Module.md#register_module) | 是 | 支持fp32 |
| [torch.nn.Module.register_parameter](torch-nn-Module.md#register_parameter) | 是 | - |
| [torch.nn.Module.register_state_dict_pre_hook](torch-nn-Module.md#register_state_dict_pre_hook) | 是 | - |
| [torch.nn.Module.requires_grad_](torch-nn-Module.md#requires_grad_) | 是 | - |
| [torch.nn.Module.set_extra_state](torch-nn-Module.md#set_extra_state) | 是 | - |
| [torch.nn.Module.share_memory](torch-nn-Module.md#share_memory) | 否 | - |
| [torch.nn.Module.state_dict](torch-nn-Module.md#state_dict) | 是 | 支持fp32 |
| [torch.nn.Module.to](torch-nn-Module.md#to) | 是 | 支持fp32 |
| [torch.nn.Module.to_empty](torch-nn-Module.md#to_empty) | 是 | 支持fp32 |
| [torch.nn.Module.train](torch-nn-Module.md#train) | 是 | 支持fp32 |
| [torch.nn.Module.type](torch-nn-Module.md#type) | 是 | 支持fp16，fp32，int64 |
| [torch.nn.Module.xpu](torch-nn-Module.md#xpu) | 是 | NPU形式名称为torch.nn.Module.npu |
| [torch.nn.Module.npu](torch-nn-Module.md#npu) | 否 | - |
| [torch.nn.Module.zero_grad](torch-nn-Module.md#zero_grad) | 是 | 支持fp32 |
| [torch.nn.Sequential](torch-nn-Sequential.md) | 是 | 支持fp32 |
| [torch.nn.Sequential.append](torch-nn-Sequential.md#append) | 是 | 支持fp32 |
| [torch.nn.ModuleList](torch-nn-ModuleList.md) | 是 | 支持fp32 |
| [torch.nn.ModuleList.append](torch-nn-ModuleList.md#append) | 是 | 支持fp32 |
| [torch.nn.ModuleList.extend](torch-nn-ModuleList.md#extend) | 是 | 支持fp32 |
| [torch.nn.ModuleList.insert](torch-nn-ModuleList.md#insert) | 是 | 支持fp32 |
| [torch.nn.ModuleDict](torch-nn-ModuleDict.md) | 是 | 支持fp32 |
| [torch.nn.ModuleDict.clear](torch-nn-ModuleDict.md#clear) | 是 | 支持fp32 |
| [torch.nn.ModuleDict.items](torch-nn-ModuleDict.md#items) | 是 | 支持fp32 |
| [torch.nn.ModuleDict.keys](torch-nn-ModuleDict.md#keys) | 是 | 支持fp32 |
| [torch.nn.ModuleDict.pop](torch-nn-ModuleDict.md#pop) | 是 | 支持fp32 |
| [torch.nn.ModuleDict.update](torch-nn-ModuleDict.md#update) | 是 | 支持fp32 |
| [torch.nn.ModuleDict.values](torch-nn-ModuleDict.md#values) | 是 | 支持fp32 |
| [torch.nn.ParameterList](torch-nn-ParameterList.md) | 是 | 支持fp32 |
| [torch.nn.ParameterList.append](torch-nn-ParameterList.md#append) | 是 | 支持fp32 |
| [torch.nn.ParameterList.extend](torch-nn-ParameterList.md#extend) | 是 | 支持fp32 |
| [torch.nn.ParameterDict](torch-nn-ParameterDict.md) | 是 | 支持fp32 |
| [torch.nn.ParameterDict.clear](torch-nn-ParameterDict.md#clear) | 是 | 支持fp32 |
| [torch.nn.ParameterDict.copy](torch-nn-ParameterDict.md#copy) | 是 | 支持fp32 |
| [torch.nn.ParameterDict.fromkeys](torch-nn-ParameterDict.md#fromkeys) | 是 | 支持fp32 |
| [torch.nn.ParameterDict.get](torch-nn-ParameterDict.md#get) | 是 | 支持fp32 |
| [torch.nn.ParameterDict.items](torch-nn-ParameterDict.md#items) | 是 | 支持fp32 |
| [torch.nn.ParameterDict.keys](torch-nn-ParameterDict.md#keys) | 是 | 支持fp32 |
| [torch.nn.ParameterDict.pop](torch-nn-ParameterDict.md#pop) | 是 | 支持fp32 |
| [torch.nn.ParameterDict.popitem](torch-nn-ParameterDict.md#popitem) | 是 | 支持fp32 |
| [torch.nn.ParameterDict.setdefault](torch-nn-ParameterDict.md#setdefault) | 是 | 支持fp32 |
| [torch.nn.ParameterDict.update](torch-nn-ParameterDict.md#update) | 是 | 支持fp32 |
| [torch.nn.ParameterDict.values](torch-nn-ParameterDict.md#values) | 是 | 支持fp32 |

## Global Hooks For Module

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.nn.modules.module.register_module_forward_pre_hook](torch-nn-modules-module-register_module_forward_pre_hook.md) | 是 | 支持fp32 |
| [torch.nn.modules.module.register_module_forward_hook](torch-nn-modules-module-register_module_forward_hook.md) | 是 | 支持fp32 |
| [torch.nn.modules.module.register_module_backward_hook](torch-nn-modules-module-register_module_backward_hook.md) | 是 | 支持fp32 |
| [torch.nn.modules.module.register_module_full_backward_pre_hook](torch-nn-modules-module-register_module_full_backward_pre_hook.md) | 否 | - |
| [torch.nn.modules.module.register_module_full_backward_hook](torch-nn-modules-module-register_module_full_backward_hook.md) | 是 | 支持fp32 |
| [torch.nn.modules.module.register_module_buffer_registration_hook](torch-nn-modules-module-register_module_buffer_registration_hook.md) | 否 | - |
| [torch.nn.modules.module.register_module_module_registration_hook](torch-nn-modules-module-register_module_module_registration_hook.md) | 否 | - |
| [torch.nn.modules.module.register_module_parameter_registration_hook](torch-nn-modules-module-register_module_parameter_registration_hook.md) | 否 | - |

## Convolution Layers

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.nn.Conv1d](torch-nn-Conv1d.md) | 是 | 支持fp16，fp32 |
| [torch.nn.Conv2d](torch-nn-Conv2d.md) | 是 | 支持bf16，fp16，fp32<br><term>Atlas A2 训练系列产品</term>默认场景下，如果频繁触发编译，建议手动设置torch.npu.config.allow_internal_format为False，控制入参不使能内部格式，避免在线编译 |
| [torch.nn.Conv3d](torch-nn-Conv3d.md) | 是 | 支持bf16，fp16，fp32 |
| [torch.nn.ConvTranspose1d](torch-nn-ConvTranspose1d.md) | 是 | 支持fp32 |
| [torch.nn.ConvTranspose2d](torch-nn-ConvTranspose2d.md) | 是 | 支持fp16，fp32<br><term>Atlas 训练系列产品</term>/<term>Atlas A2 训练系列产品</term>，需手动设置torch.npu.config.allow_internal_format为False，才可支持3维输入 |
| [torch.nn.ConvTranspose3d](torch-nn-ConvTranspose3d.md) | 是 | 支持bf16，fp16，fp32 |
| [torch.nn.LazyConv1d](torch-nn-LazyConv1d.md) | 是 | 支持fp16，fp32 |
| [torch.nn.LazyConv1d.cls_to_become](torch-nn-LazyConv1d.md#cls_to_become) | 是 | - |
| [torch.nn.LazyConv2d](torch-nn-LazyConv2d.md) | 是 | 支持fp16，fp32 |
| [torch.nn.LazyConv2d.cls_to_become](torch-nn-LazyConv2d.md#cls_to_become) | 是 | - |
| [torch.nn.LazyConv3d.cls_to_become](torch-nn-LazyConv3d.md#cls_to_become) | 是 | - |
| [torch.nn.LazyConvTranspose1d](torch-nn-LazyConvTranspose1d.md) | 是 | 支持fp16 |
| [torch.nn.LazyConvTranspose1d.cls_to_become](torch-nn-LazyConvTranspose1d.md#cls_to_become) | 是 | - |
| [torch.nn.LazyConvTranspose2d](torch-nn-LazyConvTranspose2d.md) | 是 | 支持fp16，fp32 |
| [torch.nn.LazyConvTranspose2d.cls_to_become](torch-nn-LazyConvTranspose2d.md#cls_to_become) | 是 | - |
| [torch.nn.LazyConvTranspose3d.cls_to_become](torch-nn-LazyConvTranspose3d.md#cls_to_become) | 是 | - |
| [torch.nn.Unfold](torch-nn-Unfold.md) | 是 | 支持bf16，fp16，fp32 |
| [torch.nn.Fold](torch-nn-Fold.md) | 是 | 支持fp16 |

## Pooling layers

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.nn.MaxPool1d](torch-nn-MaxPool1d.md) | 否 | - |
| [torch.nn.MaxPool2d](torch-nn-MaxPool2d.md) | 是 | 支持bf16，fp16，fp32<br>通过设置torch_npu.npu.use_compatible_impl(True)，保证与社区同名接口在内存一致性上对齐 |
| [torch.nn.MaxPool3d](torch-nn-MaxPool3d.md) | 否 | - |
| [torch.nn.MaxUnpool1d](torch-nn-MaxUnpool1d.md) | 是 | 支持fp16，fp32 |
| [torch.nn.MaxUnpool2d](torch-nn-MaxUnpool2d.md) | 是 | 支持fp16，fp32 |
| [torch.nn.MaxUnpool3d](torch-nn-MaxUnpool3d.md) | 否 | - |
| [torch.nn.AvgPool1d](torch-nn-AvgPool1d.md) | 是 | 支持bf16，fp16，fp32 |
| [torch.nn.AvgPool2d](torch-nn-AvgPool2d.md) | 是 | 支持bf16，fp16，fp32 |
| [torch.nn.AvgPool3d](torch-nn-AvgPool3d.md) | 否 | - |
| [torch.nn.LPPool1d](torch-nn-LPPool1d.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.nn.LPPool2d](torch-nn-LPPool2d.md) | 是 | 支持fp16，fp32，int16，int32，int64，bool |
| [torch.nn.AdaptiveMaxPool1d](torch-nn-AdaptiveMaxPool1d.md) | 否 | - |
| [torch.nn.AdaptiveMaxPool2d](torch-nn-AdaptiveMaxPool2d.md) | 否 | - |
| [torch.nn.AdaptiveMaxPool3d](torch-nn-AdaptiveMaxPool3d.md) | 是 | 支持fp32，fp64 |
| [torch.nn.AdaptiveAvgPool1d](torch-nn-AdaptiveAvgPool1d.md) | 是 | 支持fp16，fp32 |
| [torch.nn.AdaptiveAvgPool2d](torch-nn-AdaptiveAvgPool2d.md) | 是 | 支持fp16，fp32 |
| [torch.nn.AdaptiveAvgPool3d](torch-nn-AdaptiveAvgPool3d.md) | 是 | 支持bf16，fp16，fp32 |

## Padding Layers

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.nn.ReflectionPad1d](torch-nn-ReflectionPad1d.md) | 是 | 支持fp16，fp32 |
| [torch.nn.ReflectionPad2d](torch-nn-ReflectionPad2d.md) | 是 | 支持fp16，fp32 |
| [torch.nn.ReflectionPad3d](torch-nn-ReflectionPad3d.md) | 否 | - |
| [torch.nn.ReplicationPad1d](torch-nn-ReplicationPad1d.md) | 是 | 支持fp16，fp32，complex64，complex128 |
| [torch.nn.ReplicationPad2d](torch-nn-ReplicationPad2d.md) | 是 | 支持fp16，fp32，complex64，complex128 |
| [torch.nn.ReplicationPad3d](torch-nn-ReplicationPad3d.md) | 否 | - |
| [torch.nn.ZeroPad1d](torch-nn-ZeroPad1d.md) | 是 | 支持bf16，fp16，fp32，fp64，complex64，complex128<br>支持2-3维 |
| [torch.nn.ZeroPad2d](torch-nn-ZeroPad2d.md) | 是 | 可能回退至CPU执行 |
| [torch.nn.ZeroPad3d](torch-nn-ZeroPad3d.md) | 是 | 支持bf16，fp16，fp32，fp64，complex64，complex128<br>支持5-6维 |
| [torch.nn.ConstantPad1d](torch-nn-ConstantPad1d.md) | 是 | 支持int8，bool<br>在输入x为六维以上时可能会出现性能下降问题 |
| [torch.nn.ConstantPad2d](torch-nn-ConstantPad2d.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool，complex64，complex128<br>在输入x为六维以上时可能会出现性能下降问题 |
| [torch.nn.ConstantPad3d](torch-nn-ConstantPad3d.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128<br>在输入x为六维以上时可能会出现性能下降问题 |

## Non-linear Activations (weighted sum, nonlinearity)

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.nn.ELU](torch-nn-ELU.md) | 是 | 支持bf16，fp16，fp32，fp64 |
| [torch.nn.Hardshrink](torch-nn-Hardshrink.md) | 是 | 支持fp16，fp32<br>可能回退至CPU执行 |
| [torch.nn.Hardsigmoid](torch-nn-Hardsigmoid.md) | 是 | 支持fp16，fp32，int32<br>可能回退至CPU执行 |
| [torch.nn.Hardtanh](torch-nn-Hardtanh.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64 |
| [torch.nn.Hardswish](torch-nn-Hardswish.md) | 是 | 支持fp16，fp32 |
| [torch.nn.LeakyReLU](torch-nn-LeakyReLU.md) | 是 | 支持bf16，fp16，fp32，fp64 |
| [torch.nn.LogSigmoid](torch-nn-LogSigmoid.md) | 是 | 支持fp16，fp32 |
| [torch.nn.MultiheadAttention](torch-nn-MultiheadAttention.md) | 是 | 支持bf16，fp16，fp32 |
| [torch.nn.MultiheadAttention.forward](torch-nn-MultiheadAttention.md#forward) | 是 | 支持bf16，fp16，fp32 |
| [torch.nn.PReLU](torch-nn-PReLU.md) | 是 | 支持fp32 |
| [torch.nn.ReLU](torch-nn-ReLU.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int32，int64 |
| [torch.nn.ReLU6](torch-nn-ReLU6.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64 |
| [torch.nn.RReLU](torch-nn-RReLU.md) | 否 | - |
| [torch.nn.SELU](torch-nn-SELU.md) | 是 | 支持fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.nn.CELU](torch-nn-CELU.md) | 是 | 支持fp16，fp32 |
| [torch.nn.GELU](torch-nn-GELU.md) | 是 | 支持bf16，fp16，fp32<br>approximate参数仅支持设置为tanh |
| [torch.nn.Sigmoid](torch-nn-Sigmoid.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.nn.SiLU](torch-nn-SiLU.md) | 是 | 支持bf16，fp16，fp32 |
| [torch.nn.Mish](torch-nn-Mish.md) | 是 | 支持fp16，fp32 |
| [torch.nn.Softplus](torch-nn-Softplus.md) | 是 | 支持bf16，fp16，fp32 |
| [torch.nn.Softshrink](torch-nn-Softshrink.md) | 是 | 支持bf16，fp16，fp32 |
| [torch.nn.Softsign](torch-nn-Softsign.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64 |
| [torch.nn.Tanh](torch-nn-Tanh.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool |
| [torch.nn.Tanhshrink](torch-nn-Tanhshrink.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64<br>可能回退至CPU执行 |
| [torch.nn.Threshold](torch-nn-Threshold.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64 |
| [torch.nn.GLU](torch-nn-GLU.md) | 是 | 支持fp16，fp32 |

## Non-linear Activations (other)

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.nn.Softmin](torch-nn-Softmin.md) | 是 | 支持bf16，fp16，fp32 |
| [torch.nn.Softmax](torch-nn-Softmax.md) | 是 | 支持bf16，fp16，fp32，fp64 |
| [torch.nn.Softmax2d](torch-nn-Softmax2d.md) | 是 | 支持bf16，fp16，fp32 |
| [torch.nn.LogSoftmax](torch-nn-LogSoftmax.md) | 是 | 支持bf16，fp16，fp32 |
| [torch.nn.AdaptiveLogSoftmaxWithLoss](torch-nn-AdaptiveLogSoftmaxWithLoss.md) | 否 | - |
| [torch.nn.AdaptiveLogSoftmaxWithLoss.log_prob](torch-nn-AdaptiveLogSoftmaxWithLoss.md#log_prob) | 否 | - |
| [torch.nn.AdaptiveLogSoftmaxWithLoss.predict](torch-nn-AdaptiveLogSoftmaxWithLoss.md#predict) | 否 | - |

## Normalization Layers

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.nn.BatchNorm1d](torch-nn-BatchNorm1d.md) | 是 | 支持fp16，fp32 |
| [torch.nn.BatchNorm2d](torch-nn-BatchNorm2d.md) | 是 | 支持fp16，fp32 |
| [torch.nn.BatchNorm3d](torch-nn-BatchNorm3d.md) | 是 | 支持fp16，fp32 |
| [torch.nn.LazyBatchNorm1d.cls_to_become](torch-nn-LazyBatchNorm1d.md#cls_to_become) | 是 | - |
| [torch.nn.LazyBatchNorm2d.cls_to_become](torch-nn-LazyBatchNorm2d.md#cls_to_become) | 是 | - |
| [torch.nn.LazyBatchNorm3d.cls_to_become](torch-nn-LazyBatchNorm3d.md#cls_to_become) | 是 | - |
| [torch.nn.GroupNorm](torch-nn-GroupNorm.md) | 是 | 支持fp32<br>eps参数需大于0<br>不支持jit_compile=True的场景<br>该API仅支持2维及以上的输入input。该API反向不支持输入input不为4维，或输入num_groups非32整除，或C轴维度非(10 * num_groups)整除的场景 |
| [torch.nn.SyncBatchNorm](torch-nn-SyncBatchNorm.md) | 是 | 支持fp16，fp32 |
| [torch.nn.SyncBatchNorm.convert_sync_batchnorm](torch-nn-SyncBatchNorm.md#convert_sync_batchnorm) | 是 | - |
| [torch.nn.LazyInstanceNorm1d.cls_to_become](torch-nn-LazyInstanceNorm1d.md#cls_to_become) | 是 | - |
| [torch.nn.LazyInstanceNorm2d.cls_to_become](torch-nn-LazyInstanceNorm2d.md#cls_to_become) | 是 | - |
| [torch.nn.LazyInstanceNorm3d.cls_to_become](torch-nn-LazyInstanceNorm3d.md#cls_to_become) | 是 | - |
| [torch.nn.LayerNorm](torch-nn-LayerNorm.md) | 是 | 支持bf16，fp16，fp32<br>通过torch_npu.npu.use_compatible_impl(True)，设置该接口从aclnnLayerNorm算子切换为aclnnFastLayerNorm算子，保证与社区同名接口在内存一致性上对齐。 |

## Recurrent Layers

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.nn.RNNBase](torch-nn-RNNBase.md) | 否 | - |
| [torch.nn.RNNBase.flatten_parameters](torch-nn-RNNBase.md#flatten_parameters) | 否 | - |
| [torch.nn.RNN](torch-nn-RNN.md) | 否 | - |
| [torch.nn.LSTM](torch-nn-LSTM.md) | 是 | 支持fp32<br>不支持proj_size参数<br>不支持dropout参数<br>入参input不支持2维 |
| [torch.nn.GRU](torch-nn-GRU.md) | 否 | - |
| [torch.nn.RNNCell](torch-nn-RNNCell.md) | 否 | - |
| [torch.nn.LSTMCell](torch-nn-LSTMCell.md) | 是 | 接口暂不支持jit_compile=False，需要在该模式下使用时请将"DynamicGRUV2"添加至"NPU_FUZZY_COMPILE_BLACKLIST"选项内，具体操作可参考[添加二进制黑名单示例](../../example_of_adding_a_binary_blocklist.md) |
| [torch.nn.GRUCell](torch-nn-GRUCell.md) | 是 | 支持fp16，fp32 |

## Transformer Layers

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.nn.Transformer](torch-nn-Transformer.md) | 是 | 支持fp16，fp32 |
| [torch.nn.Transformer.forward](torch-nn-Transformer.md#forward) | 否 | - |
| [torch.nn.TransformerEncoder](torch-nn-TransformerEncoder.md) | 否 | - |
| [torch.nn.TransformerEncoder.forward](torch-nn-TransformerEncoder.md#forward) | 是 | 支持fp32 |
| [torch.nn.TransformerDecoder](torch-nn-TransformerDecoder.md) | 否 | - |
| [torch.nn.TransformerDecoder.forward](torch-nn-TransformerDecoder.md#forward) | 否 | - |
| [torch.nn.TransformerEncoderLayer.forward](torch-nn-TransformerEncoderLayer.md#forward) | 否 | - |
| [torch.nn.TransformerDecoderLayer.forward](torch-nn-TransformerDecoderLayer.md#forward) | 否 | - |

## Linear Layers

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.nn.Identity](torch-nn-Identity.md) | 是 | 支持fp32 |
| [torch.nn.Linear](torch-nn-Linear.md) | 是 | 支持fp16，fp32 |
| [torch.nn.Bilinear](torch-nn-Bilinear.md) | 是 | 支持bf16，fp16，fp32 |
| [torch.nn.LazyLinear](torch-nn-LazyLinear.md) | 是 | 支持fp16，fp32 |
| [torch.nn.LazyLinear.cls_to_become](torch-nn-LazyLinear.md#cls_to_become) | 否 | - |
| [torch.nn.utils.prune.Identity](torch-nn-utils-prune-Identity.md) | 是 | 支持fp32 |
| [torch.nn.utils.prune.Identity.apply](torch-nn-utils-prune-Identity.md#apply) | 是 | 支持fp32 |
| [torch.nn.utils.prune.Identity.apply_mask](torch-nn-utils-prune-Identity.md#apply_mask) | 是 | 支持fp32 |
| [torch.nn.utils.prune.Identity.prune](torch-nn-utils-prune-Identity.md#prune) | 是 | 支持fp32 |
| [torch.nn.utils.prune.Identity.remove](torch-nn-utils-prune-Identity.md#remove) | 是 | 支持fp32 |

## Dropout Layers

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.nn.Dropout](torch-nn-Dropout.md) | 是 | 支持bf16，fp16，fp32 |
| [torch.nn.Dropout2d](torch-nn-Dropout2d.md) | 是 | 支持fp16，fp32，int64，bool |
| [torch.nn.AlphaDropout](torch-nn-AlphaDropout.md) | 是 | 支持fp16，fp32 |
| [torch.nn.FeatureAlphaDropout](torch-nn-FeatureAlphaDropout.md) | 是 | 支持fp16，fp32 |

## Sparse Layers

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.nn.Embedding](torch-nn-Embedding.md) | 是 | 支持int32，int64<br>属性max_norm不支持nan，仅支持非负值 |
| [torch.nn.Embedding.from_pretrained](torch-nn-Embedding.md#from_pretrained) | 是 | 支持fp64 |
| [torch.nn.EmbeddingBag](torch-nn-EmbeddingBag.md) | 是 | 支持int32，int64<br>仅支持max_norm大于等于0 |
| [torch.nn.EmbeddingBag.forward](torch-nn-EmbeddingBag.md#forward) | 是 | 支持int64 |
| [torch.nn.EmbeddingBag.from_pretrained](torch-nn-EmbeddingBag.md#from_pretrained) | 是 | 支持int64 |

## Loss Functions

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.nn.L1Loss](torch-nn-L1Loss.md) | 是 | 支持fp16，fp32，int64 |
| [torch.nn.MSELoss](torch-nn-MSELoss.md) | 是 | 支持fp16，fp32 |
| [torch.nn.CrossEntropyLoss](torch-nn-CrossEntropyLoss.md) | 是 | 支持fp16，fp32 |
| [torch.nn.CTCLoss](torch-nn-CTCLoss.md) | 是 | 支持fp32，fp64<br>不支持log_probs 2D输入 |
| [torch.nn.NLLLoss](torch-nn-NLLLoss.md) | 是 | 支持fp16，fp32<br>target每一维的维度应该大于等于0且小于input的类别数 |
| [torch.nn.PoissonNLLLoss](torch-nn-PoissonNLLLoss.md) | 是 | 支持bf16，fp16，fp32，int64 |
| [torch.nn.GaussianNLLLoss](torch-nn-GaussianNLLLoss.md) | 是 | 支持bf16，fp16，fp32，int16，int32，int64 |
| [torch.nn.KLDivLoss](torch-nn-KLDivLoss.md) | 是 | 支持bf16，fp16，fp32<br>当前log_target参数仅支持False |
| [torch.nn.BCELoss](torch-nn-BCELoss.md) | 是 | 支持fp16，fp32 |
| [torch.nn.BCEWithLogitsLoss](torch-nn-BCEWithLogitsLoss.md) | 是 | 支持bf16，fp16，fp32<br>入参target不支持反向计算 |
| [torch.nn.MarginRankingLoss](torch-nn-MarginRankingLoss.md) | 是 | 支持bf16，fp16，fp32，int8，int32，int64 |
| [torch.nn.HingeEmbeddingLoss](torch-nn-HingeEmbeddingLoss.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64 |
| [torch.nn.MultiLabelMarginLoss](torch-nn-MultiLabelMarginLoss.md) | 否 | - |
| [torch.nn.HuberLoss](torch-nn-HuberLoss.md) | 是 | input支持fp32，fp64<br>target支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool<br>可能回退至CPU执行 |
| [torch.nn.SmoothL1Loss](torch-nn-SmoothL1Loss.md) | 是 | 支持bf16，fp16，fp32 |
| [torch.nn.MultiLabelSoftMarginLoss](torch-nn-MultiLabelSoftMarginLoss.md) | 是 | 支持fp16，fp32 |
| [torch.nn.CosineEmbeddingLoss](torch-nn-CosineEmbeddingLoss.md) | 否 | - |
| [torch.nn.MultiMarginLoss](torch-nn-MultiMarginLoss.md) | 是 | input支持fp32，fp64<br>target支持int64<br>可能回退至CPU执行 |
| [torch.nn.TripletMarginLoss](torch-nn-TripletMarginLoss.md) | 是 | 支持fp16，fp32，uint8，int8，int16，int32，int64<br>可能回退至CPU执行 |
| [torch.nn.TripletMarginWithDistanceLoss](torch-nn-TripletMarginWithDistanceLoss.md) | 是 | 支持bf16，fp16，fp32 |

## Vision Layers

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.nn.PixelShuffle](torch-nn-PixelShuffle.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.nn.PixelUnshuffle](torch-nn-PixelUnshuffle.md) | 是 | 支持fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.nn.Upsample](torch-nn-Upsample.md) | 是 | 支持bf16，fp16，fp32，fp64 |
| [torch.nn.UpsamplingNearest2d](torch-nn-UpsamplingNearest2d.md) | 是 | 支持fp16，fp32，uint8<br>可能回退至CPU执行 |

## Shuffle Layers

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.nn.ChannelShuffle](torch-nn-ChannelShuffle.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |

## DataParallel Layers (multi-GPU, distributed)

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.nn.DataParallel](torch-nn-DataParallel.md) | 否 | - |
| [torch.nn.parallel.DistributedDataParallel](torch-nn-parallel-DistributedDataParallel.md) | 是 | - |
| [torch.nn.parallel.DistributedDataParallel.join](torch-nn-parallel-DistributedDataParallel.md#join) | 是 | - |
| [torch.nn.parallel.DistributedDataParallel.join_hook](torch-nn-parallel-DistributedDataParallel.md#join_hook) | 是 | - |
| [torch.nn.parallel.DistributedDataParallel.no_sync](torch-nn-parallel-DistributedDataParallel.md#no_sync) | 是 | - |
| [torch.nn.parallel.DistributedDataParallel.register_comm_hook](torch-nn-parallel-DistributedDataParallel.md#register_comm_hook) | 是 | - |

## Utilities

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.nn.utils.clip_grad_norm_](torch-nn-utils-clip_grad_norm_.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.nn.utils.clip_grad_norm](torch-nn-utils-clip_grad_norm.md) | 否 | - |
| [torch.nn.utils.clip_grad_value_](torch-nn-utils-clip_grad_value_.md) | 是 | 支持bf16，fp16，fp32 |
| [torch.nn.utils.vector_to_parameters](torch-nn-utils-vector_to_parameters.md) | 是 | 支持bf16，fp16，fp32，fp64，complex64 |
| [torch.nn.utils.weight_norm](torch-nn-utils-weight_norm.md) | 是 | - |
| [torch.nn.utils.spectral_norm](torch-nn-utils-spectral_norm.md) | 是 | - |
| [torch.nn.utils.remove_spectral_norm](torch-nn-utils-remove_spectral_norm.md) | 是 | - |
| [torch.nn.utils.skip_init](torch-nn-utils-skip_init.md) | 是 | - |
| [torch.nn.utils.prune.BasePruningMethod](torch-nn-utils-prune-BasePruningMethod.md) | 是 | - |
| [torch.nn.utils.prune.BasePruningMethod.apply](torch-nn-utils-prune-BasePruningMethod.md#apply) | 是 | - |
| [torch.nn.utils.prune.BasePruningMethod.apply_mask](torch-nn-utils-prune-BasePruningMethod.md#apply_mask) | 是 | 支持fp32 |
| [torch.nn.utils.prune.BasePruningMethod.compute_mask](torch-nn-utils-prune-BasePruningMethod.md#compute_mask) | 是 | - |
| [torch.nn.utils.prune.BasePruningMethod.prune](torch-nn-utils-prune-BasePruningMethod.md#prune) | 是 | 支持fp32 |
| [torch.nn.utils.prune.BasePruningMethod.remove](torch-nn-utils-prune-BasePruningMethod.md#remove) | 是 | 支持fp32 |
| [torch.nn.utils.prune.PruningContainer](torch-nn-utils-prune-PruningContainer.md) | 是 | - |
| [torch.nn.utils.prune.PruningContainer.add_pruning_method](torch-nn-utils-prune-PruningContainer.md#add_pruning_method) | 是 | - |
| [torch.nn.utils.prune.PruningContainer.apply](torch-nn-utils-prune-PruningContainer.md#apply) | 是 | - |
| [torch.nn.utils.prune.PruningContainer.apply_mask](torch-nn-utils-prune-PruningContainer.md#apply_mask) | 是 | - |
| [torch.nn.utils.prune.PruningContainer.compute_mask](torch-nn-utils-prune-PruningContainer.md#compute_mask) | 是 | 支持fp32 |
| [torch.nn.utils.prune.PruningContainer.prune](torch-nn-utils-prune-PruningContainer.md#prune) | 是 | 支持fp32 |
| [torch.nn.utils.prune.PruningContainer.remove](torch-nn-utils-prune-PruningContainer.md#remove) | 是 | 支持fp32 |
| [torch.nn.utils.prune.RandomUnstructured](torch-nn-utils-prune-RandomUnstructured.md) | 是 | 支持fp32 |
| [torch.nn.utils.prune.RandomUnstructured.apply](torch-nn-utils-prune-RandomUnstructured.md#apply) | 是 | 支持fp32 |
| [torch.nn.utils.prune.RandomUnstructured.apply_mask](torch-nn-utils-prune-RandomUnstructured.md#apply_mask) | 是 | 支持fp32 |
| [torch.nn.utils.prune.RandomUnstructured.prune](torch-nn-utils-prune-RandomUnstructured.md#prune) | 是 | 支持fp32 |
| [torch.nn.utils.prune.RandomUnstructured.remove](torch-nn-utils-prune-RandomUnstructured.md#remove) | 是 | - |
| [torch.nn.utils.prune.L1Unstructured](torch-nn-utils-prune-L1Unstructured.md) | 是 | 支持fp32 |
| [torch.nn.utils.prune.L1Unstructured.apply](torch-nn-utils-prune-L1Unstructured.md#apply) | 是 | 支持fp32 |
| [torch.nn.utils.prune.L1Unstructured.apply_mask](torch-nn-utils-prune-L1Unstructured.md#apply_mask) | 是 | 支持fp32 |
| [torch.nn.utils.prune.L1Unstructured.prune](torch-nn-utils-prune-L1Unstructured.md#prune) | 是 | 支持fp32 |
| [torch.nn.utils.prune.L1Unstructured.remove](torch-nn-utils-prune-L1Unstructured.md#remove) | 是 | 支持fp32 |
| [torch.nn.utils.prune.RandomStructured](torch-nn-utils-prune-RandomStructured.md) | 是 | 支持fp32 |
| [torch.nn.utils.prune.RandomStructured.apply](torch-nn-utils-prune-RandomStructured.md#apply) | 是 | 支持fp32 |
| [torch.nn.utils.prune.RandomStructured.apply_mask](torch-nn-utils-prune-RandomStructured.md#apply_mask) | 是 | 支持fp32 |
| [torch.nn.utils.prune.RandomStructured.compute_mask](torch-nn-utils-prune-RandomStructured.md#compute_mask) | 是 | 支持fp32 |
| [torch.nn.utils.prune.RandomStructured.prune](torch-nn-utils-prune-RandomStructured.md#prune) | 是 | - |
| [torch.nn.utils.prune.RandomStructured.remove](torch-nn-utils-prune-RandomStructured.md#remove) | 是 | - |
| [torch.nn.utils.prune.LnStructured](torch-nn-utils-prune-LnStructured.md) | 是 | 支持fp32 |
| [torch.nn.utils.prune.LnStructured.apply](torch-nn-utils-prune-LnStructured.md#apply) | 是 | 支持fp32 |
| [torch.nn.utils.prune.LnStructured.apply_mask](torch-nn-utils-prune-LnStructured.md#apply_mask) | 是 | 支持fp32 |
| [torch.nn.utils.prune.LnStructured.compute_mask](torch-nn-utils-prune-LnStructured.md#compute_mask) | 是 | 支持fp32 |
| [torch.nn.utils.prune.LnStructured.prune](torch-nn-utils-prune-LnStructured.md#prune) | 是 | 支持fp32 |
| [torch.nn.utils.prune.LnStructured.remove](torch-nn-utils-prune-LnStructured.md#remove) | 是 | 支持fp32 |
| [torch.nn.utils.prune.CustomFromMask](torch-nn-utils-prune-CustomFromMask.md) | 是 | 支持int64 |
| [torch.nn.utils.prune.CustomFromMask.apply](torch-nn-utils-prune-CustomFromMask.md#apply) | 是 | 支持int64 |
| [torch.nn.utils.prune.CustomFromMask.apply_mask](torch-nn-utils-prune-CustomFromMask.md#apply_mask) | 是 | - |
| [torch.nn.utils.prune.CustomFromMask.prune](torch-nn-utils-prune-CustomFromMask.md#prune) | 是 | - |
| [torch.nn.utils.prune.CustomFromMask.remove](torch-nn-utils-prune-CustomFromMask.md#remove) | 是 | - |
| [torch.nn.utils.prune.random_unstructured](torch-nn-utils-prune-random_unstructured.md) | 是 | - |
| [torch.nn.utils.prune.l1_unstructured](torch-nn-utils-prune-l1_unstructured.md) | 是 | - |
| [torch.nn.utils.prune.random_structured](torch-nn-utils-prune-random_structured.md) | 是 | - |
| [torch.nn.utils.prune.ln_structured](torch-nn-utils-prune-ln_structured.md) | 是 | - |
| [torch.nn.utils.prune.global_unstructured](torch-nn-utils-prune-global_unstructured.md) | 是 | - |
| [torch.nn.utils.prune.identity](torch-nn-utils-prune-identity.md) | 是 | - |
| [torch.nn.utils.prune.custom_from_mask](torch-nn-utils-prune-custom_from_mask.md) | 是 | 支持int64 |
| [torch.nn.utils.prune.remove](torch-nn-utils-prune-remove.md) | 是 | - |
| [torch.nn.utils.prune.is_pruned](torch-nn-utils-prune-is_pruned.md) | 是 | - |
| [torch.nn.utils.parametrizations.orthogonal](torch-nn-utils-parametrizations-orthogonal.md) | 是 | - |
| [torch.nn.utils.parametrizations.spectral_norm](torch-nn-utils-parametrizations-spectral_norm.md) | 是 | - |
| [torch.nn.utils.parametrize.register_parametrization](torch-nn-utils-parametrize-register_parametrization.md) | 是 | - |
| [torch.nn.utils.parametrize.remove_parametrizations](torch-nn-utils-parametrize-remove_parametrizations.md) | 是 | - |
| [torch.nn.utils.parametrize.cached](torch-nn-utils-parametrize-cached.md) | 是 | - |
| [torch.nn.utils.parametrize.is_parametrized](torch-nn-utils-parametrize-is_parametrized.md) | 是 | - |
| [torch.nn.utils.parametrize.ParametrizationList](torch-nn-utils-parametrize-ParametrizationList.md) | 是 | - |
| [torch.nn.utils.parametrize.ParametrizationList.right_inverse](torch-nn-utils-parametrize-ParametrizationList.md#right_inverse) | 是 | 支持fp32 |
| [torch.nn.utils.stateless.functional_call](torch-nn-utils-stateless-functional_call.md) | 是 | - |
| [torch.nn.utils.rnn.PackedSequence](torch-nn-utils-rnn-PackedSequence.md) | 是 | 支持fp32，int64 |
| [torch.nn.utils.rnn.PackedSequence.batch_sizes](torch-nn-utils-rnn-PackedSequence.md#batch_sizes) | 是 | - |
| [torch.nn.utils.rnn.PackedSequence.count](torch-nn-utils-rnn-PackedSequence.md#count) | 是 | 支持fp32 |
| [torch.nn.utils.rnn.PackedSequence.data](torch-nn-utils-rnn-PackedSequence.md#data) | 是 | - |
| [torch.nn.utils.rnn.PackedSequence.index](torch-nn-utils-rnn-PackedSequence.md#index) | 是 | 支持fp32 |
| [torch.nn.utils.rnn.PackedSequence.is_cuda](torch-nn-utils-rnn-PackedSequence.md#is_cuda) | 否 | - |
| [torch.nn.utils.rnn.PackedSequence.is_pinned](torch-nn-utils-rnn-PackedSequence.md#is_pinned) | 是 | - |
| [torch.nn.utils.rnn.PackedSequence.sorted_indices](torch-nn-utils-rnn-PackedSequence.md#sorted_indices) | 是 | - |
| [torch.nn.utils.rnn.PackedSequence.to](torch-nn-utils-rnn-PackedSequence.md#to) | 是 | 支持fp32，int64 |
| [torch.nn.utils.rnn.PackedSequence.unsorted_indices](torch-nn-utils-rnn-PackedSequence.md#unsorted_indices) | 是 | - |
| [torch.nn.utils.rnn.pack_padded_sequence](torch-nn-utils-rnn-pack_padded_sequence.md) | 否 | - |
| [torch.nn.utils.rnn.pad_packed_sequence](torch-nn-utils-rnn-pad_packed_sequence.md) | 否 | - |
| [torch.nn.utils.rnn.pad_sequence](torch-nn-utils-rnn-pad_sequence.md) | 是 | 支持fp16，fp32 |
| [torch.nn.utils.rnn.pack_sequence](torch-nn-utils-rnn-pack_sequence.md) | 否 | - |
| [torch.nn.utils.rnn.unpack_sequence](torch-nn-utils-rnn-unpack_sequence.md) | 否 | - |
| [torch.nn.utils.rnn.unpad_sequence](torch-nn-utils-rnn-unpad_sequence.md) | 否 | - |
| [torch.nn.modules.flatten.Flatten](torch-nn-modules-flatten-Flatten.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int16，int32，int64，bool，complex64，complex128 |
| [torch.nn.modules.flatten.Unflatten](torch-nn-modules-flatten-Unflatten.md) | 是 | 支持fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |

## Lazy Modules Initialization

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.nn.modules.lazy.LazyModuleMixin](torch-nn-modules-lazy-LazyModuleMixin.md) | 是 | 支持fp32 |
| [torch.nn.modules.lazy.LazyModuleMixin.has_uninitialized_params](torch-nn-modules-lazy-LazyModuleMixin.md#has_uninitialized_params) | 是 | 支持fp32 |
| [torch.nn.modules.lazy.LazyModuleMixin.initialize_parameters](torch-nn-modules-lazy-LazyModuleMixin.md#initialize_parameters) | 是 | 支持fp32 |
