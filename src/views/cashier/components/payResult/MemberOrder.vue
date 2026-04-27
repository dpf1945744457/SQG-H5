<template>
  <div class="page-body">
    <template v-if="state === 'Y'">
      <!-- <img src="@/assets/images/phone/time_clock.png" alt="time" class="clock_icon" />
      <div class="page-body-title">会员开通成功</div>
      <div class="page-body-tips">开通成功, 会员将在3~5分钟内发放，请耐心留意短信</div>
      <div class="page-body-bar">
        <img src="@/assets/images/phone/progress.png" alt="progress_bar" class="page-body-bar-img" />
        <div class="page-body-bar-progress">
          <span>支付成功</span>
          <span class="active">会员发放中</span>
          <span>会员发放</span>
        </div>        
      </div> -->
    </template>
    <div v-else class="fail">
      <img src="@/assets/icons/cashier/pay-fail.png" />
      <div class="pay-state">支付失败</div>
    </div>
    <div class="page-body-button theme-bg" @click="onBackClick">返回</div>
  </div>
</template>

<script setup>
const router = useRouter();
const props = defineProps({
  state: {
    type: String,
    default: "",
  },
});
if (props.state === "Y") {
  router.replace("/paySuccess");
}
const emit = defineEmits(["onBackClick"]);
const onBackClick = () => {
  emit("onBackClick");
};
</script>
<style scoped lang="scss">
.page-body {
  width: 100%;
  background-color: #ffffff;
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
    color: #a8a8a8;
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
      color: #a8a8a8;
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
    border-radius: 26px;
    line-height: 44px;
    font-size: 18px;
    font-family: PingFang-SC-Medium, PingFang-SC;
    font-weight: 500;
    color: #ffffff;
    margin: 12px auto;
  }
}
.fail {
  img {
    width: 60px;
    height: 60px;
  }
  .pay-state {
    font-size: 18px;
    font-family: PingFangSC-Medium, PingFang SC;
    font-weight: 500;
    color: #363636;
    line-height: 25px;
    margin-top: 15px;
  }
}
</style>
