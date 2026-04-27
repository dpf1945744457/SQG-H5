<template>
  <div class="order-finish-page">
    <navigation-bar pageName="提交结果" :onLeftClickFn="onBackClick"></navigation-bar>
    <div class="order-finish-page-context" :class="{ 'iphonex-bottom': false }">
      <div class="result-wrapper">
        <div class="pay-success"></div>
        <div class="title">提交成功</div>
        <div class="tips">恭喜您！您的信息已提交成功</div>
        <div class="submit-btn" @click="backIndex">返回首页</div>
      </div>
    </div>
  </div>
</template>

<script setup>
  import NavigationBar from '@/components/NavigationBar'
  const isIphoneX = window.isIphoneX
  const router = useRouter()
  const { proxy } = getCurrentInstance()
  const onBackClick = () => {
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
        width: 160px;
        height: 44px;
        background: #FF772B;
        border-radius: 26px;
        margin: 0 auto;
        margin-top: 23px;
        line-height: 44px;
        font-size: 18px;
        font-family: PingFang-SC-Medium, PingFang-SC;
        font-weight: 500;
        color: #FFFFFF;
      }
    }
  }
</style>