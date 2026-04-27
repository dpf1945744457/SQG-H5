<template>
  <div>
    <van-popup
      v-model:show="modelValue"
      safe-area-inset-top
      safe-area-inset-bottom
      :close-on-click-overlay="false"
      position="bottom"
      round
    >
      <div class="title">
        <div class="text-gray close" style="font-size: 16px" @click="colsePopup">取消</div>
        相关协议
      </div>
      <div class="list padding-bottom">
        <!-- <div class="solid-top item" @click="handleAgreement('电子签章授权书')">
          《电子签章授权书》
        </div>
        <div class="solid-top item" @click="handleAgreement('征信授权书')">
          《征信授权书》
        </div>
        <div class="solid-top item" @click="handleAgreement('信用赊购服务协议')">
          《信用赊购服务协议》
        </div>
        <div class="solid-top item" @click="handleAgreement('人脸识别授权书')">
          《人脸识别授权书》
        </div> -->
        <!-- <div v-html="templateContent"></div> -->

        <div
          v-for="(item, index) in templateContent"
          :key="index"
          class="solid-top item"
          @click="handleAgreement(item.protocol)"
        >
          {{ `《${item.protocol}》` }}
        </div>
      </div>
    </van-popup>
    <van-popup
      v-model:show="showAgreement"
      safe-area-inset-top
      safe-area-inset-bottom
      :style="{ height: '100%', width: '100%' }"
    >
      <navigation-bar :isShowBack="false" :pageName="agreementName">
        <template #nav-left>
          <van-icon name="cross" size="22" class="text-gray" @click="showAgreement = false" />
        </template>
      </navigation-bar>
      <!-- 协议是在这里更改的--- -->
      <iframe
        class="external-links"
        :srcdoc="agreementHtml"
        :src="agreementUrl"
        scrolling="auto"
        frameborder="0"
        id="iframe"
      ></iframe>
    </van-popup>
  </div>
</template>

<script setup>
import NavigationBar from '@/components/NavigationBar'
import { TestGetAgreenment } from '@/api/cashier'
const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  }
})
const emit = defineEmits(['update:modelValue'])
const showAgreement = ref(false)
const agreementName = ref('')
const agreementUrl = ref('')
const agreementHtml = ref('')
const templateContent = ref('')
onMounted(() => {
  testProtol()
})
const testProtol = () => {
  // 调取协议接口 电子签章授权书   征信授权书  信用赊购服务协议  人脸识别授权书
  TestGetAgreenment({
    keys: 'signature-authorization,credit-authorization,credit-sales,face-recognition'
  }).then(res => {
    if (res.data) {
      templateContent.value = res.data
    }
  })
}
const handleAgreement = type => {
  templateContent.value.map(item => {
    if (item.protocol == type) {
      agreementName.value = `《${item.protocol}》`
      if (item.protocolContent !== '') {
        agreementHtml.value = item.protocolContent
      }
    }
  })
  showAgreement.value = true
}
const colsePopup = () => {
  emit('update:modelValue', false)
}
</script>

<style lang="scss" scoped>
.title {
  text-align: center;
  height: 60px;
  line-height: 60px;
  font-size: 20px;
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
