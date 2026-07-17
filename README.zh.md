# Ascend Extension for PyTorch

[![CI Status](https://github.com/Ascend/pytorch/actions/workflows/periodic.yml/badge.svg)](https://github.com/Ascend/pytorch/actions/workflows/periodic.yml)
[![PyPI Version](https://img.shields.io/pypi/v/torch-npu)](https://pypi.org/project/torch-npu/)
[![Python Versions](https://img.shields.io/pypi/pyversions/torch-npu)](https://pypi.org/project/torch-npu/)
[![License](https://img.shields.io/badge/license-BSD--style-blue.svg)](LICENSE)

- [简介](#简介)
- [版本说明](#版本说明)
- [环境部署](#环境部署)
- [快速入门](#快速入门)
- [核心特性](#核心特性)
- [API参考](#api参考)
- [硬件支持](#硬件支持)
- [CI状态](#ci状态)
- [文档索引](#文档索引)
- [贡献指南](#贡献指南)
- [安全声明](#安全声明)
- [社区交流](#社区交流)
- [License](#license)
- [致谢](#致谢)

## 简介

**Ascend Extension for PyTorch** 是 PyTorch 的昇腾插件，使昇腾 NPU 可以适配 PyTorch 框架，为使用 PyTorch 框架的开发者提供昇腾 AI 处理器的超强算力。

该插件的 Python 包名为 **torch_npu**，文档中常以 **torch_npu** 作为 **Ascend Extension for PyTorch** 的简称，二者指代同一软件。

昇腾为基于华为昇腾处理器和软件的行业应用及服务提供全栈 AI 计算基础设施。您可以通过访问[昇腾社区](https://www.hiascend.com/zh/)，了解关于昇腾的更多信息。

## 版本说明

### 推荐版本组合

| 组件 | 推荐版本 |
|------|---------|
| torch_npu | 2.13.0 |
| PyTorch | 2.13.0 |
| CANN | 9.0.0 |
| Python | 3.10.x / 3.11.x / 3.12.x / 3.13.x |

### Ascend Extension for PyTorch 版本配套表

**Ascend Extension for PyTorch** 发布版本的分支名称采用 `{PyTorch版本}-{昇腾版本}` 命名规则，前者为 **Ascend Extension for PyTorch** 匹配的 PyTorch 版本，后者为 **Ascend Extension for PyTorch** 版本号。以下为当前活跃版本的匹配关系：

| Ascend Extension for PyTorch 版本 | GitCode 分支 | PyTorch 版本 | CANN 版本 |
|----------------------------------|-------------|-------------|----------|
| 2.13.0 | v2.13.0-26.0.0 | 2.13.0 | CANN 9.0.0 |
| 2.12.0 | v2.12.0-26.0.0 | 2.12.0 | |
| 2.11.0 | v2.11.0-26.0.0 | 2.11.0 | |
| 2.10.0 | v2.10.0-26.0.0 | 2.10.0 | |
| 2.9.0.post2 | v2.9.0-26.0.0 | 2.9.0 | |
| 2.8.0.post4 | v2.8.0-26.0.0 | 2.8.0 | |
| 2.7.1.post4 | v2.7.1-26.0.0 | 2.7.1 | |
| 2.9.0 | v2.9.0-7.3.0 | 2.9.0 | CANN 8.5.0 |
| 2.8.0.post2 | v2.8.0-7.3.0 | 2.8.0 | |
| 2.7.1.post2 | v2.7.1-7.3.0 | 2.7.1 | |
| 2.6.0.post5 | v2.6.0-7.3.0 | 2.6.0 | |
| 2.8.0 | v2.8.0-7.2.0 | 2.8.0 | CANN 8.3.RC1 |
| 2.7.1 | v2.7.1-7.2.0 | 2.7.1 | |
| 2.6.0.post3 | v2.6.0-7.2.0 | 2.6.0 | |
| 2.1.0.post17 | v2.1.0-7.2.0 | 2.1.0 | |
| 2.6.0 | v2.6.0-7.1.0 | 2.6.0 | CANN 8.2.RC1 |
| 2.5.1.post1 | v2.5.1-7.1.0 | 2.5.1 | |
| 2.1.0.post13 | v2.1.0-7.1.0 | 2.1.0 | |
| 2.5.1 | v2.5.1-7.0.0 | 2.5.1 | CANN 8.1.RC1 |
| 2.4.0.post4 | v2.4.0-7.0.0 | 2.4.0 | |
| 2.3.1.post6 | v2.3.1-7.0.0 | 2.3.1 | |
| 2.1.0.post12 | v2.1.0-7.0.0 | 2.1.0 | |
| 2.4.0.post2 | v2.4.0-6.0.0 | 2.4.0 | CANN 8.0.0 |
| 2.3.1.post4 | v2.3.1-6.0.0 | 2.3.1 | |
| 2.1.0.post10 | v2.1.0-6.0.0 | 2.1.0 | |

<details>
<summary>点击展开历史版本（含 EOL）</summary>

| Ascend Extension for PyTorch 版本 | GitCode 分支 | PyTorch 版本 | CANN 版本 |
|--------------------------------|-------------|-----------|----------|
| 2.4.0 | v2.4.0-6.0.rc3 | 2.4.0 | CANN 8.0.RC3 |
| 2.3.1.post2 | v2.3.1-6.0.rc3 | 2.3.1 | |
| 2.1.0.post8 | v2.1.0-6.0.rc3 | 2.1.0 | |
| 2.3.1 | v2.3.1-6.0.rc2 | 2.3.1 | CANN 8.0.RC2 |
| 2.2.0.post2 | v2.2.0-6.0.rc2 | 2.2.0 | |
| 2.1.0.post6 | v2.1.0-6.0.rc2 | 2.1.0 | |
| 1.11.0.post14 | v1.11.0-6.0.rc2 | 1.11.0 | |
| 2.2.0 | v2.2.0-6.0.rc1 | 2.2.0 | CANN 8.0.RC1 |
| 2.1.0.post4 | v2.1.0-6.0.rc1 | 2.1.0 | |
| 1.11.0.post11 | v1.11.0-6.0.rc1 | 1.11.0 | |
| 2.1.0 | v2.1.0-5.0.0 | 2.1.0 | CANN 7.0.0 |
| 2.0.1.post1 | v2.0.1-5.0.0 | 2.0.1 | |
| 1.11.0.post8 | v1.11.0-5.0.0 | 1.11.0 | |
| 2.1.0.rc1 | v2.1.0-5.0.rc3 | 2.1.0 | CANN 7.0.RC1 |
| 2.0.1 | v2.0.1-5.0.rc3 | 2.0.1 | |
| 1.11.0.post4 | v1.11.0-5.0.rc3 | 1.11.0 | |
| 1.11.0.post3 | v1.11.0-5.0.rc2.2 | 1.11.0 | CANN 6.3.RC3.1 |
| 1.11.0.post2 | v1.11.0-5.0.rc2.1 | 1.11.0 | CANN 6.3.RC3 |
| 2.0.1.rc1 | v2.0.1-5.0.rc2 | 2.0.1 | CANN 6.3.RC2 |
| 1.11.0.post1 | v1.11.0-5.0.rc2 | 1.11.0 | |
| 1.8.1.post2 | v1.8.1-5.0.rc2 | 1.8.1 | |
| 1.11.0 | v1.11.0-5.0.rc1 | 1.11.0 | CANN 6.3.RC1 |
| 1.8.1.post1 | v1.8.1-5.0.rc1 | 1.8.1 | |
| 1.5.0.post8 | v1.5.0-3.0.0 | 1.5.0 | CANN 6.0.1 |
| 1.8.1 | v1.8.1-3.0.0 | 1.8.1 | |
| 1.11.0.rc2（beta） | v1.11.0-3.0.0 | 1.11.0 | |
| 1.5.0.post7 | v1.5.0-3.0.rc3 | 1.5.0 | CANN 6.0.RC1 |
| 1.8.1.rc3 | v1.8.1-3.0.rc3 | 1.8.1 | |
| 1.11.0.rc1（beta） | v1.11.0-3.0.rc3 | 1.11.0 | |
| 1.5.0.post6 | v1.5.0-3.0.rc2 | 1.5.0 | CANN 5.1.RC2 |
| 1.8.1.rc2 | v1.8.1-3.0.rc2 | 1.8.1 | |
| 1.5.0.post5 | v1.5.0-3.0.rc1 | 1.5.0 | CANN 5.1.RC1 |
| 1.8.1.rc1 | v1.8.1-3.0.rc1 | 1.8.1 | |
| 1.5.0.post4 | 2.0.4.tr5 | 1.5.0 | CANN 5.0.4 |
| 1.5.0.post3 | 2.0.3.tr5 | 1.8.1 | CANN 5.0.3 |
| 1.5.0.post2 | 2.0.2.tr5 | 1.5.0 | CANN 5.0.2 |

</details>

### PyTorch 与 Python 版本配套表

| PyTorch 版本 | Python 版本 |
|-------------|:-----------|
| PyTorch 2.13.0 | Python3.10.x, Python3.11.x, Python 3.12.x, Python 3.13.x, Python 3.14.x |
| PyTorch 2.12.0 | Python3.10.x, Python3.11.x, Python 3.12.x, Python 3.13.x, Python 3.14.x |
| PyTorch 2.11.0 | Python3.10.x, Python3.11.x, Python 3.12.x, Python 3.13.x, Python 3.14.x |
| PyTorch 2.10.0 | Python3.10.x, Python3.11.x, Python 3.12.x, Python 3.13.x |
| PyTorch 2.9.0 | Python3.10.x, Python3.11.x, Python 3.12.x, Python 3.13.x |
| PyTorch 2.8.0 | Python3.9.x, Python3.10.x, Python 3.11.x, Python 3.12.x, Python 3.13.x |
| PyTorch 2.7.1 | Python3.9.x, Python3.10.x, Python 3.11.x, Python 3.12.x, Python 3.13.x |
| PyTorch 2.6.0 | Python3.9.x, Python3.10.x, Python 3.11.x |
| PyTorch 2.5.1 | Python3.9.x, Python3.10.x, Python 3.11.x |
| PyTorch 2.4.0 | Python3.8.x, Python3.9.x, Python3.10.x, Python 3.11.x |
| PyTorch 2.3.1 | Python3.8.x, Python3.9.x, Python3.10.x, Python 3.11.x |
| PyTorch 2.2.0 | Python3.8.x, Python3.9.x, Python3.10.x |
| PyTorch 2.1.0 | Python3.8.x, Python3.9.x, Python3.10.x, Python 3.11.x |
| PyTorch 1.11.0 | Python3.7.x(>=3.7.5), Python3.8.x, Python3.9.x, Python3.10.x |

### 分支维护策略

Ascend Extension for PyTorch 版本分支的维护阶段如下：

| **状态** | **时间** | **说明** |
| -------- | -------- | -------- |
| 计划 | 1—3 个月 | 计划特性 |
| 开发 | 6—12 个月 | 开发新特性并修复问题，定期发布新版本。针对不同的 PyTorch 版本采取不同的策略，常规分支的开发周期分别为 6 个月，长期支持分支的开发周期为 12 个月 |
| 维护 | 1年/3.5年 | 常规分支维护 1 年，长期支持分支维护 3.5 年。对重大 BUG 进行修复，不合入新特性，并视 BUG 的影响发布补丁版本 |
| 生命周期终止（EOL） | N/A | 分支不再接受任何修改 |

### PyTorch 版本维护策略

| **PyTorch 版本** | **维护策略** | **当前状态** | **发布时间** | **后续状态** | **EOL 日期** |
|---------------|----------|----------|------------|------------|------------|
| 2.13.0 | 常规分支 | 开发 | 2026/07/09 | 预计 2027/01/09 起进入维护状态 | - |
| 2.12.0 | 常规分支 | 开发 | 2026/05/10 | 预计 2026/11/23 起进入维护状态 | - |
| 2.11.0 | 常规分支 | 开发 | 2026/03/23 | 预计 2026/09/23 起进入维护状态 | - |
| 2.10.0 | 常规分支 | 开发 | 2026/01/22 | 预计 2026/07/22 起进入维护状态 | - |
| 2.9.0 | 常规分支 | 开发 | 2026/01/15 | 预计 2026/07/15 起进入维护状态 | - |
| 2.8.0 | 常规分支 | 维护 | 2025/10/15 | 预计 2027/03/15 起进入无维护状态 | - |
| 2.7.1 | 长期分支 | 开发 | 2025/10/15 | 预计 2026/10/15 起进入维护状态 | - |
| 2.6.0 | 常规分支 | 维护 | 2025/07/25 | 预计 2027/01/25 起进入无维护状态 | - |
| 2.5.1 | 常规分支 | 维护 | 2024/11/08 | 预计 2026/08/08 起进入无维护状态 | - |
| 2.4.0 | 常规分支 | EOL | 2024/10/15 | | 2026/06/15 |
| 2.3.1 | 常规分支 | EOL | 2024/06/06 | | 2026/06/07 |
| 2.2.0 | 常规分支 | EOL | 2024/04/01 | | 2025/10/14 |
| 2.1.0 | 长期支持 | 维护 | 2023/10/15 | 预计 2026/12/30 起进入无维护状态 | |
| 2.0.1 | 常规分支 | EOL | 2023/7/19 | | 2024/3/14 |
| 1.11.0 | 长期支持 | EOL | 2023/4/19 | | 2025/10/25 |
| 1.8.1 | 长期支持 | EOL | 2022/4/10 | | 2023/4/10 |
| 1.5.0 | 长期支持 | EOL | 2021/7/29 | | 2022/7/29 |

## 环境部署

### 准备工作

安装 **torch_npu** 前需完成 **CANN** 的安装，请参见 [CANN 安装指南](https://www.hiascend.com/cann)。

### pip 安装（推荐）

```shell
# 安装 PyTorch（CPU 版本）
pip3 install torch==2.13.0 --index-url https://download.pytorch.org/whl/cpu

# 安装 torch_npu
pip3 install torch-npu==2.13.0
```

> ARM（Aarch64）架构用户请使用 `pip3 install torch==2.13.0` 安装 PyTorch。

### 源码编译

如需从源码编译 **torch_npu**，建议使用 Docker 环境：

```shell
# 克隆仓库
git clone https://gitcode.com/Ascend/pytorch.git -b v2.13.0 --depth 1

# 构建 Docker 镜像
cd pytorch/ci/docker/{arch}  # {arch} 替换为 X86 或 ARM
docker build -t manylinux-builder:v1 .

# 进入容器编译
docker run -it -v /{code_path}/pytorch:/home/pytorch manylinux-builder:v1 bash
cd /home/pytorch
bash ci/build.sh --python=3.10
```

> 详细安装说明（包括非 Docker 编译、C++ ABI 配置等），请参见 [Ascend Extension for PyTorch 软件安装指南](https://gitcode.com/Ascend/pytorch/blob/master/docs/zh/installation_guide/menu_installation_guide.md)。

## 快速入门

### 初始化环境

```shell
# 默认路径，请根据实际安装位置修改
source /usr/local/Ascend/ascend-toolkit/set_env.sh
```

### 运行示例

```python
import torch
import torch_npu

x = torch.randn(2, 2).npu()
y = torch.randn(2, 2).npu()
z = x.mm(y)
print(z)
```

> 从 torch_npu 2.5.1 版本起，`import torch_npu` 不再是强制要求（会自动注册），但建议在代码中显式导入以确保设备初始化。

完整的模型迁移和训练教程，请参见 [Ascend Extension for PyTorch 快速入门](https://gitcode.com/Ascend/pytorch/blob/master/docs/zh/quick_start/quick_start.md)。

## 核心特性

torch_npu 围绕以下方向为昇腾 NPU 提供深度优化：

| 类别 | 特性 |
|------|------|
| **算子覆盖** | 广泛支持 PyTorch 原生 ATen 算子与自定义算子，覆盖 CV、NLP、推荐等主流模型 |
| **自动混合精度（AMP）** | 支持 FP16/BF16 混合精度训练，通过 GradScaler 自动管理梯度缩放 |
| **分布式训练** | 集成 HCCL 通信库，支持数据并行、模型并行等多种分布式策略 |
| **TorchInductor 后端** | 适配 PyTorch 编译器栈，支持图级 IR 优化和 NPU 代码生成 |
| **图模式编译** | 通过 torchair 组件提供静态图编译能力，提升执行效率 |
| **内存优化** | 虚拟内存管理、多流内存复用、内存共享等机制，降低显存占用 |
| **性能分析** | 内置 Profiler 工具，对标 PyTorch Profiler 接口，提供 NPU 侧性能数据采集 |
| **故障诊断** | Flight Recorder、算子 dump、错误码分析等辅助定位工具 |

> 详细特性指导请参见 [PyTorch 框架特性指南](https://gitcode.com/Ascend/pytorch/blob/master/docs/zh/framework_feature_guide_pytorch/menu_framework_feature.md)。

## API 参考

- **PyTorch 原生 API 支持度**：查看各 PyTorch 版本的原生算子在昇腾 NPU 上的支持情况，详见 [PyTorch 原生 API 支持度](https://gitcode.com/Ascend/pytorch/blob/master/docs/zh/native_apis/menu_pt_native_apis.md)。
- **torch_npu 自定义 API**：torch_npu 提供了部分自定义接口（如设备管理、内存分配、Profiler 等），详见 [Ascend Extension for PyTorch 自定义 API](https://gitcode.com/Ascend/op-plugin/blob/master/docs/zh/custom_APIs/menu_Pytorch_API.md)。

## 硬件支持

### 训练设备

昇腾训练设备涵盖以下系列，均可作为 PyTorch 模型的训练环境：

| 产品系列 | 产品型号 |
|---------|---------|
| Atlas 训练系列 | Atlas 800（model：9000） |
| | Atlas 800（model：9010） |
| | Atlas 900 PoD（model：9000） |
| | Atlas 300T（model：9000） |
| | Atlas 300T Pro（model：9000） |
| Atlas A2 训练系列 | Atlas 800T A2 |
| | Atlas 900 A2 PoD |
| | Atlas 200T A2 Box16 |
| | Atlas 300T A2 |

### 推理设备

| 产品系列 | 产品型号 |
|---------|---------|
| Atlas 800I A2 推理产品 | Atlas 800I A2 |

## CI 状态

为及时检测上下游异步开发导致的不兼容问题，我们建立了每日 CI 流水线，正常情况下 48 小时内修复发现的问题。

| **OS** | **CANN 版本（Docker 镜像）** | **上游分支** | **下游分支** | **周期** | **状态** |
| :---: | :---: | :---: | :---: | :---: | :---: |
| openEuler 22.03 SP2 | [CANN 7.1](https://hub.docker.com/r/ascendai/cann/tags) | [main](https://github.com/pytorch/pytorch/tree/main) | [master](https://github.com/Ascend/pytorch/tree/master) | 每日 UTC 1200 | [![Ascend NPU](https://github.com/Ascend/pytorch/actions/workflows/periodic.yml/badge.svg)](https://github.com/Ascend/pytorch/actions/workflows/periodic.yml) |

## 文档索引

更多详细文档请参见：

| 文档名称 | 链接 |
|---------|------|
| 安装指南 | [链接](https://www.hiascend.com/document/detail/zh/Pytorch/) |
| 网络模型迁移与训练 | [链接](https://www.hiascend.com/document/detail/zh/Pytorch/) |
| 算子适配 | [链接](https://www.hiascend.com/document/detail/zh/canncommercial/) |
| API 列表（PyTorch 原生与自定义接口） | [链接](https://www.hiascend.com/document/detail/zh/Pytorch/) |

> 以上文档请通过 [昇腾社区文档中心](https://www.hiascend.com/document) 获取最新版本。

## 贡献指南

介绍如何向 Ascend Extension for PyTorch 插件库贡献代码，具体请参见 [贡献指南](CONTRIBUTING.md)。

## 安全声明

Ascend Extension for PyTorch 的系统安全加固、运行用户建议和文件权限控制等内容，请参见 [安全声明](SECURITYNOTE.md)。

## 社区交流

欢迎大家为社区做贡献。如果有任何疑问或建议，请提交 [GitCode Issues](https://gitcode.com/Ascend/pytorch/issues)，我们会尽快回复。感谢您的支持。

## License

Ascend Extension for PyTorch 插件的使用许可证，具体请参见 [LICENSE](LICENSE) 文件。

## 致谢

感谢来自社区的每一个 PR，欢迎贡献 Ascend Extension for PyTorch 插件！

---

> **免责声明**：本插件仅供调试和开发使用。使用者需自行保证输入命令行的安全性，并对使用过程中产生的数据做好权限控制。使用本插件即表示您同意并接受以上声明。
