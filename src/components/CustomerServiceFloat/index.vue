<template>
  <!-- 客服浮动图标 -->
  <div 
    class="customer-service-float" 
    :class="{ dragging: isDragging }"
    :style="{ left: floatPosition.x + 'px', top: floatPosition.y + 'px', right: 'auto', transform: 'none' }"
    @touchstart.prevent.stop="onTouchStart"
    @touchmove.prevent.stop="onTouchMove"
    @touchend.prevent.stop="onTouchEnd"
    @mousedown.prevent.stop="onMouseDown"
  >
    <img src="@/assets/images/my/newMy/customerIcon3.png" alt="客服" />
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const props = defineProps({
  // 来源页面标识，用于统计
  from: {
    type: String,
    default: 'default'
  }
})

const { proxy } = getCurrentInstance()
const router = useRouter()

// 设置默认位置的辅助函数
const getDefaultPosition = () => {
  const windowWidth = typeof window !== 'undefined' ? window.innerWidth : 375
  const windowHeight = typeof window !== 'undefined' ? window.innerHeight : 667
  const iconWidth = 75
  const iconHeight = 55
  const margin = 3 // 距离边缘的距离
  return {
    x: windowWidth - iconWidth - margin, // right: 8px
    y: windowHeight * 0.7 - iconHeight / 2 // top: 50% 垂直居中
  }
}

// 初始化时设置默认位置，避免显示在左上角
const floatPosition = ref(getDefaultPosition())
const isDragging = ref(false)
const dragStart = ref({ x: 0, y: 0 })
const startPosition = ref({ x: 0, y: 0 })
const hasMoved = ref(false)

// 设置默认位置
const setDefaultPosition = () => {
  floatPosition.value = getDefaultPosition()
}

// 初始化浮动图标位置（每次都是默认位置，不保存）
const initFloatPosition = () => {
  setDefaultPosition()
}

// 约束位置在可视区域内
const constrainPosition = (x, y) => {
  const windowWidth = window.innerWidth
  const windowHeight = window.innerHeight
  const iconWidth = 75
  const iconHeight = 55
  const margin = 3 // 距离边缘的距离
  
  return {
    x: Math.max(margin, Math.min(x, windowWidth - iconWidth - margin)),
    y: Math.max(margin, Math.min(y, windowHeight - iconHeight - margin))
  }
}

// 触摸开始
const onTouchStart = (e) => {
  if (e.touches.length !== 1) return
  
  // 立即阻止默认行为和事件冒泡，防止页面滚动
  e.preventDefault()
  e.stopPropagation()
  
  isDragging.value = true
  hasMoved.value = false
  const touch = e.touches[0]
  dragStart.value = { x: touch.clientX, y: touch.clientY }
  startPosition.value = { ...floatPosition.value }
  
  // 阻止 body 滚动
  document.body.style.overflow = 'hidden'
}

// 触摸移动
const onTouchMove = (e) => {
  if (!isDragging.value || e.touches.length !== 1) return
  
  // 阻止默认行为和事件冒泡，防止页面滚动
  e.preventDefault()
  e.stopPropagation()
  
  const touch = e.touches[0]
  const deltaX = touch.clientX - dragStart.value.x
  const deltaY = touch.clientY - dragStart.value.y
  
  // 判断是否移动了足够距离（大于5px才认为是拖动）
  if (Math.abs(deltaX) > 5 || Math.abs(deltaY) > 5) {
    hasMoved.value = true
  }
  
  const newX = startPosition.value.x + deltaX
  const newY = startPosition.value.y + deltaY
  const constrained = constrainPosition(newX, newY)
  floatPosition.value = constrained
}

// 触摸结束
const onTouchEnd = (e) => {
  if (!isDragging.value) return
  
  // 阻止默认行为和事件冒泡
  e.preventDefault()
  e.stopPropagation()
  
  // 恢复 body 滚动
  document.body.style.overflow = ''
  
  isDragging.value = false
  
  if (hasMoved.value) {
    // 拖动后吸附到最近的边缘
    snapToEdge()
  } else {
    // 没有移动，认为是点击
    handleCustomerService()
  }
  
  hasMoved.value = false
}

// 鼠标按下
const onMouseDown = (e) => {
  isDragging.value = true
  hasMoved.value = false
  dragStart.value = { x: e.clientX, y: e.clientY }
  startPosition.value = { ...floatPosition.value }
  
  document.addEventListener('mousemove', onMouseMove)
  document.addEventListener('mouseup', onMouseUp)
  document.addEventListener('mouseleave', onMouseUp)
  
  // 阻止默认行为和事件冒泡
  e.preventDefault()
  e.stopPropagation()
}

// 鼠标移动
const onMouseMove = (e) => {
  if (!isDragging.value) return
  
  // 阻止默认行为，防止页面滚动（如果是鼠标拖拽）
  e.preventDefault()
  
  const deltaX = e.clientX - dragStart.value.x
  const deltaY = e.clientY - dragStart.value.y
  
  // 判断是否移动了足够距离（大于5px才认为是拖动）
  if (Math.abs(deltaX) > 5 || Math.abs(deltaY) > 5) {
    hasMoved.value = true
  }
  
  const newX = startPosition.value.x + deltaX
  const newY = startPosition.value.y + deltaY
  const constrained = constrainPosition(newX, newY)
  floatPosition.value = constrained
}

// 鼠标抬起
const onMouseUp = (e) => {
  if (!isDragging.value) return
  
  // 恢复 body 滚动
  document.body.style.overflow = ''
  
  isDragging.value = false
  
  document.removeEventListener('mousemove', onMouseMove)
  document.removeEventListener('mouseup', onMouseUp)
  document.removeEventListener('mouseleave', onMouseUp)
  
  if (hasMoved.value) {
    // 拖动后吸附到最近的边缘
    snapToEdge()
  } else {
    // 没有移动，认为是点击
    handleCustomerService()
  }
  
  hasMoved.value = false
}

// 吸附到最近的边缘
const snapToEdge = () => {
  const windowWidth = window.innerWidth
  const windowHeight = window.innerHeight
  const iconWidth = 75
  const iconHeight = 55
  const margin = 3 // 距离边缘的距离
  const centerX = floatPosition.value.x + iconWidth / 2
  const centerY = floatPosition.value.y + iconHeight / 2
  
  // 判断距离哪个边缘更近
  const distanceToLeft = centerX
  const distanceToRight = windowWidth - centerX
  const distanceToTop = centerY
  const distanceToBottom = windowHeight - centerY
  
  const minDistance = Math.min(distanceToLeft, distanceToRight, distanceToTop, distanceToBottom)
  
  if (minDistance === distanceToLeft) {
    // 吸附到左边
    floatPosition.value.x = margin
  } else if (minDistance === distanceToRight) {
    // 吸附到右边
    floatPosition.value.x = windowWidth - iconWidth - margin
  } else if (minDistance === distanceToTop) {
    // 吸附到顶部
    floatPosition.value.y = margin
  } else {
    // 吸附到底部
    floatPosition.value.y = windowHeight - iconHeight - margin
  }
  
  // 再次约束位置，确保在可视区域内
  const constrained = constrainPosition(floatPosition.value.x, floatPosition.value.y)
  floatPosition.value = constrained
}

// 窗口大小改变时调整位置
const handleResize = () => {
  const constrained = constrainPosition(floatPosition.value.x, floatPosition.value.y)
  floatPosition.value = constrained
}

// 客服点击事件
const handleCustomerService = () => {
  router.push({
    path: '/iframe-view/chatlink',
    query: { 
      groupid: proxy.$global.SERVICES_GROUPID, 
      from: props.from // 使用传入的来源页面标识
    }
  })
}

// 初始化
onMounted(() => {
  initFloatPosition()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  document.removeEventListener('mousemove', onMouseMove)
  document.removeEventListener('mouseup', onMouseUp)
  document.removeEventListener('mouseleave', onMouseUp)
  // 确保恢复 body 滚动
  document.body.style.overflow = ''
})
</script>

<style lang="scss" scoped>
.customer-service-float {
  position: fixed;
  z-index: 999;
  cursor: move;
  user-select: none;
  touch-action: none;
  transition: left 0.3s ease-out, top 0.3s ease-out;
 
  
  img {
    width: 79px;
    height: 51px;
    display: block;
    pointer-events: none;
    transition: opacity 0.2s;
  }
  
  &:active {
    img {
      opacity: 0.8;
    }
  }
  
  &.dragging {
    transition: none;
    img {
      transition: none;
    }
  }
}
</style>

