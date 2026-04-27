<template>
  <div class="block">
    <navigation-bar :isLine="false" isBack :pageName="'限时特惠'">
    </navigation-bar>
    <div class="block-content">
      <div class="listWrap">
        <home-product :regionType="proxy.$global.GOODS_REGION_BLOCK_FARMERS"></home-product>
      </div>
    </div>
  </div>
</template>

<script setup>
import HomeProduct from "@/components/HomeProduct/index";
const { proxy } = getCurrentInstance();
</script>

<style lang="scss" scoped>
.block {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  &-content {
    flex: 1;
    overflow-y: auto;
    .listWrap {
      margin: 15px;
    }
  }
}
</style>
