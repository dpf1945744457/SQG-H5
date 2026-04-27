<template>
  <div class="products-section rounded-[8px] mb-4">
    <!-- 积分筛选器 -->
    <div class="filters flex items-center gap-1 overflow-x-auto whitespace-nowrap mb-1">
      <div
        v-for="item in pointsFilters"
        :key="item.value"
        class="bg-white px-[12px] py-[6px] rounded-[40px] flex items-center 
        justify-center cursor-pointer text-[12px] flex-shrink-0"
        :class="activePointsFilter === item.value
          ? 'text-[#813C2D] opacity-100'
          : 'text-[#C0958C] opacity-80'"
        @click="handleFilterClick(item)"
      >
        {{ item.label }}
      </div>
    </div>
    
    <!-- 商品列表 -->
    <point-product
      v-if="giftData.show"
      ref="pointProductRef"
      regionType="HOME_TOP"
      :giftData="giftData"
    ></point-product>
  </div>
</template>


<script setup>
import { ref, reactive } from 'vue'
import PointProduct from '@/components/PointProduct/index'
import { pointRangeListApi } from '@/api/points/goods'


// 响应式数据
const activePointsFilter = ref('')
const pointsFilters = ref([])
const pointProductRef = ref(null)
const giftData = reactive({
  show: false,
  minPoints: '',
  maxPoints: '',
})

// 初始化方法 - 获取积分筛选器列表
const init = async () => {
  if(pointsFilters.value.length > 0) return
  try {
    const res = await pointRangeListApi()
    if (res.rspCode === "0000") {
      const list = res.data.map(item => {
        return {
          label: item,
          value: item
        }
      })
      pointsFilters.value = [{ label: '全部积分', value: '' }, ...list]
      giftData.show = true
      giftData.minPoints = ''
      giftData.maxPoints = ''
    }
  } catch (error) {
    console.error('获取积分筛选器失败:', error)
  }
}
init()


// 处理筛选器点击
const handleFilterClick = (item) => {
  if (activePointsFilter.value === item.value) return
  
  activePointsFilter.value = item.value

  // 解析 minPoints 和 maxPoints
  if (item.value) {
    const [min, max] = item.value.split('-')
    giftData.minPoints = min || ''
    giftData.maxPoints = max || ''
  } else {
    giftData.minPoints = ''
    giftData.maxPoints = ''
  }
  
  // 重置商品列表
  resetList()
}


// 重置列表
const resetList = () => {
  pointProductRef.value?.resetList()
}


// 暴露方法给父组件
defineExpose({
  init,
  resetList
})
</script>

<style scoped lang="scss">
.products-section {
  .filters {
    // 隐藏滚动条
    &::-webkit-scrollbar {
      display: none;
    }
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
}
</style>