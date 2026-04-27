<template>
  <div>
    <van-popup v-model:show="showAgreementList" position="bottom" round>
      <div class="title">
        <div class="text-gray close" @click="showAgreementList = false">取消</div>
        相关协议
      </div>
      <div class="list padding-bottom">
        <div class="solid-top item" @click="onAgreement('SIGNATURE_AUTHORIZATION')">
          《电子签章授权书》
        </div>
        <div class="solid-top item" @click="onAgreement('FACE_RECOGNITION')">
          《人脸识别授权书》
        </div>
        <div class="solid-top item" @click="onAgreement('INFO_AUTHORIZATION')">
          《个人信息查询及使用综合授权书》
        </div>
        <!-- <div
          class="solid-top item"
          @click="onAgreement('TONGLIAN_PERSON_LOAN_CONTRACT')"
        >
          《个人消费借款合同》
        </div> -->
        <div class="solid-top item" @click="onAgreement('TONGLIAN_GUARANTEE_CONTRACT')">
          《委托担保合同》
        </div>
        <div class="solid-top item" @click="onAgreement('TONGLIAN_ACCOUNT_AUTH')">
          《委托划扣授权书》
        </div>
        <div class="solid-top item" @click="onAgreement('TONGLIAN_CREDIT_AUTHORIZATION')">
          《征信授权书+综合信息授权书》
        </div>
      </div>
    </van-popup>
  </div>
  <AgreementPopup ref="agreementPopupRef" :_key="agreementKey" />
</template>

<script setup>
const showAgreementList = ref(false)
defineExpose({ showAgreementList })

import AgreementPopup from '@/components/agreementPopup/index.vue'
const agreementPopupRef = ref(null)
const agreementKey = ref('')
const onAgreement = keys => {
  agreementKey.value = keys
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
