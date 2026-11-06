import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import TokenTable from './components/TokenTable.vue'
import Layout from './Layout.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('TokenTable', TokenTable)
  },
} satisfies Theme
