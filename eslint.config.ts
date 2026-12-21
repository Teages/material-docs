import antfu from '@antfu/eslint-config'

export default antfu({
  ignores: [
    '.vitepress/**',
    'skills/material-design/references/**',
    'skills/material-design/tokens/**',
    'skills/material-design/assets/**',
    'skills/material-implementation/source/**',
    'meta/**',
    'cache/**',
  ],
  rules: {
    curly: ['error', 'all'],
  },
})
