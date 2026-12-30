import DefaultTheme from 'vitepress/theme'
import { h } from 'vue'
import { useData, withBase } from 'vitepress'
import DocsHome from './Home.vue'
import InstallSelector from './Install.vue'
import 'katex/dist/katex.min.css'
import './style.css'

export default {
  extends: DefaultTheme,
  Layout() {
    const path = useData().page.value.relativePath
    const version = /native_api\/pytorch_([\d-]+)\//.exec(path)
    const custom = path.startsWith('api/custom_APIs/')
    return h(DefaultTheme.Layout, null, {
      'doc-before': () => h('div', { class: 'doc-edition' }, version
        ? '原生 API  /  PyTorch ' + version[1].replaceAll('-', '.')
        : 'TorchNPU  /  master 开发版'),
      'doc-after': () => h('p', { class: 'doc-source' }, [
        custom ? '来源 · Ascend/op-plugin' : '来源 · Ascend/pytorch · CC BY 4.0',
        '  ·  ', h('a', { href: withBase('/about.html') }, '版本、排版改编与许可')
      ])
    })
  },
  enhanceApp({ app }) {
    app.component('DocsHome', DocsHome)
    app.component('InstallSelector', InstallSelector)
  }
}
