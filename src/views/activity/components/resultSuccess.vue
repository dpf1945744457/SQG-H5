<template>
  <div class="page-content">
    <navigation-bar pageName="领取结果" :is-back="true"> </navigation-bar>
    <div class="img-box">
      <img src="@/assets/images/activity/Frame@2x1(1).png" alt="" class="img" v-if="isFinish" />
      <img src="@/assets/images/activity/Frame@2x2(2).png" alt="" class="img" v-if="!isFinish" />
    </div>
    <div class="tips" v-if="isFinish">领取成功</div>
    <div class="tips" v-if="!isFinish">领取失败 !</div>
    <div class="tips-one" v-if="isFinish">
      恭喜您，在规定的时间内完成任务，成功获得价值299元大礼包！
    </div>
    <div class="tips-one" v-if="!isFinish">很遗憾！您未能在规定时间内完成活动任务！</div>
    <div class="btn-box">
      <van-button round class="btn" @click="toOrderDetail" v-if="isFinish">查看详情</van-button>
    </div>
  </div>
</template>
<script setup>
import { onMounted } from 'vue'

const { proxy } = getCurrentInstance()
const route = useRoute()
const isFinish = ref(false)
onMounted(() => {
  if (route.query.joinStatus == 'OVER') {
    isFinish.value = false
    return
  }
  if (route.query.joinStatus == 'FINISH' || route.query.joinStatus == 'SUCCESS') {
    isFinish.value = true
    return
  }
})
const toOrderDetail = orderId => {
  proxy.appOrderDetail(route.query.orderId)
}
</script>
<style lang="scss" scoped>
.page-content {
  .img-box {
    text-align: center;
    margin-top: 80px;
    .img {
      width: 56px;
      height: 56px;
    }
  }
  .tips {
    margin-top: 20px;
    text-align: center;
    font-weight: 500;
    font-size: 22px;
    color: #333333;
    line-height: 26px;
  }
  .tips-one {
    margin-top: 30px;
    text-align: center;
    padding: 0 82px;
    font-weight: 500;
    font-size: 15px;
    color: #333333;
    line-height: 21px;
  }
  .btn-box {
    padding: 0 50px;
    .btn {
      width: 100%;
      color: #2dcb73;
      border: 1px solid #2dcb73;
      height: 49px;
      margin-top: 28px;
    }
  }
}
</style>
