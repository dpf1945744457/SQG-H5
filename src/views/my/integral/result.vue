<template>
  <div class="full_width result_page">
    <navigation-bar pageName="支付结果" is-back></navigation-bar>

    <div class="icon_box">
      <img src="@/assets/images/success.png" class="img" img alt="" />
    </div>
    <div class="title">兑换成功</div>
    <div class="sub">请前往我的金豆查看兑换情况</div>
    <div class="btn_group">
      <van-button type="primary" round class="btn" @click="goBack()"
        >查看金豆详情</van-button
      >
      <van-button
        type="primary"
        plain
        round
        class="btn btn_home"
        @click="goHome()"
        >返回首页</van-button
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

// 跳转app首页
const goHome = () => {
  uni.switchTab({
    url: "/pages/tabbar/home",
  });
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
      // background: #FF772B;
      border-radius: 26px;
    }
    .btn_home {
      margin-top: 20px;
    }
  }
}
</style>