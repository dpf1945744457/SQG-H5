<template>
  <div class="gift-bag-page">
    <van-sticky>
      <navigation-bar pageName="分期购物" :is-show-back="true" :is-back="true"></navigation-bar>
      <van-notice-bar
        v-if="quotaData.cashSuccCount > 0 || quotaData.applyVerifyCount > 0"
        left-icon="volume-o"
        :scrollable="false"
      >
        <van-swipe
          vertical
          class="notice-swipe"
          :autoplay="3000"
          :touchable="false"
          :show-indicators="false"
        >
          <van-swipe-item v-if="quotaData.cashSuccCount > 0"
            >你有{{ quotaData.cashSuccCount }}笔消费分期订单使用中，请按时还款</van-swipe-item
          >
          <van-swipe-item v-if="quotaData.applyVerifyCount > 0"
            >您有{{ quotaData.applyVerifyCount }}笔消费分期订单审核中，请耐心等待</van-swipe-item
          >
        </van-swipe>
      </van-notice-bar>
    </van-sticky>
    <div class="gift-bag-page-context" :class="{ 'iphonex-bottom': false }">
      <div class="top">
        <div class="user-info">
          <div class="label">
            {{ quotaData.creditStatus === 'SUCC' ? '可用额度（元）' : '最高额度（元）' }}
          </div>
          <div class="amount" v-if="quotaData.creditStatus === 'SUCC' || !quotaData.creditStatus">
            {{ quotaData.creditStatus ? formatMoney(quotaData.balance, 0) : formatMoney(20000, 0) }}
          </div>
          <div :class="`amount text`" v-else-if="quotaData.creditStatus === 'FAIL'">
            {{ quotaData.creditStatus === 'NON' ? formatMoney(20000, 0) : '审核未通过' }}
          </div>
          <div :class="`amount ${quotaData.creditStatus === 'APPLY' ? 'text' : ''}`" v-else>
            {{ quotaData.creditStatus === 'NON' ? formatMoney(20000, 0) : '申请审核中' }}
          </div>
          <div :class="`tips ${quotaData.creditStatus === 'APPLY' ? 'text' : ''}`">
            专享礼包分期、限时免息、可回收、可转赠
          </div>
          <div v-if="quotaData.creditStatus === 'SUCC'" class="btn theme-text" @click="toBill">
            查账单
          </div>
          <div class="btn theme-text" v-else @click="toActive">
            {{ quotaData.creditStatus === 'FAIL' ? '重新申请' : '激活额度' }}
          </div>
        </div>
        <div v-if="quotaData.nextPreAmount > 0 && quotaData.cashSuccCount > 0" class="next-quota">
          <div class="quota-tags">按时还款福利</div>
          <div class="top-line"></div>
          <div class="text-label">下期预估额度</div>
          <div class="text-quota">{{ quotaData.nextPreAmount }}</div>
        </div>
        <div class="action" v-if="funcGroup.length > 0">
          <div
            class="action-item"
            v-for="(item, index) in funcGroup"
            :key="index"
            @click="$funcRouter(item)"
          >
            <img :src="item.icon" />
            <div class="text">{{ item.name }}</div>
          </div>
        </div>
      </div>
      <div class="member">
        <div class="title">下单步骤</div>
        <!-- <div v-if="swiperDatas.length>0">
          <my-swiper :swiperDatas="swiperDatas"></my-swiper>
        </div> -->
        <div class="member-flow">
          <img src="@/assets/images/my/card-bag-step.png" />
          <div class="member-title">
            <img src="@/assets/images/my/member-icon.png" /><span>闪趣购提货卡 超值礼包</span>
          </div>
          <div class="member-tips">送京东E卡+豪华大礼品等多项专属权益</div>
        </div>
      </div>
      <gift-gag-goods />
    </div>
    <member-popup ref="memberPopupRef" scene-code="GIFT_BILL" @cancel="memberCancel" />
    <credit-loading ref="loadingRef" />
    <refuse-popup
      v-if="quotaData && quotaData.allowTime"
      ref="refusePopupRef"
      :allow-time="quotaData.allowTime"
    />
  </div>
</template>

<script setup>
import NavigationBar from '@/components/NavigationBar'
import MemberPopup from '@/components/MemberPopup'
import MySwiper from '@/components/MySwiper'
import GiftGagGoods from '@/components/GiftGagGoods'
import CreditLoading from '@/components/CreditLoading'
import { getFunGroup } from '@/api/home'
import { getAdList } from '@/api/base'
import { creditQuota2, getProductQuota } from '@/api/customer'
import { Toast } from 'vant'
import RefusePopup from '@/views/cashier/components/RefusePopup'
import { useUserStore } from '@/stores'
const userStore = useUserStore()
const { proxy } = getCurrentInstance()
const isIphoneX = window.isIphoneX
const route = useRoute()
const router = useRouter()
const store = useStore()

const funcGroup = ref([])
const memberUrl = ref('')
const swiperDatas = ref([])
const memberPopupRef = ref(null)
const refusePopupRef = ref(null)
const loadingRef = ref(null)
const data = reactive({
  memnerInfo: {},
  curGoods: {},
  quotaData: {}
})
const { memnerInfo, curGoods, quotaData } = toRefs(data)
const toActive = () => {
  if (userStore.info.flow === proxy.$global.USER_FLOW_FINISH) {
    if (
      quotaData.value.creditStatus === 'NON' ||
      (quotaData.value.creditStatus === 'FAIL' && new Date().getTime() >= quotaData.value.allowTime)
    ) {
      // 授信
      loadingRef.value.show = true
      creditQuota2({
        requestType: 'credit',
        id: quotaData.value.productId
      }).then(res => {
        setTimeout(() => {
          loadingRef.value.show = false
          getProductQuota({ productType: 'CONSUME' }).then(res => {
            quotaData.value = res.data[0]
          })
        }, 1500)
      })
    } else if (
      quotaData.value.creditStatus === 'FAIL' &&
      new Date().getTime() < quotaData.value.allowTime
    ) {
      refusePopupRef.value.show = true
    } else {
      Toast('申请审核中！')
    }
  } else {
    const name =
      userStore.info.flow === proxy.$global.USER_FLOW_INFO
        ? proxy.$global.USER_FLOW_INFO_NAME
        : proxy.$global.USER_FLOW_IDCARD_NAME
    localStorage.setItem(proxy.$global.LOCAL_CREDIT_PRODUCT, quotaData.value.productId) // 实名授信通道
    router.push({ name, params: { backUrl: '/my/gift-bag' } })
  }
}
const onLocation = key => {
  if (userStore.info) {
    let url =
      'https://m.hntxxy.com/gj/index.html?txxychannel=REN0a1lXTzBXazVoaW5mVk9Kb3JLdz09&txxysp=1#/?remainder=1'
    if (key === 'huishou') {
      url = 'https://aiyong.szqk-tech.com/sale-m/20210820-jde.html#/jdhs'
    }
    proxy.appOtherWebView(url)
  } else {
    toLogin()
  }
}
const onBackClick = () => {
  router.go(-1)
}
//账单
const toBill = () => {
  loginValid(() => {
    router.push('/my/bill')
  })
}
// 点击商品
const handleGoods = item => {
  curGoods.value = {}
  if (item.vipBuyFlag === 'Y') {
    // 会员商品
    loginValid(() => {
      curGoods.value = item
      const result = memberPopupRef.value.memberCheck()
      if (!result) {
        proxy.$goodsRouter(item)
      }
    })
  } else {
    proxy.$goodsRouter(item)
  }
}
// 放弃开通会员
const memberCancel = () => {
  proxy.$goodsRouter(curGoods.value)
}
// 判断登录
const loginValid = callback => {
  if (userStore.info) {
    callback()
  } else {
    toLogin()
  }
}
const toLogin = () => {
  proxy.appLogin()
}
onMounted(() => {
  if (userStore.info) {
    // 授信额度
    if (userStore.info.flow === proxy.$global.USER_FLOW_FINISH) {
      getProductQuota({ productType: 'CONSUME' }).then(res => {
        quotaData.value = res.data[0]
      })
    }
  } else {
    toLogin()
  }
  getAdList({ regionType: [proxy.$global.AD_POSITION_GIFTBAG] }).then(res => {
    if (res.data && JSON.stringify(res.data) !== '{}') {
      swiperDatas.value = res.data[proxy.$global.AD_POSITION_GIFTBAG]
    }
  })
  // 功能组
  getFunGroup({ funcRegion: proxy.$global.ICON_FUN_GIFTBAG }).then(res => {
    funcGroup.value = res.data
  })
})
</script>

<style lang="scss" scoped>
.gift-bag-page {
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  position: absolute;
  .page-title {
    display: flex;
    flex: 1;
    justify-content: center;
    align-items: center;
    font-size: 18px;
  }
  &-context {
    flex-grow: 1;
    overflow: hidden;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    .top {
      background: #ffffff;
      padding-top: 10px;
      .user-info {
        margin: 0 10px;
        height: 130px;
        background: url('@/assets/images/installment-bg.png');
        background-size: 100% 100%;
        padding: 0 15px;
        position: relative;
        .label {
          padding-top: 24px;
          font-size: 12px;
          font-family: PingFangSC-Regular, PingFang SC;
          font-weight: 400;
          color: #ffffff;
          line-height: 17px;
        }
        .amount {
          font-size: 35px;
          font-family: DINAlternate-Bold, DINAlternate;
          font-weight: bold;
          color: #ffffff;
          line-height: 41px;
          margin-top: 8px;
        }
        .amount.text {
          font-size: 22px;
          line-height: 41px;
        }
        .tips {
          font-size: 12px;
          font-family: PingFangSC-Regular, PingFang SC;
          font-weight: 400;
          color: #ffffff;
          line-height: 17px;
          margin-top: 7px;
        }
        .tips.text {
          margin-top: 15px;
        }
        .btn {
          position: absolute;
          right: 20px;
          top: calc(50% - 19px);
          width: 108px;
          height: 38px;
          line-height: 38px;
          background: #ffffff;
          border-radius: 19px;
          text-align: center;
          font-size: 15px;
          font-family: PingFang-SC-Bold, PingFang-SC;
          font-weight: bold;
        }
      }
      .next-quota {
        background: #fcfbf5;
        border-radius: 8px;
        border: 1px solid #faf3ef;
        margin: 10px;
        text-align: center;
        position: relative;
        padding-bottom: 14px;
        .quota-tags {
          position: absolute;
          left: calc(50% - 50px);
          width: 100px;
          height: 23px;
          background: linear-gradient(90deg, #facea9 0%, #fbe9d1 50%, #f7d7b2 100%);
          border-radius: 0px 0px 14px 14px;
          font-size: 13px;
          line-height: 23px;
          font-weight: normal;
          font-family: FZPSZHUNHJW--GB1-0, FZPSZHUNHJW--GB1;
          color: #a43f1b;
        }
        .top-line {
          height: 2px;
          background: linear-gradient(90deg, #ffffff 0%, #a43f1b 50%, #ffffff 100%);
          border-radius: 1px;
        }
        .text-label {
          font-size: 12px;
          color: #696a6c;
          line-height: 17px;
          margin-top: 29px;
        }
        .text-quota {
          font-size: 28px;
          font-weight: bold;
          color: #222222;
          line-height: 34px;
        }
      }
      .action {
        display: flex;
        margin: 20px 0;
        .action-item {
          flex: 0 0 25%;
          text-align: center;
          img {
            width: 40px;
            height: 40px;
            display: block;
            margin: 0 auto;
          }
          .text {
            margin-top: 6px;
            font-size: 12px;
            font-family: PingFangSC-Regular, PingFang SC;
            font-weight: 400;
            color: #000000;
            line-height: 17px;
          }
        }
      }
    }
    .member {
      margin: 10px;
      background: #ffffff;
      border-radius: 8px;
      padding: 0 15px;
      .title {
        padding: 10px 0;
      }
      img {
        width: 100%;
      }
      .member-flow {
        margin: 15px 5px;
        margin-top: 0px;
        .member-title {
          display: flex;
          align-items: center;
          margin-top: 18px;
          img {
            width: 19px;
            height: 20px;
          }
          span {
            font-size: 15px;
            font-family: PingFang-SC-Bold, PingFang-SC;
            font-weight: bold;
            color: #000000;
            margin-left: 4px;
          }
        }
        .member-tips {
          margin-top: 5px;
          font-size: 12px;
          font-family: PingFangSC-Regular, PingFang SC;
          font-weight: 400;
          color: #626262;
          line-height: 17px;
        }
      }
    }
  }
}
.title {
  font-size: 15px;
  font-family: PingFang-SC-Bold, PingFang-SC;
  font-weight: bold;
  color: #000000;
  line-height: 21px;
}
.goods-title {
  .member-price {
    display: inline-block;
    font-size: 12px;
    transform: scale(0.8);
    transform-origin: left center;
    font-weight: 400;
    color: #ffffff;
    background: #e9362e;
    border-radius: 2px;
    padding: 1px 3px;
  }
}
.goods-sales-price {
  .big-number {
    font-size: 18px !important;
  }
}
.goods-info-top .goods-label {
  display: flex;
  .scale {
    border-radius: 2px;
    border: 1px solid #e9362e;
    font-size: 12px;
    transform: scale(0.8);
    transform-origin: left top;
    padding: 1px 3px;
    color: #e9362e;
    margin-top: 4px;
  }
}
.notice-swipe {
  height: 35px;
  line-height: 35px;
}
</style>
