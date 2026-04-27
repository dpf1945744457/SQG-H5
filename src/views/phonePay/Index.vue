<template>
  <div class="telephone-page">
    <navigation-bar pageName="话费充值" :onLeftClickFn="onBackClick" style="border-bottom: none"></navigation-bar>
    <div :class="{ 'iphonex-bottom': false }" class="page-main">
      <div class="banner-box">
        <img src="@/assets/images/phone/phone_home_banner.png" class="banner-img" alt="banner">
      </div>
      <div class="page-body">
        <div class="page-body-coupon" @click="gotoCharge('/telephone/recharge')">
          <img src="@/assets/images/phone/phone_home_charge.png" class="page-body-coupon-charge" alt="charge">
        </div>
        <div v-if="false" class="page-body-coupon" @click="gotoCharge('/telephone/recharge')">
          <img src="@/assets/images/phone/phone_home_charge2.png" class="page-body-coupon-charge" alt="charge">
        </div>
        <div class="page-body-tips">
          <div class="page-body-tips-title">温馨提示</div>
          <div class="page-body-tips-text">
            <div class="text-content">1.&nbsp;话费将在48小时内到账（月初月末高峰期到账会有延迟）。</div>
            <div class="text-content">2.&nbsp;支付后不支持取消订单或更改号码，超时未到账可联系客服退款，如订单充值失败，款项会退回原支付账户。</div>
            <div class="text-content">
              3.&nbsp;充值前请确认号码无误，空号、错号不支持退款；携号转网和166/167/170/171等虚拟号段、停机号码不支持充值，充值过程中请保持号码为非停机状态，否则话费无法到账。</div>
            <div class="text-content">4.&nbsp;充值发票一般由运营商提供，可在当地营业厅开具发票或登陆网上营业厅下载电子发票，具体政策请咨询对应运营商客服。</div>
            <div class="text-content">5.&nbsp;虚拟商品一旦售出概不退换，请您谅解。</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup name="PhonePay">
import NavigationBar from '@/components/NavigationBar'
const { proxy } = getCurrentInstance()
const store = useStore()
const router = useRouter()

const  isIphoneX = window.isIphoneX

// 跳转充值
const gotoCharge = (path) => {
  loginValid(() => {
    router.push(path)
  })
}

// 判断登录
const loginValid = (callback) => {
  if (userStore.info) {
    callback()
  } else {
    toLogin()
  }
}

// 跳转登录
const toLogin = () => {
  proxy.appLogin()
}

// 头部导航栏返回
const onBackClick = () => {
  router.go(-1)
}
</script>

<style lang="scss" scoped>
// 话费充值
.telephone-page {
  height: 100%;
  width: 100%;
  background-color: #FFFFFF;
  font-family: PingFang-SC-Bold, PingFang-SC;
  flex-direction: column;
  position: absolute;
  display: flex;

  .page-main {
    overflow-x: hidden;
    overflow-y: auto;

    // 海报
    .banner-box {
      width: 100%;
      height: 160px;
      overflow: hidden;

      .banner-img {
        width: 100%;
        height: 160px;
      }
    }

    // 正文
    .page-body {
      width: 100%;
      border-radius: 15px 15px 0px 0px;
      background-color: #FFFFFF;
      transform: translateY(-14px);
      padding-top: 16px;

      // 优惠券-盒子
      &-coupon {
        width: 92%;
        margin: 0 auto 14px;
        height: 122px;

        // 优惠券图片
        &-charge {
          width: 100%;
          height: 100%;
        }
      }

      // 提示
      &-tips {
        width: 92%;
        margin: auto;
        background: #F7F7F7;
        font-family: PingFang-SC-Bold, PingFang-SC;
        border-radius: 6px;
        padding-bottom: 10px;
        padding-top: 12px;

        &-title {
          font-size: 15px;
          font-family: PingFangSC-Medium, PingFang SC;
          font-weight: 500;
          line-height: 21px;
          letter-spacing: 1px;
          margin: auto 14px;
          color: #363636;
        }

        &-text {
          font-size: 12px;
          font-family: PingFangSC-Regular, PingFang SC;
          font-weight: 400;
          color: #636363;
          line-height: 19px;

          .text-content {
            width: 92%;
            margin: 6px auto;
          }
        }
      }
    }
  }
}
</style>