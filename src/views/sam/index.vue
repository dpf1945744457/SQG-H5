<template>
    <div class="bg-[#F1F9FF] w-full h-full overflow-auto relative" ref="scrollContainer" @scroll="handleScroll">
        <navigation-bar style="background:transparent;position: relative;z-index: 2;" :is-back="true" :iconColor="'#fff'"></navigation-bar>
        <img src="@/assets/images/sam/bg.png" class="w-full h-[430px] absolute top-0 z-[1]" alt="">
        <div class="grid grid-cols-2 gap-[11px] pt-[350px] px-[14px] pb-[20px]">
            <div class="w-[168px] h-[244px] bg-[#ffffff] rounded-[8px] overflow-hidden" v-for="item in goodsList" :key="item.spuId" @click="goDetail(item)">
                <img :src="item.thumbPics" class="w-[168px] h-[168px]" alt="">
                <div class="px-[8px] py-[11px] h-[76px] flex flex-col justify-between">
                    <div class="text-[#333333] text-[12px] leading-[14px] line-clamp-2">{{ item.spuTitle }}</div>
                    <div class="flex flex-row justify-between items-center">
                        <div class="bg-[url('@/assets/images/sam/price_bg.png')] bg-[length:auto_100%] bg-no-repeat bg-left text-[#333333] text-[10px] font-600 pl-[15px] pr-[5px] py-[2px]">￥{{ item.vipPrice }}</div>
                        <div class="text-[rgba(51,51,51,0.6)] text-[10px] line-through">￥{{ item.price }}</div>
                    </div>
                </div>
            </div>
        </div>
        <div v-if="loading" class="flex justify-center items-center py-4">
            <span class="ml-2 text-gray-500 text-[16px]">加载中...</span>
        </div>
        
        <div v-if="!hasMore && goodsList.length > 0" class="text-center py-4 text-gray-400 text-[16px]">
            已经到底了
        </div>
    </div>
</template>

<script setup>
import NavigationBar from '@/components/NavigationBar'
import { appPointGoodsDetail } from '@/utils/appJS'
import { courtesyActivityPointGoodsListApi } from '@/api/shoppingCredit'

import { ref, onMounted } from 'vue'

const page = ref(1)
const pageSize = 10
const loading = ref(false)
const hasMore = ref(true)
const scrollContainer = ref(null)
const goodsList = ref([])

const fetchData = async () => {
    if (loading.value || !hasMore.value) return
    
    loading.value = true
    
    try {
        const res = await courtesyActivityPointGoodsListApi({ pageNum: page.value, pageSize, activityName: 'SAMS' })
        const newData = res.data
        if (newData.length < pageSize) {
            hasMore.value = false
        }
        goodsList.value = [...goodsList.value, ...newData]
        page.value++
        
    } catch (error) {
        console.error('加载失败:', error)
    } finally {
        loading.value = false
    }
}


const handleScroll = () => {
    const container = scrollContainer.value
    if (!container) return
    const isBottom = container.scrollHeight - container.scrollTop - container.clientHeight < 50
    if (isBottom) {
        fetchData()
    }
}

const goDetail = (item) => {
    appPointGoodsDetail(item.pointProductId);
}

onMounted(() => {
    fetchData();
})
</script>

<style scoped>
div{
    box-sizing: border-box;
}
</style>