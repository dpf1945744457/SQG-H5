<template>
  <van-popup
    v-model:show="show"
    safe-area-inset-top
    safe-area-inset-bottom
    :style="{ height: '100%', width: '100%'}"
  >
    <navigation-bar :isShowBack="false" :pageName="agreementName">
      <template #nav-left>
        <van-icon name="cross" size="22" class="text-gray" @click="show=false"/>
      </template>
    </navigation-bar>
    <iframe class="external-links" :src="agreementUrl" scrolling="auto" frameborder="0" id="iframe"></iframe>
  </van-popup>
</template>

<script setup>
  import NavigationBar from '@/components/NavigationBar'
  const show = ref(false)
  const agreementName = ref('')
  const agreementUrl = ref('')
  const handleAgreement = (type) => {
    agreementName.value = type === 'retrieve-service' ? '黄金回收服务协议' : '黄金回收委托书'
    agreementUrl.value = '/'+type+'.htm'
    show.value = true
  }
  defineExpose({ handleAgreement })
</script>

<style lang="scss" scoped>
  .title{
    text-align: center;
    height: 60px;
    line-height: 60px;
    font-size: 18px;
    position: relative;
    .close{
      position: absolute;
      left: 20px;
      font-size: 14px;
    }
  }
  .list {
    padding-bottom: 50px;
    .item{
      height: 50px;
      line-height: 50px;
      font-size: 18px;
      text-align: center;
    }
  }
</style>