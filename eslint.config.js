import pluginVue from 'eslint-plugin-vue'
import vueTsEslintConfig from '@vue/eslint-config-typescript'
import skipFormatting from '@vue/eslint-config-prettier/skip-formatting'

export default [
  {
    name: 'app/files-to-lint',
    files: ['**/*.{ts,mts,tsx,vue}'],
  },

  {
    name: 'app/files-to-ignore',
    ignores: ['**/dist/**', '**/dist-ssr/**', '**/coverage/**'],
  },

  ...pluginVue.configs['flat/essential'],
  ...vueTsEslintConfig(),
  // 添加规则覆盖部分
  {
    name: 'app/custom-rules',
    rules: {
      'vue/multi-word-component-names': 'off', // 禁用多词组件名称检查
      "@typescript-eslint/no-explicit-any": "off" // 禁用避免使用 any 类型
    },
  },
  skipFormatting,
]
