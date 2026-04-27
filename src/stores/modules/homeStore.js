// stores/homeStore.js
import { defineStore } from 'pinia'

export const useHomeStore = defineStore('home', {
  state: () => ({
    adPopupCloseIndex: null
  }),
  actions: {
    setAdPopupCloseIndex(index) {
      this.adPopupCloseIndex = index
    }
  }
})

export const useCategoryStore = defineStore('category', {
  state: () => ({
    categoryId: null
  }),
  actions: {
    setCategoryId(id) {
      this.categoryId = id
    }
  }
})
