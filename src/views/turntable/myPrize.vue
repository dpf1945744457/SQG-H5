<template>
    <div class="flex flex-col w-full h-screen bg-[#F8F8F8] overflow-hidden">
      <navigation-bar pageName="我的奖品" :is-back="true"></navigation-bar>
  
      <div 
        class="flex-1 overflow-y-auto" 
        ref="scrollContainer"
        @scroll="handleScroll"
      >
        <div class="p-[20px]">
          <div v-for="item in prizeList" :key="item.id" class="bg-[#fff] rounded-[8px] p-[12px] mb-[20px]">
            <div class="flex flex-row items-center justify-between mb-[10px]">
              <div class="text-[#333333] text-[14px] leading-[22px] font-['Roboto-Medium']">
                <span>闪趣购商城</span>
              </div>
              <div class="text-[#FF0301] text-[14px] leading-[22px] font-['Roboto-Medium']">
                {{ item.prizeStatus === 'UNRECEIVED' ? '未领取' : '已领取' }}
              </div>
            </div>
            <div class="flex flex-row items-center w-full">
              <img :src="item.prize.picture" v-if="item.prize.prizeType === 2" class="w-[88px] h-[88px] mr-[8px]" alt="">
              <img v-else class="w-[88px] h-[88px] mr-[8px]" src="@/assets/images/turntable/pointsImage.png" alt="">
              <div class="flex flex-col w-full overflow-hidden">
                <p class="text-[#333333] text-[12px] leading-[22px] font-['DINAlternate'] mb-[4px] truncate">
                  {{ item.prize.prizeName }}
                </p>
                <div class="flex flex-row justify-between text-[rgba(51,51,51,0.60)] text-[12px] leading-[22px] mb-[2px] w-full">
                  <p>开奖时间:{{ item.drawTime }}</p>
                  <p>x{{ item.num }}</p>
                </div>
                <div @click="preOrder(item)" v-if="item.prize.prizeType === 2" 
                  class="w-[100px] h-[32px] rounded-[23px] bg-[rgba(13,148,255,0.15)] text-[#0D94FF] text-[14px] leading-[32px] font-['Roboto-Medium'] text-center ml-auto mt-[4px]">
                  {{ item.prizeStatus === 'UNRECEIVED' ? '立即领取' : '查看订单' }}
                </div>
              </div>
            </div>
          </div>
          
          <div v-if="loading" class="flex justify-center items-center py-[10px] text-[#999]">
            <van-loading type="spinner" size="20px" color="#0D94FF" />
            <span class="ml-2 text-[12px]">加载中...</span>
          </div>
          
          <div v-if="finished && prizeList.length > 0" class="text-center py-[10px] text-[#999] text-[14px]">
            没有更多了
          </div>
          
          <div v-if="prizeList.length === 0 && !loading" class="flex flex-col items-center justify-center py-[100px]">
            <p class="text-[#999] text-[14px]">暂无奖品记录</p>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  import { onMounted, ref, nextTick, watch, getCurrentInstance } from 'vue'
  import NavigationBar from '@/components/NavigationBar'
  import { myPrizeList } from '@/api/lottery'
  import { useRouter } from 'vue-router'
  
  const { proxy } = getCurrentInstance()
  const router = useRouter()
  
  const prizeList = ref([])
  const loading = ref(false)
  const finished = ref(false)
  const pageNum = ref(1)
  const pageSize = 20 // 建议先用较小的分页测试滚动效果
  const scrollContainer = ref(null)
  
  /**
   * 加载数据
   */
  const loadData = async () => {
    if (loading.value || finished.value) return
    
    loading.value = true
    try {
      const params = {
        pageNum: pageNum.value,
        pageSize: pageSize
      }
      const res = await myPrizeList(params)
      
      if (res && res.data) {
        const { list = [], total = 0 } = res.data
        
        if (list.length > 0) {
          prizeList.value = [...prizeList.value, ...list]
          pageNum.value++
        }
        
        // 判断是否加载完成：当前列表长度大于等于总数，或者返回的列表长度小于pageSize
        if (prizeList.value.length >= total || list.length < pageSize) {
          finished.value = true
        }
      }
    } catch (error) {
      console.error('获取失败:', error)
    } finally {
      loading.value = false
    }
  }
  
  /**
   * 处理滚动事件
   */
  const handleScroll = () => {
    const container = scrollContainer.value
    if (!container || loading.value || finished.value) return
    
    const { scrollTop, scrollHeight, clientHeight } = container
    // 距离底部 100px 时开始加载
    if (scrollHeight - scrollTop - clientHeight < 100) {
      loadData()
    }
  }
  
  /**
   * 检查内容是否不足一屏（如果是，则继续加载下一页）
   */
  const checkNeedMore = () => {
    nextTick(() => {
      const container = scrollContainer.value
      if (!container || finished.value || loading.value) return
      
      // 如果没有滚动条（scrollHeight <= clientHeight），说明没撑满，继续加载
      if (container.scrollHeight <= container.clientHeight) {
        loadData()
      }
    })
  }
  
  // 监听列表变化，如果新数据渲染后还没撑开屏幕，继续请求
  watch(prizeList, () => {
    checkNeedMore()
  })
  
  onMounted(() => {
    loadData()
  })
  
  const preOrder = (item) => {
    if (item.prizeStatus === 'UNRECEIVED') {
      router.push({path: "confirmOrder", query: item})
    } else {
      proxy.$sendMessageToApp('orderManage', { state: '' })
    }
  }
  </script>
  
  <style scoped>
  /* 关键：去掉外层的 overflow-auto，防止双滚动条干扰高度计算 */
  :deep(.van-loading) {
    display: inline-block;
  }
  </style>