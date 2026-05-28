# torch.ao.quantization

> [!NOTE]   
> 若API"是否支持"为"是"，"限制与说明"为"-"，说明此API和原生API支持度保持一致。

## Eager Mode Quantization

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.ao.quantization.prepare_qat](torch-quantization-ao-quantization-prepare_qat.md) | 是 | - |
| [torch.ao.quantization.convert](torch-quantization-ao-quantization-convert.md) | 是 | - |
| [torch.ao.quantization.QuantStub](torch-quantization-ao-quantization-QuantStub.md) | 是 | - |
| [torch.ao.quantization.DeQuantStub](torch-quantization-ao-quantization-DeQuantStub.md) | 是 | - |
| [torch.ao.quantization.QuantWrapper](torch-quantization-ao-quantization-QuantWrapper.md) | 是 | - |

## QConfig Mapping

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.ao.quantization.qconfig_mapping.QConfigMapping](torch-quantization-ao-quantization-qconfig_mapping-QConfigMapping.md) | 是 | - |
| [torch.ao.quantization.qconfig_mapping.QConfigMapping.from_dict](torch-quantization-ao-quantization-qconfig_mapping-QConfigMapping-from_dict.md) | 是 | - |
| [torch.ao.quantization.qconfig_mapping.QConfigMapping.set_global](torch-quantization-ao-quantization-qconfig_mapping-QConfigMapping-set_global.md) | 是 | - |
| [torch.ao.quantization.qconfig_mapping.QConfigMapping.set_module_name](torch-quantization-ao-quantization-qconfig_mapping-QConfigMapping-set_module_name.md) | 是 | - |
| [torch.ao.quantization.qconfig_mapping.QConfigMapping.set_module_name_object_type_order](torch-quantization-ao-quantization-qconfig_mapping-QConfigMapping-set_module_name_object_type_order.md) | 是 | - |
| [torch.ao.quantization.qconfig_mapping.QConfigMapping.set_module_name_regex](torch-quantization-ao-quantization-qconfig_mapping-QConfigMapping-set_module_name_regex.md) | 是 | - |
| [torch.ao.quantization.qconfig_mapping.QConfigMapping.set_object_type](torch-quantization-ao-quantization-qconfig_mapping-QConfigMapping-set_object_type.md) | 是 | - |
| [torch.ao.quantization.qconfig_mapping.QConfigMapping.to_dict](torch-quantization-ao-quantization-qconfig_mapping-QConfigMapping-to_dict.md) | 是 | - |
| [torch.ao.quantization.qconfig_mapping.get_default_qconfig_mapping](torch-quantization-ao-quantization-qconfig_mapping-get_default_qconfig_mapping.md) | 是 | - |
| [torch.ao.quantization.qconfig_mapping.get_default_qat_qconfig_mapping](torch-quantization-ao-quantization-qconfig_mapping-get_default_qat_qconfig_mapping.md) | 是 | - |

## Backend Config

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.ao.quantization.backend_config.BackendConfig](torch-quantization-ao-quantization-backend_config-BackendConfig.md) | 是 | - |
| [torch.ao.quantization.backend_config.BackendConfig.configs](torch-quantization-ao-quantization-backend_config-BackendConfig-configs.md) | 是 | - |
| [torch.ao.quantization.backend_config.BackendConfig.from_dict](torch-quantization-ao-quantization-backend_config-BackendConfig-from_dict.md) | 是 | - |
| [torch.ao.quantization.backend_config.BackendConfig.set_backend_pattern_config](torch-quantization-ao-quantization-backend_config-BackendConfig-set_backend_pattern_config.md) | 是 | - |
| [torch.ao.quantization.backend_config.BackendConfig.set_backend_pattern_configs](torch-quantization-ao-quantization-backend_config-BackendConfig-set_backend_pattern_configs.md) | 是 | - |
| [torch.ao.quantization.backend_config.BackendConfig.set_name](torch-quantization-ao-quantization-backend_config-BackendConfig-set_name.md) | 是 | - |
| [torch.ao.quantization.backend_config.BackendConfig.to_dict](torch-quantization-ao-quantization-backend_config-BackendConfig-to_dict.md) | 是 | - |
| [torch.ao.quantization.backend_config.BackendPatternConfig](torch-quantization-ao-quantization-backend_config-BackendPatternConfig.md) | 是 | - |
| [torch.ao.quantization.backend_config.BackendPatternConfig.add_dtype_config](torch-quantization-ao-quantization-backend_config-BackendPatternConfig-add_dtype_config.md) | 是 | - |
| [torch.ao.quantization.backend_config.BackendPatternConfig.from_dict](torch-quantization-ao-quantization-backend_config-BackendPatternConfig-from_dict.md) | 是 | - |
| [torch.ao.quantization.backend_config.BackendPatternConfig.set_dtype_configs](torch-quantization-ao-quantization-backend_config-BackendPatternConfig-set_dtype_configs.md) | 是 | - |
| [torch.ao.quantization.backend_config.BackendPatternConfig.set_fused_module](torch-quantization-ao-quantization-backend_config-BackendPatternConfig-set_fused_module.md) | 是 | - |
| [torch.ao.quantization.backend_config.BackendPatternConfig.set_fuser_method](torch-quantization-ao-quantization-backend_config-BackendPatternConfig-set_fuser_method.md) | 是 | - |
| [torch.ao.quantization.backend_config.BackendPatternConfig.set_observation_type](torch-quantization-ao-quantization-backend_config-BackendPatternConfig-set_observation_type.md) | 是 | - |
| [torch.ao.quantization.backend_config.BackendPatternConfig.set_pattern](torch-quantization-ao-quantization-backend_config-BackendPatternConfig-set_pattern.md) | 是 | - |
| [torch.ao.quantization.backend_config.BackendPatternConfig.set_qat_module](torch-quantization-ao-quantization-backend_config-BackendPatternConfig-set_qat_module.md) | 是 | - |
| [torch.ao.quantization.backend_config.BackendPatternConfig.set_reference_quantized_module](torch-quantization-ao-quantization-backend_config-BackendPatternConfig-set_reference_quantized_module.md) | 是 | - |
| [torch.ao.quantization.backend_config.BackendPatternConfig.set_root_module](torch-quantization-ao-quantization-backend_config-BackendPatternConfig-set_root_module.md) | 是 | - |
| [torch.ao.quantization.backend_config.BackendPatternConfig.to_dict](torch-quantization-ao-quantization-backend_config-BackendPatternConfig-to_dict.md) | 是 | - |
| [torch.ao.quantization.backend_config.DTypeConfig](torch-quantization-ao-quantization-backend_config-DTypeConfig.md) | 是 | - |
| [torch.ao.quantization.backend_config.DTypeConfig.from_dict](torch-quantization-ao-quantization-backend_config-DTypeConfig-from_dict.md) | 是 | - |
| [torch.ao.quantization.backend_config.DTypeConfig.to_dict](torch-quantization-ao-quantization-backend_config-DTypeConfig-to_dict.md) | 是 | - |
| [torch.ao.quantization.backend_config.DTypeWithConstraints](torch-quantization-ao-quantization-backend_config-DTypeWithConstraints.md) | 是 | - |
| [torch.ao.quantization.backend_config.ObservationType](torch-quantization-ao-quantization-backend_config-ObservationType.md) | 是 | - |
| [torch.ao.quantization.backend_config.ObservationType.INPUT_OUTPUT_NOT_OBSERVED](torch-quantization-ao-quantization-backend_config-ObservationType-INPUT_OUTPUT_NOT_OBSERVED.md) | 是 | - |
| [torch.ao.quantization.backend_config.ObservationType.OUTPUT_SHARE_OBSERVER_WITH_INPUT](torch-quantization-ao-quantization-backend_config-ObservationType-OUTPUT_SHARE_OBSERVER_WITH_INPUT.md) | 是 | - |
| [torch.ao.quantization.backend_config.ObservationType.OUTPUT_USE_DIFFERENT_OBSERVER_AS_INPUT](torch-quantization-ao-quantization-backend_config-ObservationType-OUTPUT_USE_DIFFERENT_OBSERVER_AS_INPUT.md) | 是 | - |

## FX Graph Mode Quantization

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.ao.quantization.fx.custom_config.FuseCustomConfig](torch-quantization-ao-quantization-fx-custom_config-FuseCustomConfig.md) | 是 | - |
| [torch.ao.quantization.fx.custom_config.FuseCustomConfig.from_dict](torch-quantization-ao-quantization-fx-custom_config-FuseCustomConfig-from_dict.md) | 是 | - |
| [torch.ao.quantization.fx.custom_config.FuseCustomConfig.set_preserved_attributes](torch-quantization-ao-quantization-fx-custom_config-FuseCustomConfig-set_preserved_attributes.md) | 是 | - |
| [torch.ao.quantization.fx.custom_config.FuseCustomConfig.to_dict](torch-quantization-ao-quantization-fx-custom_config-FuseCustomConfig-to_dict.md) | 是 | - |
| [torch.ao.quantization.fx.custom_config.PrepareCustomConfig](torch-quantization-ao-quantization-fx-custom_config-PrepareCustomConfig.md) | 是 | - |
| [torch.ao.quantization.fx.custom_config.PrepareCustomConfig.from_dict](torch-quantization-ao-quantization-fx-custom_config-PrepareCustomConfig-from_dict.md) | 是 | - |
| [torch.ao.quantization.fx.custom_config.PrepareCustomConfig.set_float_to_observed_mapping](torch-quantization-ao-quantization-fx-custom_config-PrepareCustomConfig-set_float_to_observed_mapping.md) | 是 | - |
| [torch.ao.quantization.fx.custom_config.PrepareCustomConfig.set_input_quantized_indexes](torch-quantization-ao-quantization-fx-custom_config-PrepareCustomConfig-set_input_quantized_indexes.md) | 是 | - |
| [torch.ao.quantization.fx.custom_config.PrepareCustomConfig.set_non_traceable_module_classes](torch-quantization-ao-quantization-fx-custom_config-PrepareCustomConfig-set_non_traceable_module_classes.md) | 是 | - |
| [torch.ao.quantization.fx.custom_config.PrepareCustomConfig.set_non_traceable_module_names](torch-quantization-ao-quantization-fx-custom_config-PrepareCustomConfig-set_non_traceable_module_names.md) | 是 | - |
| [torch.ao.quantization.fx.custom_config.PrepareCustomConfig.set_output_quantized_indexes](torch-quantization-ao-quantization-fx-custom_config-PrepareCustomConfig-set_output_quantized_indexes.md) | 是 | - |
| [torch.ao.quantization.fx.custom_config.PrepareCustomConfig.set_preserved_attributes](torch-quantization-ao-quantization-fx-custom_config-PrepareCustomConfig-set_preserved_attributes.md) | 是 | - |
| [torch.ao.quantization.fx.custom_config.PrepareCustomConfig.set_standalone_module_class](torch-quantization-ao-quantization-fx-custom_config-PrepareCustomConfig-set_standalone_module_class.md) | 是 | - |
| [torch.ao.quantization.fx.custom_config.PrepareCustomConfig.set_standalone_module_name](torch-quantization-ao-quantization-fx-custom_config-PrepareCustomConfig-set_standalone_module_name.md) | 是 | - |
| [torch.ao.quantization.fx.custom_config.PrepareCustomConfig.to_dict](torch-quantization-ao-quantization-fx-custom_config-PrepareCustomConfig-to_dict.md) | 是 | - |
| [torch.ao.quantization.fx.custom_config.ConvertCustomConfig](torch-quantization-ao-quantization-fx-custom_config-ConvertCustomConfig.md) | 是 | - |
| [torch.ao.quantization.fx.custom_config.ConvertCustomConfig.from_dict](torch-quantization-ao-quantization-fx-custom_config-ConvertCustomConfig-from_dict.md) | 是 | - |
| [torch.ao.quantization.fx.custom_config.ConvertCustomConfig.set_observed_to_quantized_mapping](torch-quantization-ao-quantization-fx-custom_config-ConvertCustomConfig-set_observed_to_quantized_mapping.md) | 是 | - |
| [torch.ao.quantization.fx.custom_config.ConvertCustomConfig.set_preserved_attributes](torch-quantization-ao-quantization-fx-custom_config-ConvertCustomConfig-set_preserved_attributes.md) | 是 | - |
| [torch.ao.quantization.fx.custom_config.ConvertCustomConfig.to_dict](torch-quantization-ao-quantization-fx-custom_config-ConvertCustomConfig-to_dict.md) | 是 | - |
| [torch.ao.quantization.fx.custom_config.StandaloneModuleConfigEntry](torch-quantization-ao-quantization-fx-custom_config-StandaloneModuleConfigEntry.md) | 是 | - |

## Observers

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.ao.quantization.observer.ObserverBase](torch-quantization-ao-quantization-observer-ObserverBase.md) | 是 | - |
| [torch.ao.quantization.observer.ObserverBase.with_args](torch-quantization-ao-quantization-observer-ObserverBase-with_args.md) | 是 | - |
| [torch.ao.quantization.observer.ObserverBase.with_callable_args](torch-quantization-ao-quantization-observer-ObserverBase-with_callable_args.md) | 是 | - |
| [torch.ao.quantization.observer.MinMaxObserver](torch-quantization-ao-quantization-observer-MinMaxObserver.md) | 是 | - |
| [torch.ao.quantization.observer.MinMaxObserver.calculate_qparams](torch-quantization-ao-quantization-observer-MinMaxObserver-calculate_qparams.md) | 是 | - |
| [torch.ao.quantization.observer.MinMaxObserver.forward](torch-quantization-ao-quantization-observer-MinMaxObserver-forward.md) | 是 | - |
| [torch.ao.quantization.observer.MinMaxObserver.reset_min_max_vals](torch-quantization-ao-quantization-observer-MinMaxObserver-reset_min_max_vals.md) | 是 | - |
| [torch.ao.quantization.observer.MovingAverageMinMaxObserver](torch-quantization-ao-quantization-observer-MovingAverageMinMaxObserver.md) | 是 | - |
| [torch.ao.quantization.observer.PerChannelMinMaxObserver](torch-quantization-ao-quantization-observer-PerChannelMinMaxObserver.md) | 是 | - |
| [torch.ao.quantization.observer.PerChannelMinMaxObserver.reset_min_max_vals](torch-quantization-ao-quantization-observer-PerChannelMinMaxObserver-reset_min_max_vals.md) | 是 | - |
| [torch.ao.quantization.observer.MovingAveragePerChannelMinMaxObserver](torch-quantization-ao-quantization-observer-MovingAveragePerChannelMinMaxObserver.md) | 是 | - |
| [torch.ao.quantization.observer.HistogramObserver](torch-quantization-ao-quantization-observer-HistogramObserver.md) | 是 | - |
| [torch.ao.quantization.observer.PlaceholderObserver](torch-quantization-ao-quantization-observer-PlaceholderObserver.md) | 是 | - |
| [torch.ao.quantization.observer.RecordingObserver](torch-quantization-ao-quantization-observer-RecordingObserver.md) | 是 | 可能回退至CPU执行 |
| [torch.ao.quantization.observer.NoopObserver](torch-quantization-ao-quantization-observer-NoopObserver.md) | 是 | - |
| [torch.ao.quantization.observer.get_observer_state_dict](torch-quantization-ao-quantization-observer-get_observer_state_dict.md) | 是 | - |
| [torch.ao.quantization.observer.load_observer_state_dict](torch-quantization-ao-quantization-observer-load_observer_state_dict.md) | 是 | - |
| [torch.ao.quantization.observer.default_observer](torch-quantization-ao-quantization-observer-default_observer.md) | 是 | - |
| [torch.ao.quantization.observer.default_placeholder_observer](torch-quantization-ao-quantization-observer-default_placeholder_observer.md) | 是 | - |
| [torch.ao.quantization.observer.default_debug_observer](torch-quantization-ao-quantization-observer-default_debug_observer.md) | 是 | - |
| [torch.ao.quantization.observer.default_weight_observer](torch-quantization-ao-quantization-observer-default_weight_observer.md) | 是 | - |
| [torch.ao.quantization.observer.default_histogram_observer](torch-quantization-ao-quantization-observer-default_histogram_observer.md) | 是 | - |
| [torch.ao.quantization.observer.default_per_channel_weight_observer](torch-quantization-ao-quantization-observer-default_per_channel_weight_observer.md) | 是 | - |
| [torch.ao.quantization.observer.default_dynamic_quant_observer](torch-quantization-ao-quantization-observer-default_dynamic_quant_observer.md) | 是 | - |
| [torch.ao.quantization.observer.default_float_qparams_observer](torch-quantization-ao-quantization-observer-default_float_qparams_observer.md) | 是 | - |

## Fake Quantize

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.ao.quantization.fake_quantize.FakeQuantize](torch-quantization-ao-quantization-fake_quantize-FakeQuantize.md) | 是 | 可能回退至CPU执行 |
| [torch.ao.quantization.fake_quantize.FixedQParamsFakeQuantize](torch-quantization-ao-quantization-fake_quantize-FixedQParamsFakeQuantize.md) | 是 | - |
| [torch.ao.quantization.fake_quantize.FusedMovingAvgObsFakeQuantize](torch-quantization-ao-quantization-fake_quantize-FusedMovingAvgObsFakeQuantize.md) | 是 | 可能回退至CPU执行 |
| [torch.ao.quantization.fake_quantize.disable_fake_quant](torch-quantization-ao-quantization-fake_quantize-disable_fake_quant.md) | 是 | - |
| [torch.ao.quantization.fake_quantize.enable_fake_quant](torch-quantization-ao-quantization-fake_quantize-enable_fake_quant.md) | 是 | - |
| [torch.ao.quantization.fake_quantize.disable_observer](torch-quantization-ao-quantization-fake_quantize-disable_observer.md) | 是 | - |
| [torch.ao.quantization.fake_quantize.enable_observer](torch-quantization-ao-quantization-fake_quantize-enable_observer.md) | 是 | - |

## QConfig

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.ao.quantization.qconfig.QConfig](torch-quantization-ao-quantization-qconfig-QConfig.md) | 是 | - |
| [torch.ao.quantization.qconfig.default_qconfig](torch-quantization-ao-quantization-qconfig-default_qconfig.md) | 是 | - |
| [torch.ao.quantization.qconfig.default_debug_qconfig](torch-quantization-ao-quantization-qconfig-default_debug_qconfig.md) | 是 | - |
| [torch.ao.quantization.qconfig.default_per_channel_qconfig](torch-quantization-ao-quantization-qconfig-default_per_channel_qconfig.md) | 是 | - |
| [torch.ao.quantization.qconfig.default_dynamic_qconfig](torch-quantization-ao-quantization-qconfig-default_dynamic_qconfig.md) | 是 | - |
| [torch.ao.quantization.qconfig.float16_dynamic_qconfig](torch-quantization-ao-quantization-qconfig-float16_dynamic_qconfig.md) | 是 | - |
| [torch.ao.quantization.qconfig.float16_static_qconfig](torch-quantization-ao-quantization-qconfig-float16_static_qconfig.md) | 是 | - |
| [torch.ao.quantization.qconfig.per_channel_dynamic_qconfig](torch-quantization-ao-quantization-qconfig-per_channel_dynamic_qconfig.md) | 是 | - |
| [torch.ao.quantization.qconfig.float_qparams_weight_only_qconfig](torch-quantization-ao-quantization-qconfig-float_qparams_weight_only_qconfig.md) | 是 | - |
| [torch.ao.quantization.qconfig.default_qat_qconfig](torch-quantization-ao-quantization-qconfig-default_qat_qconfig.md) | 是 | - |
| [torch.ao.quantization.qconfig.default_weight_only_qconfig](torch-quantization-ao-quantization-qconfig-default_weight_only_qconfig.md) | 是 | - |
| [torch.ao.quantization.qconfig.default_activation_only_qconfig](torch-quantization-ao-quantization-qconfig-default_activation_only_qconfig.md) | 是 | - |
| [torch.ao.quantization.qconfig.default_qat_qconfig_v2](torch-quantization-ao-quantization-qconfig-default_qat_qconfig_v2.md) | 是 | - |

## Quantized Modules

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.ao.nn.intrinsic.LinearReLU](torch-quantization-ao-nn-intrinsic-LinearReLU.md) | 否 | - |
| [torch.ao.nn.intrinsic.qat.LinearReLU](torch-quantization-ao-nn-intrinsic-qat-LinearReLU.md) | 否 | - |
| [torch.ao.nn.intrinsic.qat.ConvBn1d](torch-quantization-ao-nn-intrinsic-qat-ConvBn1d.md) | 否 | - |
| [torch.ao.nn.intrinsic.qat.ConvBnReLU1d](torch-quantization-ao-nn-intrinsic-qat-ConvBnReLU1d.md) | 否 | - |
| [torch.ao.nn.intrinsic.qat.ConvBnReLU2d](torch-quantization-ao-nn-intrinsic-qat-ConvBnReLU2d.md) | 否 | - |
| [torch.ao.nn.intrinsic.qat.update_bn_stats](torch-quantization-ao-nn-intrinsic-qat-update_bn_stats.md) | 是 | - |
| [torch.ao.nn.intrinsic.qat.freeze_bn_stats](torch-quantization-ao-nn-intrinsic-qat-freeze_bn_stats.md) | 是 | 可能回退至CPU执行 |
| [torch.ao.nn.qat.Linear](torch-quantization-ao-nn-qat-Linear.md) | 否 | - |
| [torch.ao.nn.quantizable.LSTM](torch-quantization-ao-nn-quantizable-LSTM.md) | 否 | - |
| [torch.ao.nn.quantized.dynamic.Linear](torch-quantization-ao-nn-quantized-dynamic-Linear.md) | 否 | - |
| [torch.ao.nn.quantized.dynamic.LSTM](torch-quantization-ao-nn-quantized-dynamic-LSTM.md) | 是 | 支持fp32 |
| [torch.ao.nn.quantized.dynamic.GRU](torch-quantization-ao-nn-quantized-dynamic-GRU.md) | 是 | 支持fp32 |
| [torch.ao.nn.quantized.dynamic.RNNCell](torch-quantization-ao-nn-quantized-dynamic-RNNCell.md) | 是 | 支持fp32 |
| [torch.ao.nn.quantized.dynamic.LSTMCell](torch-quantization-ao-nn-quantized-dynamic-LSTMCell.md) | 是 | 支持fp32 |
| [torch.ao.nn.quantized.dynamic.GRUCell](torch-quantization-ao-nn-quantized-dynamic-GRUCell.md) | 是 | 支持fp32 |

## Numeric Suite

| API | 是否支持 | 备注 |
|-----|:-------:|------|
| [torch.ao.ns._numeric_suite.compare_weights](torch-quantization-ao-ns-_numeric_suite-compare_weights.md) | 是 | - |
| [torch.ao.ns._numeric_suite.get_logger_dict](torch-quantization-ao-ns-_numeric_suite-get_logger_dict.md) | 是 | - |
| [torch.ao.ns._numeric_suite.Logger](torch-quantization-ao-ns-_numeric_suite-Logger.md) | 是 | - |
| [torch.ao.ns._numeric_suite.Logger.forward](torch-quantization-ao-ns-_numeric_suite-Logger-forward.md) | 是 | - |
| [torch.ao.ns._numeric_suite.ShadowLogger](torch-quantization-ao-ns-_numeric_suite-ShadowLogger.md) | 是 | - |
| [torch.ao.ns._numeric_suite.ShadowLogger.forward](torch-quantization-ao-ns-_numeric_suite-ShadowLogger-forward.md) | 是 | - |
| [torch.ao.ns._numeric_suite.OutputLogger](torch-quantization-ao-ns-_numeric_suite-OutputLogger.md) | 是 | - |
| [torch.ao.ns._numeric_suite.OutputLogger.forward](torch-quantization-ao-ns-_numeric_suite-OutputLogger-forward.md) | 是 | - |
| [torch.ao.ns._numeric_suite.Shadow](torch-quantization-ao-ns-_numeric_suite-Shadow.md) | 是 | - |
| [torch.ao.ns._numeric_suite.Shadow.forward](torch-quantization-ao-ns-_numeric_suite-Shadow-forward.md) | 是 | - |
| [torch.ao.ns._numeric_suite.Shadow.add](torch-quantization-ao-ns-_numeric_suite-Shadow-add.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.ao.ns._numeric_suite.Shadow.add_scalar](torch-quantization-ao-ns-_numeric_suite-Shadow-add_scalar.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.ao.ns._numeric_suite.Shadow.mul](torch-quantization-ao-ns-_numeric_suite-Shadow-mul.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.ao.ns._numeric_suite.Shadow.mul_scalar](torch-quantization-ao-ns-_numeric_suite-Shadow-mul_scalar.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.ao.ns._numeric_suite.Shadow.cat](torch-quantization-ao-ns-_numeric_suite-Shadow-cat.md) | 是 | 支持bf16，fp16，fp32，fp64，uint8，int8，int16，int32，int64，bool |
| [torch.ao.ns._numeric_suite.Shadow.add_relu](torch-quantization-ao-ns-_numeric_suite-Shadow-add_relu.md) | 是 | 支持bf16，fp16，fp32，uint8，int8，int32，int64 |
| [torch.ao.ns._numeric_suite.prepare_model_with_stubs](torch-quantization-ao-ns-_numeric_suite-prepare_model_with_stubs.md) | 是 | - |
| [torch.ao.ns._numeric_suite.compare_model_stub](torch-quantization-ao-ns-_numeric_suite-compare_model_stub.md) | 是 | - |
| [torch.ao.ns._numeric_suite.get_matching_activations](torch-quantization-ao-ns-_numeric_suite-get_matching_activations.md) | 是 | - |
| [torch.ao.ns._numeric_suite.prepare_model_outputs](torch-quantization-ao-ns-_numeric_suite-prepare_model_outputs.md) | 是 | - |
| [torch.ao.ns._numeric_suite.compare_model_outputs](torch-quantization-ao-ns-_numeric_suite-compare_model_outputs.md) | 是 | - |
| [torch.ao.ns._numeric_suite_fx.OutputLogger](torch-quantization-ao-ns-_numeric_suite_fx-OutputLogger.md) | 是 | - |
| [torch.ao.ns._numeric_suite_fx.OutputLogger.forward](torch-quantization-ao-ns-_numeric_suite_fx-OutputLogger-forward.md) | 是 | - |
| [torch.ao.ns._numeric_suite_fx.OutputComparisonLogger](torch-quantization-ao-ns-_numeric_suite_fx-OutputComparisonLogger.md) | 是 | - |
| [torch.ao.ns._numeric_suite_fx.OutputComparisonLogger.forward](torch-quantization-ao-ns-_numeric_suite_fx-OutputComparisonLogger-forward.md) | 是 | - |
| [torch.ao.ns._numeric_suite_fx.NSTracer](torch-quantization-ao-ns-_numeric_suite_fx-NSTracer.md) | 是 | - |
| [torch.ao.ns._numeric_suite_fx.NSTracer.is_leaf_module](torch-quantization-ao-ns-_numeric_suite_fx-NSTracer-is_leaf_module.md) | 是 | - |
| [torch.ao.ns._numeric_suite_fx.extract_weights](torch-quantization-ao-ns-_numeric_suite_fx-extract_weights.md) | 是 | - |
| [torch.ao.ns._numeric_suite_fx.add_loggers](torch-quantization-ao-ns-_numeric_suite_fx-add_loggers.md) | 是 | - |
| [torch.ao.ns._numeric_suite_fx.extract_logger_info](torch-quantization-ao-ns-_numeric_suite_fx-extract_logger_info.md) | 是 | - |
| [torch.ao.ns._numeric_suite_fx.add_shadow_loggers](torch-quantization-ao-ns-_numeric_suite_fx-add_shadow_loggers.md) | 是 | - |
| [torch.ao.ns._numeric_suite_fx.extract_shadow_logger_info](torch-quantization-ao-ns-_numeric_suite_fx-extract_shadow_logger_info.md) | 是 | - |
| [torch.ao.ns._numeric_suite_fx.extend_logger_results_with_comparison](torch-quantization-ao-ns-_numeric_suite_fx-extend_logger_results_with_comparison.md) | 是 | - |
| [torch.ao.ns._numeric_suite_fx.prepare_n_shadows_model](torch-quantization-ao-ns-_numeric_suite_fx-prepare_n_shadows_model.md) | 是 | - |
| [torch.ao.ns._numeric_suite_fx.loggers_set_enabled](torch-quantization-ao-ns-_numeric_suite_fx-loggers_set_enabled.md) | 是 | - |
| [torch.ao.ns._numeric_suite_fx.loggers_set_save_activations](torch-quantization-ao-ns-_numeric_suite_fx-loggers_set_save_activations.md) | 是 | - |
| [torch.ao.ns._numeric_suite_fx.convert_n_shadows_model](torch-quantization-ao-ns-_numeric_suite_fx-convert_n_shadows_model.md) | 是 | - |
| [torch.ao.ns._numeric_suite_fx.extract_results_n_shadows_model](torch-quantization-ao-ns-_numeric_suite_fx-extract_results_n_shadows_model.md) | 是 | - |
| [torch.ao.ns._numeric_suite_fx.print_comparisons_n_shadows_model](torch-quantization-ao-ns-_numeric_suite_fx-print_comparisons_n_shadows_model.md) | 是 | - |
| [torch.ao.ns.fx.utils.compute_sqnr](torch-quantization-ao-ns-fx-utils-compute_sqnr.md) | 否 | - |
