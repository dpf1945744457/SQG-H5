<template>
  <div class="block">
    <navigation-bar :isLine="false" isBack :pageName="$route.query.title || '商品列表'">
    </navigation-bar>
    <div class="block-content">
      <div class="listWrap">
        <home-product
          v-if="$route.query.type == 'regionType'"
          :regionType="$route.query.regionType"
        ></home-product>
        <home-product v-else :categoryId="$route.query.categoryId"></home-product>
      </div>
    </div>
  </div>
</template>

<script setup>
import HomeProduct from '@/components/HomeProduct/index'
const { proxy } = getCurrentInstance()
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
