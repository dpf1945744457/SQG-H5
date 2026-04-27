/** @type {import('tailwindcss').Config} */
module.exports = {
  // prefix: 'tw-', // 所有 Tailwind 类都加上 tw- 前缀
  // important: '.tailwind-scope', // 只在有这个类的容器内生效
  corePlugins: {
    preflight: false, // 关键：禁用全局样式重置
  },
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts}"
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}