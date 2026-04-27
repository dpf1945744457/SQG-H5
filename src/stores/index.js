import { createPinia } from 'pinia'
export * from './modules/user'
export * from './modules/app'
export * from './modules/menus'
export * from './modules/homeStore'
export * from './modules/productStore'

const pinia = createPinia()

// 导出 pinia 实例和所有 store 函数
export { pinia }
