<template>
  <div>
    <van-popup v-model:show="showAgreementList" position="bottom" round>
      <div class="title">
        <div class="text-gray close" @click="showAgreementList = false">取消</div>
        相关协议
      </div>
      <div class="list padding-bottom">
        <div class="solid-top item" v-for="item in props.agreementList" @click="onAgreement(item)">
          《{{ item.agreementName }}》
        </div>
      </div>
    </van-popup>
    <AgreementIframe ref="agreementPopupRef" :agreementUrl="agreementUrl"></AgreementIframe>
  </div>
</template>

<script setup>
import { sendMessageToApp } from '@/utils/appBridge'
import AgreementIframe from './AgreementIframe.vue'
const showAgreementList = ref(false)
const agreementPopupRef = ref(null)
const props = defineProps({
  agreementList: {
    type: Array,
    default: () => []
  }
})
defineExpose({ showAgreementList })

const agreementUrl = ref('')
const onAgreement = item => {
  agreementUrl.value = item.agreementUrl
  agreementPopupRef.value.show = true
}
</script>

<style lang="scss" scoped>
.title {
  text-align: center;
  height: 60px;
  line-height: 60px;
  font-size: 18px;
  position: relative;
  .close {
    position: absolute;
    left: 20px;
    font-size: 14px;
  }
}
.list {
  padding-bottom: 50px;
  .item {
    height: 50px;
    line-height: 50px;
    font-size: 18px;
    text-align: center;
  }
}
</style>
