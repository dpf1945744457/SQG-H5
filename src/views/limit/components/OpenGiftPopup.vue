<template>
  <div class="card-open-wrapper">
    <van-popup 
      v-model:show="showPopup" 
      style="background: transparent; width: 100%; padding-top: 20px"
      class="pt-30"
      @update:show="handleUpdateShow"
    >
      <div class="relative">
        <GiftList 
          :vipList="vipList" 
          @submitClick="handleSubmitClick" 
          @moreClick="handleMoreClick"
        />
        <img 
          class="absolute top-[-20px] right-0 w-[40px]" 
          src="@/assets/images/dialogImg/two@2x.png" 
          alt=""
          @click="handleClose"
        />
      </div>
    </van-popup>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from "vue-router"
import GiftList from "./GiftList.vue"


const router = useRouter()
const route = useRoute()


const props = defineProps({
  show: {
    type: Boolean,
    default: false
  },
  vipList: {
    type: Array,
    default: () => []
  }
})
const emit = defineEmits(['update:show', 'submitClick', 'moreClick', 'close'])


const showPopup = computed({
  get: () => props.show,
  set: (value) => emit('update:show', value)
})
const handleUpdateShow = (value) => {
  if (!value) {
    emit('close')
  }
}
const handleClose = () => {  //关闭弹窗
  showPopup.value = false
  emit('close')
}
const handleMoreClick = () => {  //查看更多
  emit('close')
  window.__skipNextJumpPage = true
  router.push({ path: "/block/newCard" });
}
const handleSubmitClick = (item) => {  //确认领取
  emit('submitClick', item)
}
</script>

<style lang="scss" scoped>
.card-open-wrapper {
  :deep(.van-overlay) {
    background: rgba(0, 0, 0, 0.6);
  }
}
</style>
