<template>
  <div class="product-dialog">
    <van-dialog :show="showProductDialog" :showConfirmButton="false" @closed="closed">
      <van-icon class="close" name="cross" @click="showProductDialog = false" />
      <div v-if="product" 
        class="content" 
       :style="{ backgroundImage: `url(${limitDialogBg})` }"
      >
        <div class="title">{{ product.name }}</div>
        <div class="amountWrap">
          <div class="amount">{{ formatMoney(product.quota, 0) }}</div>
          <div class="desc1">最终额度以第三方平台实际审批结果为准</div>
        </div>

        <div class="agreement flex">
          <van-checkbox v-model="agreement" icon-size="15px" checked-color="#1c2a39">
            <div class="text">
              <span>我已阅读并同意</span>
              <span class="deepen" @click.stop="onAgreement('PRODUCT_SERVICE')"
                >《产品申请服务协议》</span
              >
              <span
                class="deepen"
                v-for="(item, index) in protocolList"
                :key="index"
                @click.stop="onProtocol(item.url)"
                >《{{ item.name }}》</span
              >
            </div>
          </van-checkbox>
        </div>
        <div class="btnWrap">
          <van-button class="btn" color="#1c2a39" round block @click="toApplyProduct"
            >立即申请</van-button
          >
        </div>
      </div>
    </van-dialog>
    <AgreementPopup ref="agreementPopupRef" :_key="agreementKey" />
  </div>
</template>

<script setup>
import { Toast } from 'vant'
import { useProductStore } from '@/stores'
import { sendMessageToApp } from '@/utils/appBridge'
// eslint-disable-next-line import/no-unresolved
import limitDialogBg from '@/assets/images/cash-loan/limit_dialog_@3x.png?url'
const showProductDialog = ref(false)
const product = ref(null)
const productStore = useProductStore()
const protocolList = ref([])

defineExpose({ showProductDialog, product })

const { proxy } = getCurrentInstance()

const props = defineProps({
  regionTypeBorrow: {
    type: String,
    default: ''
  }
})
const toApplyProduct = () => {
  if (!agreement.value) {
    return Toast('请先阅读并同意相关协议')
  } else {
    proxy.$productRouter(product.value)
    setTimeout(() => {
      closed()
      productStore.fetchProductList(
        { regionType: props.regionTypeBorrow },
        props.regionTypeBorrow == 'OUT_PRODUCT'
      ) // 更新全局 store 中的数据
    }, 1000)
  }
}

import AgreementPopup from '@/components/agreementPopup/index.vue'
const agreement = ref(false)
const agreementPopupRef = ref(null)
const agreementKey = ref('')
const onAgreement = keys => {
  agreementKey.value = keys
  agreementPopupRef.value.show = true
}

const onProtocol = url => {
  sendMessageToApp('otherWebView', {
    url
  })
}

const emit = defineEmits(['close'])
const closed = () => {
  agreement.value = false
  emit('close')
}

const parseProtocols = protocolString => {
  // 按分号分割各个协议
  const protocols = protocolString.split(';')
  return protocols.map(protocol => {
    // 按等号分割协议名称和链接
    const [name, url] = protocol.split('=').map(str => str.trim())
    return {
      name,
      url
    }
  })
}
watch(
  product,
  (newVal, oldVal) => {
    if (newVal && newVal.protocolName) {
      protocolList.value = parseProtocols(newVal.protocolName)
    } else {
      protocolList.value = []
    }
  },
  { deep: true }
)
</script>

<style lang="scss" scoped>
.product-dialog {
  ::v-deep(.van-popup) {
    background-color: unset;
    border-radius: unset;
    overflow: hidden;
    width: auto;
  }
  .close {
    font-size: 40px;
    position: absolute;
    right: 0;
    top: 0;
    color: rgba(255, 255, 255, 0.8);
  }
  .content {
    margin-top: 50px;
    padding: 30px 0;
    // background: url('@/assets/images/cash-loan/弹框、@3x.png') no-repeat;
    background-size: 100% 100%;
    // background: #ffffff;
    border-radius: 17px 17px 17px 17px;
    width: 320px;
    .title {
      text-align: center;
      height: 30px;
      line-height: 30px;
      font-size: 22px;
      font-family: Segoe UI, Segoe UI;
      font-weight: 600;
      color: #303231;
    }
    .amountWrap {
      margin-top: 35px;
      margin-bottom: 65px;
      height: 110px;
      display: inline-block;
      width: 295px;
      height: 110px;
      // background: url("@/assets/images/cash-loan/组 1441@2x.png") no-repeat;
      background-size: 100% 100%;
      position: relative;
      padding-left: 37px;
      box-sizing: border-box;
      // background-color: rgba(254, 131, 18, 1);
      // mask: url('@/assets/images/cash-loan/组 1441@2x.png') no-repeat;
      // -webkit-mask-size: 100% 100%;
      // mask-size: 100% 100%;
      > .label {
        position: absolute;
        top: 20px;
        right: 13px;
        width: 100px;
        height: 19px;
        line-height: 19px;
        font-size: 14px;
        text-align: right;
        font-family: Microsoft YaHei, Microsoft YaHei;
        color: #a43f1b;
      }
      > .desc {
        height: 19px;
        line-height: 19px;
        font-size: 14px;
        font-family: Microsoft YaHei, Microsoft YaHei;
        color: #ffffff;
        margin-top: 15px;
        text-align: left;
      }
      > .amount {
        margin-top: 60px;
        height: 50px;
        line-height: 50px;
        font-size: 50px;
        font-family: Segoe UI, Segoe UI;
        font-weight: 600;
        color: #000000;
        text-align: center;
      }
      > .desc1 {
        text-align: center;
        height: 19px;
        line-height: 19px;
        font-size: 12px;
        font-family: Segoe UI, Segoe UI;
        font-weight: 400;
        color: #666666;
        margin-top: 10px;
      }
    }
    .icon-list {
      margin-top: 20px;
      display: flex;
      justify-content: space-around;
      padding: 0 20px;
      > div {
        &::before {
          content: '';
          margin: 0 auto 10px;
          display: block;
          width: 28px;
          height: 28px;
          //   background-color: rgba(254, 131, 18, 1);
          // background-image: linear-gradient(to right, #DAAAF6, #8B84FD);
        }
        width: 50px;
        text-align: center;
        font-size: 12px;
        font-family: Microsoft YaHei, Microsoft YaHei;
        color: #666666;
      }
    }
  }
}
.agreement {
  margin: 10px 15px;
  .text {
    font-size: 12px;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    color: #a8a8a8;
    line-height: 17px;
    margin-left: 5px;
    .deepen {
      color: #1c2a39;
      // display: inline-block;
    }
  }
}
.btnWrap {
  margin: 0 15px;
}
</style>
