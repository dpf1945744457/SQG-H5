<template>
  <div>
    <ProductDialog
      ref="ProductDialogRef"
      :regionTypeBorrow="regionTypeBorrow"
      @close="onProductDialogClose"
    />
  </div>
</template>

<script setup>
import { getListProduct } from '@/api/product'
import ProductDialog from '@/components/ProductDialog'
import { useProductStore } from '@/stores'
const productStore = useProductStore()
const ProductDialogRef = ref(null)

const currentIndex = ref(0)
const productList = ref([])
const originProductList = ref([])
const excludeProductId = ref('')
const regionTypeBorrow = ref('')
const closeCallback = ref(null)

const { proxy } = getCurrentInstance()
const emit = defineEmits(['dialogClose'])
const showGuideProductDialog = async options => {
  console.log('进入这个地方了', JSON.stringify(options))
  // 保存关闭回调
  if (options && options.onClose) {
    closeCallback.value = options.onClose
  }

  regionTypeBorrow.value = options ? options.regionTypeBorrow : proxy.$global.CASH_NOT_APPLY
  if (options && options.excludeProductId) {
    excludeProductId.value = options.excludeProductId
  }
  if (!productList.value.length) {
    let list = []
    if (options.list) {
      list = options.list
    } else {
      // productStore.fetchProductList({
      //   regionType: options.regionTypeBorrow || proxy.$global.CASH_NOT_APPLY
      // })
      let regionType = options.regionTypeBorrow || proxy.$global.CASH_NOT_APPLY
      productStore.fetchProductList({ regionType }, regionType == 'OUT_PRODUCT')
      const targetList =
        regionType === 'OUT_PRODUCT' ? productStore.outProductList : productStore.productList
      list = targetList.filter(item => item.orderStatus === 'WAIT')
      // let res = await getListProduct({
      //   regionType: options.regionTypeBorrow || proxy.$global.CASH_NOT_APPLY
      // })
      // list = res.data.productList.filter(item => item.orderStatus === 'WAIT')
      // list = [...res.data.topProductList,...res.data.productList].filter((item) => item.orderStatus === "WAIT");
    }
    // 排除不需要显示的产品
    originProductList.value = list.filter(item => item.id != excludeProductId.value)
    // 因为后续还会对数据排序 每次弹完都需要重置原顺序 所以需要存originProductList
    productList.value = originProductList.value
  }
  // 把符合firstProductId的产品排在第一个
  if (options && options.firstProductId) {
    let firstProduct = productList.value.find(item => item.id == options.firstProductId)
    if (firstProduct) {
      let newList = productList.value.filter(item => item.id != options.firstProductId)
      newList.unshift(firstProduct)
      productList.value = newList
    }
  }
  if (productList.value.length) {
    if (currentIndex.value < productList.value.length) {
      ProductDialogRef.value.product = productList.value[currentIndex.value]
      ProductDialogRef.value.showProductDialog = true
      currentIndex.value = currentIndex.value + 1
    }
  }
}

let closeNum = ref(0)
// 处理产品对话框关闭事件
const onProductDialogClose = () => {
  closeNum.value = closeNum.value + 1
  emit('dialogClose', closeCallback.value ? closeNum.value : -1)
  // 如果还有更多产品需要显示
  if (currentIndex.value < productList.value.length) {
    showGuideProductDialog({
      regionTypeBorrow: regionTypeBorrow.value,
      excludeProductId: excludeProductId.value
    })
  } else {
    // 重置索引和产品列表
    currentIndex.value = 0
    productList.value = originProductList.value
    if (closeCallback.value) {
      closeCallback.value()
      closeCallback.value = null
    }
    closeNum.value = 0
  }
}

defineExpose({
  showGuideProductDialog
})
</script>

<style lang="scss" scoped></style>
