<template>
    <van-popup v-model:show="show" :style="{ height: '100%', width: '100%' }">
      <div class="wrap">
        <navigation-bar :isShowBack="false" pageName="协议内容" :isLine="true">
          <template #nav-left>
            <van-icon name="cross" size="22" class="text-gray" @click="show = false" />
          </template>
        </navigation-bar>
        <iframe
          class="external-links"
          :src="props.agreementUrl"
          scrolling="auto"
          frameborder="0"
          ref="iframeRef"
        ></iframe>
      </div>
    </van-popup>
  </template>
  
  <script setup>
  import NavigationBar from '@/components/NavigationBar'
  const show = ref(false)
  
  const props = defineProps({
    agreementUrl: {
      type: String,
      default: ''
    }
  })
  const iframeRef = ref()
  const { proxy } = getCurrentInstance()
  const agreementDict = proxy.$global.agreementDict
  const subProductId = inject('subProductId', null)
  const loanInfo = inject('loanInfo', {})
  const refreshIframeContent = () => {
    nextTick(() => {
      const iframeWindow = iframeRef.value?.contentWindow
      if (iframeWindow) {
        iframeWindow.postMessage('refreshAgreement', '*')
      }
    })
  }
  
  watch(
    () => show.value,
    visible => {
      if (visible) refreshIframeContent()
    }
  )
  defineExpose({ show, refreshIframeContent })
  </script>
  
  <style lang="scss" scoped>
  .wrap {
    display: flex;
    flex-direction: column;
    height: 100%;
    .main {
      flex: 1;
    }
  }
  </style>
  