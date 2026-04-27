<template>
    <div class="header-repayment bg-white rounded-[8px] m-[10px] px-1 py-[10px]"
      style="background: linear-gradient(360deg, rgba(255, 255, 255, 0) 31%, #e5f4ff 100%), #FFFFFF;"
      v-if="repaymentData.length > 0"
    >
      <div class="repayment-header flex items-center justify-between mb-[10px]">
        <span class="text-[12px] font-medium text-[#333]">我的服务</span>
      </div>
      <div class="repayment-list grid grid-cols-4 gap-1.5">
        <div 
          v-for="item in repaymentData" 
          :key="item.id"
          class="repayment-item flex flex-col items-center gap-[2px]"
          @click="$funcRouter(item)"
        >
          <div class="relative">
            <img :src="item.icon" alt="" class="w-[28px] h-[28px] object-contain">
          </div>
          <span class="text-[10px] text-[#333] leading-none">{{ item.name }}</span>
        </div>
      </div>
    </div>
</template>


<script setup>
import { getFunGroup } from '@/api/home'
import { onMounted } from 'vue'
import { useUserStore } from '@/stores'


const userStore = useUserStore()
const { proxy } = getCurrentInstance()


const repaymentData = ref([])
const getRepaymentDataFn = async () => {
  const isShowQuota = localStorage.getItem('lastIsShowQuota') === 'true'
  const res = await getFunGroup({ funcRegion: proxy.$global.ICON_FUN_MY_QUOTA })
  repaymentData.value = isShowQuota
  ? res.data
  : res.data.filter(item => item.name === '会员账单')
  // console.log(111, JSON.stringify(repaymentData.value, null, 2));
}
onMounted(()=> {
  getRepaymentDataFn()
})
</script>


<style scoped lang="scss">

</style>