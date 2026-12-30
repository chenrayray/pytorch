import { readFileSync } from 'node:fs'

export default {
  watch: ['../../../docs/zh/installation_guide/quick_install.md'],
  load([file]) {
    const lines = readFileSync(file, 'utf8').split(/\r?\n/)
    const header = lines.find(line => line.includes('class: installation_torch_npu'))
    if (!header) throw new Error('Missing TorchNPU installation matrix')

    const fields = header.replace(/<!--.*?-->/g, '').split('|').slice(1, -2).map(s => s.trim())
    const seen = new Set()
    const rows = []
    for (const line of lines) {
      if (!line.includes('<copy>')) continue
      const match = line.match(/^\s*\|(.+?)\|\s*<copy>(.*?)<\/copy>\s*\|\s*$/)
      if (!match) throw new Error('Unexpected installation command format')
      const values = match[1].split('|').map(s => s.trim())
      const key = values.join('|')
      const command = match[2].replace(/<br\s*\/?>/gi, '\n').trim()
      if (seen.has(key) || !command || values.length !== fields.length || values.includes('')) {
        throw new Error('Invalid or duplicate installation row: ' + key)
      }
      seen.add(key)
      rows.push({ values, command })
    }
    if (!rows.length) throw new Error('No installation commands found')
    return { fields, rows }
  }
}
