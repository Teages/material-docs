import antfu from '@antfu/eslint-config'

export default antfu({
  ignores: [
    '.vitepress/**',
    'assets/**',
    'skills/material-design/references/**',
    'skills/material-design/tokens/**',
    'skills/material-design/assets/**',
    'meta/**',
    'cache/**',
  ],
  rules: {
    curly: ['error', 'all'],
  },
})
