<template>
  <div class="borrow-money-page">
    <navigation-bar pageName="借钱" is-back :style="{ 'background': 'inherit', 
    'color': 'white','border': 'none' }"></navigation-bar>
    <div class="borrow-money-page-content" :class="{ 'iphonex-bottom': false }">
      <div class="borrow-content">
        <van-notice-bar
          left-icon="volume-o"
          text="综合年化费率低至8%起，享最高30天免息券"
        />
        <div class="quota-wrapper">
          <div class="text-decs">{{ quotaData.status === 'VERIFY_SUCC' ? '授信可用额度（元）' : '最高借款额度（元）' }}</div>
          <div class="quota">{{quotaData.status ==='VERIFY_SUCC' ? formatMoney(quotaData.quota.ultimaEncash, 0) : (quotaData.status ==='APPLY'|| quotaData.status ==='VERIFY') ? '额度计算中' : formatMoney(200000, 0)}}</div>
          <div v-if="quotaData.status ==='VERIFY_SUCC'" class="quota-desc">最终放款额度以资方额度为准</div>
          <div class="apply-btn theme-bg" @click="onBorrowMoney">去借钱</div>
          <div class="borrow-btn">
            <div class="borrow-quota" @click="toQuotaRouter">
              <div class="p1">额度管理</div>
              <div class="p2">总额度{{quotaData.status ==='VERIFY_SUCC' ? formatMoney(quotaData.quota.productEncash, 0) : formatMoney(200000, 0)}}</div>
            </div>
            <div class="borrow-btn-divider"></div>
            <div class="borrow-quota">
              <div class="p1" @click="toRepayment">查账还款</div>
              <div class="p2">保持良好信用</div>
            </div>
          </div>
        </div>
      </div>
      <div v-if="swiperDatas.length>0" class="swiper-wrapper">
        <my-swiper :swiperDatas="swiperDatas"></my-swiper>
      </div>
      <div class="borrow-img-desc">
        <img src="@/assets/images/borrow-money-desc.png">
      </div>
      <div class="bottom-text">
        推荐贷款产品的最高额度以各产品历史授信额度综合测算，仅供参考，具体额度请以第三方产品批准为准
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
        <img class="popup-img" src="@/assets/images/loading-gif.gif">
      </div>
    </van-popup>
    <member-popup ref="memberPopupRef" scene-code="CASH_BILL"></member-popup>
  </div>
</template>

<script setup name="borrowMoney">
  import NavigationBar from '@/components/NavigationBar'
  import MemberPopup from '@/components/MemberPopup'
  import { creditQuota } from '@/api/customer'
  import { listProduct } from '@/api/product'
  import { getAdList } from '@/api/base'
  import { getLastOrder, getUrl } from '@/api/borrow-money'
  import MySwiper from '@/components/MySwiper'
  import { Toast } from 'vant'
  const { proxy } = getCurrentInstance()
  const store = useStore()
  const isIphoneX = window.isIphoneX
  import { useUserStore } from '@/stores'
const userStore = useUserStore();
  
  const swiperDatas = ref([])
  const route = useRoute()
  const showCashSupplement = ref(false)
  const supplementUrl = ref('')
  const repaymentUrl = ref('')
  const guideProduct = ref([])
  const loadingShow = ref(false)
  const memberPopupRef = ref(null)
  const data = reactive({
    quotaData: {},
    lastOrder: {}
  })
  const { quotaData, lastOrder } = toRefs(data)

  onMounted(() => {
    getAdList({ regionType: [proxy.$global.AD_POSITION_BORROW] }).then(res => {
      if(res.data && JSON.stringify(res.data) !== '{}') {
        swiperDatas.value = res.data[proxy.$global.AD_POSITION_BORROW]
      }
    })
    // 授信额度
    creditQuota({ requestType: 'query' }).then(res => {
      if(res.data) {
        quotaData.value = res.data
      }
    })
    // 最后一笔订单
    getLastOrder({productId:proxy.$global.CONSUME_INSTALMENT_PRODUCT}).then(res => {
      if(res.data && res.data.detailId) {
        lastOrder.value = res.data
        if (res.data.detailStatus === 'CASH_SUPPLEMENT') { // 待补件
          showCashSupplement.value = true
          getUrl({ urlType: 'supplement', detailId: res.data.detailId }).then(res => {
            supplementUrl.value = res.data
          })
        }
      }
    })
    // 还款url
    getUrl({ urlType: 'repayment' }).then(res => {
      repaymentUrl.value = res.data
    })
  })
  const router = useRouter()
  
  const onBackClick = () => {
    router.go(-1)
  }
  const onMemberNext = () => {
    localStorage.setItem('ultimaEncash', quotaData.value.quota.ultimaEncash)
    router.push('/borrow-money-detail')
  }
  const onBorrowMoney = () => {
    if (quotaData.value && quotaData.value.status === 'VERIFY_SUCC') {
      const result = memberPopupRef.value.memberCheck()
      if(!result) {
        onMemberNext()
      }
    } else if (quotaData.value.status === 'APPLY' || quotaData.value.status === 'VERIFY') {
      Toast('授信申请中')
    } else {
      showLoading()
    }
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
    proxy.appOtherWebView(supplementUrl.value)
  }
  const toRepayment = () => {
    if (repaymentUrl.value) {
      proxy.appOtherWebView(repaymentUrl.value)
    } else {
      Toast('无欠款')
    }
  }
  // 失败的跳转
  const showLoading = () => {
    loadingShow.value = true
    setTimeout(() => {
      listProduct({ regionType: proxy.$global.GUIDE_LOAN_PRODUCT }).then(res => {
        loadingShow.value = false
        if (res.data.topProductList.length>0) {
          guideProduct.value = res.data.topProductList
        } else {
          guideProduct.value = res.data.productList
        }
        proxy.$productRouter(guideProduct.value[0], true)
      })
    },2000)
  }
</script>

<style lang="scss" scoped>
  .borrow-money-page{
    width: 100%;
    height: 100%;
    overflow: hidden;
    position: absolute;
    display: flex;
    flex-direction: column;
    background: url('@/assets/images/borrow-money-bg.png');
    background-repeat: no-repeat;
    background-size: 100% auto;
    :deep(.nav-bar .center .page-title){
      color: #ffffff;
    }
    &-content{
      flex-grow: 1;
      overflow: hidden;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      .borrow-content{
        .explain{
          font-size: 13px;
          font-family: PingFangSC-Regular, PingFang SC;
          font-weight: 400;
          color: #D89E41;
          display: flex;
          align-items: center;
          line-height: 18px;
          background: #FEF8ED;
          height: 35px;
        }
        .quota-wrapper{
          margin: 17px 15px 15px 15px;
          padding-bottom: 29px;
          background: #ffffff;
          border-radius: 8px;
          .text-decs{
            padding-top: 34px;
            font-size: 14px;
            font-family: PingFangSC-Regular, PingFang SC;
            font-weight: 400;
            color: #A1A1A1;
            line-height: 20px;
            text-align: center;
          }
          .quota{
            width: 100%;
            text-align: center;
            font-size: 46px;
            font-family: DINAlternate-Bold, DINAlternate;
            font-weight: bold;
            line-height: 55px;
            padding-bottom: 13px;
            margin-top: 5px;
          }
          .quota-desc{
            margin-top: 13px;
            font-size: 13px;
            font-family: PingFangSC-Regular, PingFang SC;
            color: #A1A1A1;
            line-height: 18px;
            text-align: center;
          }
          .apply-btn{
            width: 305px;
            margin: 0 auto;
            margin-top: 14px;
            height: 50px;
            border-radius: 4px;
            font-size: 18px;
            font-family: PingFangSC-Regular, PingFang SC;
            font-weight: 400;
            color: #FFFFFF;
            line-height: 50px;
            text-align: center;
          }
          .borrow-btn{
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-top: 19px;
            &-divider{
              width: 1px;
              height: 38px;
              background: #F4F4F4;
              border-radius: 4px;
            }
            .borrow-quota{
              text-align: center;
              flex: 1;
              .p1 {
                font-size: 14px;
                font-family: PingFangSC-Regular, PingFang SC;
                font-weight: 400;
                color: #363636;
                line-height: 20px;
              }
              .p2 {
                margin-top: 6px;
                font-size: 12px;
                font-family: PingFangSC-Regular, PingFang SC;
                font-weight: 400;
                color: #A8A8A8;
                line-height: 17px;
              }
            }
          }
        }
      }
      .swiper-wrapper{
        margin: 0 15px;
      }
      .bottom-text{
        text-align: center;
        font-size: 12px;
        font-family: PingFangSC-Regular, PingFang SC;
        font-weight: 400;
        color: #A1A1A1;
        line-height: 17px;
        margin: 33px;
        margin-top: 5px;
      }
      .borrow-img-desc{
        display: block;
        margin: 15px;
        img{
          width: 100%;
        }
      }
    }
  }
  .cash-supplement-content{
    padding-bottom: 30px;
    .title{
      font-size: 18px;
      font-weight: 500;
      color: #363636;
      line-height: 23px;
      text-align: center;
      padding: 13px 0;
    }
    .decs{
      font-size: 15px;
      font-weight: 500;
      color: #363636;
      line-height: 21px;
      text-align: center;
    }
    .supplement-btn{
      margin: 25px 15px;
      height: 45px;
      line-height: 45px;
      text-align: center;
      background: #FE9A1F;
      border-radius: 22px;
      font-size: 18px;
      color: #FFFFFF;
    }
  }
  .loading-img{
    width: 187px;
    height: 187px;
    background: url('@/assets/images/loading-bg.png');
    background-size: 100% 100%;
    img{
      width: 100%;
    }
  }
</style>