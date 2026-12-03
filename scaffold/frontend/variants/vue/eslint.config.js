// ESLint flat config：Vue SFC + TS。分层铁律的可机器化部分在这里兜底，
// 规则与 docs/standards/frontend.md 的映射表一一对应：
// - 「IO 实现不进 features」：features 禁止 import shared/api（组装只发生在 app）
// - 「IO 只在 shared/api」：app 与 features 禁用 fetch 全局（传输统一走 shared/api/httpClient）
import pluginVue from 'eslint-plugin-vue';
import {
  defineConfigWithVueTs,
  vueTsConfigs,
} from '@vue/eslint-config-typescript';
import skipFormatting from '@vue/eslint-config-prettier/skip-formatting';

export default defineConfigWithVueTs(
  {
    ignores: ['dist', 'node_modules', 'coverage'],
  },
  pluginVue.configs['flat/recommended'],
  vueTsConfigs.recommended,
  skipFormatting,
  {
    rules: {
      'vue/component-name-in-template-casing': ['error', 'PascalCase'],
    },
  },
  {
    files: ['src/features/**/*.{ts,vue}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['**/shared/api', '**/shared/api/**'],
              message:
                'IO 实现不进 features：由 app 构造注入（见 docs/standards/frontend.md）。',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/features/**/*.{ts,vue}', 'src/app/**/*.{ts,vue}'],
    rules: {
      'no-restricted-globals': [
        'error',
        {
          name: 'fetch',
          message:
            'fetch 只允许出现在 src/shared/api（传输层）；其余经 httpClient 发请求。',
        },
      ],
    },
  },
);
