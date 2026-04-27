<!-- src/components/HomeFloat/index.vue -->
<template>
  <div 
    v-if="show && !noShowCheckedStorage" 
    class="home-float-container "
    @click.stop="handleFloatClick"
  >
    <img 
      :src="floatImg" 
      alt="" 
      class="float-img"
    />
    <img 
      :src="closeImg" 
      alt="" 
      class="close-btn"
      @click.stop="handleClose"
    />
  </div>
</template>


<script setup>
import { ref, onMounted } from 'vue'
import floatImg from '@/assets/images/home/new_home/home_float.png'
import closeImg from '@/assets/images/home/new_home/no_float.png'


const props = defineProps({
  visible: {
    type: Boolean,
    default: true
  }
})
const emit = defineEmits(['close', 'memberClick'])
const noShowCheckedStorage = computed(() => {
  return localStorage.getItem('noShowLimitFloat') === 'true'
})



const handleFloatClick = () => {  // 处理浮窗点击（除了关闭按钮）
  emit('memberClick')
}
const handleClose = () => {  // 处理关闭按钮点击
  localStorage.setItem('noShowLimitFloat', 'true')
  show.value = false
}


const show = ref(true)
onMounted(() => {
  show.value = props.visible
})
</script>


<style scoped lang="scss">
.home-float-container {
  position: fixed;
  right: 0;
  top: 70%;
  transform: translateY(-50%);
  z-index: 999;
  cursor: pointer;
  
  .float-img {
    display: block;
    width: 60px;
    height: 50px;
  }
  
  .close-btn {
    position: absolute;
    top: -20px;
    right: 0;
    width: 15px; // 根据实际关闭按钮大小调整
    height: 15px;
    cursor: pointer;
    z-index: 1000;
    // 可以添加一些偏移，让关闭按钮更明显
    // transform: translate(0, -80%);
  }
}
</style>