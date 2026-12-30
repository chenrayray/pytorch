# TorchNPU 中文文档站

[在线文档](https://chenrayray.github.io/pytorch/) 使用 VitePress 展示开发版中文文档。源文件维护在 [GitCode 个人仓](https://gitcode.com/chenrayray/pytorch) 的 `docs/vitepress` 分支。GitHub 镜像用同名分支作为默认分支，负责定时同步和发布。

## 本地构建

安装 Node.js 24 后，在 Git 仓库根目录执行以下命令。只需要文档依赖及锁定的 op-plugin 子模块。

```bash
git submodule update --init --depth 1 -- third_party/op-plugin
cd website
npm ci
npm run build
npm run preview
```

在终端提示的地址下打开 `/pytorch/`。使用 `npm run dev` 可以调试主题。修改文档源后重新执行 `npm run prepare:docs`，修改目录结构后重启开发服务。

## 更新内容

- [中文文档](../docs/zh/)提供安装、使用、开发、原生 API 和环境变量说明。自定义 API 来自 [op-plugin](https://gitcode.com/Ascend/op-plugin) 的 `docs/zh/custom_APIs`。
- [准备脚本](prepare.mjs) 在 `generated/` 生成页面、插图和许可文件，排除临时安装文档与内部写作规范。生成文件不纳入版本管理。更新源文件或删除页面后，建议从干净的工作区构建。
- [侧栏](.vitepress/sidebar.mjs) 根据上游目录文件生成。模型迁移、TorchAir 等其他项目维护的内容链接到昇腾社区。
- 快速安装选项直接来自 [快速安装](../docs/zh/installation_guide/quick_install.md) 中的命令表格。网页仅展示和复制命令。

## 同步与发布

[GitHub Actions](https://github.com/chenrayray/pytorch/actions/workflows/pages.yml) 计划每小时第 37 分钟检查一次个人仓。镜像仅快进已有分支并新增分支或标签，不强推、不删除分支。发生分叉或工作流文件变更时需检查日志并由维护者处理。

更新开发版内容时，先将需要的 Ascend/pytorch 提交合入个人仓的 `docs/vitepress` 分支。部署时以该分支的提交及其引用的 op-plugin 版本为准。若需立即同步、重试失败的构建或重新部署，在 GitHub Actions 中选择 **Mirror GitCode and publish documentation**，点击 **Run workflow**。

Pages 采用 GitHub Actions 作为发布源。部署环境 `github-pages` 应只允许 `docs/vitepress` 分支。
