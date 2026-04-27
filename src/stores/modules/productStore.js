import { defineStore } from 'pinia'
import { getListProduct } from '@/api/product'

export const useProductStore = defineStore('product', {
  state: () => ({
    productList: [],
    outProductList: []
  }),
  actions: {
    async fetchProductList(data, isOut = false) {
      const res = await getListProduct(data)
      if (isOut) {
        this.outProductList = res.data.productList
      } else {
        this.productList = res.data.productList
      }
    }
  }
})
