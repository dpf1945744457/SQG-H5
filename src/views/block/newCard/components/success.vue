<template>
  <div class="full_width result_page">
    <navigation-bar pageName="兑换结果" is-back></navigation-bar>

    <div class="icon_box">
      <van-icon name="checked" color="#FF772B" size="100" />
    </div>
    <div class="title">兑换成功</div>
    <div class="sub">请前往订单中心查看订单状态</div>
    <div class="btn_group">
      <van-button
        round
        class="btn"
        @click="toDetail()"
        style="color: #ffffff; background: #1d2a3a"
      >
        查看订单详情
      </van-button>
      <van-button
        round
        class="btn btn_home"
        style="border: 1px solid #1d2a3a"
        @click="goHome()"
      >
        返回
      </van-button>
    </div>
  </div>
</template>
<script setup>
import { useRouter, useRoute } from 'vue-router';


const { proxy } = getCurrentInstance();
const router = useRouter();
const route = useRoute();


// 进入详情页
const toDetail = () => {
  proxy.appOrderDetail(route.query.orderId)
};

// 返回首页
const goHome = () => {
  if(route.query.type ==='myType'){  //我的页面
    router.go(-1)
    return
  }

  proxy.appTabBarController(route.query.type);
};
</script>
<style lang="scss" scoped>
.result_page {
  text-align: center;
  .icon_box {
    margin-top: 40px;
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
  .submit-btn {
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
    color: #ffffff;
  }
}
</style>
