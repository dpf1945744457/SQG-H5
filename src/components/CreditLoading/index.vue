<template>
  <van-popup class="ad-popup" v-model:show="show" :close-on-click-overlay="false">
    <div class="loading-img">
      <img class="popup-img" src="@/assets/images/loading-gif.gif">
    </div>
    <div class="loading-text text-center">授信申请中...</div>
  </van-popup>
</template>

<script setup>
  const show = ref(false)
  defineExpose({ show })
</script>

<style lang="scss" scoped>
  .loading-img{
    width: 187px;
    height: 187px;
    background: url('@/assets/images/loading-bg.png');
    background-size: 100% 100%;
    img{
      width: 100%;
    }
  }
  .loading-text{
    font-size: 15px;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    color: #FFFFFF;
    line-height: 21px;
    margin-top: 4px;
  }
</style>