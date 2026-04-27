<template>
  <div class="recommend-area-page">
    <navigation-bar pageName="申请列表" :isBack="true" />
    <div class="recommend-area-page-content">
      <div v-if="productList.length > 0" class="top">
        <!-- <div class="desc1">以下是为您定制的高通过率贷款方案</div> -->
        <!-- <div class="desc2">
          与您资质相同的用户，<span>93% </span>成功申请了以下产品
        </div> -->
        <div class="main">
          <div class="banner">
            <div class="swiper-wrapper">
              <my-swiper
                :swiperDatas="adTop"
                :swipeStyle="{ height: 'auto', borderRadius: 'unset' }"
              ></my-swiper>
            </div>
          </div>
        </div>
      </div>
      <div class="more-product">
        <BorrowMoneyProduct :list="productList" :regionTypeBorrow="$global.GUIDE_LOAN_PRODUCT" />
      </div>
      <div class="title">
        推荐产品的最高额度以各产品历史授信额度综合测算，仅供参考，具体额度请以第三方产品批准为准。
      </div>
    </div>
  </div>
</template>

<script setup>
import { getAdList } from '@/api/base'
import NavigationBar from '@/components/NavigationBar'
import BorrowMoneyProduct from '@/components/BorrowMoneyProduct'
import { listProduct } from '@/api/product'
import MySwiper from '@/components/MySwiper'
const { proxy } = getCurrentInstance()
const isIphoneX = window.isIphoneX
const router = useRouter()
const adTop = ref([])
const productList = ref([])
onMounted(() => {
  getAdList({
    regionType: [proxy.$global.AD_POSITION_CASH_PRODUCT_LIST]
  }).then(res => {
    const adData = res.data
    if (res.data && JSON.stringify(res.data) !== '{}') {
      adTop.value = adData[proxy.$global.AD_POSITION_CASH_PRODUCT_LIST] || []
    }
  })
  getProduct()
})
const getProduct = () => {
  listProduct({ regionType: proxy.$global.GUIDE_LOAN_PRODUCT }).then(res => {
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
    .top {
      position: relative;
      // height: 200px;
      // margin-bottom: 10px;
      z-index: 1;
      overflow: hidden;
      &::before {
        content: '';
        position: absolute;
        width: 100%;
        height: 173px;
        // background: rgba(255, 179, 69, 1);
        z-index: -1;
        top: 0;
        left: 0;
      }
      .desc1 {
        height: 22px;
        line-height: 22px;
        font-size: 17px;
        text-align: center;
        font-family: PingFangSC-Medium, PingFangSC-Medium;
        color: #ffffff;
        margin-top: 23px;
      }
      .desc2 {
        height: 24px;
        line-height: 24px;
        font-size: 13px;
        text-align: center;
        font-family: PingFangSC-Regular, PingFangSC-Regular;
        color: #ffffff;
        margin-top: 2px;
        > span {
          font-size: 16px;
        }
      }
      .main {
        width: 100%;
        // height: 160px;
        // background: #ffffff;
        border-radius: 8px 8px 8px 8px;
        margin: 0px auto 0;
        text-align: center;
        // overflow: hidden;
        > banner {
          width: 355px;
        }
      }
    }
    .more-product {
      padding: 0 10px 40px;
      margin: 10px 0;
    }
    .title {
      margin-top: 15px;
      padding: 0 15px;
      text-align: center;
      height: 32px;
      line-height: 16px;
      font-size: 12px;
      color: #999999;
    }
  }
}
</style>
