<template>
  <div v-if="advertises[$global.AD_POSITION_HOME_MIDDLE]" class="wrap">
    <my-swiper :swiperDatas="advertises[$global.AD_POSITION_HOME_MIDDLE]"></my-swiper>
  </div>
</template>

<script setup>
import MySwiper from '@/components/MySwiper'
import { getAdList } from '@/api/base'
const { proxy } = getCurrentInstance()
const advertises = ref({})
getAdList({
  regionType: [proxy.$global.AD_POSITION_HOME_MIDDLE]
}).then(res => {
  let _obj = res.data || {}
  advertises.value = _obj
})
</script>

<style lang="scss" scoped>
.wrap {
  // margin: 10px;
}
</style>
