<template>
  <div class="product-detail-page">
    <navigation-bar
      :pageName="product.name"
      class="text-white"
      :onLeftClickFn="onBackClick"
      :navBarStyle="{
        background: '#0F77FF',
        color: '#ffffff',
        'border-bottom': 'none'
      }"
    ></navigation-bar>
    <div class="product-detail-page-content" :class="{ 'iphonex-bottom': false }">
      <div class="product-content">
        <van-notice-bar left-icon="volume-o" :text="product.explain" />
        <div class="empty-background"></div>
        <div class="main-wrapper">
          <div class="title">
            {{ productQuota.status === 'NON' ? '最高借款额度（元）' : '授信可用额度（元）' }}
          </div>
          <div :class="`quota ${productQuota.status !== 'NON' ? 'text' : ''}`">
            <span v-if="productQuota.status === 'NON'">{{ formatMoney(product.quota, 0) }}</span>
            <span v-if="productQuota.status === 'WAIT' || productQuota.status === 'APPLY'"
              >额度申请中</span
            >
            <span v-if="productQuota.status === 'FAIL'">{{ formatMoney(product.quota, 0) }}</span>
            <span v-if="productQuota.status === 'SUCC'">{{
              formatMoney(productQuota.quota, 0)
            }}</span>
          </div>
          <div
            class="btn theme-bg active-btn"
            v-if="productQuota.status === 'NON'"
            @click="toActive"
          >
            激活额度
          </div>
          <div
            class="btn theme-bg Immed-btn"
            v-else-if="productQuota.status === 'WAIT' || productQuota.status === 'APPLY'"
            @click="toImmed('额度申请中')"
          >
            立即借钱
          </div>
          <div
            class="btn theme-bg Immed-btn"
            v-else-if="productQuota.status === 'FAIL'"
            @click="toImmed('额度授信失败')"
          >
            立即借钱
          </div>
          <div
            class="btn theme-bg Immed-btn"
            v-else-if="productQuota.status === 'SUCC'"
            @click="toLoan"
          >
            立即借钱
          </div>
          <div class="agreement-wrapper bottom">
            <div class="agreement">
              <van-checkbox v-model="checked" icon-size="18" shape="square" />
              <span class="margin-left-xs"
                ><span class="grey">我已阅读并同意</span
                ><span @click="showAgreement">产品服务协议</span></span
              >
            </div>
          </div>
          <div v-if="productQuota.creditStatus === 'LOAD_SUCC'" class="repay-text" @click="toRepay">
            <img src="@/assets/icons/repay.png" />我要还款
          </div>
        </div>
      </div>
      <div class="vhtml-content" v-html="product.content"></div>
      <div class="bottom-text">
        推荐贷款产品的最高额度以各产品历史授信额度综合测算，仅供参考，具体额度请以第三方产品批准为准
      </div>
    </div>
    <product-agreement ref="productAgreementRef" />
    <van-popup class="ad-popup" v-model:show="loadingShow">
      <div class="loading-img">
        <img class="popup-img" src="@/assets/images/loading-gif.gif" />
      </div>
    </van-popup>
  </div>
</template>

<script setup>
import NavigationBar from '@/components/NavigationBar'
import ProductAgreement from '@/components/ProductAgreement'
import {
  productContent,
  getProductQuota,
  getProductLoanUrl,
  getProductRepayUrl,
  listProduct
} from '@/api/product'
import activeIcon from '@/assets/icons/product-detail-active.png'
import inactiveIcon from '@/assets/icons/product-detail-inactive.png'
import { joinOrder } from '@/api/order'
import { Toast } from 'vant'
const { proxy } = getCurrentInstance()
const store = useStore()

const isIphoneX = window.isIphoneX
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
const countDown = ref(5)
const showTips = ref(false)
const loanUrl = ref('')
const repayUrl = ref('')
const data = reactive({
  product: {},
  productQuota: {}
})
const { product, productQuota } = toRefs(data)

onMounted(() => {
  getProductQuota({ id: Number(productId), requestFlag: 'QUERY' }).then(res => {
    productQuota.value = res.data
    if (res.data.status === 'SUCC') {
      getProductLoanUrl({ detailId: res.data.detailId }).then(ress => {
        loanUrl.value = ress.data.signUrl
        if (ress.data.creditStatus === 'LOAD_SUCC') {
          getProductRepayUrl({ detailId: ress.data.detailId }).then(resss => {
            repayUrl.value = resss.data.repayUrl
          })
        }
      })
    } else if (res.data.status === 'FAIL') {
      // 借款失败
      showLoading()
    }
  })
  productContent({ id: Number(productId) }).then(res => {
    product.value = res.data
  })
})
const router = useRouter()
const showAgreement = () => {
  productAgreementRef.value.show = true
}
const onBackClick = () => {
  proxy.appTabBarController('/')
}
const toActive = () => {
  getProductQuota({ id: Number(productId), requestFlag: 'CREDIT' }).then(res => {
    productQuota.value = res.data
    if (res.data.hitLib === 'N') {
      showLoading()
    }
  })
}
const showLoading = () => {
  loadingShow.value = true
  setTimeout(() => {
    listProduct({ regionType: proxy.$global.GUIDE_WHOLE_PRODUCT }).then(res => {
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
const toImmed = msg => {
  Toast(msg)
}
const toLoan = () => {
  if (productQuota.value.creditStatus === 'LOAD_SUCC') {
    Toast('已放贷，不可再次申请')
  } else if (loanUrl.value) {
    proxy.appOtherWebView(loanUrl.value)
  } else {
    Toast('获取借钱地址失败')
  }
}
const toRepay = () => {
  if (repayUrl.value) {
    proxy.appOtherWebView(repayUrl.value)
  } else {
    Toast('无还款连接')
  }
}
</script>

<style lang="scss" scoped>
.product-detail-page {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  position: absolute;
  background: #eff3fa;
  &-content {
    flex-grow: 1;
    overflow: hidden;
    overflow-y: auto;
    .product-content {
      box-sizing: border-box;
      .empty-background {
        height: 159px;
        background: url('@/assets/images/product-bg.png');
        background-size: 100% 100%;
        margin-bottom: -142px;
      }
      .main-wrapper {
        margin: 0 12px;
        background: #ffffff;
        border-radius: 8px;
        text-align: center;
        overflow: hidden;
        padding-bottom: 30px;
        .title {
          font-size: 14px;
          font-family: PingFangSC-Regular, PingFang SC;
          font-weight: 400;
          color: #a1a1a1;
          line-height: 20px;
          margin-top: 34px;
        }
        .quota {
          margin-top: 20px;
          margin-bottom: 44px;
          font-size: 46px;
          font-family: SFPro-Semibold, SFPro;
          font-weight: 600;
          color: #222222;
        }
        .quota.text {
          font-size: 30px;
          font-weight: 500;
          color: #4d4d4d;
        }
        .btn {
          height: 50px;
          border-radius: 4px;
          font-size: 18px;
          font-family: PingFangSC-Regular, PingFang SC;
          font-weight: 400;
          color: #ffffff;
          text-align: center;
          line-height: 50px;
          margin: 14px 23px 0 23px;
        }
        .repay-text {
          font-size: 14px;
          font-family: PingFangSC-Regular, PingFang SC;
          font-weight: 400;
          color: #363636;
          margin-top: 20px;
          display: flex;
          justify-content: center;
          align-items: center;
          img {
            width: 18px;
            height: 18px;
            margin-right: 5px;
          }
        }
      }
      .agreement-wrapper {
        margin-top: 14px;
      }
      .agreement {
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 13px;
        color: #363636;
        .grey {
          opacity: 0.8;
        }
        .img-icon {
          width: 18px;
          height: 18px;
          margin-right: 5px;
        }
      }
    }
    .bottom-text {
      text-align: center;
      font-size: 12px;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      color: #a1a1a1;
      line-height: 17px;
      margin: 33px;
    }
  }
}
.tips-popup {
  .tips-title {
    font-size: 18px;
    font-weight: 500;
    color: #363636;
    padding: 15px;
    text-align: center;
  }
  .tips-desc {
    color: #cc7a2c;
    font-size: 15px;
    font-weight: 500;
    padding: 15px;
    padding-top: 0;
    text-align: center;
  }
  .tips-content {
    font-size: 13px;
    color: #363636;
    line-height: 20px;
    padding: 0 27px;
  }
  .tips-btn {
    margin: 30px 15px 24px 15px;
    height: 42px;
    line-height: 42px;
    background: #ff772b;
    border-radius: 21px;
    font-size: 16px;
    font-weight: 500;
    color: #ffffff;
    text-align: center;
  }
  .tips-btn.disabled {
    background: #dddddd;
  }
}
.active-fail-popup {
  padding: 24px;
  text-align: center;
  .title {
    font-size: 18px;
    font-family: PingFangSC-Medium, PingFang SC;
    font-weight: 500;
    color: #363636;
    line-height: 25px;
  }
  .tips {
    font-size: 15px;
    font-family: PingFang-SC-Medium, PingFang-SC;
    font-weight: 500;
    color: #363636;
    line-height: 21px;
    margin-top: 8px;
  }
  .more {
    height: 42px;
    background: #ff772b;
    border-radius: 21px;
    font-size: 16px;
    font-family: PingFangSC-Medium, PingFang SC;
    font-weight: 500;
    color: #ffffff;
    line-height: 42px;
    margin-top: 24px;
  }
}
.loading-img {
  width: 187px;
  height: 187px;
  background: url('@/assets/images/liandeng-loading.png');
  background-size: 100% 100%;
  img {
    width: 100%;
  }
}
.func-wrapper {
  display: flex;
  justify-content: space-between;
  position: absolute;
  top: 355px;
  width: 100%;
  .func {
    flex: 1;
    font-size: 12px;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    color: #ffffff;
    text-align: center;
    img {
      width: 40px;
      height: 40px;
    }
  }
  .division-line {
    width: 1px;
    height: 45px;
    background: #eeeeee;
    opacity: 0.5;
  }
}
:deep(.nav-bar.text-white .center .page-title) {
  color: #ffffff !important;
}
</style>
