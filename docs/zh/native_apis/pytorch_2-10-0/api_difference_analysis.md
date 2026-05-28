# PyTorch 2.10.0 NPU API 差异分析报告

## 一、差异分类总览

基于对所有API文档的系统分析，当前NPU与上游PyTorch的差异可归纳为以下**10大类别**：

| 差异类别 | 差异数量（估计） | 可自动测试 | 需要GPU | 仅NPU |
|----------|:--------:|:--------:|:------:|:-----:|
| A. 完全不支持 | ~80+ | ✅ | ❌ | ✅ |
| B. 数据类型限制 | ~200+ | ✅ | ❌ | ✅ |
| C. 参数/选项限制 | ~30+ | ✅ | ❌ | ✅ |
| D. 维度/形状限制 | ~20+ | ✅ | ❌ | ✅ |
| E. 行为/结果差异 | ~15+ | ✅ | ✅ | ❌ |
| F. CPU回退风险 | ~25+ | ⚠️ 部分 | ❌ | ✅ |
| G. memory_format限制 | ~5+ | ✅ | ❌ | ✅ |
| H. 数值/精度差异 | ~10+ | ✅ | ✅ | ❌ |
| I. 接口映射/名称差异 | ~70+ | ✅ | ❌ | ✅ |
| J. 硬件平台依赖 | ~10+ | ✅ | ❌ | ✅ |

---

## 二、各大类详细分析

### A. 完全不支持（标记"否"）的API

**特征**: API在NPU上无实现，调用会报错或返回异常。

**可测试性**: ✅ **可自动测试**。测试方法：调用API，捕获异常，验证是否正确报错。

**测试环境**: **仅NPU**（不需要GPU对比）。

#### A1. 核心API不支持

| API | 所属文件 | 备注 |
|-----|---------|------|
| torch.sparse_csr_tensor | torch.md | 稀疏CSR格式 |
| torch.sparse_csc_tensor | torch.md | 稀疏CSC格式 |
| torch.sparse_bsr_tensor | torch.md | 稀疏BSR格式 |
| torch.sparse_bsc_tensor | torch.md | 稀疏BSC格式 |
| torch.from_dlpack | torch.md | DLPack互操作 |
| torch.heaviside | torch.md | 阶跃函数 |
| torch.quantize_per_tensor | torch.md | 量化 |
| torch.quantize_per_channel | torch.md | 量化 |
| torch.scatter_reduce | torch.md | scatter reduce |
| torch.poisson | torch.md | 泊松分布 |
| torch.nanquantile | torch.md | nan分位数 |
| torch.std_mean | torch.md | 标准差+均值 |
| torch.var_mean | torch.md | 方差+均值 |
| torch.unique_consecutive | torch.md | 连续去重 |
| torch.is_deterministic_algorithms_warn_only_enabled | torch.md | 确定性算法 |

#### A2. Tensor方法不支持

| API | 所属文件 | 备注 |
|-----|---------|------|
| Tensor.sspaddmm | torch-Tensor.md | 稀疏加法矩阵乘 |
| Tensor.chalf | torch-Tensor.md | complex half |
| Tensor.int_repr | torch-Tensor.md | 量化int表示 |
| Tensor.is_shared | torch-Tensor.md | 共享内存 |
| Tensor.smm | torch-Tensor.md | 稀疏矩阵乘 |
| Tensor.mode | torch-Tensor.md | 众数 |
| Tensor.qscheme | torch-Tensor.md | 量化方案 |
| Tensor.sparse_mask | torch-Tensor.md | 稀疏掩码 |
| Tensor.to_dense | torch-Tensor.md | 转稠密 |
| Tensor.to_sparse | torch-Tensor.md | 转稀疏 |
| Tensor.to_sparse_csr/csc/bsr/bsc | torch-Tensor.md | 稀疏格式转换 |
| Tensor.share_memory_ | torch-Tensor.md | 共享内存 |
| Tensor.to_mkldnn | torch-Tensor.md | MKLDNN |
| Tensor.unique_consecutive | torch-Tensor.md | 连续去重 |

#### A3. nn.functional不支持

| API | 所属文件 |
|-----|---------|
| torch.nn.functional.avg_pool3d | torch-nn-functional.md |
| torch.nn.functional.max_pool1d | torch-nn-functional.md |
| torch.nn.functional.max_unpool3d | torch-nn-functional.md |
| torch.nn.functional.adaptive_max_pool1d | torch-nn-functional.md |
| torch.nn.functional.adaptive_max_pool2d | torch-nn-functional.md |
| torch.nn.functional.gumbel_softmax | torch-nn-functional.md |
| torch.nn.functional.embedding_bag | torch-nn-functional.md |
| torch.nn.functional.pdist | torch-nn-functional.md |
| torch.nn.functional.multilabel_soft_margin_loss | torch-nn-functional.md |
| torch.nn.functional.triplet_margin_loss | torch-nn-functional.md |
| torch.nn.functional.triplet_margin_with_distance_loss | torch-nn-functional.md |
| torch.nn.parallel.data_parallel | torch-nn-functional.md |

#### A4. 量化不支持

| API | 所属文件 |
|-----|---------|
| torch.ao.nn.intrinsic.LinearReLU | Quantization.md |
| torch.ao.nn.intrinsic.qat.LinearReLU | Quantization.md |
| torch.ao.nn.intrinsic.qat.ConvBn1d | Quantization.md |
| torch.ao.nn.intrinsic.qat.ConvBnReLU1d | Quantization.md |
| torch.ao.nn.intrinsic.qat.ConvBnReLU2d | Quantization.md |
| torch.ao.nn.qat.Linear | Quantization.md |
| torch.ao.nn.quantizable.LSTM | Quantization.md |
| torch.ao.nn.quantized.dynamic.Linear | Quantization.md |
| torch.ao.ns.fx.utils.compute_sqnr | Quantization.md |

#### A5. Storage不支持

| API | 所属文件 |
|-----|---------|
| torch.TypedStorage.float8_e4m3fn | torch-Storage.md |
| torch.TypedStorage.float8_e5m2 | torch-Storage.md |
| torch.TypedStorage.hpu | torch-Storage.md |
| torch.TypedStorage.is_cuda | torch-Storage.md |
| torch.TypedStorage.is_hpu | torch-Storage.md |
| torch.TypedStorage.share_memory_ | torch-Storage.md |
| torch.UntypedStorage.float8_e4m3fn | torch-Storage.md |
| torch.UntypedStorage.float8_e5m2 | torch-Storage.md |
| torch.UntypedStorage.from_file | torch-Storage.md |
| torch.UntypedStorage.hpu | torch-Storage.md |
| torch.UntypedStorage.is_cuda | torch-Storage.md |
| torch.UntypedStorage.is_hpu | torch-Storage.md |
| torch.UntypedStorage.mps | torch-Storage.md |
| torch.QUInt8Storage / QInt8Storage / QInt32Storage / QUInt4x2Storage / QUInt2x4Storage | torch-Storage.md |

#### A6. 其他模块不支持

| API | 所属文件 | 备注 |
|-----|---------|------|
| torch.backends.cuda.preferred_linalg_library | torch-backends.md | |
| torch.backends.cuda.flash_sdp_enabled 等6个SDP相关API | torch-backends.md | SDP内核 |
| torch.backends.cudnn.benchmark_limit | torch-backends.md | |
| torch.backends.opt_einsum.enabled/strategy | torch-backends.md | |
| torch.backends.mkldnn.is_available (Atlas A3) | torch-backends.md | |
| torch.cuda.memory_usage | torch-cuda.md | |
| torch.cuda.comm.scatter/gather | torch-cuda.md | |
| torch.autograd.profiler.emit_nvtx/emit_itt | torch-autograd.md | NVIDIA/Intel工具 |
| torch.autograd.profiler.load_nvprof | torch-autograd.md | |
| torch.sparse.check_sparse_tensor_invariants 系列 | torch-sparse.md | |
| torch.sparse.as_sparse_gradcheck | torch-sparse.md | |
| torch.distributed.optim.DistributedOptimizer | torch-distributed-optim.md | |
| torch.distributed.tensor.parallel.parallelize_module | torch-distributed-tensor-parallel.md | |
| torch.distributed.tensor.parallel.RowwiseParallel | torch-distributed-tensor-parallel.md | |
| torch.distributed.tensor.parallel.PrepareModuleInput | torch-distributed-tensor-parallel.md | |
| torch.distributed.fsdp.FullyShardedDataParallel.flatten_sharded_optim_state_dict 等8个方法 | torch-distributed-fsdp.md | |
| torch.utils.dlpack.from_dlpack / to_dlpack | torch-utils-dlpack.md | |
| torch.utils.mobile_optimizer.optimize_for_mobile | torch-utils-mobile_optimizer.md | |
| torch.utils.cpp_extension.load | torch-utils-cpp_extension.md | |
| torch.distributed.elastic.rendezvous.etcd_rendezvous_backend 系列（5个）| torch-distributed-elastic.md | |
| torch.distributed.elastic.rendezvous.etcd_store.EtcdStore 系列（5个）| torch-distributed-elastic.md | |
| torch.distributed.elastic.rendezvous.etcd_server.EtcdServer | torch-distributed-elastic.md | |

---

### B. 数据类型限制（dtype limitations）

**特征**: API支持但仅在特定dtype下可用，与GPU支持的所有dtype有差异。

**可测试性**: ✅ **可自动测试**。测试方法：枚举PyTorch标准dtypes列表，对每种dtype尝试调用API，记录支持/不支持。

**测试环境**: **仅NPU**（不需要GPU对比，只需验证NPU上各dtype的执行结果）。

#### B1. 仅支持fp32的API（高优先级测试——最严格的限制）

这些API在NPU上仅支持fp32，而GPU通常支持更多类型：

| API | 所属文件 |
|-----|---------|
| torch.as_strided | torch.md |
| torch.index_copy | torch.md |
| torch.take_along_dim | torch.md |
| torch.cov | torch.md |
| torch.softmax | torch.md |
| torch.result_type | torch.md |
| torch.SymInt/SymFloat/SymBool | torch.md |
| torch.sym_float/sym_int/sym_max/sym_min/sym_not | torch.md |
| torch.nn.functional.conv_transpose1d | torch-nn-functional.md |
| torch.nn.functional.nll_loss | torch-nn-functional.md |
| torch.distributed.all_to_all_single | torch-distributed.md |
| torch.distributed.all_to_all | torch-distributed.md |
| torch.autograd.functional.jacobian/hessian/vjp/jvp/vhp/hvp | torch-autograd.md |
| torch.nn.init.uniform_/normal_/constant_/ones_/zeros_/eye_/dirac_ 等12个 | torch-nn-init.md |
| torch.backends.cuda.matmul.allow_tf32 | torch-backends.md |
| torch.backends.cudnn.is_available/enabled/allow_tf32/benchmark | torch-backends.md |
| torch.backends.openmp.is_available | torch-backends.md |
| torch.backends.opt_einsum.is_available/get_opt_einsum | torch-backends.md |
| torch.distributed.GradBucket 系列（index/buffer/gradients） | DDP-Communication-Hooks.md |
| torch.distributed.algorithms.ddp_comm_hooks.default_hooks.allreduce_hook 等 | DDP-Communication-Hooks.md |
| Named Tensors 全部8个API | Named-Tensors.md |
| torch.ao.nn.quantized.dynamic.LSTM/GRU/RNNCell/LSTMCell/GRUCell | Quantization.md |

#### B2. 仅支持fp16/fp32（常见限制）

大量算数运算、矩阵运算API仅支持fp16/fp32，代表性API包括：

| API | 所属文件 |
|-----|---------|
| torch.matmul | torch.md |
| torch.mm | torch.md |
| torch.bmm | torch.md |
| torch.addbmm/baddbmm | torch.md |
| torch.addmm/addmv/addr | torch.md |
| torch.dot/vdot | torch.md |
| torch.tensordot | torch.md |
| torch.mv | torch.md |
| torch.lerp | torch.md |
| torch.ceil | torch.md |
| torch.trunc | torch.md |
| torch.sigmoid | torch.md |
| torch.multinomial | torch.md |
| torch.normal | torch.md |
| torch.nn.functional.conv1d | torch-nn-functional.md |
| torch.nn.functional.conv2d/conv3d | torch-nn-functional.md |
| torch.nn.functional.conv_transpose2d | torch-nn-functional.md |
| torch.nn.functional.cross_entropy | torch-nn-functional.md |
| torch.nn.functional.mse_loss | torch-nn-functional.md |
| *（还有约100+个类似限制的API，详见各个md文件）* | |

#### B3. 支持bf16/fp16/fp32（较宽限制）

| API | 所属文件 |
|-----|---------|
| torch.nn.functional.softmax | torch-nn-functional.md |
| torch.nn.functional.layer_norm | torch-nn-functional.md |
| torch.nn.functional.batch_norm | torch-nn-functional.md |
| torch.nn.functional.group_norm | torch-nn-functional.md |
| torch.nn.functional.linear/bilinear | torch-nn-functional.md |
| torch.nn.functional.dropout | torch-nn-functional.md |
| torch.nn.functional.binary_cross_entropy | torch-nn-functional.md |
| torch.nn.functional.l1_loss | torch-nn-functional.md |

---

### C. 参数/选项限制

**特征**: API支持但部分参数选项受限。

**可测试性**: ✅ **可自动测试**。测试方法：针对受限参数枚举所有可能值，验证不支持的值是否正确报错。

**测试环境**: **仅NPU**。

| API | 限制参数 | 限制说明 |
|-----|---------|---------|
| torch.topk | sorted | 不支持sorted=False |
| Tensor.topk | sorted | 不支持sorted=False，不支持标量tensor |
| torch.gather | index维度 | index维度需与input维度一致 |
| Tensor.gather | index维度 | index维度需与input维度一致 |
| torch.cdist | compute_mode | p=2.0时仅支持"donot_use_mm_for_euclid_dist" |
| torch.nn.functional.gelu | approximate | 仅支持tanh |
| torch.nn.functional.kl_div | log_target | 仅支持False |
| torch.nn.functional.interpolate | scale_factors | 不支持 |
| torch.nn.functional.upsample | mode | 仅支持nearest |
| torch.nn.functional.max_pool3d | dilation | 仅支持1或(1,1,1) |
| torch.nn.functional.embedding | max_norm | 仅支持非负值 |
| torch.nn.LSTM | proj_size, dropout, input维度 | 不支持proj_size、dropout参数；入参input不支持2维 |
| torch.set_default_tensor_type | 类型参数 | 不支持传入torch.npu.DtypeTensor |
| torch.nn.functional.pad | mode | 非constant模式仅支持fp16/fp32/fp64 |
| torch.nn.functional.ctc_loss | target_lengths | 不能包含0 |

---

### D. 维度/形状限制

**特征**: API支持但有维度上限或特殊约束。

**可测试性**: ✅ **可自动测试**。测试方法：构造边界维度输入，验证行为和报错。

**测试环境**: **仅NPU**。

| API | 限制说明 |
|-----|---------|
| torch.matmul | 输入最大支持6维 |
| Tensor.matmul | 输入最大支持6维 |
| torch.where | 不支持8维shape |
| torch.kron | 不支持5维及以上输入 |
| torch.isin | 双tensor输入：第一个≤7维，第二个≤8维；单tensor输入≤8维 |
| torch.tile | dims中>1的元素个数限制（≤4或≤3），反向计算维度数+>1元素数≤8 |
| Tensor.tile | 同torch.tile |
| torch.repeat_interleave | 输出元素个数需<2^22 |
| Tensor.repeat_interleave | 同torch.repeat_interleave |
| torch.nn.functional.prelu | input仅支持1-8维 |
| torch.nn.functional.pad | 六维以上可能性能下降 |
| torch.nn.functional.multilabel_margin_loss | 输入元素个数≤10万 |
| torch.nn.functional.sdpa | 大量规格限制（N、head_num、L、S、E等） |
| torch.nn.functional.max_unpool2d | output_size乘积需≥input的H×W乘积 |
| torch.nn.functional.batch_norm | weight/bias仅支持一维场景 |
| torch.nn.functional.group_norm | 仅支持2维及以上输入 |
| torch.distributed.all_gather_into_tensor | world size不支持3,5,6,7 |
| torch.distributed.reduce_scatter_tensor | world size不支持3,5,6,7 |
| Tensor.copy_ | int16不支持5维以上 |
| torch.bincount | weights维度需与input维度一致 |
| Tensor.bincount | weights维度需与input维度一致 |
| torch.cross | 两个输入的shape需一致 |
| Tensor.cross | 同torch.cross |
| torch.addcdiv | int64类型不支持三个tensor同时广播 |
| torch.addcmul | fp64/uint8/int8/int64不支持三个tensor同时广播 |

---

### E. 行为/结果差异

**特征**: API能正常执行，但结果与GPU/CPU不同。

**可测试性**: ✅ **可自动测试（需GPU）**。测试方法：在GPU和NPU上以相同输入执行API，比较输出。

**测试环境**: **需要GPU实跑对比**。

| API | 差异说明 | 差异类型 |
|-----|---------|---------|
| Tensor.topk | NPU topk索引结果与GPU/CPU不一致 | 索引顺序 |
| torch.topk | 同Tensor.topk | 索引顺序 |
| torch.unique | 输入包含0时，输出可能包含正0和负0 | 零值表示 |
| Tensor.unique | 同torch.unique | 零值表示 |
| torch.nn.functional.sdpa | dropout功能结果与GPU不一致；支持query/key/value head_num不等长（原生不支持） | 随机算法+功能扩展 |
| torch.nn.functional.selu | fp16反向场景精度累加误差 | 精度 |
| torch.nn.functional.max_pool2d | 需设置use_compatible_impl保证内存一致性 | 内存布局 |
| torch.nn.functional.max_pool3d | return_indices为true时argmax返回int32 | 返回类型 |
| Tensor.double | 当前部分NPU接口暂不支持double，默认返回fp32 | 类型回退 |
| torch.logit / Tensor.logit | eps>1输出nan，eps=1输出inf | 边界行为 |
| torch.tan / Tensor.tan | 取值范围[-65504, 65504] | 数值范围 |
| torch.nn.functional.threshold | int32超过16777216精度损失 | 精度 |

---

### F. CPU回退风险

**特征**: API可能在某些条件下回退到CPU执行，导致性能下降或行为不一致。

**可测试性**: ⚠️ **部分可自动测试**。可以通过性能监控或设备检查来检测是否发生回退。

**测试环境**: **仅NPU**（检测是否回退到CPU）。

| API | 所属文件 |
|-----|---------|
| torch.index_reduce | torch.md |
| torch.narrow_copy | torch.md |
| torch.scatter | torch.md |
| torch.acosh | torch.md |
| torch.copysign | torch.md |
| torch.trunc | torch.md |
| torch.slogdet | torch.md |
| torch.std | torch.md |
| Tensor.acos | torch-Tensor.md |
| Tensor.atan2_ | torch-Tensor.md |
| Tensor.bernoulli/bernoulli_ | torch-Tensor.md |
| Tensor.clamp_ | torch-Tensor.md |
| Tensor.copysign | torch-Tensor.md |
| Tensor.acosh | torch-Tensor.md |
| Tensor.cummax | torch-Tensor.md |
| Tensor.double | torch-Tensor.md |
| Tensor.heaviside | torch-Tensor.md |
| Tensor.index_reduce_/index_reduce | torch-Tensor.md |
| Tensor.logical_xor | torch-Tensor.md |
| Tensor.nextafter_ | torch-Tensor.md |
| Tensor.neg_ | torch-Tensor.md |
| Tensor.normal_ | torch-Tensor.md |
| Tensor.not_equal | torch-Tensor.md |
| Tensor.scatter_/scatter_reduce/select_scatter | torch-Tensor.md |
| torch.nn.functional.hardswish | torch-nn-functional.md |
| torch.nn.functional.fractional_max_pool2d | torch-nn-functional.md |
| torch.nn.functional.poisson_nll_loss | torch-nn-functional.md |
| torch.ao.quantization.observer.RecordingObserver | Quantization.md |
| torch.ao.quantization.fake_quantize.FakeQuantize | Quantization.md |
| torch.ao.quantization.fake_quantize.FusedMovingAvgObsFakeQuantize | Quantization.md |
| torch.ao.nn.intrinsic.qat.freeze_bn_stats | Quantization.md |

---

### G. memory_format限制

**特征**: NPU仅支持有限的memory_format。

**可测试性**: ✅ **可自动测试**。

**测试环境**: **仅NPU**。

| API | 限制 |
|-----|------|
| Tensor.cuda | memory_format仅支持torch.contiguous_format |
| Tensor.to | memory_format仅支持torch.contiguous_format或torch.preserve_format |
| Tensor.resize_ | memory_format仅支持torch.contiguous_format和torch.preserve_format |
| Tensor.resize_as_ | 同上 |

---

### H. 数值/精度差异

**特征**: 硬件差异导致的精度问题或数值误差。

**可测试性**: ✅ **可自动测试（需GPU）**。测试方法：GPU和NPU同时计算，比较误差是否在可接受范围内。

**测试环境**: **需要GPU实跑对比**。

| API | 差异说明 |
|-----|---------|
| torch.norm | p为负数或dim为shape=1的轴时可能有精度误差 |
| torch.hann_window | fp32且window_length>10000时可能有误差 |
| torch.histc | 区间交界处左/右计数可能有误差 |
| torch.cummin | int32输入时数值范围[-16777216, 16777216] |
| torch.nn.functional.selu | fp16反向精度累加误差 |
| torch.nn.functional.threshold/threshold_ | int32>2^24精度损失 |
| torch.logaddexp/logaddexp2 | 不支持double |

---

### I. 接口映射/名称差异

**特征**: NPU需要使用不同的接口名称来调用等价功能。

**可测试性**: ✅ **可自动测试**。测试方法：验证NPU形式名称的接口是否存在且行为正确。

**测试环境**: **仅NPU**。

#### I1. torch.cuda → torch.npu / torch_npu.npu 映射（约70个API）

| GPU API | NPU API | 限制 |
|---------|---------|------|
| torch.cuda.current_device | torch.npu.current_device | - |
| torch.cuda.device_count | torch.npu.device_count | - |
| torch.cuda.synchronize | torch.npu.synchronize | - |
| torch.cuda.set_device | torch.npu.set_device | - |
| torch.cuda.Stream | torch.npu.Stream | - |
| torch.cuda.Event | torch.npu.Event | - |
| torch.cuda.empty_cache | torch.npu.empty_cache | - |
| *(完整列表见torch-cuda.md，共约70个映射)* | | |

其中部分有额外限制：
- torch.cuda.current_stream/default_stream: 未设置device时会隐式初始化默认0卡
- torch.cuda.get_device_capability: 通过环境变量配置，不代表硬件实际能力
- torch.cuda.get_device_properties: 仅支持name、total_memory等有限属性
- torch.cuda.graph_pool_handle/CUDAGraph等: 仅支持推理场景

#### I2. torch.backends.cuda → torch.backends.npu 映射

| GPU API | NPU API | 限制 |
|---------|---------|------|
| torch.backends.cuda.cufft_plan_cache | torch.npu.backends.fft_plan_cache | - |
| torch.backends.cuda.cufft_plan_cache.max_size | torch.npu.backends.fft_plan_cache.max_size | 输入范围1-99 |

#### I3. RPC框架映射

- torch.distributed.rpc.init_rpc: backend需绑定NPU_TENSORPIPE，options使用NPUTensorPipeRpcBackendOptions
- TensorPipeRpcBackendOptions系列建议使用NPU对应版本

---

### J. 硬件平台依赖

**特征**: 不同硬件型号支持度不同。

**可测试性**: ✅ **可自动测试**（需根据当前运行硬件判断）。

**测试环境**: **仅NPU**（读取硬件信息适配测试）。

| API | 差异 |
|-----|------|
| torch.backends.mkldnn.is_available | Atlas 训练系列/A2: 是，A3: 否 |
| Tensor.addcdiv_ | A2/A3支持bf16，Atlas训练系列不支持 |
| Tensor.addcmul_ | A2/A3支持bf16/uint8/int8/int32，Atlas训练系列不支持 |
| torch.nn.functional.sdpa | 仅A2/A3支持 |
| torch.distributed.reduce_scatter_tensor | A2上prod操作不支持int16/bf16 |
| Tensor.to | Atlas推理系列不支持跨NPU拷贝 |
| torch.nn.Conv2d | A2上频繁编译建议手动设置allow_internal_format=False |

---

## 三、自动化测试可行性总结

### 3.1 按差异类别统计

| 差异类别 | 自动测试可行性 | 测试策略 |
|----------|:----------:|---------|
| A. 完全不支持 | ✅ 高 | 异常捕获测试 |
| B. dtype限制 | ✅ 高 | dtype枚举矩阵测试 |
| C. 参数限制 | ✅ 高 | 参数枚举边界测试 |
| D. 维度限制 | ✅ 高 | 维度边界测试 |
| E. 行为差异 | ✅ 中 | GPU/NPU对比测试 |
| F. CPU回退 | ⚠️ 中 | 设备检查+性能监控 |
| G. memory_format | ✅ 高 | format枚举测试 |
| H. 精度差异 | ✅ 中 | GPU/NPU精度对比 |
| I. 接口映射 | ✅ 高 | 接口存在性+行为验证 |
| J. 硬件平台 | ✅ 高 | 硬件信息读取 |

### 3.2 按测试环境统计

| 测试环境 | 适用差异类别 | API数量（估计） |
|----------|:----------:|:--------:|
| **仅NPU执行** | A, B, C, D, F, G, I, J | ~400+ |
| **需要GPU对比** | E, H | ~25+ |

### 3.3 测试优先级建议

**P0 - 核心数值计算API的精度差异**（需要GPU）：
- torch.matmul / Tensor.matmul
- torch.topk / Tensor.topk
- torch.nn.functional.softmax
- torch.nn.functional.layer_norm / batch_norm
- torch.nn.functional.sdpa
- torch.nn.functional.selu

**P1 - 高频使用的dtype限制**（仅NPU）：
- 所有标记仅支持fp32的API（约30+个）
- 所有标记仅支持fp16/fp32的算数运算API（约100+个）

**P2 - 参数和维度限制**（仅NPU）：
- 所有参数限制的API（约30个）
- 所有维度限制的API（约25个）

**P3 - 不支持API的回归**（仅NPU）：
- 所有标记为"否"的API（约80+个）定期回归，确保新版本中支持状态变化能被发现

### 3.4 全量测试 vs 针对性测试策略

核心判断原则：**差异的来源是"这个API特殊"还是"NPU平台通用特性"？**

| 差异类别 | 差异来源 | 全量/针对性 | 理由 |
|----------|:------:|:------:|------|
| A. 完全不支持 | API特定 | 🎯 **针对性** | "不支持"是API级别的标记，不存在就测不了，只能测试已知列表 |
| B. dtype限制 | **两者混合** | 🔄 **两者结合** | 存在通用规律（如NPU不支持complex64/128），可全量扫；但每个API的具体dtype白名单不同，需针对性验证 |
| C. 参数限制 | API特定 | 🎯 **针对性** | 每个API的参数语义完全不同，无法通用化 |
| D. 维度限制 | API特定 | 🎯 **针对性** | 同上，API特定 |
| E. 行为差异 | API特定 | 🎯 **针对性** | 已知的具体行为差异点，需GPU对比 |
| F. CPU回退 | **平台通用** | 🔄 **通用检测** | 任何API的tensor输出理论上都应保持在NPU上，可设计通用拦截机制 |
| G. memory_format | **平台通用** | 🔄 **通用检测** | 接受memory_format参数的API有通用模式，可枚举format测试 |
| H. 精度差异 | API特定 | 🎯 **针对性** | 已知精度差异点，需GPU对比 |
| I. 接口映射 | **平台通用** | 🔄 **系统性** | 固定的70+个映射关系，可批量生成测试 |
| J. 硬件平台 | API特定 | 🎯 **针对性** | 少量特定API |

#### 3.4.1 三层测试策略

```
第一层：通用全量回归（覆盖所有API）
    ↓ 轻量级冒烟：每个API仅1-2组基础输入
第二层：通用差异维度全量（核心API）
    ↓ 平台级通用限制的批量枚举
第三层：针对性差异测试（已知差异点）
    ↓ 每个差异点精确测试，含GPU对比
```

##### 第一层：通用全量冒烟测试（覆盖所有支持API）

对**所有标记为"是"的API**做轻量级基础检查，检测明显的回归：

| 检查项 | 覆盖差异类 | 测试方法 | 成本 |
|--------|:--------:|---------|:----:|
| 调用不崩溃 | A | 用基础合法参数调用，验证无异常 | 极低 |
| 输出设备一致性 | F | 输入在NPU → 输出device.type=='npu' | 极低 |
| 输出dtype一致性 | B | 输出dtype与输入dtype一致（或符合预期转换规则） | 极低 |

**收益**：这类测试成本极低，每个API仅需1-2组基础输入，但能覆盖最基础的回归。对F类CPU回退特别有效——只需检测`result.device`即可。

##### 第二层：通用差异维度全量测试（核心API）

针对**NPU平台级通用限制**，对核心API批量应用：

| 通用维度 | 适用API范围 | 测试方法 |
|----------|------------|---------|
| **dtype枚举矩阵** | 所有接受tensor输入的API | 对fp32/fp16/bf16/core数据类型创建输入，记录通过/失败 |
| **memory_format枚举** | 所有接受memory_format的API | 对contiguous/channels_last等逐一测试 |
| **设备间行为** | 跨设备API（如copy_、to） | NPU↔CPU、NPU↔NPU间操作验证 |

**但注意**：dtype全量枚举成本高（12种dtype × ~500个API = 6000次调用），建议**先跑高频API（如torch.nn.functional下的~100个核心API）+ 已知有dtype限制的API**，逐步扩展。

##### 第三层：针对性差异测试（已知差异点）

对**已知差异点**逐个编写精确测试，区分是否需要GPU：

| 子类 | 覆盖差异类 | 需GPU | 测试方法 |
|------|:--------:|:----:|---------|
| 不支持API回归 | A | ❌ | 已知不支持API列表，验证调用正确报错 |
| 参数边界枚举 | C | ❌ | 针对受限参数枚举所有可能值 |
| 维度边界构造 | D | ❌ | 构造边界维度输入验证 |
| 接口映射验证 | I | ❌ | NPU形式名称的接口存在且行为正确 |
| 硬件条件判断 | J | ❌ | 读取硬件信息，条件分支测试 |
| GPU/NPU行为对比 | E | ✅ | 相同输入分别在GPU和NPU执行，比较输出 |
| GPU/NPU精度对比 | H | ✅ | GPU和NPU同时计算，比较误差是否在阈值内 |

#### 3.4.2 测试计划总览

**计划一：通用看护用例（可自动化生成，低维护成本）**

| 测试名 | 覆盖差异类 | 测试范围 | 测试内容 |
|--------|:--------:|:------:|---------|
| `test_device_output_consistency` | F | **全量支持API** | 所有API的输出tensor设备=输入NPU设备 |
| `test_api_no_crash` | A | **全量支持API** | 所有支持API基础调用不崩溃 |
| `test_dtype_basic_matrix` | B | **核心~100个API** | 枚举fp32/fp16/bf16/core数据类型，记录通过率 |
| `test_memory_format_support` | G | **接受memory_format的API** | 枚举contiguous/channels_last/preserve_format |
| `test_api_name_mapping` | I | **70+个cuda→npu映射** | 验证NPU形式接口存在且行为正确 |

**计划二：针对性看护用例（需手动编写，聚焦已知差异）**

| 测试名 | 覆盖差异类 | 测试范围 | 需GPU |
|--------|:--------:|:------:|:----:|
| `test_unsupported_api_raises` | A | 已知不支持API列表 | ❌ |
| `test_param_constraints` | C | 已知参数限制~30个 | ❌ |
| `test_dim_constraints` | D | 已知维度限制~25个 | ❌ |
| `test_hardware_specific` | J | 硬件平台依赖~10个 | ❌ |
| `test_gpu_npu_behavior` | E | 已知行为差异~15个 | ✅ |
| `test_gpu_npu_precision` | H | 已知精度差异~10个 | ✅ |

> **关键结论**：不需要对所有差异类别做全量API测试。合理的策略是——F类（CPU回退）和G类（memory_format）适合通用全量测试，成本低收益高；B类（dtype限制）核心API做全量dtype矩阵，其余针对性；A/C/D/E/H/I/J类聚焦已知差异点。

---

## 四、测试框架建议

### 4.1 测试目录结构

```
test/
├── common/
│   ├── dtype_matrix.py            # dtype枚举工具
│   ├── api_list.py                # 所有差异API列表（全量+已知差异）
│   ├── config.py                  # 测试配置（atol/rtol阈值等）
│   └── device_check.py            # 设备一致性检测工具
├── plan1_general/                 # 计划一：通用全量看护
│   ├── test_device_output.py      # F类: 全量API输出设备一致性
│   ├── test_api_basic_call.py     # A类: 全量API基础调用不崩溃
│   ├── test_dtype_matrix.py       # B类: 核心API的dtype枚举矩阵
│   ├── test_memory_format.py      # G类: memory_format枚举
│   └── test_api_name_mapping.py   # I类: cuda→npu接口映射
├── plan2_targeted/                # 计划二：针对性看护
│   ├── test_unsupported_api.py    # A类: 已知不支持API回归
│   ├── test_param_constraints.py  # C类: 参数边界
│   ├── test_dim_constraints.py    # D类: 维度边界
│   └── test_hardware_platform.py  # J类: 硬件依赖
└── plan2_gpu/                     # 计划二中需GPU部分
    ├── test_behavior_compare.py   # E类: GPU/NPU行为对比
    └── test_precision_compare.py  # H类: GPU/NPU精度对比
```

### 4.2 关键测试模式

#### 第一层：设备一致性检测（用于F类—全量API）
```python
import torch

def check_device_consistency(api_fn, *args, **kwargs):
    """通用检测：输入在NPU，输出也必须在NPU"""
    result = api_fn(*args, **kwargs)
    if isinstance(result, torch.Tensor):
        assert result.device.type == 'npu', \
            f"CPU fallback detected! Expected NPU output, got {result.device}"
    elif isinstance(result, (list, tuple)):
        for r in result:
            if isinstance(r, torch.Tensor):
                assert r.device.type == 'npu', \
                    f"CPU fallback detected in tuple element! Got {r.device}"
    return result
```

#### 第二层：dtype枚举矩阵测试（用于B类—核心API）
```python
ALL_DTYPES = [torch.float32, torch.float16, torch.bfloat16, torch.float64,
              torch.int8, torch.int16, torch.int32, torch.int64,
              torch.uint8, torch.bool, torch.complex64, torch.complex128]

# NPU通用不支持的类型，可直接过滤减少无效测试
NPU_UNSUPPORTED_DTYPES = {torch.complex64, torch.complex128}

def test_dtype_support(api_fn, supported_dtypes, **kwargs):
    for dtype in ALL_DTYPES:
        if dtype in NPU_UNSUPPORTED_DTYPES:
            continue  # 平台级不支持，跳过
        try:
            tensor = torch.randn(2, 3, device='npu').to(dtype)
            result = api_fn(tensor, **kwargs)
            if dtype in supported_dtypes:
                assert result is not None
            else:
                pytest.fail(f"Expected failure for dtype {dtype}, but succeeded")
        except Exception as e:
            if dtype in supported_dtypes:
                pytest.fail(f"Unexpected failure for dtype {dtype}: {e}")
```

#### 第三层：GPU对比测试模式（用于E/H类）
```python
def test_gpu_npu_compare(api_fn, input_gen_fn, atol=1e-5, rtol=1e-5):
    input_args_gpu = input_gen_fn(device='cuda')
    input_args_npu = input_gen_fn(device='npu')

    result_gpu = api_fn(*input_args_gpu)
    result_npu = api_fn(*input_args_npu)

    torch.testing.assert_close(result_npu.cpu(), result_gpu.cpu(),
                                atol=atol, rtol=rtol)
```

---

> **报告日期**: 2026-05-20
> **分析范围**: `docs/zh/native_apis/pytorch_2-10-0/` 下全部57个API文档
> **注意**: 本报告中的数量统计为估计值，实际差异数量需通过自动解析工具精确统计。
