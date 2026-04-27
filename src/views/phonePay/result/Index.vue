<template>
  <div class="result-page">
    <navigation-bar pageName="手机充值" :onLeftClickFn="onBackClick" style="border-bottom: none"></navigation-bar>
    <div class="page-body">
      <img src="@/assets/images/phone/time_clock.png" alt="time" class="clock_icon" />
      <div class="page-body-title">服务商已接收订单，充值中</div>
      <div class="page-body-tips">慢充服务预计48小时内到账，请耐心留意服务商到账短信</div>
      <div class="page-body-bar">
        <img src="@/assets/images/phone/progress.png" alt="progress_bar" class="page-body-bar-img" />
        <div class="page-body-bar-progress">
          <span>支付成功</span>
          <span :class="{'active':key==='2'}">服务商处理中</span>
          <span>话费到账</span>
        </div>        
      </div>
      <div class="page-body-button" @click="onBackClick">返回</div>
    </div>
  </div>
</template>

<script setup name="Result">
import NavigationBar from '@/components/NavigationBar'
import { ref } from "vue";

// 当前进度
const key = ref('2')

// 头部导航栏返回
const onBackClick = () => {
  router.go(-1)
}
</script>
<style scoped lang="scss">
.result-page {
  height: 100%;
  width: 100%;
  font-family: PingFang-SC-Bold, PingFang-SC;
  position: absolute;
  overflow-y: scroll;

  .page-body {
    width: 100%;
    background-color: #FFFFFF;
    text-align: center;
    padding-bottom: 12px;
    padding-top: 40px;

    .clock_icon {
      width: 82px;
      height: 82px;
    }

    &-title {
      font-size: 19px;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      color: #333333;
      line-height: 26px;
      margin-top: 24px;
    }

    &-tips {
      font-size: 12px;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      color: #A8A8A8;
      line-height: 17px;
      margin-top: 5px;
    }

    &-bar {
      width: 100%;
      margin: 20px auto;
      text-align: center;

      &-img {
        width: 227px;
        height: 20px;
      }

      &-progress {
        width: 80%;
        display: flex;
        align-items: center;
        justify-content: space-around;
        font-size: 15px;
        font-family: PingFangSC-Regular, PingFang SC;
        font-weight: 400;
        color: #A8A8A8;
        line-height: 21px;
        margin: auto;

        .active {
          font-weight: bold;
          color: #333333;
        }
      }
    }

    &-button {
      width: 280px;
      height: 46px;
      text-align: center;
      background: #FE673C;
      border-radius: 26px;
      line-height: 44px;
      font-size: 18px;
      font-family: PingFang-SC-Medium, PingFang-SC;
      font-weight: 500;
      color: #FFFFFF;
      margin: 12px auto;
    }
  }
}
</style>
