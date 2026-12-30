import { defineConfig } from 'vitepress'
import { slug } from 'github-slugger'
import { sidebar, nav } from './sidebar.mjs'
import katex from 'katex'

// Treat placeholders as text, not as Vue components. Keep actual HTML markup.
function adaptMarkdown(md) {
  const render = md.render.bind(md)
  md.render = (src, env) => render(src, env).replaceAll('{{', '&#123;&#123;')
  const html = md.renderer.rules.html_inline
  md.renderer.rules.html_inline = (tokens, i, ...args) => {
    const s = tokens[i].content
    if (/^<\/?[A-Z_][\w-]*>|^<(conda_name|u?int64_t|bool|double|typename)>/.test(s)) {
      return md.utils.escapeHtml(s)
    }
    return html(tokens, i, ...args)
  }
  md.core.ruler.after('inline', 'torch-math', ({ tokens }) => {
    for (const token of tokens) {
      if (token.type !== 'inline' || !/\$\$[\s\S]+?\$\$/.test(token.content)) continue
      token.children = token.content.split(/\$\$([\s\S]+?)\$\$/g).flatMap((s, i) => {
        if (!(i % 2)) return md.parseInline(s, {})[0].children
        const t = new token.constructor('html_inline', '', 0)
        t.content = katex.renderToString(s, { displayMode: true, throwOnError: false, output: 'html', strict: false })
        return [t]
      })
    }
  })
}

// Keep native API lookups versioned and avoid indexing boilerplate per operator.
function searchContent(source, env, md) {
  const version = /native_api\/pytorch_(\d+-\d+-\d+)\//.exec(env.relativePath)
  if (!version) return md.render(source, env)
  const outline = source.split('\n').filter(line => /^#{1,4} /.test(line)).join('\n\n')
  return md.render(outline, env).replace(/(<h1 [^>]*>)/, '$1PyTorch ' + version[1].replaceAll('-', '.') + ' · ')
}

export default defineConfig({
  title: 'TorchNPU',
  lang: 'zh-CN',
  base: '/pytorch/',
  description: 'TorchNPU 开发版文档，涵盖昇腾 NPU 上的 PyTorch 安装、模型训练、API、环境变量与性能调优。',
  srcDir: 'generated',
  metaChunk: true,
  buildConcurrency: 6,
  head: [['link', { rel: 'icon', href: '/pytorch/logo.svg' }]],
  markdown: { anchor: { slugify: slug }, config: adaptMarkdown },
  themeConfig: {
    logo: '/logo.svg',
    nav, sidebar,
    socialLinks: [{ icon: 'github', link: 'https://github.com/chenrayray/pytorch' }],
    outline: { label: '本页目录', level: 2 },
    sidebarMenuLabel: '目录',
    returnToTopLabel: '返回顶部',
    darkModeSwitchLabel: '外观',
    docFooter: { prev: '上一篇', next: '下一篇' },
    footer: { message: 'TorchNPU 社区文档镜像 · <a href="/pytorch/about.html">来源与许可</a>' },
    search: {
      provider: 'local',
      options: {
        _render: searchContent,
        translations: {
          button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
          modal: {
            noResultsText: '未找到结果', resetButtonTitle: '清空搜索', displayDetails: '显示详情',
            footer: { selectText: '确认', navigateText: '切换', closeText: '关闭' }
          }
        }
      }
    }
  }
})
