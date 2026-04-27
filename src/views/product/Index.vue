<template>
  <div class="app-container">
    <navigation-bar :onLeftClickFn="onBackClick" pageName="天下信用"></navigation-bar>
    <div class="app-container-content">
      <iframe class="external-links" src="https://m.hntxxy.com/cooperation/crp-v2/index.html?txxychannel=YVdiMkRTbWVZZWRFcUFyQm9uL2JyZz09&txxysp=1" scrolling="auto" frameborder="0" id="iframe"></iframe>
      <div style="height:49px"></div>
    </div>
  </div>
</template>

<script setup>
  import NavigationBar from '@/components/NavigationBar'
  const router = useRouter()
  const onBackClick = () => {
    router.go(-1)
  }
</script>

<style lang="scss" scoped>
  .app-container{
    height: 100%;
    width: 100%;
    overflow: hidden;
    &-content{
      height: 100%;
      overflow: hidden;
      overflow-y: auto;
    }
  }
</style>