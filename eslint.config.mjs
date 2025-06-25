// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'

// Your custom configs here
export default withNuxt([
  {
    rules: {
      'comma-dangle': ['error', {
        arrays: 'always-multiline',
        objects: 'always-multiline',
        imports: 'always-multiline',
        exports: 'always-multiline',
        functions: 'only-multiline',
      }],
    },
  },
])
