<script setup>
import { onUnmounted, ref } from 'vue'
import { withBase } from 'vitepress'

const groups = [
  {
    name: '安装指南',
    icon: 'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
    pages: [
      ['快速安装预览版', '/installation_guide/quick_install.html'],
      ['源码编译', '/installation_guide/building_from_source.html'],
      ['卸载与升级', '/installation_guide/upgrading_and_uninstalling.html'],
      ['查询版本', '/installation_guide/references/check_installed_versions.html'],
      ['安装问题处理', '/installation_guide/references/faq.html'],
    ],
  },
  {
    name: '用户指南',
    icon: 'M12 6C9 4 6 4 2 5v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14',
    pages: [
      ['TorchNPU 概述', '/user_guide/product_overview.html'],
      ['快速入门 · 迁移 MNIST 训练脚本', '/user_guide/quick_start.html'],
      ['torch.compile', '/user_guide/torch_compile/_menu_torch_compile.html'],
      ['torch.export', '/user_guide/torch_export/_menu_torch_export.html'],
      ['配套软件库', '/user_guide/libraries.html'],
      ['故障处理', '/user_guide/troubleshooting/_menu_troubleshooting.html'],
    ],
  },
  {
    name: 'API 参考',
    icon: 'M7 6 1.5 12 7 18M17 6l5.5 6-5.5 6M14 3l-4 18',
    pages: [
      ['原生 API 支持清单', '/api/native_api/_menu_pt_native_apis.html'],
      ['自定义 API', '/api/custom_APIs/overview.html'],
      ['环境变量', '/api/environment_variable/_menu_environment_variable.html'],
      ['确定性计算', '/api/native_api/deterministic_computing_apis.html'],
      ['DTensor 支持清单', '/api/native_api/dtensor_supported_apis.html'],
    ],
  },
  {
    name: '开发指南',
    icon: 'M5 4h14v16H5zM9 8h6v8H9zM9 1v3m6-3v3M9 20v3m6-3v3M2 9h3m-3 6h3M19 9h3m-3 6h3',
    pages: [
      ['内存管理', '/developer_notes/memory_management/_menu_memory_management.html'],
      ['分布式训练', '/developer_notes/distributed/_menu_distributed.html'],
      ['算子下发', '/developer_notes/operator_dispatch/_menu_operator_dispatch.html'],
      ['故障诊断', '/developer_notes/fault_diagnosis/_menu_fault_diagnosis.html'],
      ['NPUGraph', '/developer_notes/npugraph.html'],
      ['自定义算子适配开发', '/developer_notes/custom_operator_adaptation/_menu_custom_operator_adaptation.html'],
      ['性能调优', '/developer_notes/ascend_pytorch_profiler_user_guide.html'],
    ],
  },
]

const snippet = ref(null)
const feedback = ref('')
let timer
async function copyCode() {
  try {
    await navigator.clipboard.writeText(snippet.value.textContent)
    feedback.value = '已复制'
  } catch {
    feedback.value = '请手动复制'
  }
  clearTimeout(timer)
  timer = setTimeout(() => { feedback.value = '' }, 2200)
}
onUnmounted(() => clearTimeout(timer))
</script>

<template>
  <main class="reader">
    <header class="hero">
      <div>
        <div class="version">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="6" cy="5" r="2.5" /><circle cx="6" cy="19" r="2.5" />
            <circle cx="18" cy="5" r="2.5" /><path d="M6 8v8m12-8c0 7-12 2-12 8" />
          </svg>
          master 开发版
        </div>
        <h1>Torch<span>NPU</span></h1>
        <p class="subtitle">在昇腾 NPU 上使用 PyTorch</p>
        <p class="summary">将 PyTorch 模型迁移到昇腾设备，运行训练与推理，查阅算子支持情况和性能调优方法。</p>
        <div class="actions">
          <a class="install" :href="withBase('/installation_guide/quick_install.html')">
            快速安装
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6" /></svg>
          </a>
          <a :href="withBase('/user_guide/quick_start.html')">快速入门</a>
        </div>
      </div>

      <section class="example" aria-label="PyTorch 在 NPU 上的示例">
        <div class="toolbar">
          <span class="terminal"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 6 6 6-6 6m9 0h7" /></svg>PyTorch 在 NPU 上的示例</span>
          <button type="button" title="复制代码" aria-label="复制示例代码" @click="copyCode">
            <span aria-live="polite">{{ feedback }}</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="8" y="8" width="12" height="13" rx="2" /><path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2" />
            </svg>
          </button>
        </div>
        <pre><code ref="snippet"><b>import</b> torch

x = torch.<i>tensor</i>([<em>1.0</em>, <em>2.0</em>, <em>3.0</em>])
y = x.<i>to</i>(<span class="string">"npu"</span>).<i>square</i>()
<i>print</i>(y.<i>cpu</i>().<i>tolist</i>())</code></pre>
        <div class="result">输出 <code>[1.0, 4.0, 9.0]</code></div>
      </section>
    </header>

    <aside>
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 11v5m0-9v.5" /></svg>
      <p>快速安装提供预览版软件包。使用 master 最新代码请按<a :href="withBase('/installation_guide/building_from_source.html')">源码编译</a>指南安装。生产环境请查阅<a href="https://www.hiascend.com/document/detail/zh/Pytorch/latest/index/index.html">正式版文档 ↗</a>。</p>
    </aside>

    <div class="directory">
      <section v-for="section in groups" :key="section.name">
        <h2><svg viewBox="0 0 24 24" aria-hidden="true"><path :d="section.icon" /></svg>{{ section.name }}</h2>
        <ul>
          <li v-for="[label, path] in section.pages" :key="path">
            <a :href="withBase(path)">{{ label }}</a>
          </li>
        </ul>
      </section>
    </div>

    <div class="reference">
      <h2>参考</h2>
      <a :href="withBase('/reference/security_statement.html')">安全声明</a>
      <a href="https://www.hiascend.com/document/detail/zh/Glossary/productform/hardwaredesc_0001.html">昇腾产品形态 ↗</a>
      <a href="https://www.hiascend.com/document/detail/zh/Glossary/gls/gls_0001.html">术语 ↗</a>
      <a href="https://www.hiascend.com/document/detail/zh/Pytorch/master/index/index.html">昇腾社区使用导读 ↗</a>
    </div>
  </main>
</template>

<style scoped>
.reader {
  --accent: var(--vp-c-brand-1);
  max-width: 1216px;
  margin: 0 auto;
  padding: 0 40px 48px;
  line-height: 1.6;
}
.hero, .directory { display: grid; gap: 3vw; }
.hero {
  grid-template-columns: 1.08fr 1fr;
  align-items: center;
  padding: clamp(48px, 5vw, 82px) 0 clamp(36px, 4vw, 62px);
}
svg {
  width: 19px;
  height: 19px;
  flex-shrink: 0;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.version, .actions, .actions a, .toolbar, .terminal, button, .result, h2, .reference {
  display: flex;
  align-items: center;
  gap: 10px;
}
.version { color: var(--accent); font-size: 14px; font-weight: 600; gap: 6px; }
.version svg { width: 16px; }
h1 { margin: 10px 0; font-weight: 760; font-size: clamp(56px, 6vw, 82px); line-height: 1.08; letter-spacing: -.056em; }
h1 span, h2 svg, aside svg, aside a, .directory a:hover, .reference a:hover { color: var(--accent); }
.subtitle { font-size: clamp(22px, 2.25vw, 31px); font-weight: 600; letter-spacing: -.02em; }
.summary { max-width: 29em; margin: 12px 0 24px; color: var(--vp-c-text-2); font-size: 16px; line-height: 1.8; }
.actions a { min-height: 44px; padding: 0 22px; font-size: 15px; font-weight: 600; border: 1px solid var(--vp-c-divider); border-radius: 8px; }
.actions a:hover { background: var(--vp-c-bg-soft); }
.actions .install { background: var(--vp-c-brand-3); color: white; border-color: transparent; }
.actions .install:hover { background: var(--vp-button-brand-hover-bg); }
.example {
  width: 100%;
  min-width: 0;
  max-width: 482px;
  justify-self: end;
  background: #1c2029;
  color: #f2f4f8;
  border: 1px solid #373a43;
  border-radius: 16px;
  box-shadow: 0 18px 46px -24px rgb(25 28 40 / 46%);
  overflow: hidden;
}
.toolbar, .result { padding: 0 24px; min-height: 52px; background: #242832; font-size: 14px; }
.toolbar { justify-content: space-between; border-bottom: 1px solid #373a43; }
.terminal svg { color: var(--terminal-accent); }
button { min-height: 42px; padding: 0 5px; color: #bac1ce; }
button:hover { color: #fff; }
.example pre { overflow-x: auto; padding: 22px 24px; }
.example code { color: #f2f4f8; font: 15px/1.8 var(--vp-font-family-mono); }
b { color: #b9a7ff; font-weight: inherit; }
i { color: #abc8ff; font-style: normal; }
em { color: #ffce85; font-style: normal; }
.string { color: #95e3c9; }
.result { color: #bac1ce; min-height: 48px; border-top: 1px solid #373a43; gap: 18px; }
aside { display: flex; gap: 10px; padding: 15px 18px; line-height: 1.8; border-radius: 8px; background: var(--vp-c-bg-soft); font-size: 14px; }
aside svg { margin-top: 3px; }
aside a { margin-inline: .25em; font-weight: 600; }
aside a:hover, .reference a:hover { text-decoration: underline; }
.directory { grid-template-columns: 1fr 1.25fr 1fr 1fr; padding: 42px 0 32px; }
h2 { margin: 0 0 12px; font-size: 19px; font-weight: 650; }
h2 svg { width: 22px; height: 22px; }
li a { display: block; font-size: 15px; padding: 6px 0; color: var(--vp-c-text-2); }
.reference { border-top: 1px solid var(--vp-c-divider); padding-top: 24px; gap: 20px; flex-wrap: wrap; font-size: 14px; color: var(--vp-c-text-2); }
.reference h2 { margin: 0; color: var(--vp-c-text-1); font-size: 16px; }
@media (max-width: 940px) {
  .reader { padding-inline: 24px; }
  .directory { grid-template-columns: 1fr 1fr; gap: 28px; }
  .example code { font-size: 14px; }
  .toolbar, .result, .example pre { padding-inline: 18px; }
}
@media (max-width: 740px) {
  .hero { grid-template-columns: minmax(0, 1fr); gap: 28px; padding: 36px 0 24px; }
  .summary { max-width: 100%; }
  .example { max-width: none; }
  .directory { padding-top: 32px; }
  .reference { gap: 14px; }
}
@media (max-width: 520px) {
  .directory { grid-template-columns: 1fr; gap: 20px; }
  .directory section + section { border-top: 1px solid var(--vp-c-divider); padding-top: 20px; }
  .actions a { padding-inline: 16px; }
  .example code { font-size: 13px; }
}
</style>
