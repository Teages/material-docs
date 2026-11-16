<script setup lang="ts">
import type { TokenContextGroup, TokenData, TokenTableData, TokenValue } from '../../../../scripts/crawl/tokens.ts'
import { computed, onMounted, reactive, ref, useId } from 'vue'

const props = defineProps<{ tableId: string }>()

const loaders = import.meta.glob<TokenTableData>('../../../skills/material-design/tokens/tables/*.json', { import: 'default' })

const status = ref<'idle' | 'loading' | 'ready' | 'missing' | 'error'>('idle')
const data = ref<TokenTableData | null>(null)
const setIndex = ref(0)
const query = ref('')
const selection = reactive<Record<string, string>>({})
const uid = useId()

onMounted(async () => {
  const loader = loaders[`../../../skills/material-design/tokens/tables/${props.tableId}.json`]
  if (!loader) {
    status.value = 'missing'
    return
  }
  status.value = 'loading'
  try {
    const loaded = await loader()
    for (const group of loaded.contextGroups) {
      selection[group.name] = group.selected
    }
    data.value = loaded
    status.value = 'ready'
  }
  catch {
    status.value = 'error'
  }
})

const switchable = computed(() => data.value?.contextGroups.filter(group => group.options.length > 1) ?? [])
const fixed = computed(() => data.value?.contextGroups.filter(group => group.options.length <= 1 && group.offered) ?? [])

const contextIndex = computed(() => {
  const table = data.value
  if (!table) {
    return 0
  }
  const key = switchable.value.map(group => `${group.name}=${selection[group.name]}`).join(',')
  const index = table.contexts.findIndex(context => context.key === key)
  return index === -1 ? 0 : index
})

const isDefaultContext = computed(() => contextIndex.value === 0)

const visibleSets = computed(() => {
  const table = data.value
  if (!table) {
    return []
  }
  const sets = setIndex.value === -1 ? table.sets : table.sets.slice(setIndex.value, setIndex.value + 1)
  const needle = query.value.trim().toLowerCase()
  return sets.map(set => ({
    ...set,
    groups: set.groups
      .map(group => ({
        ...group,
        tokens: needle ? group.tokens.filter(token => matches(token, needle)) : group.tokens,
      }))
      .filter(group => group.tokens.length > 0),
  }))
})

const visibleCount = computed(() => visibleSets.value.reduce((sum, set) => sum + set.groups.reduce((total, group) => total + group.tokens.length, 0), 0))
const currentSet = computed(() => setIndex.value >= 0 ? data.value?.sets[setIndex.value] : undefined)

function matches(token: TokenData, needle: string): boolean {
  const value = current(token)
  return token.name.toLowerCase().includes(needle)
    || token.label.toLowerCase().includes(needle)
    || value.text.toLowerCase().includes(needle)
    || value.refs.some(item => item.toLowerCase().includes(needle))
}

function current(token: TokenData): TokenValue {
  return token.values[token.byContext[contextIndex.value] ?? 0] ?? token.values[0]!
}

function variesByContext(token: TokenData): boolean {
  return token.values.length > 1
}

function contextsByValue(token: TokenData): { value: TokenValue, contexts: string[], active: boolean }[] {
  const table = data.value
  if (!table) {
    return []
  }
  const grouped = new Map<number, string[]>()
  token.byContext.forEach((valueIndex, index) => {
    const list = grouped.get(valueIndex) ?? []
    list.push(table.contexts[index]?.label ?? 'Default')
    grouped.set(valueIndex, list)
  })
  const activeIndex = token.byContext[contextIndex.value]
  return [...grouped.entries()].map(([valueIndex, contexts]) => ({
    value: token.values[valueIndex]!,
    contexts,
    active: valueIndex === activeIndex,
  }))
}

function optionLabel(group: TokenContextGroup, name: string): string {
  return group.options.find(option => option.name === name)?.label ?? name
}

function typeLabel(type: string): string {
  const words = type.toLowerCase().split('_')
  return words.map((word, index) => index === 0 ? word.charAt(0).toUpperCase() + word.slice(1) : word).join(' ')
}

function fieldLabel(field: string): string {
  return field.replace(/^variation_axis\./, 'axis ').replaceAll('_', ' ')
}

function leading(token: TokenData, value: TokenValue): { kind: string, style?: Record<string, string>, text?: string } {
  if (!value.resolved) {
    return { kind: 'unresolved', text: '?' }
  }
  const preview = value.preview
  if (preview?.kind === 'color' && preview.color) {
    return { kind: 'color', style: { '--tt-swatch': preview.color } }
  }
  if (preview?.kind === 'type') {
    return {
      kind: 'type',
      text: 'Aa',
      style: {
        fontFamily: `'${preview.fontFamily ?? ''}', var(--vp-font-family-base)`,
        fontWeight: String(preview.fontWeight ?? 400),
        fontSize: `${Math.min(Math.max(preview.fontSize ?? 14, 10), 26)}px`,
      },
    }
  }
  if (preview?.kind === 'shape') {
    return { kind: 'shape', style: { borderRadius: preview.radius === '50%' ? '50%' : preview.radius ?? '0px' } }
  }
  const amount = Number.parseFloat(value.text)
  if (token.type === 'OPACITY' && Number.isFinite(amount)) {
    return { kind: 'opacity', style: { '--tt-opacity': String(amount) } }
  }
  if (token.type === 'ELEVATION' && Number.isFinite(amount)) {
    const blur = Math.min(amount, 12)
    return { kind: 'elevation', style: { boxShadow: amount > 0 ? `0 ${Math.ceil(blur / 2)}px ${blur * 1.5 + 1}px rgb(0 0 0 / 0.28)` : 'none' } }
  }
  return { kind: 'text', text: monogram(token.type) }
}

function monogram(type: string): string {
  const map: Record<string, string> = {
    LENGTH: 'dp',
    FONT_SIZE: 'Sz',
    LINE_HEIGHT: 'Lh',
    FONT_TRACKING: 'Tr',
    FONT_WEIGHT: 'Wt',
    FONT_NAMES: 'Ff',
    AXIS_VALUE: 'Ax',
    DURATION: 'ms',
    NUMERIC: '#',
    TEXT_TRANSFORM: 'Tt',
  }
  return map[type] ?? type.slice(0, 2)
}
</script>

<template>
  <section class="tt" :aria-labelledby="`${uid}-title`">
    <header class="tt-header">
      <div class="tt-heading">
        <p class="tt-eyebrow">
          Design tokens
        </p>
        <p :id="`${uid}-title`" class="tt-title">
          {{ data ? `${data.title} tokens` : 'Token table' }}
        </p>
        <p v-if="data" class="tt-meta">
          {{ data.stats.tokens }} tokens · {{ data.sets.length }} token {{ data.sets.length === 1 ? 'set' : 'sets' }}
          <template v-if="data.stats.unresolved">
            · {{ data.stats.unresolved }} unresolved
          </template>
        </p>
      </div>
      <a v-if="data" class="tt-live" :href="data.source" target="_blank" rel="noreferrer">
        Live table<span class="tt-visually-hidden"> on m3.material.io (opens in a new tab)</span>
        <span aria-hidden="true">↗</span>
      </a>
    </header>

    <p v-if="status === 'missing' || status === 'error'" class="tt-status" role="status">
      Interactive data for this table is unavailable; the relationship table below is the complete mirrored data.
    </p>

    <template v-if="data && status === 'ready'">
      <div class="tt-toolbar">
        <label class="tt-field">
          <span class="tt-field-label">Token set</span>
          <select v-model.number="setIndex" class="tt-select">
            <option v-for="(set, index) in data.sets" :key="set.name" :value="index">
              {{ set.label }}
            </option>
            <option v-if="data.sets.length > 1" :value="-1">
              All token sets
            </option>
          </select>
        </label>
        <label class="tt-field tt-field-grow">
          <span class="tt-field-label">Filter</span>
          <input v-model="query" class="tt-input" type="search" placeholder="Token name, alias or value" autocomplete="off" spellcheck="false">
        </label>
      </div>

      <div v-if="switchable.length || fixed.length" class="tt-contexts">
        <fieldset v-for="group in switchable" :key="group.name" class="tt-segmented">
          <legend class="tt-field-label">
            {{ group.label }}
          </legend>
          <div class="tt-segments">
            <label v-for="option in group.options" :key="option.name" class="tt-segment">
              <input v-model="selection[group.name]" type="radio" :name="`${uid}-${group.name}`" :value="option.name">
              <span>{{ option.label }}</span>
            </label>
          </div>
        </fieldset>
        <p v-if="fixed.length" class="tt-fixed">
          <span class="tt-field-label">Fixed context</span>
          <span v-for="group in fixed" :key="group.name" class="tt-chip">
            {{ group.label }}: {{ optionLabel(group, group.selected) }}
          </span>
        </p>
      </div>

      <p v-if="currentSet?.description" class="tt-description">
        {{ currentSet.description }}
      </p>
      <p class="tt-visually-hidden" role="status" aria-live="polite">
        {{ visibleCount }} tokens shown for {{ data.contexts[contextIndex]?.label }}
      </p>

      <div class="tt-body">
        <p v-if="visibleCount === 0" class="tt-empty">
          No tokens match “{{ query }}”.
        </p>
        <section v-for="set in visibleSets" :key="set.name" class="tt-set">
          <p v-if="setIndex === -1" class="tt-set-title">
            {{ set.label }} <code>{{ set.name }}</code>
          </p>
          <div v-for="group in set.groups" :key="group.label" class="tt-group">
            <p class="tt-group-title">
              <span>{{ group.label }}</span>
              <span class="tt-count">{{ group.tokens.length }}</span>
            </p>
            <ul class="tt-rows">
              <li v-for="token in group.tokens" :key="token.name" class="tt-row">
                <details>
                  <summary class="tt-summary">
                    <span class="tt-leading" :class="`is-${leading(token, current(token)).kind}`" :style="leading(token, current(token)).style" aria-hidden="true">{{ leading(token, current(token)).text }}</span>
                    <span class="tt-main">
                      <span class="tt-line">
                        <span class="tt-label">{{ token.label }}</span>
                        <span v-if="token.deprecated" class="tt-badge is-warning">Deprecated</span>
                        <span class="tt-badge">{{ typeLabel(token.type) }}</span>
                      </span>
                      <code class="tt-name">{{ token.name }}</code>
                      <span v-if="current(token).refs.length" class="tt-chain">
                        <span class="tt-visually-hidden">References </span>
                        <template v-for="(item, index) in current(token).refs" :key="`${index}-${item}`">
                          <span class="tt-arrow" aria-hidden="true">{{ index === 0 ? '↳' : '→' }}</span>
                          <code class="tt-ref">{{ item }}</code>
                        </template>
                      </span>
                    </span>
                    <span class="tt-value" :class="{ 'is-unresolved': !current(token).resolved }">
                      <span class="tt-value-text">{{ current(token).text }}</span>
                      <span v-if="variesByContext(token)" class="tt-varies" :title="`${token.values.length} values across contexts`">
                        {{ isDefaultContext ? `${token.values.length} contexts` : 'context' }}
                      </span>
                    </span>
                  </summary>
                  <div class="tt-detail">
                    <p v-if="token.deprecated" class="tt-note is-warning">
                      {{ token.deprecated }}
                    </p>
                    <p v-if="token.description" class="tt-note">
                      {{ token.description }}
                    </p>
                    <p class="tt-field-label">
                      Values by context
                    </p>
                    <ul class="tt-matrix">
                      <li v-for="entry in contextsByValue(token)" :key="entry.value.text + entry.value.refs.join()" :class="{ 'is-active': entry.active }">
                        <span class="tt-matrix-value">
                          <span v-if="entry.value.preview?.color" class="tt-dot" :style="{ '--tt-swatch': entry.value.preview.color }" aria-hidden="true" />
                          <span :class="{ 'is-unresolved': !entry.value.resolved }">{{ entry.value.text }}</span>
                        </span>
                        <span class="tt-matrix-chain">
                          <code>{{ token.name }}</code>
                          <template v-for="(item, index) in entry.value.refs" :key="`${index}-${item}`">
                            <span aria-hidden="true">→</span><span class="tt-visually-hidden"> references </span>
                            <code>{{ item }}</code>
                          </template>
                        </span>
                        <span v-if="data.contexts.length > 1" class="tt-matrix-contexts">
                          {{ entry.contexts.length === data.contexts.length ? 'All contexts' : entry.contexts.join('; ') }}
                        </span>
                      </li>
                    </ul>
                    <template v-if="current(token).fields?.length">
                      <p class="tt-field-label">
                        Composite fields
                      </p>
                      <ul class="tt-fields">
                        <li v-for="field in current(token).fields" :key="field.field">
                          <span class="tt-field-name">{{ fieldLabel(field.field) }}</span>
                          <span class="tt-matrix-chain">
                            <template v-for="(item, index) in field.refs" :key="`${index}-${item}`">
                              <span v-if="index > 0" aria-hidden="true">→</span>
                              <code>{{ item }}</code>
                            </template>
                          </span>
                        </li>
                      </ul>
                    </template>
                  </div>
                </details>
              </li>
            </ul>
          </div>
        </section>
      </div>
    </template>

    <details class="tt-source" :open="status !== 'ready'">
      <summary>Machine-readable relationship table</summary>
      <div class="tt-source-body">
        <slot />
      </div>
    </details>
  </section>
</template>

<style scoped>
.tt {
  --tt-radius: 16px;
  --tt-gap: 12px;
  margin: 24px 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: var(--tt-radius);
  background: var(--vp-c-bg);
  overflow: hidden;
}

.tt p {
  margin: 0;
  line-height: 1.5;
}

.tt-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--tt-gap);
  padding: 20px 20px 12px;
  background: var(--vp-c-bg-soft);
}

.tt-eyebrow {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--vp-c-brand-1);
}

.tt-title {
  font-size: 20px;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.tt-meta {
  font-size: 13px;
  color: var(--vp-c-text-2);
}

.tt-live {
  flex: none;
  padding: 6px 14px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  font-size: 13px;
  font-weight: 500;
  color: var(--vp-c-brand-1);
  text-decoration: none;
  transition: background-color 0.2s;
}

.tt-live:hover {
  background: var(--vp-c-default-soft);
}

.tt-status {
  padding: 12px 20px;
  font-size: 14px;
  color: var(--vp-c-warning-1);
}

.tt-toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: var(--tt-gap);
  padding: 4px 20px 12px;
  background: var(--vp-c-bg-soft);
}

.tt-field {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.tt-field-grow {
  flex: 1 1 200px;
}

.tt-field-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--vp-c-text-2);
}

.tt-select,
.tt-input {
  height: 36px;
  padding: 0 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 14px;
  max-width: 100%;
}

.tt-select {
  appearance: auto;
  min-width: 14rem;
}

.tt-select:focus-visible,
.tt-input:focus-visible,
.tt-segment input:focus-visible + span,
.tt-summary:focus-visible,
.tt-live:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

.tt-contexts {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: var(--tt-gap) 20px;
  padding: 0 20px 16px;
  background: var(--vp-c-bg-soft);
  border-bottom: 1px solid var(--vp-c-divider);
}

.tt-segmented {
  margin: 0;
  padding: 0;
  border: 0;
  min-width: 0;
}

.tt-segmented legend {
  padding: 0;
  margin-bottom: 4px;
}

.tt-segments {
  display: inline-flex;
  flex-wrap: wrap;
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  overflow: hidden;
  background: var(--vp-c-bg);
}

.tt-segment {
  position: relative;
  cursor: pointer;
}

.tt-segment + .tt-segment {
  border-left: 1px solid var(--vp-c-divider);
}

.tt-segment input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.tt-segment span {
  display: block;
  padding: 6px 14px;
  font-size: 13px;
  font-weight: 500;
  color: var(--vp-c-text-2);
  transition: background-color 0.2s, color 0.2s;
}

.tt-segment:hover span {
  background: var(--vp-c-default-soft);
}

.tt-segment input:checked + span {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.tt-segment input:checked + span::before {
  content: '✓ ';
}

.tt-fixed {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.tt-chip {
  padding: 2px 10px;
  border-radius: 8px;
  background: var(--vp-c-default-soft);
  font-size: 12px;
  color: var(--vp-c-text-2);
}

.tt-description {
  padding: 12px 20px 0;
  font-size: 14px;
  color: var(--vp-c-text-2);
}

.tt-body {
  padding: 8px 12px 12px;
  max-height: min(70vh, 960px);
  overflow-y: auto;
}

.tt-empty {
  padding: 24px 8px;
  text-align: center;
  color: var(--vp-c-text-2);
}

.tt-set-title {
  margin: 12px 8px 4px !important;
  font-size: 16px;
  font-weight: 600;
}

.tt-group-title {
  position: sticky;
  top: 0;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 8px 6px;
  background: var(--vp-c-bg);
  font-size: 13px;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.tt-count {
  padding: 0 8px;
  border-radius: 999px;
  background: var(--vp-c-default-soft);
  font-size: 11px;
  font-weight: 500;
  color: var(--vp-c-text-2);
}

.tt-rows,
.tt-matrix,
.tt-fields {
  margin: 0;
  padding: 0;
  list-style: none;
}

.tt-row {
  margin: 0;
  border-radius: 12px;
}

.tt-row + .tt-row {
  margin-top: 2px;
}

.tt-row details[open] {
  background: var(--vp-c-bg-soft);
  border-radius: 12px;
}

.tt-summary {
  display: grid;
  grid-template-columns: 40px minmax(0, 1fr) auto;
  align-items: start;
  gap: 12px;
  padding: 10px 8px;
  border-radius: 12px;
  cursor: pointer;
  list-style: none;
}

.tt-summary::-webkit-details-marker {
  display: none;
}

.tt-summary:hover {
  background: var(--vp-c-default-soft);
}

.tt-leading {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  font-size: 13px;
  font-weight: 600;
  color: var(--vp-c-text-2);
  overflow: hidden;
}

.tt-leading.is-color,
.tt-dot {
  background:
    linear-gradient(var(--tt-swatch), var(--tt-swatch)),
    repeating-conic-gradient(#ccc 0 25%, #fff 0 50%) 0 0 / 10px 10px;
}

.tt-leading.is-type {
  color: var(--vp-c-text-1);
  line-height: 1;
}

.tt-leading.is-shape {
  width: 32px;
  height: 32px;
  margin: 4px;
  border: 2px solid var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.tt-leading.is-opacity {
  background:
    linear-gradient(rgb(from var(--vp-c-text-1) r g b / var(--tt-opacity)), rgb(from var(--vp-c-text-1) r g b / var(--tt-opacity))),
    repeating-conic-gradient(#ccc 0 25%, #fff 0 50%) 0 0 / 10px 10px;
}

.tt-leading.is-elevation {
  width: 32px;
  height: 32px;
  margin: 4px;
  border: 0;
  background: var(--vp-c-bg);
}

.tt-leading.is-unresolved {
  border-style: dashed;
  border-color: var(--vp-c-warning-1);
  color: var(--vp-c-warning-1);
}

.tt-main {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.tt-line {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.tt-label {
  font-size: 14px;
  font-weight: 500;
  color: var(--vp-c-text-1);
}

.tt-badge {
  padding: 0 6px;
  border-radius: 6px;
  background: var(--vp-c-default-soft);
  font-size: 11px;
  line-height: 18px;
  color: var(--vp-c-text-2);
}

.tt-badge.is-warning {
  background: var(--vp-c-warning-soft);
  color: var(--vp-c-warning-1);
}

.tt .tt-name,
.tt .tt-ref,
.tt-matrix-chain code,
.tt-set-title code {
  padding: 0;
  background: none;
  font-size: 12px;
  overflow-wrap: anywhere;
}

.tt .tt-name {
  color: var(--vp-c-text-2);
}

.tt-chain {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 2px 6px;
  font-size: 12px;
}

.tt-arrow {
  color: var(--vp-c-text-3);
}

.tt .tt-ref {
  color: var(--vp-c-brand-1);
}

.tt-value {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
  max-width: 14rem;
  text-align: right;
  font-family: var(--vp-font-family-mono);
  font-size: 13px;
  color: var(--vp-c-text-1);
  overflow-wrap: anywhere;
}

.is-unresolved {
  color: var(--vp-c-warning-1);
  font-style: italic;
}

.tt-varies {
  font-family: var(--vp-font-family-base);
  font-size: 11px;
  color: var(--vp-c-text-3);
}

.tt-detail {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 0 12px 14px 60px;
}

.tt-note {
  font-size: 13px;
  color: var(--vp-c-text-2);
}

.tt-note.is-warning {
  color: var(--vp-c-warning-1);
}

.tt-matrix li,
.tt-fields li {
  display: grid;
  grid-template-columns: minmax(7rem, auto) minmax(0, 1fr);
  gap: 2px 12px;
  margin: 0;
  padding: 8px 10px;
  border-radius: 8px;
  background: var(--vp-c-bg);
  font-size: 13px;
}

.tt-matrix li + li,
.tt-fields li + li {
  margin-top: 4px;
}

.tt-matrix li.is-active {
  outline: 2px solid var(--vp-c-brand-soft);
}

.tt-matrix-value {
  display: flex;
  align-items: center;
  gap: 6px;
  font-family: var(--vp-font-family-mono);
}

.tt-dot {
  flex: none;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  border: 1px solid var(--vp-c-divider);
}

.tt-matrix-chain {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 2px 6px;
  min-width: 0;
  color: var(--vp-c-text-3);
}

.tt-matrix-contexts {
  grid-column: 1 / -1;
  font-size: 12px;
  color: var(--vp-c-text-2);
}

.tt-field-name {
  font-size: 12px;
  font-weight: 600;
  color: var(--vp-c-text-2);
}

.tt-source {
  border-top: 1px solid var(--vp-c-divider);
}

.tt-source > summary {
  padding: 12px 20px;
  font-size: 13px;
  font-weight: 500;
  color: var(--vp-c-text-2);
  cursor: pointer;
}

.tt-source-body {
  padding: 0 20px 16px;
  overflow-x: auto;
}

.tt-visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}

@media (max-width: 640px) {
  .tt-header,
  .tt-toolbar,
  .tt-contexts {
    padding-left: 16px;
    padding-right: 16px;
  }

  .tt-select {
    min-width: 0;
    width: 100%;
  }

  .tt-field {
    flex: 1 1 100%;
  }

  .tt-summary {
    grid-template-columns: 32px minmax(0, 1fr);
  }

  .tt-leading {
    width: 32px;
    height: 32px;
  }

  .tt-leading.is-shape,
  .tt-leading.is-elevation {
    width: 26px;
    height: 26px;
    margin: 3px;
  }

  .tt-value {
    grid-column: 2;
    align-items: flex-start;
    max-width: none;
    text-align: left;
  }

  .tt-detail {
    padding-left: 12px;
  }

  .tt-matrix li,
  .tt-fields li {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (prefers-reduced-motion: reduce) {
  .tt * {
    transition: none !important;
  }
}
</style>
