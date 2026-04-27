<template>
  <div class="order-finish-page">
    <navigation-bar pageName="提交结果" :onLeftClickFn="onBackClick"></navigation-bar>
    <div class="order-finish-page-context" :class="{ 'iphonex-bottom': false }">
      <div class="result-wrapper">
        <div class="pay-success"></div>
        <div class="title">提交成功</div>
        <div class="tips">还款申请已提交，还款结果您可前往查账还款页面，查看账单最终状态</div>
        <div class="submit-btn" @click="backIndex">返回首页</div>
      </div>
    </div>
  </div>
</template>

<script setup>
  import NavigationBar from '@/components/NavigationBar'
  const isIphoneX = window.isIphoneX
  const router = useRouter()
  const route = useRoute();
  const { proxy } = getCurrentInstance()
  const onBackClick = () => {
    if(route.query.isLuckyDog){      
      router.replace('/super/lucky')
      return
    }
    router.go(-1)
  }
  // 返回首页
  const backIndex = () => {
    proxy.appTabBarController('/')
  }
</script>

<style lang="scss" scoped>
  .order-finish-page{
    height: 100%;
    width: 100%;
    display: flex;
    flex-direction: column;
    position: absolute;
    &-context{
      flex-grow: 1;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      
      .result-wrapper{
        padding: 30px;
        text-align: center;
        background: #ffffff;
        border-radius: 12px;
        margin: 10px;
        .pay-success{
          display: inline-block;
          width: 75px;
          height: 75px; 
          background-color: #FF772B;
          -webkit-mask: url(@/assets/icons/cashier/pay-success.png) no-repeat;
          mask: url(@/assets/icons/cashier/pay-success.png) no-repeat;
          -webkit-mask-size: 100% 100%;
          mask-size: 100% 100%;
        }
        .title{
          font-size: 19px;
          font-weight: 500;
          color: #363636;
          margin-top: 13px;
        }
        .tips{
          font-size: 12px;
          font-weight: 400;
          color: #A8A8A8;
          line-height: 18px;
          margin-top: 5px;
        }
      }
      .submit-btn{
        margin: 0 48px;
        height: 40px;
        background: #ffffff;
        border-radius: 26px;
        border: 1px solid #FF772B;
        margin: 0 auto;
        margin-top: 23px;
        line-height: 40px;
        font-size: 18px;
        font-family: PingFang-SC-Medium, PingFang-SC;
        font-weight: 500;
        color: #FF772B;
      }
    }
  }
</style>