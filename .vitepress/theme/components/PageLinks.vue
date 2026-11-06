<script setup lang="ts">
import { useData, withBase } from 'vitepress'
import { computed } from 'vue'

const { frontmatter, page } = useData()

const source = computed(() => {
  const value = frontmatter.value.source
  return typeof value === 'string' ? value : ''
})

const sourceHost = computed(() => {
  if (!source.value) {
    return ''
  }
  try {
    return new URL(source.value).host
  }
  catch {
    return source.value
  }
})

const markdownHref = computed(() => {
  const relative = page.value.relativePath
  // The home page (`index.md`) is excluded from the generated Markdown.
  if (page.value.isNotFound || relative === 'index.md') {
    return ''
  }
  return withBase(`/${relative}`)
})
</script>

<template>
  <div class="page-links">
    <a
      v-if="source"
      class="page-link"
      :href="source"
      target="_blank"
      rel="noreferrer noopener"
    >
      <span class="page-link-icon source-link-icon" aria-hidden="true" />
      View original on {{ sourceHost }}
    </a>
    <a v-if="markdownHref" class="page-link" :href="markdownHref">
      <span class="page-link-icon markdown-link-icon" aria-hidden="true" />
      View as Markdown
    </a>
  </div>
</template>
