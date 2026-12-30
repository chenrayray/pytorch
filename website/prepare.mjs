import { execFileSync } from 'node:child_process'
import { copyFileSync, cpSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

process.chdir(fileURLToPath(new URL('.', import.meta.url)))
const output = 'generated'
const repo = '../docs/zh'
const plugin = '../third_party/op-plugin'
const api = plugin + '/docs/zh/custom_APIs'
if (!existsSync(api + '/overview.md')) {
  throw new Error('Run git submodule update --init --depth 1 -- third_party/op-plugin at the repository root.')
}
const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim()
const rev = git('rev-parse', 'HEAD')
const pluginRev = git('-C', plugin, 'rev-parse', 'HEAD')
const load = file => readFileSync(file, 'utf8').replace(/\r\n/g, '\n')
const files = new Map()
const clean = file => file.replaceAll('\\', '/')

function collect(root, prefix = '') {
  for (const item of readdirSync(root, { recursive: true })) {
    const name = clean(item)
    if (!name.endsWith('.md') || name.startsWith('installation_guide/tmp/') || name.endsWith('_writing_guide.md')) continue
    files.set(prefix + name, root + '/' + name)
  }
}
collect(repo)
collect(api, 'api/custom_APIs/')

// The op-plugin menu also defines the children of heading-only namespace pages.
const children = new Map()
const stack = []
for (const line of load(api + '/menu_Pytorch_API.md').split('\n')) {
  const match = /^(\s*)- \[(.+)\]\((.+\.md)\)\s*$/.exec(line)
  if (!match) continue
  const [, indent, label, href] = match
  const key = path.posix.normalize(href)
  while (stack.length && stack.at(-1).depth >= indent.length) stack.pop()
  if (stack.length) {
    const parent = stack.at(-1).key
    const url = path.posix.relative(path.posix.dirname(parent), key)
    if (!children.has(parent)) children.set(parent, [])
    children.get(parent).push('- [' + label + '](' + url + ')')
  }
  stack.push({ depth: indent.length, key })
}

function normalize(text, name) {
  text = text.replace(/^(\s*\x60{3})(output|ColdFusion|gdb|log)\s*$/gm, '$1text')
  const custom = name.startsWith('api/custom_APIs/')
  if (name.endsWith('/c_extensions_operator_adaptation.md') && /^# [^\n]+$/.test(text.trim())) {
    const menu = load(path.join(repo, path.dirname(name), '_menu_custom_operator_adaptation.md'))
    const examples = menu.split('\n').filter(line => line.includes('op-plugin/blob/master/examples/'))
    text += '\n' + examples.map(line => line.trim()).join('\n') + '\n'
  }
  if (custom && /^# [^\n]+$/.test(text.trim())) {
    const links = children.get(name.slice('api/custom_APIs/'.length))
    if (links) text += '\n\n' + links.join('\n') + '\n'
  }
  if (name === 'installation_guide/quick_install.md') {
    text = text.replace(/^\|.*class: installation_torch_npu.*\n(?:\|[^\n]*\n)+/m, '\n<InstallSelector />\n\n')
    if (!text.includes('<InstallSelector />')) throw new Error('Missing installation selector')
  }

  // Never rewrite code examples. Preserve all device variants, including their constraints.
  const chunks = text.split(/(^[ \t]*\x60{3}[^\n]*\n[\s\S]*?^[ \t]*\x60{3}[ \t]*$)/gm)
  return chunks.map((part, i) => {
    if (i % 2) return part
    return part
      .replace(/^[ \t]*<!--\s*(?:npu=|end id).*?-->[ \t]*\n/gm, '')
      .replace(/<\/?term>/gi, '')
      .replace(/<a npu_parse_enabled="true"><\/a>/g, '')
      .replace(/<a name="([^"]+)"><\/a>/gi, '<a id="$1"></a>')
      .replace(/<div style="border:1px solid #d1d5da;[^"]*">/g, '<div class="module-toc">')
      .replace(/<div style="margin-left: 2em">/g, '<div class="api-info">')
      .replace(/<div style="display:none;">\s*## &#8203;[^\n]+\s*<\/div>/g, '')
      .replace(/(<a\b[^>]*\bhref=")(?!https?:)([^"]+)\.md([#"])/g, '$1$2.html$3')
      .replace(/(\]\()((?:\.\.\/)+(?:(?:torch_npu|op_plugin)\/|COMPATIBILITY\.|SECURITYNOTE\.)[^)]+)(\))/g, (_, start, file, end) => {
        const url = custom ? 'op-plugin/blob/' + pluginRev : 'pytorch/blob/' + rev
        const owner = custom ? 'Ascend' : 'chenrayray'
        return start + 'https://gitcode.com/' + owner + '/' + url + '/' + file.replace(/^(\.\.\/)+/, '') + end
      })
  }).join('')
}

mkdirSync(output, { recursive: true })
for (const [name, file] of files) {
  const target = output + '/' + name
  mkdirSync(path.dirname(target), { recursive: true })
  writeFileSync(target, normalize(load(file), name))
}
cpSync(repo + '/figures', output + '/figures', { recursive: true })
cpSync(plugin + '/docs/zh/figures', output + '/api/figures', { recursive: true })
cpSync('public', output + '/public', { recursive: true })
copyFileSync('index.md', output + '/index.md')
copyFileSync('../docs/LICENSE', output + '/public/docs-license.txt')
copyFileSync(plugin + '/LICENSE', output + '/public/op-plugin-license.txt')
writeFileSync(output + '/about.md', load('about.md').replaceAll('PYTORCH_SHA', rev).replaceAll('PLUGIN_SHA', pluginRev))
console.log('Prepared ' + files.size + ' Chinese documentation pages.')
