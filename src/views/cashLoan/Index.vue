<template>
  <div :class="`borrow-money-page ${quotaData.creditStatus === 'PASS' ? 'credit' : 'non-credit'}`">
    <navigation-bar
      pageName="悦享付"
      is-back
      :style="{ background: 'inherit', color: 'white', border: 'none' }"
    ></navigation-bar>
    <div class="borrow-money-page-content" :class="{ 'iphonex-bottom': isIphoneX }">
      <van-pull-refresh class="text-white" v-model="loading" @refresh="onRefresh">
        <div class="borrow-content">
          <credit-content
            v-if="quotaData.creditStatus === 'PASS'"
            v-model="quotaData"
            :order-info="orderInfo"
            @onCashLoan="onCashLoan"
            @toCashSupplement="toCashSupplement"
            @toRepayment="toRepayment"
          />
          <non-credit-content v-else v-model="quotaData" @onCashLoan="onCashLoan" />
        </div>
        <introduction v-if="quotaData.creditStatus === 'PASS'" />
        <div v-if="swiperDatas.length > 0" class="swiper-wrapper">
          <my-swiper :swiperDatas="swiperDatas"></my-swiper>
        </div>
        <!-- <div class="vhtml-content" v-html="product.content"></div> -->
        <div class="bottom-text">
          推荐贷款产品的最高额度以各产品历史授信额度综合测算，仅供参考，具体额度请以第三方产品批准为准
        </div>
      </van-pull-refresh>
    </div>
    <van-popup v-model:show="showCashSupplement" round position="bottom" closeable>
      <div class="cash-supplement-content">
        <div class="title">重要提示</div>
        <div class="decs">
          <div>请完善您的个人信息</div>
          <div>实名信息必须跟平台一致才能提现成功哦！</div>
        </div>
        <div class="supplement-btn" @click="toCashSupplement">补充信息</div>
      </div>
    </van-popup>
    <van-popup class="ad-popup" v-model:show="loadingShow">
      <div class="loading-img">
        <img class="popup-img" src="@/assets/images/loading-gif.gif" />
      </div>
    </van-popup>
    <member-popup ref="memberPopupRef" scene-code="CASH_BILL"></member-popup>
    <van-popup round v-model:show="authorizeShow">
      <div class="authorize-popup">
        <div class="title">额度激活说明</div>
        <div class="content">
          <div class="p1">您正在申请借款、请您充分阅读提示内容</div>
          <div class="p2">1、额度评估时需要查询您的设备信息，有助于提升通过率，请您授权操作；</div>
          <div class="p2">
            2、审核过程中，本平台客服及合作方不会单独向用户收费或要求线下打款，谨防诈骗。
          </div>
        </div>
        <div class="btn-wrapper">
          <div class="btn text-black cancel" @click="authorizeShow = false">放弃授权</div>
          <div class="btn text-white theme-bg confirm" @click="authorizeGet">去授权获得额度</div>
        </div>
      </div>
    </van-popup>
    <invalid-popup ref="invalidPopupRef" v-model="quotaData" @moreProduct="moreProduct" />
  </div>
</template>

<script setup name="cashLoan">
import NavigationBar from '@/components/NavigationBar'
import MemberPopup from '@/components/MemberPopup'
import { listProduct, productContent } from '@/api/product'
import { getAdList } from '@/api/base'
import { creditQuota2, saveContacts } from '@/api/customer'
import { listOrder, getUrl } from '@/api/cashloan'
import MySwiper from '@/components/MySwiper'
import CreditContent from './components/CreditContent'
import NonCreditContent from './components/NonCreditContent'
import Introduction from './components/Introduction'
import InvalidPopup from './components/InvalidPopup'
import { getDateFromString } from '@/utils/common'
import { Toast } from 'vant'
import { useUserStore } from '@/stores'
const userStore = useUserStore()

const { proxy } = getCurrentInstance()
const store = useStore()
const isIphoneX = window.isIphoneX
const swiperDatas = ref([])
const route = useRoute()
const router = useRouter()
const showCashSupplement = ref(false)
const supplementUrl = ref('')
const repaymentUrl = ref('')
const guideProduct = ref([])
const loadingShow = ref(false)
const memberPopupRef = ref(null)
const invalidPopupRef = ref(null)
const authorizeShow = ref(false)
const loading = ref(false) // 下拉刷新
const data = reactive({
  quotaData: {},
  lastOrder: {},
  product: {},
  orderInfo: {}
})
const { quotaData, lastOrder, product, orderInfo } = toRefs(data)

onMounted(() => {
  getAdList({ regionType: [proxy.$global.AD_POSITION_BORROW] }).then(res => {
    if (res.data && JSON.stringify(res.data) !== '{}') {
      swiperDatas.value = res.data[proxy.$global.AD_POSITION_BORROW]
    }
  })
  // 获取产品信息
  productContent({ id: proxy.$global.CASHLOAN_PRODUCT }).then(res => {
    product.value = res.data
  })
  // 授信查询
  getCreditQuota('query')
  // 订单列表
  listOrder({
    pageSize: 1,
    pageNum: 1,
    productId: proxy.$global.CASHLOAN_PRODUCT
  }).then(res => {
    if (res.data && res.data.detailStatus) {
      orderInfo.value = res.data
      const status = orderInfo.value.detailStatus
      if (status === 'CASH_SUCC' || status === 'CASH_SUPPLEMENT') {
        // 查询还款url
        getUrl({
          urlType: status === 'CASH_SUCC' ? 'repayment' : 'supplement',
          detailId: orderInfo.value.detailId
        }).then(res => {
          if (status === 'CASH_SUCC') {
            repaymentUrl.value = res.data
          } else {
            supplementUrl.value = res.data
          }
        })
      }
    }
  })
  // 获取通讯录
  // window.getPhoneInfo = getPhoneInfo
  // window.getLocationInfo = getLocationInfo
  proxy.$receiveMessageFromApp('getPhoneInfo', getPhoneInfo)
  proxy.$receiveMessageFromApp('getLocationInfo', getLocationInfo)
})
// 下拉刷新
const onRefresh = () => {
  // 授信查询
  getCreditQuota('query', null, true)
}
// 授信额度失效跳转
const moreProduct = () => {
  proxy.$menuRouter('/product/recommend')
}
const onBackClick = () => {
  router.go(-1)
}
const onMemberNext = () => {
  // 之前取的是channelId,现在更改为bankcardChnlId
  router.push('/cash-loan-detail?channelId=' + product.value.bankcardChnlId)
}
// 借款
const onCashLoan = () => {
  if (quotaData.value.creditStatus === 'UNREALNAME') {
    // 去授信
    const name =
      userStore.info.flow === proxy.$global.USER_FLOW_INFO
        ? proxy.$global.USER_FLOW_INFO_NAME
        : proxy.$global.USER_FLOW_IDCARD_NAME
    localStorage.setItem(proxy.$global.LOCAL_CREDIT_PRODUCT, proxy.$global.CASHLOAN_PRODUCT) // 实名授信通道
    router.push({ name, params: { backUrl: '/cash-loan' } })
  } else if (
    quotaData.value &&
    (quotaData.value.creditStatus === 'NON' ||
      quotaData.value.creditStatus === 'INVALID' ||
      quotaData.value.creditStatus === 'NOPASS')
  ) {
    // 未授信、审核不通过、已失效
    if (
      (quotaData.value.creditStatus === 'INVALID' || quotaData.value.creditStatus === 'NOPASS') &&
      new Date().getTime() < quotaData.value.allowTime
    ) {
      invalidPopupRef.value.show = true
    } else {
      authorizeShow.value = true
    }
    // 经纬度
  } else if (quotaData.value && quotaData.value.creditStatus === 'PASS') {
    const result = memberPopupRef.value.memberCheck()
    if (!result) {
      onMemberNext()
    }
  } else if (
    quotaData.value.creditStatus === 'APPLY' ||
    quotaData.value.creditStatus === 'VERIFY'
  ) {
    Toast('授信申请中')
  }
}
// 发起授权
const authorizeGet = () => {
  authorizeShow.value = false
  // 获取经纬度、通讯录
  if (userStore.info.contactsFlag !== 'Y') {
    // 通讯录
    // uni.postMessage({
    //   data: {
    //     action: 'getPhoneInfo'
    //   }
    // })
    proxy.$sendMessageToApp('getPhoneInfo')
  }
  // 经纬度、
  // uni.postMessage({
  //   data: {
  //     action: 'getLocationInfo'
  //   }
  // })
  proxy.$sendMessageToApp('getLocationInfo')
}
// 不强制会员即直接跳转
const memberCancel = () => {
  onMemberNext()
}
const toQuotaRouter = () => {
  router.push('/my/quota')
}
// 补充信息
const toCashSupplement = () => {
  if (supplementUrl.value) {
    proxy.appOtherWebView(supplementUrl.value)
  }
}
const toRepayment = () => {
  router.push('/my/bill')
}
// const toRepayment = () => {
//   router.push('/cash-loan-order')
// }
// 失败的跳转
const showLoading = () => {
  loadingShow.value = true
  setTimeout(() => {
    listProduct({ regionType: proxy.$global.GUIDE_LOAN_PRODUCT }).then(res => {
      loadingShow.value = false
      if (res.data.topProductList.length > 0) {
        guideProduct.value = res.data.topProductList
      } else {
        guideProduct.value = res.data.productList
      }
      proxy.$productRouter(guideProduct.value[0], true)
    })
  }, 2000)
}
// 授信查询或提交
const getCreditQuota = (requestType, useDevice, loadingFlag) => {
  creditQuota2({
    requestType: requestType,
    id: proxy.$global.CASHLOAN_PRODUCT,
    useDevice
  }).then(res => {
    if (res.data) {
      let time = 0
      if (requestType === 'query') {
        if (res.data.creditStatus === 'PASS') {
          // 倒计时时间
          time =
            new Date(Date.parse(res.data.invalidDay.replace(/-/g, '/'))).getTime() -
            new Date().getTime()
        }
        if (loadingFlag) {
          // 下拉刷新
          loading.value = false
        }
      }
      quotaData.value = res.data
      quotaData.value.time = time
      if (useDevice) {
        Toast.success('授信提交成功')
      }
    }
  })
}
// 通讯录回调
const getPhoneInfo = data => {
  if (data && data.length > 0) {
    saveContacts({ contacts: data }).then(res => {
      // userStore.GetInfo();
      proxy.$sendMessageToApp('reloadUser')
    })
  }
}
// 经纬度回调
const getLocationInfo = data => {
  getCreditQuota('credit', data).then(res => {
    router.go(0)
  })
}
</script>

<style lang="scss" scoped>
.borrow-money-page.non-credit {
  background: linear-gradient(180deg, #3276fe 0%, #508fff 45%, #679eff 74%, #d7e9ff 100%);
  background-repeat: no-repeat;
  background-size: 100% 376px;
}
.borrow-money-page.credit {
  background: url('@/assets/images/borrow-money-bg.png');
  background-repeat: no-repeat;
  background-size: 100% auto;
}

.borrow-money-page {
  width: 100%;
  height: 100%;
  overflow: hidden;
  position: absolute;
  display: flex;
  flex-direction: column;
  :deep(.nav-bar .center .page-title) {
    color: #ffffff;
  }
  &-content {
    flex-grow: 1;
    overflow-y: auto;
    .borrow-content {
      .explain {
        font-size: 13px;
        font-family: PingFangSC-Regular, PingFang SC;
        font-weight: 400;
        color: #d89e41;
        display: flex;
        align-items: center;
        line-height: 18px;
        background: #fef8ed;
        height: 35px;
      }
      .quota-wrapper {
        margin: 17px 15px 15px 15px;
        padding-bottom: 29px;
        background: #ffffff;
        border-radius: 8px;
        .text-decs {
          padding-top: 34px;
          font-size: 14px;
          font-family: PingFangSC-Regular, PingFang SC;
          font-weight: 400;
          color: #a1a1a1;
          line-height: 20px;
          text-align: center;
        }
        .quota {
          width: 100%;
          text-align: center;
          font-size: 46px;
          font-family: DINAlternate-Bold, DINAlternate;
          font-weight: bold;
          line-height: 55px;
          padding-bottom: 13px;
          margin-top: 5px;
        }
        .quota-desc {
          margin-top: 13px;
          font-size: 13px;
          font-family: PingFangSC-Regular, PingFang SC;
          color: #a1a1a1;
          line-height: 18px;
          text-align: center;
        }
        .apply-btn {
          width: 305px;
          margin: 0 auto;
          margin-top: 14px;
          height: 50px;
          border-radius: 4px;
          font-size: 18px;
          font-family: PingFangSC-Regular, PingFang SC;
          font-weight: 400;
          color: #ffffff;
          line-height: 50px;
          text-align: center;
        }
      }
    }
    .swiper-wrapper {
      margin: 0 15px;
    }
    .bottom-text {
      text-align: center;
      font-size: 12px;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      color: #a1a1a1;
      line-height: 17px;
      margin: 33px;
      margin-top: 5px;
    }
    .borrow-img-desc {
      display: block;
      margin: 15px;
      img {
        width: 100%;
      }
    }
  }
}
.cash-supplement-content {
  padding-bottom: 30px;
  .title {
    font-size: 18px;
    font-weight: 500;
    color: #363636;
    line-height: 23px;
    text-align: center;
    padding: 13px 0;
  }
  .decs {
    font-size: 15px;
    font-weight: 500;
    color: #363636;
    line-height: 21px;
    text-align: center;
  }
  .supplement-btn {
    margin: 25px 15px;
    height: 45px;
    line-height: 45px;
    text-align: center;
    background: #fe9a1f;
    border-radius: 22px;
    font-size: 18px;
    color: #ffffff;
  }
}
.loading-img {
  width: 187px;
  height: 187px;
  background: url('@/assets/images/loading-bg.png');
  background-size: 100% 100%;
  img {
    width: 100%;
  }
}
.authorize-popup {
  width: 260px;
  padding: 20px;
  padding-bottom: 28px;
  background: #ffffff;
  border-radius: 7px;
  .title {
    font-size: 16px;
    font-family: PingFang-SC-Bold, PingFang-SC;
    font-weight: bold;
    color: #222222;
    line-height: 22px;
    text-align: center;
  }
  .content {
    margin-top: 10px;
    font-size: 13px;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    color: #666666;
    line-height: 18px;
    .p1 {
      margin-top: 12px;
      margin-bottom: 10px;
      font-size: 14px;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      color: #363636;
      line-height: 20px;
    }
  }
  .btn-wrapper {
    display: flex;
    justify-content: space-between;
    margin-top: 18px;
    .cancel {
      border: 1px solid #cccccc;
    }
    .confirm {
      border: 1px solid #ff772b;
    }
    .btn {
      width: 120px;
      height: 40px;
      border-radius: 21px;
      background: #eeeeee;
      line-height: 40px;
      text-align: center;
      font-size: 14px;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
    }
  }
}
.van-pull-refresh__head {
  color: #ffffff;
}
</style>
