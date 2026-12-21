<script setup lang="ts">
import { useData, withBase } from 'vitepress'
import { computed } from 'vue'

const { frontmatter, page } = useData()

const source = computed(() => {
  const value = frontmatter.value.source
  if (typeof value !== 'string') {
    return ''
  }
  try {
    const url = new URL(value)
    return url.protocol === 'http:' || url.protocol === 'https:' ? value : ''
  }
  catch {
    return ''
  }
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
    <!-- `target` opts out of VitePress' SPA link interception, which would
         rewrite `.md` to `.md.html` and 404. -->
    <a
      v-if="markdownHref"
      class="page-link"
      :href="markdownHref"
      target="_blank"
      rel="noreferrer noopener"
    >
      <span class="page-link-icon markdown-link-icon" aria-hidden="true" />
      View as Markdown
    </a>
  </div>
</template>
