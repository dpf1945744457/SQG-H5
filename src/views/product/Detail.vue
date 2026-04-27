<template>
  <navigation-bar :pageName="product.name" :onLeftClickFn="onBackClick"></navigation-bar>
  <div class="page-content">
    <div class="content-box">
      <div class="content-top">智能评估额度</div>
      <div class="content-box1">
        <div class="content-img">
          <img src="@/assets/images/cash-loan/2148@2x.png" alt="" />
        </div>
        <div class="content-middle">{{ formatMoney(product.quota, 0) }}</div>
      </div>
      <img src="@/assets/images/cash-loan/1393@2x.png" alt="" class="img-bgc" />
      <div class="content-bottom">最终额度已资方额度为准</div>
    </div>
    <div class="page-middle">
      <div class="page-middle-left">放款机构</div>
      <div class="page-middle-right">《{{ product.name }}》</div>
    </div>
    <div class="page-bottom">
      <div class="page-bottom-box">
        <img :src="product.icon" alt="" />
        <div class="page-bottom-title">{{ product.name }}- 快速提现 <span>申请流程</span></div>
      </div>
      <div class="page-bottom-desc">
        <div class="page-bottom-title">
          <div class="num-box">1</div>
          <div>阅读协议并同意</div>
        </div>
        <div class="dashed-line"></div>
        <div class="page-bottom-title">
          <div class="num-box">2</div>
          <div>点击下方按钮申请产品，极速下载</div>
        </div>
        <div class="dashed-line"></div>
        <div class="page-bottom-title">
          <div class="num-box">3</div>
          <div>激活额度，通过后立即提现</div>
        </div>
      </div>
      <div class="page-bottom-btn">
        <div v-if="productCode == 3">
          <van-checkbox v-model="agreement" icon-size="15px" checked-color="#21CD9B">
            <div class="text">
              <span>我已阅读并同意</span>
              <span class="deepen" @click.stop="onAgreement('PRODUCT_SERVICE')"
                >《产品申请服务协议》</span
              >
            </div>
          </van-checkbox>
        </div>
        <van-button
          v-if="productCode == 3"
          class="btn"
          color="#21CD9B"
          :disabled="!agreement"
          round
          block
          @click="onApply"
          >立即申请</van-button
        >
        <van-button
          v-else-if="productCode == 1"
          class="btn"
          block
          color="#21CD9B"
          @click="onApply"
          round
          >立即领用</van-button
        >
        <van-button v-else color="#21CD9B" class="btn" block @click="onApply" round
          >申请审核中</van-button
        >
      </div>
    </div>
  </div>
  <AgreementPopup ref="agreementPopupRef" :_key="agreementKey" />
  <GuideProductListDialog ref="GuideProductListDialogRef" />
</template>
<script setup>
import { ref, reactive } from 'vue'
import { getProductContent, getListProduct, getHalfProductApplyData } from '@/api/product'
import AgreementPopup from '@/components/agreementPopup'
import GuideProductListDialog from '@/components/GuideProductListDialog'
import { joinOrderProduct } from '@/api/order'
import { Toast } from 'vant'
const GuideProductListDialogRef = ref(null)
const router = useRouter()
const route = useRoute()
const productId = route.query.productId
const product = ref({})
const guideProduct = ref([])
const { proxy } = getCurrentInstance()
const agreement = ref(true)
const productCode = ref(3)
const productLink = ref('')
const useDevice = ref(null)
const agreementPopupRef = ref(null)
const agreementKey = ref('')
const countDown = ref(3)
const showGuideProductListDialog = id => {
  GuideProductListDialogRef.value.showGuideProductDialog({
    excludeProductId: id
  })
}
const onAgreement = keys => {
  agreementKey.value = keys
  agreementPopupRef.value.show = true
}
onMounted(() => {
  getProductContent({ id: Number(productId) }).then(res => {
    product.value = res.data
  })
  getHalfProductApplyData({ productId: Number(productId) }).then(res => {
    productCode.value = res.data.code
    productLink.value = res.data.link
    if (productCode.value == 1) {
      toLink()
    }
  })
  getListProduct({ regionType: proxy.$global.GUIDE_JOIN_PRODUCT }).then(res => {
    // if (res.data.topProductList.length > 0) {
    //   guideProduct.value = res.data.topProductList
    // } else {
    guideProduct.value = res.data.productList
    // }
  })
})
watch(
  () => route.query,
  (_new, _old) => {
    if (_old && _new != _old) {
      router.go(0)
    }
  }
)
const onApply = () => {
  if (productCode.value == 1) {
    toLink()
  } else if (productCode.value == 3) {
    if (agreement.value) {
      countDown.value = 0
      handleRead()
    } else {
      Toast('请先勾选同意协议')
    }
  } else {
    // 0失败 2审核中  弹弹弹
    showGuideProductListDialog(productId)
  }
}
const toLink = () => {
  setTimeout(() => {
    proxy.$sendMessageToApp('otherWebView', {
      url: productLink.value
    })
  }, 100)
}
const handleRead = () => {
  if (countDown.value <= 0) {
    // showTips.value = false;
    onSubmit()
  }
}
const onSubmit = () => {
  proxy.$sendMessageToApp('getLocationInfo')
}
const getLocationInfo = data => {
  useDevice.value = data
  joinOrderProduct({ id: productId, useDevice: useDevice.value }).then(res => {
    productCode.value = res.data.code
    productLink.value = res.data.link
    if (res.data.code === 1) {
      toLink()
    }
  })
}
proxy.$receiveMessageFromApp('getLocationInfo', getLocationInfo)

const onBackClick = () => {
  router.go(-1)
}
</script>
<style lang="scss" scoped>
.page-content {
  width: 375px;
  // height: 400px;
  height: 100vh;
  overflow-y: auto;
  background: linear-gradient(180deg, #21cd9b 0%, #f4f4f4 38%);
  border-radius: 0px 0px 25px 25px;
  .content-box {
    position: relative;
    // text-align: center;
    margin: 20px 16px 10px 16px;
    width: 343px;
    height: 200px;
    background: #ffffff;
    border-radius: 10px 10px 10px 10px;
    .content-box1 {
      position: relative;
      .content-img {
        text-align: center;
        > img {
          width: 235px;
          height: 50px;
        }
      }
      .content-middle {
        position: absolute;
        transform: translateX(-50%);
        left: 50%;
        top: 0;
        font-weight: 400;
        font-size: 52px;
      }
    }
    .content-bottom {
      margin-top: 18px;
      text-align: center;
      font-weight: 300;
      font-size: 12px;
      color: #333333;
    }
    .img-bgc {
      position: absolute;
      right: -10px;
      width: 92px;
      height: 92px;
    }
    .content-top {
      text-align: center;
      padding-top: 34px;
      padding-bottom: 19px;
      font-weight: bold;
      font-size: 18px;
      color: #333333;
    }
  }
  .page-middle {
    width: 343px;
    box-sizing: border-box;
    background: #ffffff;
    border-radius: 10px 10px 10px 10px;
    display: flex;
    padding: 20px;
    margin: 16px;
    justify-content: space-between;
    .page-middle-left {
      font-size: 16px;
      font-weight: bold;
      color: #4a4a4a;
    }
    .page-middle-right {
      font-weight: 400;
      font-size: 16px;
      color: #666666;
    }
  }
  .page-bottom {
    width: 343px;
    height: 210px;
    background: #ffffff;
    border-radius: 10px 10px 10px 10px;
    margin: 16px;
    margin-bottom: 200px;
    .page-bottom-box {
      padding-top: 24px;
      padding-left: 20px;
      display: flex;
      align-items: center;
      > img {
        width: 30px;
        height: 30px;
      }
      .page-bottom-title {
        margin-left: 10px;
        font-weight: bold;
        font-size: 16px;
        color: #4a4a4a;
        > span {
          font-weight: 300;
          font-size: 12px;
          color: #666666;
        }
      }
    }
    .page-bottom-desc {
      margin-top: 27px;
      font-size: 13px;
      font-weight: bold;
      color: #4a4a4a;
      margin-left: 19px;
      .page-bottom-title {
        display: flex;
        align-items: center;
        margin-bottom: 23px;
        margin-left: 8px;
        .num-box {
          margin-right: 20px;
          width: 15px;
          height: 15px;
          background: #ffffff;
          border: 1px solid #acacac;
          border-radius: 50%;
          text-align: center;
          line-height: 15px;
        }
      }
      .dashed-line {
        margin-left: 16px;
        margin-top: -18px;
        margin-bottom: 5px;
        width: 1px; /* 线的宽度 */
        height: 23px; /* 线的高度 */
        border-left: 1px dashed #acacac; /* 左边框设置为虚线 */
      }
    }
    .page-bottom-btn {
      width: 100vw;
      font-size: 13px;
      position: fixed;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
      padding: 0 15px;
      box-sizing: border-box;
      background: #f4f4f4;
      padding-bottom: 10px;
      padding-top: 10px;
      > .btn {
        margin-top: 10px;
      }
      .deepen {
        color: #21cd9b;
        display: inline-block;
      }
    }
  }
}
</style>
