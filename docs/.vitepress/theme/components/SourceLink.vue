<script setup lang="ts">
import { useData } from 'vitepress'
import { computed } from 'vue'

const { frontmatter } = useData()

const href = computed(() => {
  const source = frontmatter.value.source
  return typeof source === 'string' ? source : ''
})

const display = computed(() => {
  if (!href.value) {
    return ''
  }
  try {
    return new URL(href.value).host
  }
  catch {
    return href.value
  }
})
</script>

<template>
  <div v-if="href" class="source-link">
    <a class="source-link-button" :href="href" target="_blank" rel="noreferrer noopener">
      <span class="source-link-icon" aria-hidden="true" />
      View original on {{ display }}
    </a>
  </div>
</template>
