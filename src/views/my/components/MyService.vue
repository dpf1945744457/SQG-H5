<template>
  <div class="service action">
    <div class="title">我的服务</div>
    <div class="action-group">
      <div v-if="appVersion !== $global.APP_VERSION_VERIFY" class="service-item" @click="toMember">
        <img src="@/assets/icons/my/service1.png">
        <div class="text">我的权益</div>
      </div>
      <div v-else class="service-item" @click="toShopping">
        <img src="@/assets/icons/my/service1.png">
        <div class="text">购物车</div>
      </div>
      <div class="service-item" @click="toBank">
        <img src="@/assets/icons/my/service2.png">
        <div class="text">银行卡</div>
      </div>
      <div class="service-item" @click="toAddress">
        <img src="@/assets/icons/my/service3.png">
        <div class="text">收货地址</div>
      </div>
      <div class="service-item" @click="onCustomerService">
        <img src="@/assets/icons/my/service4.png">
        <div class="text">在线客服</div>
      </div>
    </div>
  </div>
</template>

<script setup>
  const props = defineProps({
    appVersion: {
      type: String,
      default: ''
    }
  })
  const emit = defineEmits(['toRouter', 'toRouterApp'])
  const router = useRouter()
  const { proxy } = getCurrentInstance()
  const toBank = () => {
    emit('toRouter', '/my/bankcard', 1)
  }
  const toMember = () => {
    emit('toRouter', '/member', 1)
  }
  // 购物车
  const toShopping = () => {
    // uni.postMessage({
    //   data: {
    //     action: 'myCart',
    //   }
    // })
    proxy.$sendMessageToApp("myCart");
  }
  const onCustomerService = () => {
    router.push({path: '/iframe-view/chatlink', query: { groupid: 'af3f3e28a70b8c31bc1265b96c57eed5' }})
  }
  const toAddress = () => {
    emit('toRouterApp', 'addressList', 1)
  }
</script>

<style lang="scss" scoped>
  .action {
    background: #FFFFFF;
    border-radius: 7px;
    margin: 10px;
    .title{
      font-size: 15px;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: 500;
      color: #363636;
      line-height: 21px;
      padding-left: 15px;
      padding-top: 13px;
    }
    &-group{
      display: flex;
      padding-bottom: 14px;
      padding-top: 5px;
    }
    .text{
      font-size: 12px;
      font-family: PingFang-SC-Medium, PingFang-SC;
      font-weight: 500;
      color: #363636;
      line-height: 17px;
    }
  }
  .service {
    &-item{
      flex-basis: 25%;
      text-align: center;
      img{
        width: 30px;
        height: 30px;
      }
    }
  }
</style>