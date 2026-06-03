# Ascend Extension for PyTorch是什么

Ascend Extension for PyTorch插件是基于昇腾的深度学习适配框架，使昇腾NPU可以支持PyTorch框架，为PyTorch框架的使用者提供昇腾AI处理器的超强算力。

项目源码地址请参见[Link](https://gitcode.com/Ascend/pytorch)。

## 实现总览

Ascend Extension for PyTorch采用**设备适配**的实现方案，将昇腾NPU作为新的后端设备注册到PyTorch的Device抽象层中，使其与CPU、CUDA等设备类型并列。开发者只需在代码中将设备指定为NPU，PyTorch原生的算子分发机制即可自动将计算任务路由到NPU侧执行，无需修改模型结构和训练逻辑。

插件位于PyTorch上层API与底层昇腾CANN（异构计算架构）软件栈之间，向上承载PyTorch框架的全部特性（动态图、自动微分、Profiling等），向下对接CANN的ACL（Ascend Compute Language）运行时、算子库及HCCL集合通信库，完成从PyTorch算子到NPU可执行内核的完整映射。

Ascend Extension for PyTorch在设计上最大限度继承了PyTorch框架的原生特性，开发者几乎无需改变原有的开发习惯和代码风格：

- **接口一致**：使用与原生PyTorch完全相同的Python API，仅需将张量和模型从`.cuda()`替换为`.npu()`，即可完成设备迁移。
- **执行模式一致**：同时支持Eager Mode（动态图单算子执行，默认模式）和Graph Mode（`torch.compile`编译执行），与原生PyTorch的使用方式保持一致。
- **生态兼容**：适配PyTorch原生库及主流第三方库（如torchvision、transformers等），补齐昇腾平台生态能力。
- **调试体验一致**：支持PyTorch原生的Profiling、自动微分、梯度检查等开发和调试工具，降低学习成本。

## 总体架构

Ascend Extension for PyTorch整体架构如下所示。

**图 1** Ascend Extension for PyTorch整体架构
![](../figures/architecture_torch_npu.png "Ascend-Extension-for-PyTorch整体架构")

- Ascend Extension for PyTorch（即torch_npu插件）：昇腾PyTorch适配插件，继承开源PyTorch特性，针对昇腾AI处理器系列进行深度优化，支持用户基于PyTorch框架实现模型训练和调优。
- PyTorch原生库/第三方库适配：适配支持PyTorch原生库及主流第三方库，补齐生态能力，提高昇腾平台易用性。

### 软件层次

插件本体采用**C++/Python双层架构**，C++层以`torch_npu._C`扩展模块的形式提供底层能力，Python层在其上构建面向用户的完整API和功能集。整体自上而下分为以下层次：

| 层次 | 构成 | 说明 |
|------|------|------|
| **应用层** | 用户模型代码 | 开发者使用标准PyTorch API编写的模型训练/推理代码 |
| **框架层** | PyTorch Core | 开源PyTorch核心框架，提供autograd自动微分、nn.Module、优化器、DataLoader、Dispatcher算子分发等基础设施 |
| **适配层（Python）** | torch_npu Python包 | 面向用户的Python API层，包含初始化框架、NPU设备接口、图编译后端、分布式训练、Profiling等模块 |
| **适配层（C++）** | torch_npu._C扩展模块 | 通过PyBind11绑定的C++核心，包含张量基础设施、内存分配器、算子执行框架、HCCL通信、Inductor后端等底层实现 |
| **计算库层** | CANN软件栈 | 昇腾异构计算架构，提供ACL运行时、GE图引擎、AICPU/TBE/AI Core算子库、HCCL集合通信库等 |
| **硬件层** | 昇腾NPU处理器 | 昇腾AI处理器硬件，集成AI Core、AI CPU、Vector Core等异构计算单元及HCCS高速互联 |

#### 适配层 Python 侧

Python层通过`torch_npu/`包组织，核心模块如下：

| 模块 | 路径 | 职责                                                                                                                                                                                                        |
|------|------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **初始化框架** | `torch_npu/_init/` | 管理插件启动全流程：`core/`负责C扩展子模块加载和运行时生命周期，`registry/`负责向PyTorch注册NPU后端、分布式、Dynamo、RPC等能力，`patches/`通过PatchManager按序应用8组Monkey Patch（monkey → api → distributed → dynamo → profiler → npu → warning → asd）       |
| **NPU设备接口** | `torch_npu/npu/` | 面向用户的NPU API集合：`graphs.py`提供NPUGraph图捕获与重放，`memory.py`封装设备内存管理，`streams.py`管理NPU Stream，`npu_config.py`提供NPU配置项，`npugraph_ex/`为NPUGraph_EX提供高级图编译能力，`aclnn/`管理ACLNN后端配置                                   |
| **Inductor编译后端** | `torch_npu/_inductor/` | torch.compile的NPU后端实现：`codegen/`负责融合内核代码生成，`fx_passes/`执行FX图优化Pass，`lowering.py`将FX算子Lowering至NPU算子，`scheduler.py`管理算子融合调度，`kernel/`提供NPU内核实现，`runtime/`管理Inductor运行时，`graph.py`定义NPU IR图表示，`dvm/`对接DVM后端 |
| **分布式训练** | `torch_npu/distributed/` | 分布式训练能力：`distributed_c10d.py`对接C10d分布式后端，`fsdp/`支持全分片数据并行，`tensor/`提供张量并行，`pipelining/`提供流水线并行，`_symmetric_memory/`支持NPU间对称内存通信，`rpc/`提供远程过程调用，`run.py`实现多节点启动器                                           |
| **Dynamo集成** | `torch_npu/dynamo/` | `trace_rule.py`向PyTorch Dynamo注册NPU专属的trace规则，使Dynamo能够在捕获计算图时正确处理NPU算子                                                                                                                                   |
| **Profiling** | `torch_npu/profiler/` | 对接PyTorch Profiler和Kineto，提供动态Profiler、非侵入式性能采集、MSTX打点标记及Profiling数据分析能力                                                                                                                                  |
| **工具与辅助** | `torch_npu/utils/`、`torch_npu/contrib/`、`torch_npu/asd/`、`torch_npu/optim/`、`torch_npu/onnx/`、`torch_npu/multiprocessing/` | 提供错误码管理、自定义算子加载、实验性功能、特征值检测、NPU优化器、ONNX导出、多进程支持等辅助能力                                                                                                                                                      |

#### 适配层 C++ 侧

C++层通过`torch_npu/csrc/`组织，编译为`torch_npu._C` Python扩展模块，`InitNpuBindings.cpp`为模块入口，统一注册所有C++子模块。核心子模块如下：

| 模块 | 路径 | 职责                                                                                                                                                                                                                                                                                                                              |
|------|------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **张量基础设施** | `csrc/core/` | `NPUTensorImpl`实现NPU张量的底层表示，`NPUStorageImpl`管理NPU存储，`NPUBridge`桥接PyTorch与NPU运行时，`NPUSerialization`支持张量序列化                                                                                                                                                                                                                       |
| **NPU运行时核心** | `csrc/core/npu/` | 设备运行时的C++核心：`NPUCachingAllocator`实现带缓存的内存分配器（含内存池与碎片整理），`NPUStream`/`NPUEvent`/`NPUQueue`管理Stream、Event和Task Queue，`NPUGraph`支撑NPUGraph图捕获，`NPUPeerToPeerAccess`管理设备间P2P通信，`NPUAffinityController`控制CPU绑核，`NPURecovery`处理NPU错误恢复，`memory_snapshot`支持OOM内存快照，`NPUWorkspaceAllocator`管理工作空间内存，`NPUPluggableAllocator`支持用户自定义内存分配器 |
| **算子执行框架** | `csrc/framework/` | 封装ACL算子调用流程：`OpCommand`构建算子执行命令，`OpParamMaker`构造算子参数，`FormatHelper`管理NPU数据格式转换，`StorageDescHelper`处理存储描述符，`LazyInitAclops`实现ACL算子的延迟初始化，`OpHook`提供算子执行钩子                                                                                                                                                                        |
| **ATen算子注册** | `csrc/aten/` | 通过`npu_native_functions.yaml`声明NPU后端需要覆盖的PyTorch原生算子，并在`common/`和`ops/`目录下提供对应的NPU Kernel实现，同时包含Autocast自动混合精度、NPU随机数生成器、Pin Memory等支持                                                                                                                                                                                          |
| **分布式通信** | `csrc/distributed/` | `ProcessGroupHCCL`基于HCCL实现NPU集合通信后端，`ProcessGroupLCCL`支持LCCL通信，`reducer.cpp`实现DDP梯度规约，`ParallelTcpStore`提供分布式初始化的TCP存储后端，`HCCLUtils`/`LCCLUtils`封装通信库工具函数，`symm_mem/`管理对称内存                                                                                                                            |
| **Inductor后端** | `csrc/inductor/` | `aoti_package/`/`aoti_runner/`/`aoti_runtime/`/`aoti_torch/`支撑AOT Inductor编译与运行，`cpp_wrapper/`生成C++ Wrapper代码，`dvm/`对接DVM设备虚拟机，`mlir/`支持MLIR编译管线                                                                                                                                                                                |
| **辅助模块** | `csrc/profiler/`、`csrc/ipc/`、`csrc/flopcount/`、`csrc/custom_dtype/`、`csrc/logging/`、`csrc/sanitizer/` | 提供Profiler C++采集后端、IPC跨进程存储共享、FLOPs计数统计、自定义数据类型、C++日志基础设施、NPU Trace检查器等能力                                                                                                                                                                                                                                                       |

### 初始化流程

Ascend Extension for PyTorch的启动遵循严格的6阶段初始化顺序，确保各模块按依赖关系正确就位：

```text
import torch_npu
    │
    ├─ 1. C扩展加载        _C = PyInit__C()  →  C++模块入口，注册所有C++子模块
    │
    ├─ 2. 核心模块加载      _load_core_modules()
    │    ├─ 创建_C子模块     _cd, _logging, _flops_count, _profiler, _distributed_c10d
    │    ├─ 初始化日志       基于_C._logging初始化Python日志运行时
    │    ├─ 初始化Profiler   启用非侵入式Profiling钩子
    │    ├─ 初始化Rendezvous  注册分布式会合点
    │    ├─ 校验NPU导入      检测libascendcl.so / libhccl.so等CANN库是否可用
    │    └─ 加载注册模块     导入aclnn、op_plugin、meta_registrations等
    │
    ├─ 3. 组件注册          _register_components()
    │    ├─ 注册NPU后端      privateuse1后端 → torch.npu设备模块
    │    ├─ 注册分布式后端   ProcessGroupHCCL → torch.distributed
    │    ├─ 注册Dynamo       后端列表、设备接口、Trace规则
    │    ├─ 注册RPC          NPU RPC后端
    │    └─ 设置默认设备类型  Gradient Checkpointing默认使用NPU
    │
    ├─ 4. Patch应用         _apply_all_patches()
    │    └─ 按序应用8组Patch  monkey → api → distributed → dynamo → profiler → npu → warning → asd
    │
    ├─ 5. 运行时生命周期    _initialize_runtime_lifecycle()
    │    └─ 注册扩展屏障和Shutdown钩子
    │
    └─ 6. 可选特性启用      _enable_optional_features()
```

### 逻辑视图与数据流

**Eager Mode（动态图模式）**下的端到端数据流：

> 用户Python代码 → PyTorch算子调用 → Dispatcher分发至NPU后端 → torch_npu算子适配 → ACL Runtime → Task Queue（Host侧任务队列） → NPU Device侧执行 → 结果返回Host

Eager Mode下每个算子独立下发执行，保留了PyTorch动态图的灵活性和即时反馈能力。NPU上支持多Stream并发，通过Stream级TaskQueue实现二级流水并行下发，减少Host与Device之间的调度延迟。

**Graph Mode（图编译模式）**下的端到端数据流：

> 用户Python代码 → Dynamo JIT捕获 → FX Graph（中间表示） → 编译后端优化（Inductor / NPUGraphs / NPUGraph_EX） → 优化后的融合内核/静态图 → 一次下发 → NPU Device侧高效执行

Graph Mode通过`torch.compile()`一键开启，Dynamo前端将Eager代码即时编译为FX Graph，编译后端负责算子融合、内存优化和代码生成。NPUGraph将捕获的图下沉至NPU侧，支持一次捕获多次重放，消除重复的kernel启动开销；Inductor后端则通过算子融合与代码生成（Triton/MLIR/DVM）实现计算图级别的深度优化。

**张量数据流**：模型参数和输入数据从CPU Host内存拷贝至NPU Device内存，计算过程中张量数据驻留在NPU Device侧，各算子通过Device内存直接传递中间结果，最终根据需求将输出结果回传至Host侧。

## 关键功能特性

- **设备适配与算子分发**：基于PyTorch Dispatcher机制，将NPU注册为PyTorch原生的设备类型，算子在NPU上的执行逻辑与CPU/CUDA保持一致。同时提供OpPlugin与C++ Extensions两种自定义算子开发方式，满足高性能算子定制需求。
- **框架基础功能**：完整继承PyTorch动态图、自动微分、Profiling、优化器等框架基础能力。通过CANN Runtime API对接昇腾硬件，在保持PyTorch原生语义的前提下实现NPU上的高效执行。
- **内存管理**：内置带缓存的NPU内存分配器（`NPUCachingAllocator`），支持内存池复用、Swap换入换出、多Stream内存复用及可插拔自定义分配器，有效减少内存碎片和分配开销。支持内存快照功能，在OOM时自动生成Device内存快照辅助排障。
- **图编译加速**：支持`torch.compile`，通过Dynamo前端捕获计算图，结合Inductor（算子融合+代码生成）、NPUGraphs（图下沉一次捕获多次重放）、NPUGraph_EX（图下沉+图优化+编译缓存复用）等多种编译后端，显著减少kernel启动开销，适配不同训练和推理场景。
- **分布式训练**：支持原生分布式数据并行训练，提供集合通信原语（Broadcast、AllReduce等），同时支持FSDP2、张量并行、流水线并行等高级并行策略，底层基于HCCL通信库实现高效的NPU间数据交互。
- **模型推理**：支持输出标准ONNX模型，可通过离线转换工具将ONNX模型转换为离线推理模型，充分利用NPU推理加速能力。

## 更多介绍

关于Ascend Extension for PyTorch的更多介绍，可参见在线课程：[Ascend Extension for PyTorch](https://www.hiascend.com/edu/courses?activeTab=Ascend+Extension+for+PyTorch)。
