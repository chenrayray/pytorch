# torch.ao.quantization

> [!NOTE]   
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。

## Eager Mode Quantization

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.ao.quantization.prepare_qat](torch-ao-quantization-prepare_qat.md) | 是 | - |
| [torch.ao.quantization.convert](torch-ao-quantization-convert.md) | 是 | - |
| [torch.ao.quantization.QuantStub](torch-ao-quantization-QuantStub.md) | 是 | - |
| [torch.ao.quantization.DeQuantStub](torch-ao-quantization-DeQuantStub.md) | 是 | - |
| [torch.ao.quantization.QuantWrapper](torch-ao-quantization-QuantWrapper.md) | 是 | - |

## QConfig Mapping

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.ao.quantization.qconfig_mapping.QConfigMapping](torch-ao-quantization-qconfig_mapping-QConfigMapping.md) | 是 | - |
| [torch.ao.quantization.qconfig_mapping.QConfigMapping.from_dict](torch-ao-quantization-qconfig_mapping-QConfigMapping-from_dict.md) | 是 | - |
| [torch.ao.quantization.qconfig_mapping.QConfigMapping.set_global](torch-ao-quantization-qconfig_mapping-QConfigMapping-set_global.md) | 是 | - |
| [torch.ao.quantization.qconfig_mapping.QConfigMapping.set_module_name](torch-ao-quantization-qconfig_mapping-QConfigMapping-set_module_name.md) | 是 | - |
| [torch.ao.quantization.qconfig_mapping.QConfigMapping.set_module_name_object_type_order](torch-ao-quantization-qconfig_mapping-QConfigMapping-set_module_name_object_type_order.md) | 是 | - |
| [torch.ao.quantization.qconfig_mapping.QConfigMapping.set_module_name_regex](torch-ao-quantization-qconfig_mapping-QConfigMapping-set_module_name_regex.md) | 是 | - |
| [torch.ao.quantization.qconfig_mapping.QConfigMapping.set_object_type](torch-ao-quantization-qconfig_mapping-QConfigMapping-set_object_type.md) | 是 | - |
| [torch.ao.quantization.qconfig_mapping.QConfigMapping.to_dict](torch-ao-quantization-qconfig_mapping-QConfigMapping-to_dict.md) | 是 | - |
| [torch.ao.quantization.qconfig_mapping.get_default_qconfig_mapping](torch-ao-quantization-qconfig_mapping-get_default_qconfig_mapping.md) | 是 | - |
| [torch.ao.quantization.qconfig_mapping.get_default_qat_qconfig_mapping](torch-ao-quantization-qconfig_mapping-get_default_qat_qconfig_mapping.md) | 是 | - |

## Backend Config

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.ao.quantization.backend_config.BackendConfig](torch-ao-quantization-backend_config-BackendConfig.md) | 是 | - |
| [torch.ao.quantization.backend_config.BackendConfig.configs](torch-ao-quantization-backend_config-BackendConfig-configs.md) | 是 | - |
| [torch.ao.quantization.backend_config.BackendConfig.from_dict](torch-ao-quantization-backend_config-BackendConfig-from_dict.md) | 是 | - |
| [torch.ao.quantization.backend_config.BackendConfig.set_backend_pattern_config](torch-ao-quantization-backend_config-BackendConfig-set_backend_pattern_config.md) | 是 | - |
| [torch.ao.quantization.backend_config.BackendConfig.set_backend_pattern_configs](torch-ao-quantization-backend_config-BackendConfig-set_backend_pattern_configs.md) | 是 | - |
| [torch.ao.quantization.backend_config.BackendConfig.set_name](torch-ao-quantization-backend_config-BackendConfig-set_name.md) | 是 | - |
| [torch.ao.quantization.backend_config.BackendConfig.to_dict](torch-ao-quantization-backend_config-BackendConfig-to_dict.md) | 是 | - |
| [torch.ao.quantization.backend_config.BackendPatternConfig](torch-ao-quantization-backend_config-BackendPatternConfig.md) | 是 | - |
| [torch.ao.quantization.backend_config.BackendPatternConfig.add_dtype_config](torch-ao-quantization-backend_config-BackendPatternConfig-add_dtype_config.md) | 是 | - |
| [torch.ao.quantization.backend_config.BackendPatternConfig.from_dict](torch-ao-quantization-backend_config-BackendPatternConfig-from_dict.md) | 是 | - |
| [torch.ao.quantization.backend_config.BackendPatternConfig.set_dtype_configs](torch-ao-quantization-backend_config-BackendPatternConfig-set_dtype_configs.md) | 是 | - |
| [torch.ao.quantization.backend_config.BackendPatternConfig.set_fused_module](torch-ao-quantization-backend_config-BackendPatternConfig-set_fused_module.md) | 是 | - |
| [torch.ao.quantization.backend_config.BackendPatternConfig.set_fuser_method](torch-ao-quantization-backend_config-BackendPatternConfig-set_fuser_method.md) | 是 | - |
| [torch.ao.quantization.backend_config.BackendPatternConfig.set_observation_type](torch-ao-quantization-backend_config-BackendPatternConfig-set_observation_type.md) | 是 | - |
| [torch.ao.quantization.backend_config.BackendPatternConfig.set_pattern](torch-ao-quantization-backend_config-BackendPatternConfig-set_pattern.md) | 是 | - |
| [torch.ao.quantization.backend_config.BackendPatternConfig.set_qat_module](torch-ao-quantization-backend_config-BackendPatternConfig-set_qat_module.md) | 是 | - |
| [torch.ao.quantization.backend_config.BackendPatternConfig.set_reference_quantized_module](torch-ao-quantization-backend_config-BackendPatternConfig-set_reference_quantized_module.md) | 是 | - |
| [torch.ao.quantization.backend_config.BackendPatternConfig.set_root_module](torch-ao-quantization-backend_config-BackendPatternConfig-set_root_module.md) | 是 | - |
| [torch.ao.quantization.backend_config.BackendPatternConfig.to_dict](torch-ao-quantization-backend_config-BackendPatternConfig-to_dict.md) | 是 | - |
| [torch.ao.quantization.backend_config.DTypeConfig](torch-ao-quantization-backend_config-DTypeConfig.md) | 是 | - |
| [torch.ao.quantization.backend_config.DTypeConfig.from_dict](torch-ao-quantization-backend_config-DTypeConfig-from_dict.md) | 是 | - |
| [torch.ao.quantization.backend_config.DTypeConfig.to_dict](torch-ao-quantization-backend_config-DTypeConfig-to_dict.md) | 是 | - |
| [torch.ao.quantization.backend_config.DTypeWithConstraints](torch-ao-quantization-backend_config-DTypeWithConstraints.md) | 是 | - |
| [torch.ao.quantization.backend_config.ObservationType](torch-ao-quantization-backend_config-ObservationType.md) | 是 | - |
| [torch.ao.quantization.backend_config.ObservationType.INPUT_OUTPUT_NOT_OBSERVED](torch-ao-quantization-backend_config-ObservationType-INPUT_OUTPUT_NOT_OBSERVED.md) | 是 | - |
| [torch.ao.quantization.backend_config.ObservationType.OUTPUT_SHARE_OBSERVER_WITH_INPUT](torch-ao-quantization-backend_config-ObservationType-OUTPUT_SHARE_OBSERVER_WITH_INPUT.md) | 是 | - |
| [torch.ao.quantization.backend_config.ObservationType.OUTPUT_USE_DIFFERENT_OBSERVER_AS_INPUT](torch-ao-quantization-backend_config-ObservationType-OUTPUT_USE_DIFFERENT_OBSERVER_AS_INPUT.md) | 是 | - |

## FX Graph Mode Quantization

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.ao.quantization.fx.custom_config.FuseCustomConfig](torch-ao-quantization-fx-custom_config-FuseCustomConfig.md) | 是 | - |
| [torch.ao.quantization.fx.custom_config.FuseCustomConfig.from_dict](torch-ao-quantization-fx-custom_config-FuseCustomConfig-from_dict.md) | 是 | - |
| [torch.ao.quantization.fx.custom_config.FuseCustomConfig.set_preserved_attributes](torch-ao-quantization-fx-custom_config-FuseCustomConfig-set_preserved_attributes.md) | 是 | - |
| [torch.ao.quantization.fx.custom_config.FuseCustomConfig.to_dict](torch-ao-quantization-fx-custom_config-FuseCustomConfig-to_dict.md) | 是 | - |
| [torch.ao.quantization.fx.custom_config.PrepareCustomConfig](torch-ao-quantization-fx-custom_config-PrepareCustomConfig.md) | 是 | - |
| [torch.ao.quantization.fx.custom_config.PrepareCustomConfig.from_dict](torch-ao-quantization-fx-custom_config-PrepareCustomConfig-from_dict.md) | 是 | - |
| [torch.ao.quantization.fx.custom_config.PrepareCustomConfig.set_float_to_observed_mapping](torch-ao-quantization-fx-custom_config-PrepareCustomConfig-set_float_to_observed_mapping.md) | 是 | - |
| [torch.ao.quantization.fx.custom_config.PrepareCustomConfig.set_input_quantized_indexes](torch-ao-quantization-fx-custom_config-PrepareCustomConfig-set_input_quantized_indexes.md) | 是 | - |
| [torch.ao.quantization.fx.custom_config.PrepareCustomConfig.set_non_traceable_module_classes](torch-ao-quantization-fx-custom_config-PrepareCustomConfig-set_non_traceable_module_classes.md) | 是 | - |
| [torch.ao.quantization.fx.custom_config.PrepareCustomConfig.set_non_traceable_module_names](torch-ao-quantization-fx-custom_config-PrepareCustomConfig-set_non_traceable_module_names.md) | 是 | - |
| [torch.ao.quantization.fx.custom_config.PrepareCustomConfig.set_output_quantized_indexes](torch-ao-quantization-fx-custom_config-PrepareCustomConfig-set_output_quantized_indexes.md) | 是 | - |
| [torch.ao.quantization.fx.custom_config.PrepareCustomConfig.set_preserved_attributes](torch-ao-quantization-fx-custom_config-PrepareCustomConfig-set_preserved_attributes.md) | 是 | - |
| [torch.ao.quantization.fx.custom_config.PrepareCustomConfig.set_standalone_module_class](torch-ao-quantization-fx-custom_config-PrepareCustomConfig-set_standalone_module_class.md) | 是 | - |
| [torch.ao.quantization.fx.custom_config.PrepareCustomConfig.set_standalone_module_name](torch-ao-quantization-fx-custom_config-PrepareCustomConfig-set_standalone_module_name.md) | 是 | - |
| [torch.ao.quantization.fx.custom_config.PrepareCustomConfig.to_dict](torch-ao-quantization-fx-custom_config-PrepareCustomConfig-to_dict.md) | 是 | - |
| [torch.ao.quantization.fx.custom_config.ConvertCustomConfig](torch-ao-quantization-fx-custom_config-ConvertCustomConfig.md) | 是 | - |
| [torch.ao.quantization.fx.custom_config.ConvertCustomConfig.from_dict](torch-ao-quantization-fx-custom_config-ConvertCustomConfig-from_dict.md) | 是 | - |
| [torch.ao.quantization.fx.custom_config.ConvertCustomConfig.set_observed_to_quantized_mapping](torch-ao-quantization-fx-custom_config-ConvertCustomConfig-set_observed_to_quantized_mapping.md) | 是 | - |
| [torch.ao.quantization.fx.custom_config.ConvertCustomConfig.set_preserved_attributes](torch-ao-quantization-fx-custom_config-ConvertCustomConfig-set_preserved_attributes.md) | 是 | - |
| [torch.ao.quantization.fx.custom_config.ConvertCustomConfig.to_dict](torch-ao-quantization-fx-custom_config-ConvertCustomConfig-to_dict.md) | 是 | - |
| [torch.ao.quantization.fx.custom_config.StandaloneModuleConfigEntry](torch-ao-quantization-fx-custom_config-StandaloneModuleConfigEntry.md) | 是 | - |

## Observers

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.ao.quantization.observer.ObserverBase](torch-ao-quantization-observer-ObserverBase.md) | 是 | - |
| [torch.ao.quantization.observer.ObserverBase.with_args](torch-ao-quantization-observer-ObserverBase-with_args.md) | 是 | - |
| [torch.ao.quantization.observer.ObserverBase.with_callable_args](torch-ao-quantization-observer-ObserverBase-with_callable_args.md) | 是 | - |
| [torch.ao.quantization.observer.MinMaxObserver](torch-ao-quantization-observer-MinMaxObserver.md) | 是 | - |
| [torch.ao.quantization.observer.MinMaxObserver.calculate_qparams](torch-ao-quantization-observer-MinMaxObserver-calculate_qparams.md) | 是 | - |
| [torch.ao.quantization.observer.MinMaxObserver.forward](torch-ao-quantization-observer-MinMaxObserver-forward.md) | 是 | - |
| [torch.ao.quantization.observer.MinMaxObserver.reset_min_max_vals](torch-ao-quantization-observer-MinMaxObserver-reset_min_max_vals.md) | 是 | - |
| [torch.ao.quantization.observer.MovingAverageMinMaxObserver](torch-ao-quantization-observer-MovingAverageMinMaxObserver.md) | 是 | - |
| [torch.ao.quantization.observer.PerChannelMinMaxObserver](torch-ao-quantization-observer-PerChannelMinMaxObserver.md) | 是 | - |
| [torch.ao.quantization.observer.PerChannelMinMaxObserver.reset_min_max_vals](torch-ao-quantization-observer-PerChannelMinMaxObserver-reset_min_max_vals.md) | 是 | - |
| [torch.ao.quantization.observer.MovingAveragePerChannelMinMaxObserver](torch-ao-quantization-observer-MovingAveragePerChannelMinMaxObserver.md) | 是 | - |
| [torch.ao.quantization.observer.HistogramObserver](torch-ao-quantization-observer-HistogramObserver.md) | 是 | - |
| [torch.ao.quantization.observer.PlaceholderObserver](torch-ao-quantization-observer-PlaceholderObserver.md) | 是 | - |
| [torch.ao.quantization.observer.RecordingObserver](torch-ao-quantization-observer-RecordingObserver.md) | 是 | 可能回退至CPU执行 |
| [torch.ao.quantization.observer.NoopObserver](torch-ao-quantization-observer-NoopObserver.md) | 是 | - |
| [torch.ao.quantization.observer.get_observer_state_dict](torch-ao-quantization-observer-get_observer_state_dict.md) | 是 | - |
| [torch.ao.quantization.observer.load_observer_state_dict](torch-ao-quantization-observer-load_observer_state_dict.md) | 是 | - |
| [torch.ao.quantization.observer.default_observer](torch-ao-quantization-observer-default_observer.md) | 是 | - |
| [torch.ao.quantization.observer.default_placeholder_observer](torch-ao-quantization-observer-default_placeholder_observer.md) | 是 | - |
| [torch.ao.quantization.observer.default_debug_observer](torch-ao-quantization-observer-default_debug_observer.md) | 是 | - |
| [torch.ao.quantization.observer.default_weight_observer](torch-ao-quantization-observer-default_weight_observer.md) | 是 | - |
| [torch.ao.quantization.observer.default_histogram_observer](torch-ao-quantization-observer-default_histogram_observer.md) | 是 | - |
| [torch.ao.quantization.observer.default_per_channel_weight_observer](torch-ao-quantization-observer-default_per_channel_weight_observer.md) | 是 | - |
| [torch.ao.quantization.observer.default_dynamic_quant_observer](torch-ao-quantization-observer-default_dynamic_quant_observer.md) | 是 | - |
| [torch.ao.quantization.observer.default_float_qparams_observer](torch-ao-quantization-observer-default_float_qparams_observer.md) | 是 | - |

## Fake Quantize

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.ao.quantization.fake_quantize.FakeQuantize](torch-ao-quantization-fake_quantize-FakeQuantize.md) | 是 | 可能回退至CPU执行 |
| [torch.ao.quantization.fake_quantize.FixedQParamsFakeQuantize](torch-ao-quantization-fake_quantize-FixedQParamsFakeQuantize.md) | 是 | - |
| [torch.ao.quantization.fake_quantize.FusedMovingAvgObsFakeQuantize](torch-ao-quantization-fake_quantize-FusedMovingAvgObsFakeQuantize.md) | 是 | 可能回退至CPU执行 |
| [torch.ao.quantization.fake_quantize.disable_fake_quant](torch-ao-quantization-fake_quantize-disable_fake_quant.md) | 是 | - |
| [torch.ao.quantization.fake_quantize.enable_fake_quant](torch-ao-quantization-fake_quantize-enable_fake_quant.md) | 是 | - |
| [torch.ao.quantization.fake_quantize.disable_observer](torch-ao-quantization-fake_quantize-disable_observer.md) | 是 | - |
| [torch.ao.quantization.fake_quantize.enable_observer](torch-ao-quantization-fake_quantize-enable_observer.md) | 是 | - |

## QConfig

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.ao.quantization.qconfig.QConfig](torch-ao-quantization-qconfig-QConfig.md) | 是 | - |
| [torch.ao.quantization.qconfig.default_qconfig](torch-ao-quantization-qconfig-default_qconfig.md) | 是 | - |
| [torch.ao.quantization.qconfig.default_debug_qconfig](torch-ao-quantization-qconfig-default_debug_qconfig.md) | 是 | - |
| [torch.ao.quantization.qconfig.default_per_channel_qconfig](torch-ao-quantization-qconfig-default_per_channel_qconfig.md) | 是 | - |
| [torch.ao.quantization.qconfig.default_dynamic_qconfig](torch-ao-quantization-qconfig-default_dynamic_qconfig.md) | 是 | - |
| [torch.ao.quantization.qconfig.float16_dynamic_qconfig](torch-ao-quantization-qconfig-float16_dynamic_qconfig.md) | 是 | - |
| [torch.ao.quantization.qconfig.float16_static_qconfig](torch-ao-quantization-qconfig-float16_static_qconfig.md) | 是 | - |
| [torch.ao.quantization.qconfig.per_channel_dynamic_qconfig](torch-ao-quantization-qconfig-per_channel_dynamic_qconfig.md) | 是 | - |
| [torch.ao.quantization.qconfig.float_qparams_weight_only_qconfig](torch-ao-quantization-qconfig-float_qparams_weight_only_qconfig.md) | 是 | - |
| [torch.ao.quantization.qconfig.default_qat_qconfig](torch-ao-quantization-qconfig-default_qat_qconfig.md) | 是 | - |
| [torch.ao.quantization.qconfig.default_weight_only_qconfig](torch-ao-quantization-qconfig-default_weight_only_qconfig.md) | 是 | - |
| [torch.ao.quantization.qconfig.default_activation_only_qconfig](torch-ao-quantization-qconfig-default_activation_only_qconfig.md) | 是 | - |
| [torch.ao.quantization.qconfig.default_qat_qconfig_v2](torch-ao-quantization-qconfig-default_qat_qconfig_v2.md) | 是 | - |

## Quantized Modules

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.ao.nn.intrinsic.LinearReLU](torch-ao-nn-intrinsic-LinearReLU.md) | 否 | - |
| [torch.ao.nn.intrinsic.qat.LinearReLU](torch-ao-nn-intrinsic-qat-LinearReLU.md) | 否 | - |
| [torch.ao.nn.intrinsic.qat.ConvBn1d](torch-ao-nn-intrinsic-qat-ConvBn1d.md) | 否 | - |
| [torch.ao.nn.intrinsic.qat.ConvBnReLU1d](torch-ao-nn-intrinsic-qat-ConvBnReLU1d.md) | 否 | - |
| [torch.ao.nn.intrinsic.qat.ConvBnReLU2d](torch-ao-nn-intrinsic-qat-ConvBnReLU2d.md) | 否 | - |
| [torch.ao.nn.intrinsic.qat.update_bn_stats](torch-ao-nn-intrinsic-qat-update_bn_stats.md) | 是 | - |
| [torch.ao.nn.intrinsic.qat.freeze_bn_stats](torch-ao-nn-intrinsic-qat-freeze_bn_stats.md) | 是 | 可能回退至CPU执行 |
| [torch.ao.nn.qat.Linear](torch-ao-nn-qat-Linear.md) | 否 | - |
| [torch.ao.nn.quantizable.LSTM](torch-ao-nn-quantizable-LSTM.md) | 否 | - |
| [torch.ao.nn.quantized.dynamic.Linear](torch-ao-nn-quantized-dynamic-Linear.md) | 否 | - |
| [torch.ao.nn.quantized.dynamic.LSTM](torch-ao-nn-quantized-dynamic-LSTM.md) | 是 | 支持fp32 |
| [torch.ao.nn.quantized.dynamic.GRU](torch-ao-nn-quantized-dynamic-GRU.md) | 是 | 支持fp32 |
| [torch.ao.nn.quantized.dynamic.RNNCell](torch-ao-nn-quantized-dynamic-RNNCell.md) | 是 | 支持fp32 |
| [torch.ao.nn.quantized.dynamic.LSTMCell](torch-ao-nn-quantized-dynamic-LSTMCell.md) | 是 | 支持fp32 |
| [torch.ao.nn.quantized.dynamic.GRUCell](torch-ao-nn-quantized-dynamic-GRUCell.md) | 是 | 支持fp32 |

## Numeric Suite

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.ao.ns.fx.utils.compute_sqnr](torch-ao-ns-fx-utils-compute_sqnr.md) | 否 | - |
