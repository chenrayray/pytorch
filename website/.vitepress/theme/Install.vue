<script setup>
import { computed, ref } from 'vue'
import { data } from './install.data.js'

const { fields, rows } = data
const selected = ref(rows[0])
const commandBox = ref(null)
const status = ref('')

// Each select depends only on earlier choices, so every source row is reachable.
const options = computed(() => {
  let candidates = rows
  return fields.map((_, i) => {
    const values = [...new Set(candidates.map(row => row.values[i]))]
    candidates = candidates.filter(row => row.values[i] === selected.value.values[i])
    return values
  })
})

function choose(index, value) {
  const previous = selected.value.values
  let candidates = rows.filter(row => row.values[index] === value &&
    row.values.slice(0, index).every((v, i) => v === previous[i]))
  for (let i = index + 1; i < fields.length; i++) {
    const matching = candidates.filter(row => row.values[i] === previous[i])
    if (matching.length) candidates = matching
  }
  selected.value = candidates[0]
  status.value = ''
}

async function copyCommand() {
  const command = selected.value.command
  try {
    await navigator.clipboard.writeText(command)
    if (command === selected.value.command) status.value = '已复制'
  } catch {
    window.getSelection()?.selectAllChildren(commandBox.value)
    status.value = '请手动复制下方命令'
  }
}
</script>

<template>
  <section class="installer" aria-label="选择安装环境">
    <div class="fields">
      <div v-for="(field, i) in fields" :key="field">
        <span>{{ field }}</span>
        <select v-if="options[i].length > 1" :value="selected.values[i]" :aria-label="field"
                @change="choose(i, $event.target.value)">
          <option v-for="value in options[i]" :key="value" :value="value">{{ value }}</option>
        </select>
        <strong v-else>{{ selected.values[i] }}</strong>
      </div>
    </div>
    <div class="terminal">
      <div class="toolbar">
        <span>安装命令</span>
        <span role="status">{{ status }}</span>
        <button type="button" aria-label="复制安装命令" @click="copyCommand">
          <svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" fill="none"
               stroke="currentColor" stroke-width="1.4">
            <rect x="5" y="5" width="9" height="9" rx="1.5" />
            <path d="M3 11H2a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v1" />
          </svg>
          复制
        </button>
      </div>
      <pre ref="commandBox" tabindex="0" aria-label="安装命令" aria-live="polite">{{ selected.command }}</pre>
    </div>
  </section>
</template>

<style scoped>
.installer {
  margin: 22px 0;
  border-radius: 12px;
  border: 1px solid var(--vp-c-divider);
  overflow: hidden;
}
.fields {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 148px), 1fr));
  gap: 16px;
  padding: 20px;
}
.fields span {
  display: block;
  margin-bottom: 4px;
  font-size: 13px;
  color: var(--vp-c-text-2);
}
.fields strong, .fields select {
  display: block;
  width: 100%;
  padding: 6px 10px;
  border: 1px solid transparent;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 600;
  line-height: 24px;
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg-soft);
}
.fields select {
  cursor: pointer;
  appearance: auto;
  height: 38px;
  background-color: var(--vp-c-bg);
  border-color: var(--vp-c-divider);
}
.fields select:hover { border-color: var(--vp-c-brand-1); }
.installer :focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 2px; }
.terminal { background: #20232c; color: #f4f5fa; }
.toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border-bottom: 1px solid #414652;
  font-size: 13px;
}
.toolbar [role=status] { margin-left: auto; color: #bcead7; }
.toolbar button {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 10px;
  border-radius: 6px;
  background: #3a3f4c;
  color: #fff;
}
.toolbar button:hover { background: var(--vp-c-brand-3); }
.terminal pre {
  margin: 0;
  padding: 16px 18px;
  color: inherit;
  font: 13px/1.75 var(--vp-font-family-mono);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.terminal :focus-visible { outline-color: var(--terminal-accent); outline-offset: -2px; }
@media (max-width: 560px) {
  .fields { padding: 14px; gap: 12px; }
  .terminal pre { padding: 14px; }
}
</style>
