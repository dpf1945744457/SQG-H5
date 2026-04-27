<template>
  <div class="lending-institutions-page">
    <navigation-bar
      class="top_nav"
      pageName="放款机构"
      :isLine="false"
      :is-show-back="true"
      :onLeftClickFn="onLeftClickFn"
    />
    <div class="lending-institutions-content pt-[10px] pl-[14px] pr-[14px]">
      <BorrowMoneyProduct
        ref="borrowMoneyProductRef"
        :list="productStore.outProductList"
        :regionTypeBorrow="regionTypeBorrow"
        class="more-product"
        @dialogClose="onDialogClose"
      />
      <div class="tips mt-[20px] mb-[20px] text-[10px] leading-[18px]">
        推荐产品的最高额度以各产品历史授信额度综合测算，仅供参考，具体额度请以第三方产品批准为准
      </div>
    </div>
  </div>
</template>

<script setup>
import BorrowMoneyProduct from '@/components/BorrowMoneyProduct'
import { useProductStore } from '@/stores'
const productStore = useProductStore()
const router = useRouter()

const borrowMoneyProductRef = ref(null)
const regionTypeBorrow = ref('')
const waitProducts = ref([])
// 获取导流产品
const getPrimaryProduct = () => {
  regionTypeBorrow.value = 'OUT_PRODUCT'
  productStore.fetchProductList(
    {
      regionType: regionTypeBorrow.value
    },
    true
  )
}

const onLeftClickFn = () => {
  // 触发子组件的 getToH5 函数，传入第一个产品
  const productList = productStore.outProductList || []
  if (productList.length > 0) {
    nextTick(() => {
      if (
        borrowMoneyProductRef.value &&
        typeof borrowMoneyProductRef.value.getToH5 === 'function'
      ) {
        // 获取所有需要弹窗的产品（orderStatus === 'WAIT' 的产品）
        waitProducts.value = productList.filter(item => item.orderStatus === 'WAIT')

        if (waitProducts.value.length > 0) {
          // 处理所有需要弹窗的产品
          handleWaitProducts(waitProducts.value)
        } else {
          // 没有需要弹窗的产品，直接返回
          router.go(-1)
        }
      }
    })
  } else {
    // 没有产品直接返回
    router.go(-1)
  }
}

const onDialogClose = closeNum => {
  if (closeNum >= waitProducts.value.length) {
    router.go(-1)
    return
  }
}

// 处理所有需要弹窗的产品
const handleWaitProducts = products => {
  // 依次处理所有产品
  const processProduct = index => {
    const product = products[index]
    if (product?.type != 'H5') {
      // 调用 getToH5 方法并传递关闭回调
      borrowMoneyProductRef.value.getToH5(product, () => {
        // 处理下一个产品
        processProduct(index + 1)
      })
    } else {
      // 仅有一个H5产品，直接跳转
      if (index + 1 >= products.length) {
        router.go(-1)
        return
      }
      processProduct(index + 1)
    }
  }

  // 开始处理第一个产品
  processProduct(0)
}

onMounted(() => {
  getPrimaryProduct()
})
</script>

<style lang="scss" scoped>
.lending-institutions-page {
  width: 100%;
  height: 100%;
  overflow-y: auto;
  background-color: #f3f3f3;
  .top_nav {
    width: 100%;
    height: 81px;
    box-sizing: border-box;
    position: fixed;
    z-index: 1;
    background: unset;
  }
  .lending-institutions-content {
    margin-top: -41px;
    padding-top: 131px;
  }
  .tips {
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    color: rgba(51, 51, 51, 0.4);
    text-align: left;
  }
}
</style>
