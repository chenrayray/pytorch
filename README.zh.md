<h1 align="center">TorchNPU</h1>

<p align="center">
  <strong>基于昇腾NPU的PyTorch适配插件</strong>
</p>

<p align="center">
  <a href="./README.md">English</a> · 中文
</p>

<p align="center">
  <a href="#安装">安装</a> ·
  <a href="#快速开始">快速开始</a> ·
  <a href="./COMPATIBILITY.md">版本配套</a> ·
  <a href="./SUPPORT.md">支持说明</a> ·
  <a href="./CONTRIBUTING.md">贡献指南</a> ·
  <a href="https://www.hiascend.com/developer/software/ai-frameworks/pytorch/document">文档</a> ·
  <a href="https://www.hiascend.com/cn/developer/software/ai-frameworks/pytorch">社区</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Python-3776AB?style=flat&logo=python&logoColor=white" alt="version">
  <img src="https://img.shields.io/badge/C++-00599C?style=flat&logo=cplusplus&logoColor=white" alt="rust">
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-BSD--style-8A2BE2" alt="license"></a>
  <img src="https://img.shields.io/badge/Platform-Ascend%20NPU-C31D20" alt="platform">
  <a href="https://gitcode.com/Ascend/pytorch"><img src="https://img.shields.io/badge/Repo-blue?labelColor=white&logo=gitcode&logoColor=D71D3A" alt="license"></a>
  <a href="https://github.com/Ascend/pytorch"><img src="https://img.shields.io/badge/Mirror%20Repo-blue?labelColor=white&logo=github&logoColor=black" alt="license"></a>
  <img src="https://gitcode.com/Ascend/pytorch/star/badge.svg" alt="GitCode Star"/>
  <img src="https://gitcode.com/Ascend/pytorch/download/badge.svg" alt="download">
  <img src="https://github.com/Ascend/pytorch/actions/workflows/pytorch_ci_trigger.yml/badge.svg" alt="ci">
</p>

---

## 简介

作为 Ascend for PyTorch 社区的核心组件，**TorchNPU** 是昇腾专为 PyTorch 打造的深度学习适配插件，使 PyTorch 框架能够直接调用昇腾 NPU，为开发者提供昇腾 AI 处理器的超强算力。

昇腾为基于华为昇腾 AI 处理器和软件的行业应用及服务提供全栈 AI 计算基础设施。您可以通过访问[昇腾社区](https://www.hiascend.com/zh/)，了解关于昇腾的更多信息。

## 核心特性

TorchNPU 充分继承和复用上游 PyTorch 的大量成熟功能，并在此基础上针对昇腾 NPU 进行深度适配与优化。点击 TorchNPU 中各模块查看介绍：

<style>
.arch-container {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Noto Sans SC", sans-serif;
  margin: 20px 0;
  border: 1px solid #e1e4e8;
  border-radius: 12px;
  overflow: hidden;
  background: linear-gradient(180deg, #fafbfc 0%, #f5f6f8 100%);
  box-shadow: 0 1px 3px rgba(0,0,0,.04);
}
.arch-container input[type="radio"] { display: none; }

.arch-diagram {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 10px;
  padding: 28px 16px;
}
.arch-block {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 18px 24px;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.25s;
  min-width: 170px;
  text-align: center;
  border: 2px solid transparent;
  user-select: none;
}
.arch-block:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 16px rgba(0,0,0,0.12);
}

/* colors */
.arch-compute { background: #eef4ed; border-color: #8bbf8d; }
.arch-dist    { background: #f0edf4; border-color: #9b8cbf; }
.arch-graph   { background: #fef9ee; border-color: #e0b866; }
.arch-debug   { background: #fceef2; border-color: #e08a8a; }
.arch-core {
  background: linear-gradient(135deg, #e8eff7, #ccd9ea);
  border-color: #5b8ec4;
}
.arch-hw {
  background: #f0f1f3;
  border-color: #d5d8dc;
  cursor: default;
}

/* active highlight */
#arch-inp-core:checked ~ .arch-diagram .arch-core {
  border-color: #3f6ea3;
  box-shadow: 0 0 0 3px rgba(91,142,196,.35), 0 4px 12px rgba(0,0,0,.08);
  transform: translateY(-2px);
}
#arch-inp-compute:checked ~ .arch-diagram .arch-compute {
  border-color: #6a9e6d;
  box-shadow: 0 0 0 3px rgba(139,191,141,.35), 0 4px 12px rgba(0,0,0,.08);
  transform: translateY(-2px);
}
#arch-inp-dist:checked ~ .arch-diagram .arch-dist {
  border-color: #7b6ea3;
  box-shadow: 0 0 0 3px rgba(155,140,191,.35), 0 4px 12px rgba(0,0,0,.08);
  transform: translateY(-2px);
}
#arch-inp-graph:checked ~ .arch-diagram .arch-graph {
  border-color: #c49b4a;
  box-shadow: 0 0 0 3px rgba(224,184,102,.35), 0 4px 12px rgba(0,0,0,.08);
  transform: translateY(-2px);
}
#arch-inp-debug:checked ~ .arch-diagram .arch-debug {
  border-color: #c47070;
  box-shadow: 0 0 0 3px rgba(224,138,138,.35), 0 4px 12px rgba(0,0,0,.08);
  transform: translateY(-2px);
}

.arch-block-title {
  font-size: 15px;
  font-weight: 700;
  margin-bottom: 6px;
  color: #1a1a1a;
}
.arch-block-sub {
  font-size: 12px;
  line-height: 1.7;
  color: #3d444c;
}

.arch-desc-area {
  padding: 20px 24px;
  border-top: 1px solid #e1e4e8;
  background: #f2f3f5;
  min-height: 80px;
}
.arch-desc { display: none; }
#arch-inp-core:checked ~ .arch-desc-area #arch-desc-core { display: block; }
#arch-inp-compute:checked ~ .arch-desc-area #arch-desc-compute { display: block; }
#arch-inp-dist:checked ~ .arch-desc-area #arch-desc-dist { display: block; }
#arch-inp-graph:checked ~ .arch-desc-area #arch-desc-graph { display: block; }
#arch-inp-debug:checked ~ .arch-desc-area #arch-desc-debug { display: block; }
.arch-desc p { margin: 6px 0; line-height: 1.8; color: #1a1a1a; }
.arch-desc strong { color: #0d0d0d; }
.arch-tag {
  display: inline-block;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 600;
  margin-right: 6px;
  vertical-align: 1px;
}
</style>

<div class="arch-container">
  <input type="radio" name="arch-layer" id="arch-inp-compute" checked>
  <input type="radio" name="arch-layer" id="arch-inp-dist">
  <input type="radio" name="arch-layer" id="arch-inp-graph">
  <input type="radio" name="arch-layer" id="arch-inp-debug">
  <input type="radio" name="arch-layer" id="arch-inp-core">

  <div class="arch-diagram">
    <div style="display:flex;gap:12px;flex-wrap:wrap">
      <div class="arch-block arch-hw" style="opacity:0.65;flex:1;min-width:0;padding:10px 24px">
        <div class="arch-block-title">训练业务</div>
      </div>
      <div class="arch-block arch-hw" style="opacity:0.65;flex:1;min-width:0;padding:10px 24px">
        <div class="arch-block-title">推理业务</div>
      </div>
    </div>
    <div class="arch-block arch-hw" style="opacity:0.65;min-width:0;padding:10px 24px">
      <div class="arch-block-title">PyTorch</div>
    </div>
    <div style="border:2px solid #5b8ec4;border-radius:12px;overflow:hidden;display:flex;flex-direction:column;align-items:stretch">
      <div style="background:#5b8ec4;color:#fff;font-size:16px;font-weight:700;padding:7px 0;text-align:center">TorchNPU</div>
      <div style="display:flex;gap:8px;padding:14px 14px 8px;flex-wrap:wrap">
        <label for="arch-inp-compute" class="arch-block arch-compute" style="min-width:0;flex:1;padding:12px 10px">
          <div class="arch-block-title" style="font-size:16px">基础计算</div>
          <div class="arch-block-sub" style="font-size:13px">nn计算 · 优化器 · 自定义API</div>
        </label>
        <label for="arch-inp-dist" class="arch-block arch-dist" style="min-width:0;flex:1;padding:12px 10px">
          <div class="arch-block-title" style="font-size:16px">分布式</div>
          <div class="arch-block-sub" style="font-size:13px">FSDP2 · DTensor · 通信原语</div>
        </label>
        <label for="arch-inp-graph" class="arch-block arch-graph" style="min-width:0;flex:1;padding:12px 10px">
          <div class="arch-block-title" style="font-size:16px">图模式</div>
          <div class="arch-block-sub" style="font-size:13px">Dynamo · Inductor · NPUGraph</div>
        </label>
        <label for="arch-inp-debug" class="arch-block arch-debug" style="min-width:0;flex:1;padding:12px 10px">
          <div class="arch-block-title" style="font-size:16px">调试调优</div>
          <div class="arch-block-sub" style="font-size:13px">Profiling · WatchDog · Torch Logging</div>
        </label>
      </div>
      <label for="arch-inp-core" class="arch-block arch-core" style="margin:0 14px 14px;min-width:0">
        <div class="arch-block-title"style="font-size:16px">TorchNPU Core</div>
        <div class="arch-block-sub"style="font-size:13px">算子适配 · 设备注册 · 设备资源管理 · 混合精度</div>
      </label>
    </div>
    <div class="arch-block arch-hw" style="opacity:0.65;min-width:0;padding:10px 24px">
      <div class="arch-block-title">CANN 异构计算架构</div>
    </div>
    <div class="arch-block arch-hw" style="opacity:0.65;min-width:0;padding:10px 24px">
      <div class="arch-block-title">昇腾系列硬件</div>
    </div>
  </div>

  <div class="arch-desc-area">
    <div class="arch-desc" id="arch-desc-core">
      <p><span class="arch-tag" style="background:#e8eff7;color:#214e78">TorchNPU Core</span>TorchNPU支持虚拟内存管理降低内存碎片，在分布式场景支持跨流内存复用优化，通过PrivateUse1将算子和设备资源接入PyTorch。</p>
    </div>
    <div class="arch-desc" id="arch-desc-compute">
      <p><span class="arch-tag" style="background:#eef4ed;color:#3d6b3f">基础计算</span>TorchNPU广泛支持PyTorch常用计算API及自定义API，覆盖LLM、多模态、强化学习、自动驾驶、推荐、AI4S等主流场景，提供一致性体验，支撑用户快速实现模型和算法。</p>
    </div>
    <div class="arch-desc" id="arch-desc-dist">
      <p><span class="arch-tag" style="background:#f0edf4;color:#4d4173">分布式</span>TorchNPU支持通过FSDP2加速分布式训练，核心计算API支持Dtensor，支持AllGather、AllReduce、AllToAll等集合通信原语，和Send、Recv等点对点通信原语。</p>
    </div>
    <div class="arch-desc" id="arch-desc-graph">
      <p><span class="arch-tag" style="background:#fef9ee;color:#8a6518">图模式</span>TorchNPU自2.6.0版本开始支持该特性，通过&ldquo;动态图捕获+静态图优化+高效代码生成&rdquo;的方式显著加速模型训练和推理任务，并支持通过NPUGraph下沉执行。</p>
    </div>
    <div class="arch-desc" id="arch-desc-debug">
      <p><span class="arch-tag" style="background:#fceef2;color:#8a4040">调试调优</span>TorchNPU支持Profiling分析计算、通信和内存使用，支持通过WatchDog实时监控分析通信异常。</p>
    </div>
  </div>
</div>

## 最新动态

- 📢 [2026-06-30] Ascend for PyTorch 社区相关组件名称规范统一预告。[🔗 了解更多](https://www.hiascend.com/productbulletins/detail/791)
- 📢 [2026-04-30] TorchNPU 26.0.0 版本发布，新增支持 PyTorch 2.10.0，支持Python3.13， 新增P2P通信支持group下发、DTensor策略扩展等特性。[🔗 了解更多](https://www.hiascend.com/productbulletins/detail/779)

## 安装

### 软件包安装

通过 pip 或 Docker 安装二进制软件包的指令请参见社区下载页面 [TorchNPU 下载](https://www.hiascend.com/developer/software/ai-frameworks/pytorch/download)

### 源码编译安装

#### 前置条件

如果需从源码编译，请确保满足以下条件：

- Python 3.10 版本或以上
- GCC 13.3 版本（如编译 PyTorch 2.7.1版本需使用GCC 11.2版本编译）
- 匹配的 PyTorch 和 CANN 版本

详细的配套关系请参见 [TorchNPU 版本配套表](./COMPATIBILITY.md)，如果基于当前正在开发的分支进行编译，请安装最新的 CANN 以避免兼容性问题。

初始构建通常耗时10~20分钟，后续增量构建时长会大幅缩短。建议在 Docker 环境中进行编译，以避免环境配置问题。

#### 安装 CANN

具体步骤请参见 [CANN 安装指南](https://www.hiascend.com/cann/download)。

#### 安装 PyTorch

具体步骤请参见 [PyTorch 安装指南](https://pytorch.org/get-started/locally/)。

#### 通过 Docker 进行编译

以下操作步骤以安装 v2.13.0 分支的 TorchNPU 为例：

1. 获取源码

    ```bash
    git clone https://gitcode.com/Ascend/pytorch.git -b v2.13.0 --depth 1
    ```

2. 构建镜像

    ```bash
    cd pytorch/ci/docker/{arch}  # {arch} 替换为 X86 或 ARM
    docker build -t manylinux-builder:v1 .
    ```

3. 进入容器编译

    ```bash
    docker run -it -v /{code_path}/pytorch:/home/pytorch manylinux-builder:v1 bash
    cd /home/pytorch
    bash ci/build.sh --python=3.10
    ```

4. 在运行环境中安装whl包

```bash
pip install dist/torch_npu-2.13.0-cp310-cp310-linux_aarch64.whl
```

> 详细安装说明（包括物理机及虚拟机场景的编译方式等），请参见 [TorchNPU 源码安装指南](https://www.hiascend.com/document/detail/zh/Pytorch/latest/configandinstg/instg/docs/zh/installation_guide/compilation_installation_using_source_code.md)。

## 快速开始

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

> 从 TorchNPU 2.5.1 版本起，`import torch_npu` 不再是强制要求（会自动注册），但建议在代码中显式导入以确保设备初始化。

输出如下类似信息说明安装成功:

```text
tensor([[-0.0515,  0.3664],
        [-0.1258, -0.5425]], device='npu:0')
```

完整的模型迁移和训练教程，请参见 [TorchNPU 快速入门](https://www.hiascend.com/document/detail/zh/Pytorch/latest/fastexperience/docs/zh/quick_start/quick_start.md)。

## 社区交流

Ascend for PyTorch 社区由多个 Special Interest Groups（SIGs）组成，每个 SIG 负责特定技术领域的开发、维护和社区协作。以下是当前所有 SIG 的列表，点击对应链接可查看详细说明。

|      SIG名称      | 简要描述                                                                                                   |                                               链接                                                |
|:---------------:|:-------------------------------------------------------------------------------------------------------|:-----------------------------------------------------------------------------------------------:|
|    Core SIG     | 聚焦于昇腾 NPU 平台上的 PyTorch 核心适配层开发，负责 `TorchNPU` 扩展库及其算子插件 `OpPlugin` 的设计、实现与维护。                           |    [🔗 了解更多](https://gitcode.com/Ascend/community/tree/master/FrameworkPTAdapter/sigs/core)     |
| Distributed SIG | 致力于在昇腾 NPU 硬件底座上，围绕 PyTorch 分布式训练框架（torch.distributed）构建高效、易用、可扩展的并行训练能力，为大语言模型、多模态模型和强化学习等场景提供极致性能体验。 | [🔗 了解更多](https://gitcode.com/Ascend/community/tree/master/FrameworkPTAdapter/sigs/distributed) |
| Graph Mode SIG  | 聚焦于 Dynamo、Inductor、NPUGraph等核心技术，旨在通过自动化的图捕捉与编译优化技术，弥合“易用性”与“高性能”之间的鸿沟。                               | [🔗 了解更多](https://gitcode.com/Ascend/community/tree/master/FrameworkPTAdapter/sigs/graph-mode)  |
|  Usability SIG  | 致力于推动Ascend for PyTorch易用性体验提升，包含文档、教程、案例等。                                                            |  [🔗 了解更多](https://gitcode.com/Ascend/community/tree/master/FrameworkPTAdapter/sigs/usability)  |

每个SIG都有自己的例会、邮件列表和贡献指南。点击对应的SIG链接可查看详细联系方式、工作目标及参与方式。欢迎大家为社区做贡献。如果有任何疑问或建议，请提交 [GitCode Issues](https://gitcode.com/Ascend/pytorch/issues)，我们会尽快回复。感谢您的支持。

## 安全声明

TorchNPU 的系统安全加固、运行用户建议和文件权限控制等内容，请参见 [安全声明](SECURITYNOTE.md)。

## 免责声明

本插件仅供调试和开发使用。使用者需自行保证输入命令行的安全性，并对使用过程中产生的数据做好权限控制。使用本插件即表示您同意并接受以上声明。

## License

TorchNPU 的使用许可证，请参见 [LICENSE](LICENSE) 文件。 TorchNPU 资料文档的使用许可证，请参见 [LICENSE](./docs/LICENSE) 文件。

## 致谢

感谢来自社区的每一个 PR，欢迎开发者向 TorchNPU 插件贡献代码！
