<template>
  <van-swipe
    class="my-swipe"
    :style="swipeStyle"
    :autoplay="3000"
    lazy-render
    indicator-color="white"
  >
    <van-swipe-item
      v-for="(item, index) in swiperDatas"
      :key="index"
      @click="$adRouter(item, sortRule)"
      :touchable="false"
    >
      <img :src="item?.pic" :style="`height:${swipeStyle.height || 'auto'}`" />
    </van-swipe-item>
  </van-swipe>
</template>

<script setup>
const props = defineProps({
  swiperDatas: {
    type: Array,
    default: () => []
  },
  swipeStyle: {
    type: Object,
    default: () => {}
  }
})
const sortRule = inject('sortRule', null)
</script>

<style lang="scss" scoped>
.my-swipe {
  border-radius: 15px;
  img {
    width: 100%;
    display: block;
  }
}
</style>
