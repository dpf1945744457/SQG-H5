<template>
    <!-- 按钮悬浮气泡 暂时用不到-->
    <div 
      class="floating-bubble"
      :style="bubbleStyle"
      @mousedown="startDrag"
      @touchstart="startDrag"
    >
      <slot></slot>
    </div>
  </template>
  
  <script setup>
  import { ref, onMounted, onUnmounted } from 'vue'
  
  const position = ref({ x: 0, y: 0 })
  const isDragging = ref(false)
  const startPos = ref({ x: 0, y: 0 })
  const bubbleStyle = ref({
    right: '20px',
    bottom: '20px',
    left: 'unset',
    top: 'unset'
  })
  
  const startDrag = (e) => {
    isDragging.value = true
    const clientX = e.clientX || e.touches[0].clientX
    const clientY = e.clientY || e.touches[0].clientY
    startPos.value = {
      x: clientX - position.value.x,
      y: clientY - position.value.y
    }
    e.preventDefault()
  }
  
  const onMove = (e) => {
    if (!isDragging.value) return
    
    const clientX = e.clientX || e.touches[0].clientX
    const clientY = e.clientY || e.touches[0].clientY
    
    // 计算新位置
    let newX = clientX - startPos.value.x
    let newY = clientY - startPos.value.y
    
    // 边界检查
    const bubbleWidth = 50
    const bubbleHeight = 50
    newX = Math.max(0, Math.min(window.innerWidth - bubbleWidth, newX))
    newY = Math.max(0, Math.min(window.innerHeight - bubbleHeight, newY))
    
    position.value = { x: newX, y: newY }
    bubbleStyle.value = {
      left: isDragging.value ? `${position.value.x}px` : 'unset',
      top: isDragging.value ? `${position.value.y}px` : 'unset',
      right: isDragging.value ? 'unset' : '20px',
      bottom: isDragging.value ? 'unset' : '20px',
      transition: isDragging.value ? 'none' : 'all 0.3s ease-out'
    }
  }
  
  const updateInitialPosition = () => {
    const bubbleWidth = 50
    const bubbleHeight = 50
    position.value = {
      x: window.innerWidth - bubbleWidth - 20,
      y: window.innerHeight - bubbleHeight - 20
    }
  }
  
  onMounted(() => {
    updateInitialPosition()
    window.addEventListener('mousemove', onMove)
    window.addEventListener('touchmove', onMove)
    window.addEventListener('mouseup', endDrag)
    window.addEventListener('touchend', endDrag)
    window.addEventListener('resize', updateInitialPosition)
  })
  
  onUnmounted(() => {
    window.removeEventListener('mousemove', onMove)
    window.removeEventListener('touchmove', onMove)
    window.removeEventListener('mouseup', endDrag)
    window.removeEventListener('touchend', endDrag)
    window.removeEventListener('resize', updateInitialPosition)
  })
  
  const endDrag = () => {
    isDragging.value = false
  }
  
  </script>
  
  <style scoped>
  .floating-bubble {
    position: fixed;
    width: 50px;
    height: 50px;
    background-color: #42b983;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: move;
    user-select: none;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
    z-index: 9998;
    transition: transform 0.2s, box-shadow 0.2s;
  }
  
  .floating-bubble:active {
    transform: scale(0.95);
    box-shadow: 0 1px 5px rgba(0, 0, 0, 0.1);
  }
  </style>