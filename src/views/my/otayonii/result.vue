<template>
  <div class="full_width result_page">
    <navigation-bar pageName="提现" is-back></navigation-bar>

    <div class="icon_box">
      <img src="@/assets/images/success.png" class="img" img alt="" />
    </div>
    <div class="title">提现申请成功</div>
    <div class="sub">提现预计48小时内到账，请耐心留意账户到</div>
    <div class="btn_group">
      <van-button type="primary" round class="btn" @click="goBack()"
        >返回</van-button
      >
    </div>
  </div>
</template>
<script setup>
const router = useRouter();
// 返回
const goBack = () => {
  router.push("/my/otayonii");
};
</script>
<style lang="scss" scoped>
.result_page {
  text-align: center;
  .icon_box {
    width: 82px;
    height: 82px;
    margin: 40px auto 0 auto;
    .img {
      width: 100%;
      height: 100%;
    }
  }
  .title {
    font-size: 19px;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    color: #333333;
    line-height: 26px;
    margin-top: 26px;
  }
  .sub {
    font-size: 12px;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    color: #a8a8a8;
    line-height: 17px;
    margin-top: 5px;
  }
  .btn_group {
    margin-top: 21px;
    .btn {
      width: 280px;
      height: 46px;
      background: #FF772B;
      border-radius: 26px;
    }
  }
}
</style>