import { existsSync, readFileSync } from 'node:fs'
import { posix } from 'node:path'
import { fileURLToPath } from 'node:url'

const custom = 'api/custom_APIs/'
const source = new URL('../../docs/zh/', import.meta.url)
const plugin = new URL('../../third_party/op-plugin/docs/zh/custom_APIs/', import.meta.url)

function file(path) {
  const url = path.startsWith(custom)
    ? new URL(path.slice(custom.length), plugin)
    : new URL(path, source)
  return fileURLToPath(url)
}

function page(text, path) {
  if (!existsSync(file(path))) throw new Error('Missing sidebar source: ' + path)
  return { text, link: '/' + path.replace(/\.md$/, '.html') }
}

// Upstream menus already contain the nested entries, in publication order.
function menu(title, path) {
  const root = page(title, path)
  const stack = [{ indent: -1, node: root }]
  for (const line of readFileSync(file(path), 'utf8').split(/\r?\n/)) {
    const match = line.match(/^( *)- (?:\*\*)?\[(.+?)\]\((.+?\.md)\)/)
    if (!match) continue
    const [, spaces, label, href] = match
    if (/^https?:/.test(href)) continue
    const text = label.replace(/<[^>]*>/g, '').replaceAll('\\_', '_')
    const node = page(text, posix.join(posix.dirname(path), href))
    while (stack.at(-1).indent >= spaces.length) stack.pop()
    const parent = stack.at(-1).node
    parent.items ??= []
    parent.items.push(node)
    parent.collapsed = parent !== root
    stack.push({ indent: spaces.length, node })
  }
  return root
}

const about = { text: '关于本站', link: '/about.html' }
const security = page('安全声明', 'reference/security_statement.md')
const overview = page('TorchNPU 概述', 'user_guide/product_overview.md')
const install = page('快速安装', 'installation_guide/quick_install.md')
const quick = page('快速入门', 'user_guide/quick_start.md')
const libraries = page('配套软件库', 'user_guide/libraries.md')
const software = menu('软件安装', 'installation_guide/_menu_installation_guide.md')
const references = 'installation_guide/references/'
software.items.unshift(page('Docker 安装', references + 'installing_with_docker.md'))
software.items = software.items.map(item => item.link.endsWith('/_menu_references.html')
  ? { ...menu('安装参考', references + '_menu_references.md'), collapsed: true }
  : item)

const compile = menu('torch.compile', 'user_guide/torch_compile/_menu_torch_compile.md')
const exportGuide = menu('torch.export', 'user_guide/torch_export/_menu_torch_export.md')
const issues = menu('故障处理', 'user_guide/troubleshooting/_menu_troubleshooting.md')
const guides = [
  { text: '开始使用', items: [overview, install, quick, libraries] },
  software,
  { text: '图模式', items: [compile, exportGuide] },
  { ...issues, collapsed: true }
]

const dev = 'developer_notes/'
const distributed = menu('分布式训练', dev + 'distributed/_menu_distributed.md')
const memory = menu('内存管理', dev + 'memory_management/_menu_memory_management.md')
const dispatch = menu('算子下发', dev + 'operator_dispatch/_menu_operator_dispatch.md')
const operators = menu('自定义算子适配', dev + 'custom_operator_adaptation/_menu_custom_operator_adaptation.md')
const diagnosis = menu('故障诊断', dev + 'fault_diagnosis/_menu_fault_diagnosis.md')
const profiler = page('性能分析工具', dev + 'ascend_pytorch_profiler_user_guide.md')
const community = 'https://www.hiascend.com/document/detail/zh/'
const modelZoo = community + 'ModelZoo/traditional_model_train/PyTorch/docs/zh/'
const related = [
  { text: 'TorchAir', link: community + 'Pytorch/master/devguide/TorchAir/docs/zh/overview.md' },
  { text: '模型迁移调试', link: modelZoo + 'migration_process.md' },
  { text: '模型性能调优', link: modelZoo + 'performance_tuning/performance_overview.md' }
]
const development = [
  { text: '开发者指南', items: [page('NPUGraph', dev + 'npugraph.md'), profiler] },
  ...[distributed, memory, dispatch, operators, diagnosis].map(section => ({ ...section, collapsed: true })),
  { text: '昇腾社区', items: related }
]

const native = menu('原生 API 支持清单', 'api/native_api/_menu_pt_native_apis.md')
const extensions = menu('自定义 API 参考', custom + 'menu_Pytorch_API.md')
const environment = menu('环境变量', 'api/environment_variable/_menu_environment_variable.md')

// Some version menus omit this module even though its reference page exists.
for (const version of native.items.filter(item => item.link.includes('/pytorch_'))) {
  const tracker = posix.dirname(version.link).slice(1) + '/torch-utils-module_tracker.md'
  if (existsSync(file(tracker)) && !version.items.some(i => i.link.endsWith('/torch-utils-module_tracker.html'))) {
    version.items.push(page('torch.utils.module_tracker', tracker))
  }
}
native.items.push(page('Private APIs', 'api/native_api/private_apis.md'))

function entry({ text, link }) {
  return { text, link }
}

// Keep version and namespace switchers, but render only the current directory's tree.
function scoped(root) {
  const prefix = posix.dirname(root.link) + '/'
  const directories = new Set()
  function select(item, active) {
    if (!item.items) return item
    const directory = posix.dirname(item.link) + '/'
    if (directory !== prefix) {
      directories.add(directory)
      return directory === active ? { ...item, collapsed: false } : entry(item)
    }
    return { ...item, collapsed: false, items: item.items.map(child => select(child, active)) }
  }
  const sections = { [prefix]: [select(root, prefix)] }
  for (const dir of directories) sections[dir] = [select(root, dir)]
  return sections
}

export const sidebar = {
  '/installation_guide/': guides,
  '/user_guide/': guides,
  '/developer_notes/': development,
  ...scoped(native),
  ...scoped(extensions),
  ...scoped(environment),
  '/reference/': [{ text: '参考资料', items: [security, about] }]
}

export const nav = [
  {
    text: '指南', activeMatch: '^/(installation_guide|user_guide)/',
    items: [overview, install, quick, libraries, compile, exportGuide, issues].map(entry)
  },
  {
    text: 'API', activeMatch: '^/api/(native_api|custom_APIs)/',
    items: [native, extensions].map(entry)
  },
  {
    text: '开发', activeMatch: '^/developer_notes/',
    items: [distributed, memory, dispatch, operators, profiler, diagnosis, ...related].map(entry)
  },
  {
    text: '参考', activeMatch: '^/(api/environment_variable/|reference/|about)',
    items: [entry(environment), security, about]
  },
  { text: '昇腾社区', link: 'https://www.hiascend.com/developer/software/ai-frameworks/pytorch/document' }
]
