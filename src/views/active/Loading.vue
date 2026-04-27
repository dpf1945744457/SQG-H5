<template>
  <div class="active-loading-page">
    <div class="active-loading-page-content">
      <img src="@/assets/images/loading.gif" />
      <div class="text">拼命激活中...</div>
    </div>
  </div>
</template>

<script setup name="ActiveLoading">
import { creditQuota, creditQuota2, getProductQuota } from '@/api/customer'
import { useUserStore } from '@/stores'
const userStore = useUserStore()
const { proxy } = getCurrentInstance()
const router = useRouter()
const store = useStore()
onMounted(() => {
  // if(localStorage.getItem('creditProduct')) { // 指定产品授信
  //   creditQuota2({requestType: 'credit', id: localStorage.getItem('creditProduct')}).then(res => {
  //     store.dispatch('GetInfo')
  //   })
  // }else {
  //   creditQuota({requestType: 'credit'}).then(res => {
  //     store.dispatch('GetInfo')
  //   })
  // }
  if (localStorage.getItem(proxy.$global.LOCAL_CREDIT_PRODUCT)) {
    creditQuota2({
      requestType: 'credit',
      id: localStorage.getItem(proxy.$global.LOCAL_CREDIT_PRODUCT)
    }).then(res => {
      // store.dispatch('GetInfo')
      userStore.GetInfo()
    })
  } else {
    getProductQuota({ productType: 'CONSUME' }).then(res => {
      creditQuota2({ requestType: 'credit', id: res.data[0].productId }).then(res => {
        // store.dispatch('GetInfo')
        userStore.GetInfo()
      })
    })
  }
  setTimeout(() => {
    router.replace({
      name: 'ActiveFinish',
      params: {
        routerType: 'push'
      }
    })
  }, 3000)
})
</script>

<style lang="scss" scoped>
.active-loading-page {
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  position: absolute;
  background: #ffffff;
  &-content {
    overflow: hidden;
    padding-top: 100px;
    text-align: center;
    img {
      width: 180px;
      height: 180px;
    }
    .text {
      margin-top: 20px;
      font-size: 18px;
    }
  }
}
</style>
