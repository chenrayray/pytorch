# PyTorch贡献指南

感谢您考虑为 PyTorch做出贡献!我们欢迎任何形式的贡献,包括错误修复、功能增强、文档改进等,甚至只是反馈。无论您是经验丰富的开发者还是第一次参与开源项目,您的帮助都是非常宝贵的。

您可以通过多种方式支持本项目:

- 通过[Issues](https://gitcode.com/Ascend/pytorch/issues)反馈问题。
- 建议或实现新功能。
- 改进或扩展文档。
- 审查Pull Request并协助其他贡献者。
- 传播项目:在博客文章、社交媒体上分享PyTorch,或给仓库点个⭐。

## 寻找可贡献的问题  

您可以通过查看[Issues列表](https://gitcode.com/Ascend/pytorch/issues)了解项目的发展计划和路线图。

## 贡献流程

- [贡献者许可协议](#贡献者许可协议)
- [开发与测试](#开发与测试)

### 贡献者许可协议

在您第一次向 PyTorch 社区提交代码之前,需要签署 CLA。

对于个人贡献者,详细信息请参考[ICLA 在线文档](https://www.mindspore.cn/icla)。

### 开发与测试

1. 先在GitCode平台点击仓库右上角"Fork"按钮,将仓库克隆到个人账户

2. 克隆到本地:

    ```bash
    git clone https://gitcode.com/<your-username>/pytorch.git
    cd pytorch

    ```

3. 在个人仓库进行代码开发请遵循[代码规范](#代码规范)。

4. 代码测试，请参见 [代码测试](https://gitcode.com/Ascend/pytorch/blob/master/test/README.md)。

5. [门禁异常处理](#门禁异常处理)。

6. [提交Pull Request](#提交Pull Request)。

7. [报告问题](#报告问题)。

#### 代码规范

请遵循这些风格,以使 PyTorch 易于开发、审查和维护。

- 编码指南

    请在PyTorch社区使用规统一的编码分格,python建议的编码风格是[PEP 8编码样式](https://pep8.org/),C++编码所建议的风格是  [Google C++编码指南](http://google.github.io/styleguide/cppguide.html)  。可以使用[CppLint](https://github.com/cpplint/cpplint),[CppCheck](http://cppcheck.sourceforge.net/),[CMakeLint](https://github.com/cmake-lint/cmake-lint),[CodeSpell](https://github.com/codespell-project/codespell),  [Lizard](http://www.lizard.ws/),[ShellCheck](https://github.com/koalaman/shellcheck)和[pylint](https://pylint.org/)检查代码的格式,建议在您的IDE中安装这些插件。

- 单元测试指南

    请在PyTorch社区使用统一的单元测试风格,  Python中建议的单元测试风格是[pytest](http://www.pytest.org/en/latest/),C++单元测试所建议的风格是  [Googletest Primer](https://github.com/google/googletest/blob/master/docs/primer.md)  。测试用例的设计意图应该通过它的注释名称来反映。

- 重构指南

    我们鼓励开发人员重构我们的代码以消除[代码异味](https://en.wikipedia.org/wiki/Code_smell)。所有的代码都应该符合编码风格和测试风格的需求,重构代码也不例外。当您收到警告时,您必须重构要合并的代码。

#### 门禁异常处理

门禁异常主要包含如下几种,请根据相关提示解决异常问题。

- 编译异常

    请检查代码编译失败的原因,解决问题后重新编译即可。

- 静态检查异常(代码Bug、代码漏洞、代码异味)

    请依照提示查找代码中的异常并解决。

- UT测试未通过

    请根据提示,查找测试用例不通过项并检查原因,解决后再测试。

#### 提交Pull Request<a id="提交Pull Request"></a>

1. 本地创建分支。

    为了避免多个分支之间的不一致,建议创建新的分支进行开发：

    ```bash
    git checkout -b {new_branch_name} origin/master
    ```

    以master分支为例,PyTorch可能会根据需要创建版本分支和下游开发分支,请先修复上游的bug。然后就可以随意更改代码了。

2. 将代码推送到远程仓库。

    更新代码后,您需要以正式的方式推送更新:

    ```bash
    git add .
    git status # Check the update status
    git commit -m "Your commit title"
    git commit -s --amend #Add the concrete description of your commit
    git push origin {new_branch_name}
    ```

3. 创建Pull Request

   在GitCode上创建Pull Request
   根据`.gitcode/PULL_REQUEST_TEMPLATE.md`中的规范模板,完整填写:
   - 合入来源
   - 修改方案
   - 资料变更
   - 接口变更
   - 功能验证
   - CheckList
   确认信息完整准确后提交Pull Request,等待代码审查
   
#### 报告问题

为项目做出贡献的一个好方法是在遇到问题时发送详细报告。我们总是很感激写得很好、彻底的错误报告,并会由此感谢您！

报告问题时,请参考以下格式:

- 您使用的是什么版本的环境 (pytorch、os、python 等)?
- 这是错误报告还是功能请求?
- 什么样的问题,添加标签以在问题仪表板上突出显示。
- 发生了什么?
- 您预计会发生什么?
- 如何重现它?(尽可能最小和精确。)
- 给审稿人的特别说明?

问题咨询:

- 如果您发现一个未解决的问题,而这正是您要解决的问题,请对该问题发表一些评论,告诉其他人您将负责它。
- 如果问题已打开一段时间,建议贡献者在解决该问题之前进行预检查。
- 如果您解决了自己报告的问题,则还需要在关闭该问题之前让其他人知道。

### 本地静态检查

项目使用 [lintrunner](https://github.com/suo/lintrunner) 进行静态检查，支持在本地运行与 CI 完全一致的检查项，
包括 Python 代码风格（Flake8、Ruff、PYFMT）、C++ 格式（ClangFormat、ClangTidy）、拼写检查（Codespell）等。

#### 安装依赖

```bash
# 安装 lintrunner 及 uv（部分 linter 需要）
pip install lintrunner
pip install uv
```

#### 初始化（首次使用或更新时执行一次）

```bash
# 下载 lintrunner 所需的外部二进制工具（clang-format、clang-tidy 等）
lintrunner init
```

#### 执行静态检查

```bash
# 检查当前工作区改动和HEAD提交的文件增量（工作区 + HEAD）
lintrunner

# 仅运行指定检查项
lintrunner --take FLAKE8,RUFF,PYFMT,SPACES,TABS,NEWLINE

# 自动修复可自动修复的问题（formatter 类 linter, 如忽略PYREFLY）
lintrunner --skip PYREFLY -a

# 仅检查当前工作区改动的文件增量
git diff --name-only HEAD | xargs lintrunner
```

> **提示**：`--take` 参数可指定只运行部分检查项，常用项如下：
>
> | 代码 | 说明 |
> |------|------|
> | `FLAKE8` | Python 语法与风格检查 |
> | `RUFF` | Python 快速 lint 与 import 排序 |
> | `PYFMT` | Python 代码格式化（usort + ruff-format） |
> | `CLANGFORMAT` | C++ 代码格式化 |
> | `CLANGTIDY` | C++ 静态分析 |
> | `SPACES` | 行尾空格检查 |
> | `TABS` | Tab 字符检查 |
> | `NEWLINE` | 文件末尾换行检查 |
> | `CODESPELL` | 拼写检查，如果是误报可以将误报词按照字典序添加至 `tools/linter/dictionary.txt` 后再重新检查 |

更多执行命令可参照[lintrunner wiki](https://github.com/pytorch/pytorch/wiki/lintrunner)。

## AI辅助研发

PyTorch NPU 项目鼓励使用 AI 辅助研发与文档开发，以提升贡献效率。我们提供了昇腾官方的 agent-skills 仓库，其中包含一系列适用于昇腾生态的 AI Agent Skill 配置，可帮助您在开发中更好地利用 AI 编码助手。

- **agent-skills 仓库**：[https://gitcode.com/Ascend/agent-skills](https://gitcode.com/Ascend/agent-skills)
- 该仓库提供了昇腾芯片场景下常用的 Skill 模板和工具，可用于代码生成、问题诊断、性能分析等场景。
- 仓库中的 skills 持续更新中，同时欢迎贡献新的 Skill 或对现有 Skill 提出改进建议。

使用 AI 辅助研发时请注意：
- AI 生成的代码仍需人工审查，确保代码质量、安全性和正确性。
- 遵循项目的[代码规范](#代码规范)和[单元测试指南](#代码规范)。
- 提交的代码需通过门禁检查（编译、静态检查、UT 测试等）。

## 文档开发说明

### 文档承载方式

本项目的文档采用 Markdown 格式，存放于仓库的 `docs/zh/` 目录下，随代码一同托管在 GitCode 平台。文档主要包含以下类目：

- **安装指南**（`installation_guide/`）：环境准备、源码编译、pip 安装等说明。
- **快速入门**（`quick_start/`）：快速上手教程。
- **原生 API 文档**（`native_apis/`）：各版本 PyTorch 原生 API 支持情况。
- **框架特性指南**（`framework_feature_guide_pytorch/`）：NPU 图模式、Inductor、内存优化等特性说明。
- **环境变量参考**（`environment_variable_reference/`）：NPU 相关环境变量说明。
- **故障排除**（`troubleshooting/`）：常见问题及错误码分析。
- **安全声明**（`SECURITYNOTE.md`）：安全相关说明。
- **贡献指南**（`CONTRIBUTING.md`）：本文档。

### 如何提交文档

文档的提交流程与代码提交一致，请参考[贡献流程](#贡献流程)：

1. Fork 仓库并在本地创建分支。
2. 在 `docs/zh/` 目录下新增或修改对应的 Markdown 文件。
3. 编写文档时注意：
   - 使用清晰、准确的中文表述。
   - 代码示例需确保可运行。
   - 遵循现有文档的格式和风格。
4. 提交 Pull Request，并在 PR 描述中说明文档变更内容。

### CI 文档检查

提交文档的 Pull Request 后，CI 门禁会自动对变更的 Markdown 文件进行以下检查：

- **换行符检查（NEWLINE）**：确保文件末尾有且仅有一个换行符，且文件不包含多余的空行。
- **尾随空格检查（SPACES）**：确保每行末尾没有多余的空格。
- **制表符检查（TABS）**：确保文件中使用空格缩进而非制表符（Tab）。
- **拼写检查（CODESPELL）**：通过 codespell 工具检查英文拼写错误。

## 社区准则

### 行为准则

   我们致力于为所有参与者提供一个友好、安全和包容的环境。参与本项目即表示您同意:

   - 尊重不同的观点和经验
   - 接受建设性的批评
   - 关注对社区最有利的事情
   - 对其他社区成员表示同理心

### 沟通渠道

- **Issues**:用于报告Bug、提出功能建议和讨论技术问题
- **Pull Requests**:用于代码审查和讨论具体实现
