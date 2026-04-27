<template>
    <van-popup v-model:show="show" :style="{ height: '100%', width: '100%' }">
      <div class="wrap">
        <navigation-bar :isShowBack="false" pageName="权益礼包" :isLine="true">
          <template #nav-left>
            <van-icon name="cross" size="22" class="text-gray" @click="show = false" />
          </template>
        </navigation-bar>
        <iframe
          :key="props.equityUrl"
          class="external-links"
          :src="props.equityUrl"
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
    equityUrl: {
      type: String,
      default: ''
    }
  })
  const iframeRef = ref()
  const { proxy } = getCurrentInstance()
  
  defineExpose({ show })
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
  