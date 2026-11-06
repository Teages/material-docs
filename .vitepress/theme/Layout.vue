<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import PageLinks from './components/PageLinks.vue'

const { Layout } = DefaultTheme
</script>

<template>
  <Layout>
    <template #doc-footer-before>
      <PageLinks />
    </template>
  </Layout>
</template>
