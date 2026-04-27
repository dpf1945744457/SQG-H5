<template>
  <div class="recharge-page">
    <navigation-bar pageName="手机充值" :onLeftClickFn="onBackClick" style="border-bottom: none">
      <template #nav-right>
        <div class="nav-right" @click="onOrder">查询订单</div>
      </template>
    </navigation-bar>
    <div :class="{ 'iphonex-bottom': false }" class="page-main">
      <div class="page-nav">
        <img src="@/assets/images/phone/telephone.png" class="page-nav-icon" alt="telephone" />
        <div class="page-nav-title">慢充48小时到账（急用勿充）</div>
      </div>
      <div :class="{ 'button-bottom': isCheckPhone }" class="page-body">
        <div class="page-body-select">
          <div class="page-body-select-title">手机号</div>
          <div class="page-body-select-input">
            <input
              v-model="data.phoneNumber"
              placeholder="请输入您的手机号"
              type="tel"
              :maxlength="11"
              @input="listenPhoneInput"
            />
            <span v-if="isCheckPhone" class="phone-operator">{{ phoneOperatorText }}</span>
          </div>
          <div class="page-body-select-operator">
            <div
              :class="{ 'box-selected': data.opeSetKey === 0 }"
              class="page-body-select-operator-box"
              @click="selectOperator(0)"
            >
              <img src="@/assets/images/phone/china_uni.png" class="icon" alt="联通" />
              <span class="text">联通</span>
            </div>
            <div
              :class="{ 'box-selected': data.opeSetKey === 1 }"
              class="page-body-select-operator-box"
              @click="selectOperator(1)"
            >
              <img src="@/assets/images/phone/10086.png" class="icon" alt="移动" />
              <span class="text">移动</span>
            </div>
            <div
              :class="{ 'box-selected': data.opeSetKey === 2 }"
              class="page-body-select-operator-box"
              @click="selectOperator(2)"
            >
              <img src="@/assets/images/phone/198.png" class="icon" alt="电信" />
              <span class="text">电信</span>
            </div>
          </div>
          <div class="page-body-select-title">全国{{ data.operatorArr[data.opeSetKey].text }}</div>
          <div class="page-body-select-price">
            <template v-for="(item, index) in data.operatorArr[data.opeSetKey].list" :key="index">
              <div
                :class="{
                  'box-check theme-text theme-border theme-border-bg': data.priceKey === index
                }"
                class="page-body-select-price-box"
                @click="selectPrice(index)"
              >
                <div class="new-price">{{ item.faceValue }}<span class="unit">元</span></div>
                <div class="sell-price theme-text">售价{{ item.price }}元</div>
              </div>
            </template>
          </div>
        </div>
        <div class="page-body-tips">
          <div class="page-body-tips-title">使用规则</div>
          <div class="page-body-tips-text">
            <div class="text-content">
              1.&nbsp;话费将在48小时内到账（月初月末高峰期到账会有延迟）。
            </div>
            <div class="text-content">
              2.&nbsp;支付后不支持取消订单或更改号码，超时未到账可联系客服退款，如订单充值失败，款项会退回原支付账户。
            </div>
          </div>
        </div>
        <div :class="{ 'iphonex-bottom': false }" class="page-body-button">
          <div class="price-box">
            <div class="price"><span class="unit">￥</span>{{ data.finalPrice.toFixed(2) }}</div>
            <div class="face_price">官方价：{{ data.oldPrice.toFixed(2) }}</div>
            <!-- <div class="line"></div> -->
          </div>
          <div :class="`button theme-bg ${!isCheckPhone ? 'disabled' : ''}`" @click="submitPayNow">
            立即抢购
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup name="Recharge">
import NavigationBar from '@/components/NavigationBar'
import { checkTelephone, selectProduct, chargePhone } from '@/api/phone'
import { computed, onMounted, ref } from 'vue'
import { Dialog, Toast } from 'vant'

const { proxy } = getCurrentInstance()
const isIphoneX = window.isIphoneX
const store = useStore()
const router = useRouter()

const isCheckPhone = ref(false) // 已输入手机号
const phoneOperatorText = ref('') // 手机号归属地显示文本

const orderId = ref(null) // orderId

// 页面数据
const data = reactive({
  phoneNumber: null,
  finalPrice: 0,
  oldPrice: 0,
  // cPrice: 0,
  opeSetKey: 0, // 运营商下标
  operatorArr: [
    // 运营商数组
    { text: '联通', code: 'CHINA_UNICOM', list: [] },
    { text: '移动', code: 'CHINA_MOBLIE', list: [] },
    { text: '电信', code: 'CHINA_TELECOM', list: [] }
  ],
  priceKey: 0, // 价格下标
  product: null,
  // 付款方式
  payType: 'WECHATPAY' // WECHATPAY：微信支付  ALIPAY：支付宝支付
})

// 监听手机号输入
const listenPhoneInput = () => {
  if (data.phoneNumber.length === 11) {
    if (!proxy.validPhone(data.phoneNumber)) {
      Toast.fail('请正确输入手机号码')
    } else {
      checkTelephone({ phone: data.phoneNumber }).then(res => {
        const { city, operator, province } = res.data // 获得归属地信息
        phoneOperatorText.value = province + city + operator // 赋值显示
        isCheckPhone.value = true // 显示隐藏内容

        // 选择号码运营商
        data.opeSetKey = data.operatorArr.findIndex(i => i.text === operator)
        data.product = data.operatorArr[data.opeSetKey].list[data.priceKey] // 默认产品切换为当前运营商下默认商品
        data.finalPrice = data.product.price // 最终价格
        data.oldPrice = data.product.faceValue // 最终价格
      })
    }
  } else {
    isCheckPhone.value = false // 隐藏内容
  }
}

// 切换运营商
const selectOperator = key => {
  data.opeSetKey = key
  data.product = data.operatorArr[key].list[data.priceKey] // 默认产品切换为当前运营商下默认商品
  data.finalPrice = data.product.price // 最终价格
  data.oldPrice = data.product.price // 最终价格
}

// 选择价格/产品
const selectPrice = key => {
  data.priceKey = key
  data.product = data.operatorArr[data.opeSetKey].list[key]
  data.finalPrice = data.product.price // 最终价格
  data.oldPrice = data.product.faceValue // 最终价格
}

// 选择支付方式
const changePayType = type => {
  data.payType = type
}

// 提交支付
const submitPayNow = () => {
  if (isCheckPhone.value) {
    // 判断是否已经登录
    loginValid(() => {
      // 弹窗提示
      Dialog.confirm({
        title: '请确保账号无误，充值后将无法退换',
        message: `<div style="font-size: 21px;font-family: SFPro-Regular, SFPro;font-weight: 400;color: #222222;">${data.phoneNumber}</div>`,
        confirmButtonColor: '#FF772B',
        allowHtml: true
      })
        .then(() => {
          // on confirm
          const params = {
            acctId: data.phoneNumber,
            productId: data.product.id // productId
          }
          // 调用 1.5.18.3	话费充值
          chargePhone({ virtualMsg: params }).then(res => {
            const { rspCode, data, rspMsg } = res
            if (rspCode === '0000') {
              orderId.value = data.orderId // 保存orderId
              router.push(
                '/cashier?orderId=' +
                  data.orderId +
                  '&orderSource=' +
                  proxy.$global.CASHIER_SPEND_RECHARGE
              )
            }
          })
        })
        .catch(() => {
          // on cancel
        })
    })
  } else {
    Toast('请正确填写手机号码')
  }
}
// 判断登录
const loginValid = callback => {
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
const onOrder = () => {
  router.push('/member/equity-order?tab=TELE')
}
// 获取产品
onMounted(() => {
  selectProduct({ productGroup: 'TELE' }).then(res => {
    res.data.forEach(i => {
      let key = data.operatorArr.findIndex(k => k.code === i.productType)
      data.operatorArr[key].list.push(i)
    })
    // 填充默认值
    data.product = data.operatorArr[data.opeSetKey].list[data.priceKey]
    data.finalPrice = data.product.price // 最终价格
    data.oldPrice = data.product.faceValue // 最终价格
  })
})
</script>

<style scoped lang="scss">
// 手机充值
.recharge-page {
  height: 100%;
  width: 100%;
  font-family: PingFang-SC-Bold, PingFang-SC;
  flex-direction: column;
  position: absolute;
  display: flex;

  .page-main {
    overflow-x: hidden;
    overflow-y: auto;

    // 顶部提示
    .page-nav {
      width: 94.66%;
      height: 60px;
      margin: 10px auto;
      background: #ffffff;
      border-radius: 6px;
      align-items: center;
      display: flex;

      &-icon {
        width: 23px;
        height: 33px;
        margin-left: 22px;
      }

      &-title {
        letter-spacing: 1px;
        font-size: 16px;
        font-family: PingFangSC-Medium, PingFang SC;
        font-weight: 500;
        color: #333333;
        line-height: 22px;
        margin-left: 23px;
      }
    }

    .button-bottom {
      padding-bottom: 51px;
    }

    // 正文
    .page-body {
      width: 100%;

      // 选择运营商
      &-select {
        width: 94.66%;
        margin: 12px auto;
        background: #ffffff;
        border-radius: 6px;
        padding: 12px 0 1px;

        &-title {
          font-size: 15px;
          font-family: PingFangSC-Medium, PingFang SC;
          font-weight: 500;
          color: #333333;
          line-height: 21px;
          margin-left: 13px;
        }

        &-input {
          width: 94.66%;
          margin: 0 auto 14px;
          border-bottom: 1px solid #eeeeee;
          padding-bottom: 10px;

          input {
            width: 100%;
            font-size: 22px;
            font-family: Roboto-Medium, Roboto;
            font-weight: 500;
            color: #333333;
            line-height: 25px;
          }

          input::placeholder {
            font-size: 14px;
            font-family: PingFang-SC-Medium, PingFang-SC;
            font-weight: 500;
            color: #9b9b9b;
            line-height: 20px;
          }

          .phone-operator {
            font-size: 14px;
            font-family: PingFang-SC-Medium, PingFang-SC;
            font-weight: 500;
            color: #9b9b9b;
            line-height: 20px;
            position: absolute;
            letter-spacing: 1px;
            transform: translateY(-22px);
            right: 21px;
          }
        }

        &-operator {
          width: 94.66%;
          display: flex;
          align-items: center;
          justify-content: space-around;
          border-radius: 2px;
          background: #fef8ed;
          margin: auto auto 14px;

          &-box {
            width: 33.33%;
            height: 40px;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.25s;
            background: none;

            .icon {
              width: 23px;
              height: 23px;
            }

            .text {
              font-size: 14px;
              margin-left: 4px;
              font-family: PingFang-SC-Bold, PingFang-SC;
              font-weight: 400;
              line-height: 14px;
              color: #222222;
            }
          }

          .box-selected {
            transition: all 0.25s;
            background: #ffffff;
            border-radius: 4px 4px 0px 0px;

            .text {
              font-weight: bold;
            }
          }
        }

        &-price {
          width: 94.66%;
          display: flex;
          align-items: center;
          margin: 9px auto;
          flex-flow: row wrap;
          &-box:nth-child(3n) {
            margin-right: 0;
          }
          &-box {
            width: 103px;
            height: 68px;
            border-radius: 4px;
            background: #f7f7f7;
            text-align: center;
            border: 1px solid rgba(255, 255, 255, 0);
            transition: all 0.15s;
            color: #222222;
            margin-right: 9px;
            margin-bottom: 9px;
            .new-price {
              margin-top: 10px;
              font-size: 20px;
              font-family: PingFangSC-Medium, PingFang SC;
              font-weight: 500;
              line-height: 28px;
            }

            .unit {
              font-size: 16px;
              font-weight: 500;
            }

            .sell-price {
              font-size: 13px;
              font-family: PingFangSC-Regular, PingFang SC;
              font-weight: 400;
              line-height: 18px;
              color: #666666;
            }
          }

          .box-check {
            transition: all 0.15s;
          }
        }
      }

      // 商品价格
      &-price {
        width: 94.66%;
        margin: 14px auto;
        background: #ffffff;
        border-radius: 6px;

        &-original {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 14px;

          .text {
            font-size: 3.8px;
            color: #363636;
          }

          .number {
            font-size: 14px;
            color: #363636;
          }

          .coupon-box {
            display: flex;
            align-items: center;

            .right-arrow {
              width: 8px;
              height: 8px;
              border-right: 1px solid #a1a1a1;
              border-bottom: 1px solid #a1a1a1;
              transform: rotate(-45deg);
            }
          }
        }

        &-final {
          margin-top: -8px;
          line-height: 34px;
          text-align: right;
          padding-right: 14px;
          color: #363636;

          .text {
            font-size: 12px;
            font-weight: 500;
          }

          .unit {
            font-size: 10px;
            font-weight: 550;
          }

          .number {
            font-size: 14px;
            font-weight: 550;
          }
        }
      }

      // 选择支付方式
      &-pay {
        width: 94.66%;
        margin: 12px auto;
        background: #ffffff;
        border-radius: 6px;
        padding-top: 15px;

        &-title {
          margin: auto 15px;
          font-size: 16px;
          font-family: PingFangSC-Medium, PingFang SC;
          font-weight: 500;
          color: #333333;
          line-height: 22px;
        }

        .van-cell-group {
          background-color: rgba(255, 255, 255, 0) !important;
          border-radius: 6px;
          margin: 0;
        }

        .van-radio-title {
          display: flex;
          align-items: center;

          .pay_icon {
            width: 24px;
            height: 24px;
            margin-right: 13px;
          }

          .pay-text {
            font-size: 14px;
            font-family: PingFangSC-Regular, PingFang SC;
            font-weight: 400;
            color: #222222;
            line-height: 22px;
          }
        }
      }

      // 提示
      &-tips {
        width: 94.66%;
        margin: auto;
        background: #ffffff;
        border-radius: 6px;
        margin-bottom: 10px;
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

      //  购买按钮
      &-button {
        width: 100%;
        background: #ffffff;
        position: fixed;
        height: 51px;
        bottom: 0;

        .price-box {
          width: 52%;
          height: 100%;
          float: left;

          .price {
            font-size: 16px;
            margin: 7px 15px 0;
            font-family: SFPro-Bold, SFPro;
            line-height: 19px;
            font-weight: bold;
            color: #222222;
          }

          .unit {
            font-size: 12px;
            font-family: SFPro-Bold, SFPro;
            font-weight: bold;
            color: #222222;
          }

          .face_price {
            font-size: 11px;
            font-family: PingFangSC-Regular, PingFang SC;
            line-height: 16px;
            margin-left: 16px;
            font-weight: 400;
            color: #a8a8a8;
          }
        }

        .button {
          width: 48%;
          height: 100%;
          justify-content: center;
          align-items: center;
          display: flex;
          float: right;

          font-size: 18px;
          font-family: PingFangSC-Medium, PingFang SC;
          font-weight: 500;
          color: #ffffff;
        }
        .button.disabled {
          background: #969799 !important;
        }
      }
    }
  }
}
.nav-right {
  font-size: 14px;
  font-weight: 500;
  color: #363636;
  position: absolute;
  width: 120px;
  left: -30px;
}
</style>
