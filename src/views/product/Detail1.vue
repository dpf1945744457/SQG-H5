<template>
  <div class="product-detail-page">
    <navigation-bar :pageName="product.name" :onLeftClickFn="onBackClick"></navigation-bar>
    <div class="product-detail-page-content" :class="{ 'iphonex-bottom': false }">
      <div class="product-content">
        <div class="explain overflow-1">
          {{product.explain}}
        </div>
        <div class="quota">{{formatMoney(product.quota, 0)}}</div>
        <div :class="'apply-btn '+ (checked ? '' : 'disabled')" @click="onApply">立即申请</div>
        <div class="agreement-wrapper">
          <div class="agreement">
            <van-checkbox v-model="checked">
              <template #icon="props">
                <img class="img-icon" :src="props.checked ? activeIcon : inactiveIcon" />
              </template>
            </van-checkbox>
            <span><span class="grey">我已阅读并同意</span><span @click="showAgreement">产品服务协议</span></span>
          </div>
        </div>
      </div>
      <div class="vhtml-content" v-html="product.content"></div>
      <div class="bottom-text">
        推荐贷款产品的最高额度以各产品历史授信额度综合测算，仅供参考，具体额度请以第三方产品批准为准
      </div>
    </div>
    <product-agreement ref="productAgreementRef" />
    <van-popup class="tips-popup" v-model:show="showTips" position="bottom" safe-area-inset-bottom round :close-on-click-overlay="false">
      <div class="tips-title">提示说明</div>
      <div class="tips-desc">您正在申请借款、请您充分阅读提示内容</div>
      <div class="tips-content">
        <p>1、贷款到账前，以<span class="text-orange">“验资费”、“保证金”</span>等理由收款的行为都是诈骗，请拒绝付费。</p>
        <p>2、正规贷款不会互索要银行卡号、密码和短信验证号，请匆提供给陌生人。</p>
        <p>3、本平台客服及信贷经理不会单独向用户收费或要求线下还款、对私打款，谨防诈骗。</p>
        <p>4、本平台作为移动金融智选平台，本身不从事资金放贷，向您展示的贷款产品均由第三方机构提供，您在选择贷款产品前请细仔阅读相关产品信息及注意风险。</p>
      </div>
      <div :class="`tips-btn ${countDown > 0 ? 'disabled' : ''}`" @click="handleRead">
        我已知悉<span v-if="countDown > 0" >（{{countDown}}s）</span>
      </div>
    </van-popup>
    <van-popup v-model:show="showActiveFail" round :style="{width: '300px'}">
      <div class="active-fail-popup">
        <div class="title">额度计算中...</div>
        <div class="tips">智能匹配最优产品方</div>
        <div class="more" @click="onMore">马上领取</div>
      </div>
    </van-popup>
    <van-popup class="ad-popup" v-model:show="loadingShow" :close-on-click-overlay="false">
      <div class="loading-img">
        <img class="popup-img" src="@/assets/images/loading-gif.gif">
      </div>
    </van-popup>
  </div>
</template>

<script setup>
  import NavigationBar from '@/components/NavigationBar'
  import ProductAgreement from '@/components/ProductAgreement'
  import { productContent, listProduct } from '@/api/product'
  import activeIcon from '@/assets/icons/product-detail-active.png'
  import inactiveIcon from '@/assets/icons/product-detail-inactive.png'
  import { joinOrder } from '@/api/order'

  const { proxy } = getCurrentInstance()
  // const isIphoneX = window.isIphoneX
  const route = useRoute()
  const productId = route.query.productId
  const content = ref('')
  const agreement = ref(false)
  const show = ref(false)
  const checked = ref(true)
  const productAgreementRef = ref(null)
  const guideProduct = ref([])
  const showActiveFail = ref(false)
  const loadingShow = ref(false)
  const countDown = ref(3)
  const showTips = ref(false)
  const data = reactive({
    product: {}
  })
  const { product } = toRefs(data)

  onMounted(() => {
    productContent({ id: Number(productId) }).then(res => {
      product.value = res.data
    })
    halfProductApplyData({ productId: Number(productId) }).then((res) => {
    product_code.value = res.data.code;
    product_link.value = res.data.link;
    if (product_code.value == 1) {
      toLink();
    }
  });
    listProduct({ regionType: proxy.$global.GUIDE_JOIN_PRODUCT }).then(res => {
      if (res.data.topProductList.length>0) {
        guideProduct.value = res.data.topProductList
      } else {
        guideProduct.value = res.data.productList
      }
    })
  })
  const router = useRouter()
  const showAgreement = () => {
    productAgreementRef.value.show = true
  }
  const onBackClick = () => {
    router.go(-1)
  }
  const onApply = () => {
    if(checked.value) {
      countDown.value = 5
      showTips.value = true
      const interval = setInterval(() => {
        countDown.value --
        if(countDown.value === 0) {
          clearInterval(interval)
        }
      }, 1000);
    }
  }
  const handleRead = () => {
    if(countDown.value <= 0) {
      showTips.value = false
      joinOrder({id: productId}).then(res => {
        if(res.data.code === 1) {
          loadingShow.value = true
          setTimeout(() => {
            loadingShow.value = false
            proxy.appOtherWebView(res.data.link)
          },2000)
          
        } else {
          showActiveFail.value = true
        }
      })
    }
  }
  const onMore = () => {
    proxy.$productRouter(guideProduct.value[0])
  }
</script>

<style lang="scss" scoped>
  .product-detail-page{
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    position: absolute;
    background: #EFF3FA;
    &-content{
      flex-grow: 1;
      overflow: hidden;
      overflow-y: auto;
      padding-bottom: 28px;
      .product-content{
        background: url('@/assets/images/product-detail-bg.png');
        background-size: 100% 100%;
        background-repeat: no-repeat;
        position: relative;
        height: 448px;
        .explain{
          font-size: 13px;
          font-family: PingFangSC-Regular, PingFang SC;
          font-weight: 400;
          color: #FFFFFF;
          line-height: 18px;
          position: absolute;
          padding: 0 12px;
          top: 9px;
          left: 0px;

        }
        .quota{
          width: 100%;
          text-align: center;
          font-size: 64px;
          font-family: DINAlternate-Bold, DINAlternate;
          font-weight: bold;
          color: #FFFFFF;
          line-height: 74px;
          position: absolute;
          top: 119px;
        }
        .apply-btn{
          position: absolute;
          top: 275px;
          left: 50%;
          margin-left: -137.5px;
          width: 275px;
          height: 53px;
          background: linear-gradient(180deg, #FFFFFF 0%, #E7ECFF 69%, #CED8FF 100%, #CED7FF 100%);
          border-radius: 27px;
          line-height: 53px;
          text-align: center;
          font-size: 19px;
          font-family: PingFangSC-Medium, PingFang SC;
          font-weight: 500;
          color: #2E4AC5;
        }
        .apply-btn.disabled{
          opacity: 0.5;
        }
        .agreement-wrapper{
          position: absolute;
          width: 100%;
          bottom: 88px;
          text-align: center;
          display: flex;
          justify-content: center;
        }
        .agreement{
          display: flex;
          align-items: center;
          font-size: 13px;
          color: #ffffff;
          .grey{
            opacity: 0.8;
          }
          .img-icon{
            width: 18px;
            height: 18px;
            margin-right: 5px;
          }
        }
      }
      .bottom-text{
        text-align: center;
        font-size: 12px;
        font-family: PingFangSC-Regular, PingFang SC;
        font-weight: 400;
        color: #A1A1A1;
        line-height: 17px;
        margin: 33px;
      }
    }
  }
  .tips-popup{
    .tips-title{
      font-size: 18px;
      font-weight: 500;
      color: #363636;
      padding: 15px;
      text-align: center;
    }
    .tips-desc{
      color: #CC7A2C;
      font-size: 15px;
      font-weight: 500;
      padding: 15px;
      padding-top: 0;
      text-align: center;
    }
    .tips-content{
      font-size: 13px;
      color: #363636;
      line-height: 20px;
      padding: 0 27px;
    }
    .tips-btn{
      margin: 30px 15px 24px 15px;
      height: 42px;
      line-height: 42px;
      background: #FF772B;
      border-radius: 21px;
      font-size: 16px;
      font-weight: 500;
      color: #FFFFFF;
      text-align: center;
    }
    .tips-btn.disabled{
      background: #DDDDDD;;
    }
  }
  .active-fail-popup{
    padding: 24px;
    text-align: center;
    .title{
      font-size: 18px;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: 500;
      color: #363636;
      line-height: 25px;
    }
    .tips{
      font-size: 15px;
      font-family: PingFang-SC-Medium, PingFang-SC;
      font-weight: 500;
      color: #363636;
      line-height: 21px;
      margin-top: 8px;
    }
    .more{
      height: 42px;
      background: #FF772B;
      border-radius: 21px;
      font-size: 16px;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: 500;
      color: #FFFFFF;
      line-height: 42px;
      margin-top: 24px;
    }
  }
  .loading-img{
    width: 187px;
    height: 187px;
    background: url('@/assets/images/liandeng-loading.png');
    background-size: 100% 100%;
    img{
      width: 100%;
    }
  }
</style>