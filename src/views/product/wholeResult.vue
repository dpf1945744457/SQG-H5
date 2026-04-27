<template>
  <div class="whole-result-page">
    <navigation-bar
      pageName="闪趣购"
      :onLeftClickFn="onBackClick"
    ></navigation-bar>
    <div class="whole-result-page-context" :class="{ 'iphonex-bottom': false }">
      <img class="success" src="@/assets/icons/whole-success.png" />
      <div class="submit-text">提交成功</div>
      <div class="loading-img">
        <img class="popup-img" src="@/assets/images/loading-gif.gif" />
        <div class="second">{{ countDown }}</div>
      </div>
      <div class="loading-text">额度激活中，请稍等…</div>
      <div class="result-btn theme-bg" @click="onBackClick">查看额度结果</div>
    </div>
  </div>
</template>

<script setup>
import NavigationBar from '@/components/NavigationBar'
const { proxy } = getCurrentInstance()
const router = useRouter()
const isIphoneX = window.isIphoneX
const countDown = ref(30)
const onBackClick = () => {
  router.go(-1)
}
onMounted(() => {
  countDown.value = 30
  const interval = setInterval(() => {
    countDown.value--
    if (countDown.value === 0) {
      clearInterval(interval)
    }
  }, 1000)
})
</script>

<style lang="scss" scoped>
.whole-result-page {
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  position: absolute;
  &-context {
    flex-grow: 1;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    background: #ffffff;
    position: relative;
    text-align: center;
    .success {
      width: 41px;
      height: 41px;
      margin: 0 auto;
      margin-top: 57px;
    }
    .submit-text {
      font-size: 18px;
      font-family: PingFang-SC-Bold, PingFang-SC;
      font-weight: bold;
      color: #363636;
      line-height: 25px;
      margin-top: 10px;
    }
    .loading-text {
      font-size: 18px;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      color: #363636;
      line-height: 25px;
    }
    .loading-img {
      width: 187px;
      height: 187px;
      margin: 0 auto;
      position: relative;
      background: url('@/assets/images/whole-loading-bg.png');
      background-size: 100% 100%;
      img {
        width: 100%;
      }
      .second {
        position: absolute;
        top: 50%;
        left: 50%;
        width: 100%;
        transform: translate(-50%, -50%);
        text-align: center;
        font-size: 40px;
        font-family: Roboto-Medium, Roboto;
        font-weight: 500;
        color: #6288ff;
      }
    }
    .result-btn {
      margin: 0 auto;
      margin-top: 36px;
      width: 264px;
      height: 49px;
      border-radius: 25px;
      line-height: 49px;
      font-size: 16px;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: 500;
      color: #ffffff;
    }
  }
}
</style>
