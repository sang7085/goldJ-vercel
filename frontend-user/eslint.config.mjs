import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// 기존 Next.js 설정(Legacy)을 최신 ESLint(Flat)에서 쓸 수 있게 변환해주는 도구
const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  // 1. Next.js 권장 설정 불러오기
  ...compat.extends("next/core-web-vitals", "next/typescript"),

  // 2. 무시할 파일 설정 (기존 .eslintignore 역할)
  {
    ignores: [
      "**/node_modules/**",
      "**/.next/**",
      "**/out/**",
      "**/build/**",
      "**/coverage/**",
      "**/dist/**",
    ],
  },
  
  // 3. 커스텀 규칙 (필요하다면 여기서 'off'가 아니라 실제 규칙을 정함)
  {
    rules: {
      // TypeScript
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-unused-vars': 'off',
      '@typescript-eslint/triple-slash-reference': 'off',

      // React
      'react/no-unescaped-entities': 'off',
      'react-hooks/exhaustive-deps': 'warn',

      // JS
      'no-unused-expressions': 'warn',
    },
  },
];

export default eslintConfig;