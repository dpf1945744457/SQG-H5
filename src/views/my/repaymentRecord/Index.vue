<template>
  <div class="blank-page">
    <navigation-bar
      class="top_nav"
      pageName="借还记录"
      :isLine="false"
      :is-show-back="true"
      :isBack="true"
    />
    <van-empty description="暂无借还记录" />
  </div>
</template>

<script setup>
import NavigationBar from '@/components/NavigationBar'
</script>

<style lang="scss" scoped>
.blank-page {
  width: 100%;
  height: 100%;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  background-color: #f3f3f3;
  > .top_nav {
    height: 81px;
    box-sizing: border-box;
    position: relative;
    z-index: 1;
    background: unset;
  }
}
</style>
