module.exports = {
  parserOptions: {
    parser: "babel-eslint",
    sourceType: "module",
  },
  env: {
    browser: true,
    node: true,
    es6: true,
  },
  extends: ["plugin:vue/essential"],
  globals: {
    Atomics: "readonly",
    SharedArrayBuffer: "readonly",
  },
  settings: {
    "import/resolver": {
      alias: {
        map: [
          ["@", "./src"], // 映射 @ 到项目的 src 目录
          // 添加其他别名映射...
        ],
        extensions: [".js", ".jsx", ".ts", ".tsx", ".vue"], // 支持的文件扩展名
      },
    },
  },
  plugins: ["import", "vue"],
  rules: {
    "vue/no-v-model-argument": "off",
    "vue/multi-word-component-names": "off",
    "vue/no-dupe-keys": "off",
    "vue/no-v-for-template-key": "off",
    "vue/valid-v-for": "off",
    "vue/no-side-effects-in-computed-properties": "off",
    "vue/no-parsing-error": "off",
    "vue/no-mutating-props": "off",
    "vue/no-multiple-template-root": "off",
    "vue/no-unused-vars": "off",
    "vue/require-v-for-key": "off",
    "import/no-unresolved": ["error", { caseSensitive: true }],
  },
};
