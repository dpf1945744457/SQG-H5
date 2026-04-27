<template>
    <div class="text-[10px] text-[#fff] ml-[45px] mt-[26px] flex items-center flex-row">
      <img src="@/assets/images/turntable/trumpet.png" alt="" class="w-[14px] h-[14px] mr-[4px]">
      <!-- 单条消息显示，淡入淡出切换 -->
      <div class="relative w-[200px] h-[14px] mt-[1px]">
        <transition name="fade" mode="out-in">
          <div 
            :key="currentIndex" 
            class="w-full whitespace-nowrap overflow-hidden text-ellipsis leading-[14px] h-[14px]"
          >
            <template v-if="!scrollList.length">
              暂无中奖信息
            </template>
            <template v-else>
              恭喜用户{{ scrollList[currentIndex]?.phone }}获得{{ scrollList[currentIndex].prize?.prizeName || scrollList[currentIndex].prizeName || '奖品' }}
            </template>
          </div>
        </transition>
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref, onMounted, onUnmounted } from 'vue'
  import { scrollPrizeList } from '@/api/lottery'
  
  const scrollList = ref([])
  const currentIndex = ref(0)
  let timer = null
  
  // 获取数据
  const getScrollPrizeList = async () => {
    try {
      const res = await scrollPrizeList();
      if(res.data) scrollList.value = res.data ?? [];
    } catch (error) {
      console.error('获取中奖列表失败:', error)
    }
  }
  
  // 切换到下一条消息
  const nextMessage = () => {
    if (scrollList.value.length === 0) return
    currentIndex.value = (currentIndex.value + 1) % scrollList.value.length
  }
  
  // 开始轮播
  const startCarousel = () => {
    if (timer) clearInterval(timer)
    if (scrollList.value.length <= 1) return // 只有0或1条数据时不轮播
    
    timer = setInterval(() => {
      nextMessage()
    }, 3000) // 3秒切换一次
  }
  
  // 监听数据变化（简单起见，直接在这里处理）
  const init = async () => {
    await getScrollPrizeList()
    startCarousel()
  }
  
  onMounted(() => {
    init()
  })
  
  onUnmounted(() => {
    if (timer) clearInterval(timer)
  })
  </script>
  
  <style scoped>
  .fade-enter-active,
  .fade-leave-active {
    transition: opacity 0.5s ease;
  }
  
  .fade-enter-from,
  .fade-leave-to {
    opacity: 0;
  }
  
  .fade-enter-to,
  .fade-leave-from {
    opacity: 1;
  }
  
  .whitespace-nowrap {
    white-space: nowrap;
  }
  </style>