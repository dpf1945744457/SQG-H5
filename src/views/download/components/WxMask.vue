<template>
  <div v-if="show" class="wx-mask">
    <div class="wx-mask-tip"></div>
  </div>
</template>


<script setup>
import { ref } from 'vue'


const show = ref(false)
const showMask = () => {
  show.value = true
}


defineExpose({
  showMask
})
</script>


<style lang="scss" scoped>
.wx-mask {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 999;
  background: rgba(0, 0, 0, 0.5);
  pointer-events: none;

  .wx-mask-tip {
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    background: url("@/assets/images/download/download-arrow.png") no-repeat;
    background-size: 100% 100%;
  }
}
</style>