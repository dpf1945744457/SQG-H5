<template>
  <div class="block">
    <navigation-bar :isLine="false" isBack :pageName="'商品列表'"> </navigation-bar>
    <div class="block-content">
      <div class="listWrap">
        <home-product v-if="list.length" :list="list"></home-product>
      </div>
    </div>
  </div>
</template>

<script setup>
import HomeProduct from '@/components/HomeProduct/index'
import { goodsList } from '@/api/goods'
import { onMounted } from 'vue'
const { proxy } = getCurrentInstance()
const route = useRoute()
const list = ref([])
onMounted(() => {
  let args = {
    pageNum: 1,
    pageSize: 100,
    spuIds: route.query.ids.split(',')
  }
  if (route.query.sortRule === '') {
    args.sortRule = route.query.sortRule
  }
  goodsList(args).then(res => {
    list.value = res.data
  })
})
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
