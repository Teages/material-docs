<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import SourceLink from './components/SourceLink.vue'

const { Layout } = DefaultTheme
</script>

<template>
  <Layout>
    <template #doc-footer-before>
      <SourceLink />
    </template>
  </Layout>
</template>
