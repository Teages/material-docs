import antfu from '@antfu/eslint-config'

export default antfu({
  ignores: [
    'docs/**',
    'assets/**',
    'skills/material-design/references/**',
    'skills/material-design/assets/**',
    'meta/**',
    'cache/**',
  ],
  rules: {
    curly: ['error', 'all'],
  },
})
