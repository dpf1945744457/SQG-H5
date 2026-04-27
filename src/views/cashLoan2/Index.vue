<template>
  <div :class="`borrow-money-page no-tailwind`">
    <navigation-bar
      class="top_nav"
      :class="
        quotaData.creditStatus === 'PASS' || (orderInfo.status && orderInfo.status !== 'SETTLE')
          ? 'pass'
          : ''
      "
      :isLine="false"
      pageName="我的额度"
      :onLeftClickFn="onBackClick"
    />
    <div
      class="content"
      :class="
        quotaData.creditStatus === 'PASS' || (orderInfo.status && orderInfo.status !== 'SETTLE')
          ? 'pass'
          : ''
      "
    >
      <template v-if="quotaData.creditStatus && hasOrderInfo && !gettingCreditQuota">
        <credit-content
          v-if="
            quotaData.creditStatus === 'PASS' || (orderInfo.status && orderInfo.status !== 'SETTLE')
          "
          v-model="quotaData"
          :order-info="orderInfo"
          @onCashLoan="onCashLoan"
          @toCashSupplement="toCashSupplement"
          @toRepayment="toRepayment"
        />
        <non-credit-content v-else v-model="quotaData" @onCashLoan="onCashLoan" />
      </template>
      <template v-else>
        <van-loading type="spinner" class="loadingData" color="#ffffff">
          数据加载中...
        </van-loading>
      </template>
      <!-- 产品导流页面 -->
      <BorrowMoneyProduct
        :list="productStore.productList"
        :regionTypeBorrow="regionTypeBorrow"
        class="more-product"
      />
      <!-- <introduction v-if="quotaData.creditStatus === 'PASS'" /> -->
      <introduction />
      <div v-if="swiperDatas.length > 0" class="swiper-wrapper">
        <my-swiper :swiperDatas="swiperDatas"></my-swiper>
      </div>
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
          <div class="btn text-black cancel" @click="authorizeRefuse">放弃授权</div>
          <div class="btn text-white theme-bg confirm" @click="authorizeGet">去授权获得额度</div>
        </div>
      </div>
    </van-popup>
    <invalid-popup ref="invalidPopupRef" v-model="quotaData" @moreProduct="moreProduct" />
    <!-- 绑卡弹框 -->
    <van-popup
      v-model:show="showBankCard"
      position="bottom"
      closeable
      :style="{ height: '25%', borderRadius: '15px 15px 0 0' }"
    >
      <div class="content-box">
        <div class="tip">重要提示</div>
        <div class="title">您暂未绑定收款卡，请先绑卡！</div>
        <van-button @click="toBindCardBill" class="btn">去绑卡</van-button>
      </div>
    </van-popup>
    <!-- 会员开通弹框 -->
    <van-popup v-model:show="showDialog" round style="background: transparent" @close="closePop">
      <div class="dialog-content" style="width: 335px; position: relative; padding-top: 30px">
        <img
          src="@/assets/images/dialogImg/one@2x.png"
          alt=""
          style="width: 100%"
          @click="buyMember"
        />
        <img
          src="@/assets/images/dialogImg/two@2x.png"
          alt=""
          style="position: absolute; width: 30px; height: 30px; top: 3px; right: 0"
          @click="showDialog = false"
        />
      </div>
    </van-popup>
    <!-- 开通会员弹框 -->
    <MemberRightExplain ref="MemberRightExplainRef" :hideBtn="false"></MemberRightExplain>
    <!-- 入会礼弹框开始 -->
    <div class="card-open-wrapper">
      <van-popup
        v-model:show="showCardOpen"
        style="background: transparent; width: 100%; padding-top: 20px"
        class="card-open-dialog"
      >
        <div class="popup-wrapper">
          <cardOpenDialog
            :vipList="vipList"
            @submitClick="submitClick"
            @moreClick="moreClick"
          ></cardOpenDialog>
          <img src="@/assets/images/dialogImg/two@2x.png" alt="" @click="showCardOpen = false" />
        </div>
      </van-popup>
    </div>
    <!-- 入会礼弹框结束 -->
    <!-- 兑换弹框开始 -->
    <submitAddress
      :show="showSubmitAddress"
      @confirmClick="confirmClick"
      @editAddress="editAddress"
      :listDataCard="listDataCard"
    ></submitAddress>
    <!-- 兑换弹框结束 -->
  </div>
</template>

<script setup name="cashLoan">
import { getMemberList } from '@/api/member'
import MemberRightExplain from '@/views/limit/components/MemberRightExplain.vue'
import { throttle } from '@/utils/common'
import BorrowMoneyProduct from '@/components/BorrowMoneyProduct'
import NavigationBar from '@/components/NavigationBar'
import MemberPopup from '@/components/MemberPopup'
import { getListProduct, productContent, getProductContent } from '@/api/product'
import { getAdList } from '@/api/base'
import { creditQuota2, saveContacts } from '@/api/customer'
import { bankCardList,bankCardTWOList } from '@/api/bankcard'
import { listOrder, getUrl } from '@/api/cashloan'
import MySwiper from '@/components/MySwiper'
import CreditContent from './components/CreditContent'
import NonCreditContent from '../cashLoan/components/NonCreditContent'
import Introduction from '../cashLoan/components/Introduction'
import InvalidPopup from '../cashLoan/components/InvalidPopup'
import cardOpenDialog from '@/views/my/quota/cardOpenDialog.vue'
import { getMemberInfo, submitMember, submitCard } from '@/api/member'
import submitAddress from '@/views/block/newCard/components/submitAddress.vue'
import { getDateFromString } from '@/utils/common'
import { Toast } from 'vant'
import { useUserStore } from '@/stores'
const userStore = useUserStore()
// import { showLoadingToast } from "vant";
const { proxy } = getCurrentInstance()
const store = useStore()
const isIphoneX = window.isIphoneX

const swiperDatas = ref([])
const route = useRoute()
const router = useRouter()
const showCashSupplement = ref(false)
const supplementUrl = ref('')
const regionTypeBorrow = ref('')
const repaymentUrl = ref('')
const guideProduct = ref([])
const loadingShow = ref(false)
const memberPopupRef = ref(null)
const invalidPopupRef = ref(null)
const authorizeShow = ref(false)
const productList = ref([])
const loadingCash = ref(false)
const gettingCreditQuota = ref(false)

//银行卡列表
const bankCardsData = ref([])
// 控制弹出绑卡弹框
const showBankCard = ref(false)
//控制会员弹框弹出
const showDialog = ref(false)
const MemberRightExplainRef = ref(null)
const HideMemberRightExplainBtn = ref(false)
// 入会礼显示
const showCardOpen = ref(false)
const vipList = ref([])
const status = ref('')
const popNum = ref(0)
const showSubmitAddress = ref(false)
const listDataCard = ref()
// const getProduct = () => {
//   listProduct({ regionType: proxy.$global.GUIDE_LOAN_PRODUCT }).then((res) => {
//     productList.value = res.data.productList;
//   });
// };
import { useProductStore } from '@/stores'
const productStore = useProductStore()
onMounted(async () => {
  getBankCardList()
  getAdList({ regionType: [proxy.$global.AD_POSITION_BORROW] }).then(res => {
    if (res.data && JSON.stringify(res.data) !== '{}') {
      swiperDatas.value = res.data[proxy.$global.AD_POSITION_BORROW]
    }
  })
  // 获取产品信息
  if (productId == 3 || productId == 4) {
    productContent({ id: productId }).then(res => {
      product.value = res.data
    })
  } else {
    getProductContent({ id: productId }).then(res => {
      product.value = res.data
    })
  }
  // 授信查询
  await getCreditQuota('query')
  // 订单列表
  await listOrder({ pageSize: 1, pageNum: 1, productId: productId }).then(res => {
    hasOrderInfo.value = true
    // 这个接口需要返回状态
    if (res.data && res.data.status) {
      orderInfo.value = res.data
    }
  })
  // 获取通讯录
  // window.getPhoneInfo = getPhoneInfo
  // window.getLocationInfo = getLocationInfo
  getProduct()
  proxy.$receiveMessageFromApp('getPhoneInfo', getPhoneInfo)
  proxy.$receiveMessageFromApp('getLocationInfo', getLocationInfo)
  await getMemberDetail()
  await giftList()
  if (
    status.value === 'WAIT_RECEIVING' &&
    userStore.info &&
    userStore.info?.cardType === 'QUARTER_CARD'
  ) {
    showCardOpen.value = true
    return
  }
  if (
    status.value === 'WAIT_RECEIVING' &&
    userStore.info &&
    userStore.info?.cardType === 'YEAR_CARD'
  ) {
    showCardOpen.value = true
    return
  }
})
const getMemberDetail = async () => {
  const res = await getMemberInfo()
  // await store.dispatch("GetInfo").then(() => {
  //   vipList.value = res.data.vipHomeList.filter((item) => {
  //     return item.vipPrice.cardType == userStore.info.cardType;
  //   });
  // });
  await userStore.GetInfo().then(() => {
    vipList.value = res.data.vipHomeList.filter(item => {
      return item.vipPrice.cardType == userStore.info.cardType
    })
  })
}
const giftList = async () => {
  try {
    const res = await getMemberList({ vipId: vipList.value[0].vipPrice.id })
    status.value = res.data.status
  } catch (error) {}
}
// 会员开通弹框的关闭事件
const closePop = () => {
  popNum.value++
  if (popNum.value >= 2) {
    router.push('/cash-loan-product-list')
  }
}
const submitClick = async item => {
  const params = {
    vipId: vipList.value[0].vipPrice.id,
    id: item.id
  }
  const res = await submitMember(params)
  if (res.rspCode == '0000') {
    listDataCard.value = {
      id: res.data,
      goodImg: item.regionSpuVO.image,
      type: 'myType'
    }
    showCardOpen.value = false
    showSubmitAddress.value = true
    // router.push({path:'/block/myNewCard',query:{vipId: vipList.value[0].vipPrice.id,type:'myType',id:res.data,goodImg:item.regionSpuVO.image}})
    proxy.$sendMessageToApp('runJS', {
      effect: '/my',
      func: 'runJS_reloadPage()'
    })
  }
}
const editAddress = isdefault => {
  if (isdefault) {
    proxy.$toSelectAddress()
  } else {
    proxy.$toAddressAdd()
  }
}
const confirmClick = async ({ addressId, id }) => {
  if (!addressId) {
    Toast('请选择收货地址')
    return
  }
  const res = await submitCard({ addressId: addressId, id: id })
  if (res.data === 'CANCEL') {
    showSubmitAddress.value = false
    proxy.$sendMessageToApp('runJS', {
      effect: '/limit,/my',
      func: 'runJS_reloadPage()'
    })
  } else {
    showSubmitAddress.value = false
    router.push({
      path: '/block/success',
      query: { orderId: res.data }
    })
    proxy.$sendMessageToApp('runJS', {
      effect: '/my',
      func: 'runJS_reloadPage()'
    })
  }
}
const moreClick = () => {
  showCardOpen.value = false
  router.push({ path: '/block/newCard', query: { isDialogClick: true } })
}
const getProduct = () => {
  if (
    quotaData.value.creditStatus === 'PASS' ||
    (orderInfo.value.status && orderInfo.value.status !== 'SETTLE')
  ) {
    regionTypeBorrow.value =
      orderInfo.value.status === 'CASH_WAIT' ||
      orderInfo.value.status === 'APPLY_VERIFY' ||
      orderInfo.value.status === 'CASH_VERIFY' ||
      (orderInfo.value.status === 'CASH_FAIL' && quotaData.value.ultimaCash == 0)
        ? proxy.$global.CASH_VERIFY
        : orderInfo.value.status === 'CASH_SUCC'
        ? proxy.$global.CASH_REPAYMENT
        : proxy.$global.CASH_USE
  } else {
    regionTypeBorrow.value = proxy.$global.CASH_NOT_APPLY
  }
  productStore.fetchProductList({
    regionType: regionTypeBorrow.value
  })
  // getListProduct({
  //   regionType: regionTypeBorrow.value
  // }).then(res => {
  //   productList.value = res.data.productList
  //   // productList.value = [...res.data.topProductList, ...res.data.productList]
  // })
}
const productId = route.query.productId || proxy.$global.CASHLOAN_PRODUCT
const loading = ref(false) // 下拉刷新
const data = reactive({
  quotaData: {},
  lastOrder: {},
  product: {},
  orderInfo: {},
  hasOrderInfo: false //BL016返回数据慢 且数据可能不存在 直接用标识
})
const { quotaData, lastOrder, product, orderInfo, hasOrderInfo } = toRefs(data)

// 授信额度失效跳转
const moreProduct = () => {
  proxy.$menuRouter('/product/recommend')
}
const onBackClick = () => {
  if (route.query.type) {
    router.push('/limit')
  } else {
    router.go(-1)
  }
}
const onMemberNext = () => {
  if (userStore.info.cardType !== 'QUARTER_CARD' && userStore.info.cardType !== 'YEAR_CARD') {
    showDialog.value = true
    return
  }
  router.push(
    '/cash-loan-detail2?bankcardChnlId=' +
      product.value.bankcardChnlId +
      '&productId=' +
      productId +
      '&channelIds=' +
      product.value.shouldSign.join(',')
  )
}
// 查询银行卡列表
const getBankCardList = () => {
  /* bankCardList({
    pageNum: 1,
    pageSize: 100,
    bankCardType: 'QUICKPAY',
    channelId: userStore.info.bankChannelId
  }).then(res => {
    console.log('获取到的银行卡',res)
    bankCardsData.value = res.data
  }) */
  bankCardTWOList({
    pageNum: 1,
    pageSize: 100,
    type: 'QUICKPAY',
  }).then(res => {
    bankCardsData.value = res.data
  })
}
// 去绑卡
const toBindCardBill = () => {
  router.push({
    path: '/my/bankcard/addTwo',
    query: {
      /* channelId: userStore.info.bankChannelId, */
      type: userStore.info.cardBindType
    }
  })
}
// 未授信的相关逻辑
const noCreditProcess = () => {
  if (!bankCardsData.value.length) {
    showBankCard.value = true
    return
  }
  if (
    bankCardsData.value.length &&
    userStore.info.cardType !== 'QUARTER_CARD' &&
    userStore.info.cardType !== 'YEAR_CARD'
  ) {
    showDialog.value = true
    return
  }
  if (showCardOpen.value === false) {
    authorizeShow.value = true
    return
  }
}
const buyMember = () => {
  showMemberRightExplain()
}

const showMemberRightExplain = showBtn => {
  HideMemberRightExplainBtn.value = showBtn
  MemberRightExplainRef.value.show = true
}
// 借款
const onCashLoan = () => {
  if (quotaData.value.creditStatus === 'UNREALNAME') {
    // 去授信
    const name =
      userStore.info.flow === proxy.$global.USER_FLOW_INFO
        ? proxy.$global.USER_FLOW_INFO_NAME
        : proxy.$global.USER_FLOW_IDCARD_NAME
    router.push({ name, params: { backUrl: '/cash-loan2' } })
    localStorage.setItem(proxy.$global.LOCAL_CREDIT_PRODUCT, productId) // 实名授信通道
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
      // store.dispatch("GetInfo").then((res) => {
      //   noCreditProcess();
      // });
      userStore.GetInfo().then(() => {
        noCreditProcess()
      })
      // authorizeShow.value = true;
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
    Toast('额度申请中')
  }
}
const authorizeRefuse = () => {
  authorizeShow.value = false
  router.push({ path: '/cash-loan-product-list' })
}
// 发起授权
const authorizeGet = throttle(() => {
  authorizeShow.value = false
  // 获取经纬度、通讯录
  // contactsFlag 是否获取通讯录授权  Y是 N否
  // 备注:contactsFlag之前是根据这个字段进行判断的,调试发现未授权时候,userStore.info没有contactsFlag这个字段,打印的话不为Y所以会走通讯录回调
  // 每次弹出app的授权弹窗一次就可,目前测试并无影响
  if (userStore.info.contactsFlag !== 'Y') {
    proxy.$sendMessageToApp('getPhoneInfo')
  }
  // 经纬度、
  proxy.$sendMessageToApp('getLocationInfo')

  if (route.query.type !== 'isLimit') {
    proxy.$sendMessageToApp('runJS', {
      effect: '/limit',
      func: 'runJS_reloadPage()'
    })
  }
})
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
// const showLoading = () => {
//   loadingShow.value = true;
//   setTimeout(() => {
//     listProduct({ regionType: proxy.$global.GUIDE_LOAN_PRODUCT }).then(
//       (res) => {
//         loadingShow.value = false;
//         if (res.data.topProductList.length > 0) {
//           guideProduct.value = res.data.topProductList;
//         } else {
//           guideProduct.value = res.data.productList;
//         }
//         proxy.$productRouter(guideProduct.value[0], true);
//       }
//     );
//   }, 2000);
// };
// 授信查询或提交
const getCreditQuota = (requestType, useDevice, loadingFlag, cb) => {
  creditQuota2({ requestType: requestType, id: productId, useDevice })
    .then(res => {
      if (res.data) {
        let time = 0
        if (res.data.creditStatus === 'PASS') {
          // 倒计时时间
          time =
            new Date(Date.parse(res.data.invalidDay.replace(/-/g, '/'))).getTime() -
            new Date().getTime()
        }
        if (requestType === 'query') {
          if (loadingFlag) {
            // 下拉刷新
            loading.value = false
          }
        }
        // if (requestType === "credit") {
        //   showLoadingToast({
        //     message: "加载中...",
        //     forbidClick: true,
        //   });
        // }
        console.log('授信----------------------', res.data)
        quotaData.value = res.data
        quotaData.value.time = time
        if (useDevice) {
          loadingCash.value = false
          Toast.success('额度申请成功')
        }
      }
    })
    .finally(() => {
      cb && cb()
    })
}
// 通讯录回调
const getPhoneInfo = data => {
  if (data && data.length > 0) {
    saveContacts({ contacts: data }).then(res => {
      proxy.$sendMessageToApp('reloadUser')
    })
  }
}
// 经纬度回调
const getLocationInfo = data => {
  gettingCreditQuota.value = true
  getCreditQuota('credit', data, null, () => {
    gettingCreditQuota.value = false
  })
}
// 客服
const onCustomerService = () => {
  router.push({
    path: '/iframe-view/chatlink',
    query: { groupid: proxy.$global.SERVICES_GROUPID }
  })
}
</script>

<style lang="scss" scoped>
@import '@/styles/tailwind-override.scss';
.no-tailwind {
  @include override-tailwind-classes;
}


.borrow-money-page.non-credit {
  // background: linear-gradient(
  //   180deg,
  //   #3276fe 0%,
  //   #508fff 45%,
  //   #679eff 74%,
  //   #d7e9ff 100%
  // );
  // background-repeat: no-repeat;
  // background-size: 100% 376px;
}
.borrow-money-page.credit {
  background: url('@/assets/images/borrow-money-bg.png');
  background-repeat: no-repeat;
  background-size: 100% auto;
}

.borrow-money-page {
  width: 100%;
  height: 100%;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  > .top_nav {
    height: 81px;
    box-sizing: border-box;
    position: relative;
    z-index: 1;
    background: unset;
    &::before {
      content: '';
      left: 0;
      top: 0;
      position: absolute;
      width: 375px;
      height: 81px;
      background: url('@/assets/images/limit/Rectangle.png') no-repeat;
      background-size: cover;
      z-index: -1;
    }
    &.pass {
      &::before {
        content: '';
        left: 0;
        top: 0;
        position: absolute;
        width: 375px;
        height: 81px;
        background: url('@/assets/images/limit/Rectangle.png') no-repeat;
        background-size: cover;
        z-index: -1;
      }
      &::after {
        content: '';
        left: 0;
        top: 0;
        position: absolute;
        width: 375px;
        height: 81px;
        background: url('@/assets/images/limit/Rectangle.png') no-repeat;
        background-size: cover;
        z-index: -1;
      }
    }
  }
  > .content {
    flex: 1;
    overflow-y: auto;
    position: relative;
    z-index: 1;
    overflow-y: auto;
    padding-bottom: 80px;
    &::before {
      content: '';
      left: 0;
      top: 0;
      position: absolute;
      width: 375px;
      height: calc(444px - 81px);
      /* background: url("@/assets/images/cash-loan2/蒙版组1389@2x.png") no-repeat bottom; */
      background-size: cover;
      z-index: -1;
    }
    &.pass {
      &::before {
        content: '';
        left: 0;
        top: 0;
        position: absolute;
        width: 375px;
        height: calc(280px - 81px);
        /*  background: url("@/assets/images/limit/矩形1160@2x.png") no-repeat bottom; */
        background-size: cover;
        z-index: -1;
      }
      &::after {
        content: '';
        left: 0;
        top: 0;
        position: absolute;
        width: 375px;
        height: calc(180px - 81px);
        /*  background: url("@/assets/images/limit/蒙版组1376@2x.png") no-repeat bottom; */
        background-size: cover;
        z-index: -1;
      }
    }
  }
}

.more-product {
  margin-top: 10px;
  padding: 0px 10px 0 10px;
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
      border: 1px solid #6e92ff;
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
.content-box {
  margin-top: 10px;
  text-align: center;
  > .tip {
    font-size: 20px;
    margin-top: 20px;
  }
  > .title {
    margin-top: 16px;
    font-size: 16px;
  }
  > .btn {
    width: 300px;
    height: 50px;
    line-height: 60px;
    background: #1d2a3a;
    border-radius: 50px;
    margin-top: 30px;
    color: #ffffff;
  }
}
.card-open-wrapper {
  :deep(.van-overlay) {
    background: rgba(0, 0, 0, 0.6);
  }
}
.card-open-dialog {
  padding-top: 30px;
  .popup-wrapper {
    position: relative;
    > img {
      width: 40px;
      position: absolute;
      top: -20px;
      right: 0;
    }
  }
}
.customer-service {
  position: fixed;
  top: 500px;
  right: 0;
  img {
    width: 66px;
    height: 64px;
  }
}
.loadingData {
  text-align: center;
  padding: 10px;
}
</style>
