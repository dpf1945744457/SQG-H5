<template>
  <van-popup round v-model:show="show">
    <div class="invalid-popup">
      <div class="title">您当前可用积分不足</div>
      <div class="content">您可通过以下途径获取积分</div>
      <div class="content2">
        1、通过购物获取积分;<br />
        2、通过积分区签到获取积分;<br />
        3、可在金豆专区充值,使用金豆兑换积分;<br />
        4、可在积分专区通过看广告等方式获取积分。
      </div>
      <div class="btn" @click="toMember">去获得积分</div>
    </div>
  </van-popup>
</template>

<script setup>
const router = useRouter();
const show = ref(false);
const toMember = () => {
  show.value = false;
  // router.push('/member?partnerId=9')
  router.push("/my/integral");
};
defineExpose({ show });
</script>

<style lang="scss" scoped>
.invalid-popup {
  width: 230px;
  padding: 20px;
  .title {
    text-align: center;
    margin-top: 3px;
    height: 24px;
    line-height: 24px;
    font-size: 16px;
    font-family: Microsoft YaHei, Microsoft YaHei;
    font-weight: bold;
    color: #212121;
  }
  .content {
    margin-top: 11px;
    height: 21px;
    font-size: 15px;
    font-family: Segoe UI, Segoe UI;
    font-weight: 600;
    color: #666666;
    line-height: 21px;
  }
  .content2 {
    margin-top: 11px;
    font-size: 14px;
    font-family: PingFang-SC-Medium, PingFang-SC-Medium;
    font-weight: normal;
    color: #666666;
    line-height: 20px;
  }
  .btn {
    margin-top: 20px;
    height: 36px;
    background: #FF772B;
    border-radius: 18px;
    font-size: 16px;
    font-weight: 500;
    color: #ffffff;
    text-align: center;
    line-height: 36px;
  }
}
</style>
