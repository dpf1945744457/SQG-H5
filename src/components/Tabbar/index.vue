<template>
  <div class="tabbar">
    <van-tabbar v-model="activeIndex" z-index="9999" active-color="#000" @change="changeTabbar">
      <van-tabbar-item v-for="(item, index) of tabbarList" :to="item.routerUrl" :key="index">
        <span class="">{{ item.title }}</span>
        <template #icon="props">
          <img class="tabbar-icon" :src="props.active ? item.iconSrcSelected : item.iconSrc" />
        </template>
      </van-tabbar-item>
    </van-tabbar>
  </div>
</template>
<script setup>
import { useRouter } from 'vue-router'
import { menusStore } from '@/stores'
const activeIndexLocal = menusStore().activeIndexLocal * 1
const props = defineProps({
  active: {
    type: [Number, String]
  }
})

const activeIndex = ref(activeIndexLocal || 0)
const data = reactive({
  tabbarList: []
})
const { tabbarList } = toRefs(data)
tabbarList.value = menusStore().tabbarList
const changeTabbar = e => {
  menusStore().SET_ACTIVE(e)
}
</script>
<style scoped lang="scss">
.tabbar {
  &-icon {
    width: 30px;
    height: 30px;
  }
}
:v-deep {
  --van-tabbar-height: #ff9800;
}
</style>
