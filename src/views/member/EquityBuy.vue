<template>
  <div class="equity-buy-page">
    <navigation-bar :pageName="product.parentProductName + '充值'" :onLeftClickFn="onBackClick" />
    <div class="equity-buy-page-context" :class="{ 'iphonex-bottom': false }">
      <div class="product">
        <img :src="product.parentProductImg" /><span>{{ product.parentProductName }}</span>
      </div>
      <div v-if="product.children" class="product-list">
        <swiper :slidesPerView="2.3" class="mySwiper" @click="onProduct">
          <swiper-slide v-for="(item, index) in product.children" :key="index">
            <div class="product-content" :class="{ active: index === active }">
              <img :src="item.productImg" />
              <div class="product-info">
                <div class="name">{{ item.productName }}</div>
                <div class="sale-price"><span>￥</span>{{ item.price }}</div>
                <div class="face-value">
                  官方价格：<span class="text-del">￥{{ formatMoney(item.faceValue) }}</span>
                </div>
              </div>
            </div>
          </swiper-slide>
        </swiper>
      </div>
      <div class="product-type">
        <div v-if="product.parentDataType === 'NUM'" class="num solid-bottom">
          <div class="num-left">购买份数</div>
          <van-stepper v-model="num" min="1" />
        </div>
        <div v-if="product.parentDataType === 'ACCT'" class="acct">
          <div class="label">充值号码</div>
          <div class="input solid-bottom">
            <input
              v-model="phoneNumber"
              placeholder="请输入手机号"
              type="tel"
              :maxlength="11"
              @input="listenPhoneInput"
            />
          </div>
          <!-- <div class="coupon">
            <div class="label">
              <img src="@/assets/images/member/equity-coupon-icon.png">优惠券
            </div>
            <div class="content">
              无可用优惠券<van-icon name="arrow" />
            </div>
          </div> -->
        </div>
      </div>
      <div class="product-detail">
        <!-- <div class="title">商品详情</div> -->
        <div
          class="text"
          v-html="`<div style='font-size:16px;line-height:20px;'>${product.parentDesc}</div>`"
        ></div>
      </div>
    </div>
    <div :class="{ 'iphonex-bottom': false }" class="page-body-button">
      <div class="price-box" v-if="product.children">
        <div class="price">
          <span class="unit">￥</span>{{ formatMoney(product.children[active].price) }}
        </div>
        <div class="face_price">
          官方价：<span class="text-del"
            >￥{{ formatMoney(product.children[active].faceValue) }}</span
          >
        </div>
        <!-- <div class="line"></div> -->
      </div>
      <div :class="`button theme-bg`" @click="submitPayNow">立即购买</div>
    </div>
  </div>
</template>

<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue'
import 'swiper/css'
import NavigationBar from '@/components/NavigationBar'
import { getEuqityProduct, submitEuqityOrder } from '@/api/member'
import { Dialog, Toast } from 'vant'
import { useUserStore } from '@/stores'
const userStore = useUserStore()
const { proxy } = getCurrentInstance()
const isIphoneX = window.isIphoneX
const store = useStore()
const route = useRoute()
const router = useRouter()

const productId = ref(null)
const active = ref(0)
const phoneNumber = ref('')
const num = ref(1)
const isCheckPhone = ref(false) // 已输入手机号
const onBackClick = () => {
  router.go(-1)
}
const data = reactive({
  product: {}
})
const { product } = toRefs(data)
const onProduct = event => {
  active.value = event.clickedIndex
}
// 手机号码校验
const listenPhoneInput = () => {
  if (phoneNumber.value.length === 11) {
    if (!proxy.validPhone(phoneNumber.value)) {
      Toast.fail('请正确输入手机号码')
    } else {
      isCheckPhone.value = true // 显示隐藏内容
    }
  } else {
    isCheckPhone.value = false // 隐藏内容
  }
}
// 提交订单
const submitPayNow = () => {
  const productId = product.value.children[active.value].id
  if (route.query.hasBuy == 'false') {
    Toast('请购买会员')
    return
  }
  if (route.query.hasVip == 'false') {
    Toast('请购买会员')
    return
  }
  if (product.value.parentDataType === 'ACCT') {
    //账号类
    if (isCheckPhone.value) {
      // 弹窗提示
      Dialog.confirm({
        title: '请确保账号无误，充值后将无法退换',
        message: `<div style="font-size: 21px;font-family: SFPro-Regular, SFPro;font-weight: 400;color: #222222;">${phoneNumber.value}</div>`,
        confirmButtonColor: '#FF772B',
        allowHtml: true
      })
        .then(() => {
          // on confirm
          const params = {
            acctId: phoneNumber.value,
            productId: productId
          }
          submitEuqityOrder({ virtualMsg: params }).then(res => {
            const { rspCode, data, rspMsg } = res
            router.push(
              '/cashier?orderId=' + data.orderId + '&orderSource=' + proxy.$global.CASHIER_EQUITY
            )
          })
        })
        .catch(() => {
          // on cancel
        })
    } else {
      Toast('请正确填写手机号码')
    }
  } else {
    const params = { num: num.value, productId }
    submitEuqityOrder({ virtualMsg: params }).then(res => {
      const { rspCode, data, rspMsg } = res
      router.push(
        '/cashier?orderId=' + data.orderId + '&orderSource=' + proxy.$global.CASHIER_EQUITY
      )
    })
  }
}
onMounted(() => {
  productId.value = route.query.id
  getEuqityProduct({ parentId: productId.value }).then(res => {
    product.value = res.data
    if (res.data.parentDataType === 'NUM') {
      isCheckPhone.value = true
    }
  })
})
</script>

<style lang="scss" scoped>
.equity-buy-page {
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  position: absolute;
  &-context {
    flex-grow: 1;
    overflow: hidden;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    .product {
      display: flex;
      align-items: center;
      margin-top: 10px;
      margin-left: 10px;
      img {
        width: 50px;
        height: 50px;
        margin-right: 12px;
      }
      span {
        font-size: 18px;
        font-weight: 500;
        color: #333333;
      }
    }
    .product-list {
      margin-top: 10px;
      margin-left: 10px;
      .mySwiper {
        width: 100%;
        .swiper-slide {
          .product-content.active {
            border: 2px solid #ffd250;
          }
          .product-content {
            border: 1px solid rgba(200, 200, 200, 0.25);
            background: #ffffff;
            border-radius: 4px;
            width: 150px;
            img {
              width: 150px;
              height: 150px;
              display: block;
            }
            .product-info {
              padding: 8px 10px;
              padding-right: 0;
              .name {
                font-size: 13px;
                font-family: PingFangSC-Regular, PingFang SC;
                font-weight: 400;
                color: #222222;
                line-height: 19px;
              }
              .sale-price {
                margin-top: 6px;
                font-size: 16px;
                font-family: SFPro-Bold, SFPro;
                font-weight: bold;
                color: #e70900;
                line-height: 19px;
                span {
                  font-size: 12px;
                }
              }
              .face-value {
                font-size: 12px;
                transform: scale(0.85);
                transform-origin: left center;
                font-weight: 400;
                color: #a8a8a8;
                line-height: 19px;
              }
            }
          }
        }
      }
    }
    .product-type {
      background: #ffffff;
      border-radius: 6px;
      margin: 10px 10px 10px 10px;
      .num {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding-bottom: 10px;
        margin: 18px 17px;
        .num-left {
          font-size: 16px;
          font-weight: 500;
          color: #333333;
        }
      }
      .acct {
        padding: 14px;
        .label {
          font-size: 14px;
          font-weight: 500;
          color: #333333;
        }
        .input {
          padding-top: 3px;
          input {
            font-size: 18px;
            font-family: PingFangSC-Regular, PingFang SC;
            font-weight: 400;
            padding: 10px 7px;
          }
          input::-webkit-input-placeholder {
            color: #e0e0e0;
          }
        }
      }
      .coupon {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-top: 13px;
        .label {
          display: flex;
          align-items: center;
          img {
            width: 18px;
            height: 15px;
            margin-right: 3px;
          }
          font-size: 14px;
          font-weight: 500;
          color: #363636;
        }
        .content {
          font-size: 14px;
          font-family: PingFangSC-Regular, PingFang SC;
          font-weight: 400;
          color: #a8a8a8;
        }
      }
    }
    .product-detail {
      padding: 13px;
      margin: 0 10px;
      background: #ffffff;
      border-radius: 6px;
      margin-bottom: 100px;
      .title {
        font-size: 15px;
        font-weight: 500;
        color: #363636;
        line-height: 21px;
      }
      .text {
        padding-top: 10px;
        font-size: 16px;
        line-height: 20px;
        ol {
          list-style-type: decimal;
        }
      }
    }
  }
}
.page-body-button {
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
</style>
