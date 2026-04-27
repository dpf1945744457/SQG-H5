<template>
    <div class="full_width result_page">
      <!-- <navigation-bar pageName="提额结果" is-back></navigation-bar> -->
  
      <div class="icon_box">
        <img src="@/assets/icons/quota_success.png" class="img" img alt="" />
      </div>
      <div class="title">很抱歉，资料提交失败！</div>
      <div class="sub">现在您可至 <span>【提额页面】</span>，重新提交审核，额度可在商城中直接使用哦~</div>
      <div class="btn_group">
        <van-button type="primary" plain round class="btn btn_home" @click="goBack()">返回</van-button>
      </div>
      <div class="tips_box">
        <div class="title">
          <img src="@/assets/icons/trumpet.png" alt="">
          <span>温馨提示</span>
        </div>
        <p>使用分期购额度前请确保提额已成功，提额路径: <span>【首页】-【大额提额图标】</span></p>
      </div>
    </div>
  </template>
  <script setup>
  const router = useRouter();
  // 返回
  const goBack = () => {
    router.push("/quota/index");
  };
  
  </script>
  <style lang="scss" scoped>
  .result_page {
    text-align: center;
    background: #FFFFFF;
  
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
      margin-top: 21px;
    }
  
    .sub {
      font-size: 12px;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      color: #a8a8a8;
      line-height: 17px;
      margin-top: 7px;
      padding: 0 48px;
  
      span {
        color: #FF772B;
      }
    }
  
    .btn_group {
      margin-top: 39px;
  
      .btn {
        width: 339px;
        height: 40px;
        background: #FF772B;
        border-radius: 20px;
        font-size: 16px;
        font-family: PingFang-SC-Bold, PingFang-SC;
        font-weight: bold;
        color: #FFFFFF;
        border: 0;
      }
    }
  
    .tips_box {
      padding: 0 18px;
  
      .title {
        display: flex;
        align-items: center;
  
        img {
          width: 12px;
          height: 11px;
          margin-right: 8px;
        }
  
        span {
          font-size: 12px;
          font-family: PingFang-SC-Bold, PingFang-SC;
          font-weight: bold;
          color: #363636;
        }
      }
  
      p {
        font-size: 11px;
        font-family: PingFangSC-Regular, PingFang SC;
        font-weight: 400;
        color: #363636;
        line-height: 16px;
        text-align: left;
        margin-top: 11px;
  
        span {
          color: #FF772B;
        }
      }
    }
  }
  </style>