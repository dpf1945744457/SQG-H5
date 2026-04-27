<template>
  <div class="recommend-area-page">
    <navigation-bar pageName="为你推荐" :isShowBack="true" />
    <div class="recommend-area-page-content" :class="{ 'iphonex-bottom': false }">
      <div class="describe">
        <div class="p1">闪趣购可用额度<span class="deep">8000元</span></div>
        <div class="p2">恭喜您审核通过 可用额度由以下产品提供</div>
      </div>
      <div class="top-product">
        <div v-if="topProductList.length > 0">
          <top-product
            v-model="topProductList[0]"
            :is-check-member="true"
            @memberCheck="memberCheck(topProductList[0])"
          />
        </div>
      </div>
      <div v-if="adMiddleList.length > 0" class="swiper-wrapper">
        <my-swiper :swiperDatas="adMiddleList" :swipeStyle="{ height: '80px' }"></my-swiper>
      </div>
      <div v-if="productList.length > 0" class="more-product">
        <div class="more-product-title">
          与您资质相同的用户，<span class="highlight">93%</span>成功申请了以下产品
        </div>
        <more-product :list="productList" :is-check-member="true" @memberCheck="memberCheck" />
      </div>
    </div>
    <member-popup ref="memberPopupRef" scene-code="FLOW" @cancel="memberCancel"></member-popup>
  </div>
</template>

<script setup>
import { getAdList } from '@/api/base'
import NavigationBar from '@/components/NavigationBar'
import MoreProduct from '@/components/MoreProduct'
import TopProduct from '@/components/TopProduct'
import MySwiper from '@/components/MySwiper'
import MemberPopup from '@/components/MemberPopup'
import { listProduct } from '@/api/product'
const { proxy } = getCurrentInstance()
const isIphoneX = window.isIphoneX
const router = useRouter()
const adTop = ref([])
const adMiddleList = ref([])
const topProductList = ref([])
const productList = ref([])
let productCheck = {}
const memberPopupRef = ref(null)
onMounted(() => {
  getAdList({
    regionType: [proxy.$global.REGION_TYPE_HOT, proxy.$global.REGION_TYPE_TOP]
  }).then(res => {
    const adData = res.data
    if (res.data && JSON.stringify(res.data) !== '{}') {
      adTop.value = adData.TOP || []
      adMiddleList.value = adData.HOT || []
    }
  })
  getProduct()
})
// 弹框检验、
const memberCheck = product => {
  productCheck = product
  const result = memberPopupRef.value.memberCheck()
  if (!result) {
    // 无需弹框
    proxy.$productRouter(product)
  }
}
// 暂不开通会员
const memberCancel = () => {
  proxy.$productRouter(productCheck)
}
const getProduct = () => {
  listProduct({ regionType: proxy.$global.REGION_TYPE_HOT }).then(res => {
    topProductList.value = res.data.topProductList
    productList.value = res.data.productList
  })
}
const onBackClick = () => {
  router.replace('/')
}
</script>

<style lang="scss" scoped>
.recommend-area-page {
  width: 100%;
  height: 100%;
  background: #eff3fa;
  display: flex;
  flex-direction: column;
  position: absolute;
  &-content {
    height: 100%;
    overflow: hidden;
    overflow-y: auto;
    padding: 15px;
    .describe {
      .p1 {
        font-size: 18px;
        font-family: PingFangSC-Medium, PingFang SC;
        font-weight: 500;
        color: #363636;
        line-height: 25px;
        .deep {
          font-size: 22px;
        }
      }
      .p2 {
        font-size: 13px;
        font-family: PingFang-SC-Medium, PingFang-SC;
        font-weight: 500;
        color: #909090;
        line-height: 18px;
      }
    }
    .top-product {
      margin-top: 20px;
    }
    .swiper-wrapper {
      margin-top: 20px;
    }
    .more-product {
      margin-top: 20px;
      padding-bottom: 100px;
      &-title {
        font-size: 14px;
        font-weight: 500;
        color: #363636;
        margin-bottom: 12px;
        .highlight {
          font-size: 17px;
        }
      }
    }
  }
  .nav-logo {
    width: 26px;
    height: 26px;
    margin-right: 5px;
  }
  .nav-name {
    font-size: 16px;
  }
  .header-ad-img {
    width: 35px;
    height: 35px;
  }
}
</style>
