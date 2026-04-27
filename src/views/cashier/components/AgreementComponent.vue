<template>
  <div>
    <van-popup
      v-model:show="showAgreementList"
      position="bottom"
      round
    >
      <div class="title">
        <div class="text-gray close" @click="showAgreementList = false">
          取消
        </div>
        相关协议
      </div>
      <div
        v-if="type == $global.PAY_TYPE_CREDITSALES"
        class="list padding-bottom"
      >
        <div
          class="solid-top item"
          @click="onAgreement('SIGNATURE_AUTHORIZATION')"
        >
          《电子签章授权书》
        </div>
        <div
          class="solid-top item"
          @click="onAgreement('CREDIT_AUTHORIZATION')"
        >
          《征信授权书》
        </div>
        <div class="solid-top item" @click="onAgreement('FACE_RECOGNITION')">
          《人脸识别授权书》
        </div>
        <div class="solid-top item" @click="onAgreement('CREDIT_SALES')">
          《信用赊购服务协议》
        </div>
      </div>
      <div v-if="type == $global.PAY_TYPE_BILLPAY" class="list padding-bottom">
        <!-- <div
          class="solid-top item"
          @click="onAgreement('PARTNER_SIGNATURE_AUTHORIZATION')"
        >
          《电子签章授权书》
        </div>
        <div
          class="solid-top item"
          @click="onAgreement('PARTNER_CREDIT_AUTHORIZATION')"
        >
          《征信授权书》
        </div> -->
        <div
          class="solid-top item"
          @click="onAgreement('PARTNER_LOAN_CONTRACT')"
        >
          《借款合同》
        </div>
        <!-- <div class="solid-top item" @click="onAgreement('PARTNER_FACE_RECOGNITION')">
          《人脸识别授权书》
        </div> -->
      </div>
    </van-popup>
  </div>
  <agreement-popup ref="agreementPopupRef" :_key="agreementKey" />
</template>

<script setup>
const showAgreementList = ref(false);
const type = ref("");
defineExpose({ showAgreementList, type });

import agreementPopup from "@/components/agreementPopup/index.vue";
const agreementPopupRef = ref(null);
const agreementKey = ref("");
const onAgreement = (keys) => {
  agreementKey.value = keys;
  agreementPopupRef.value.show = true;
};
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
