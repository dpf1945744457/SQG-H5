<template>
    <div class="header-order bg-white rounded-[8px] m-[10px] px-1 py-[10px]">
      <div class="order-header flex items-center justify-between mb-[10px]">
        <span class="text-[12px] font-medium text-[#333]">我的订单</span>
        <div class="flex items-center text-[10px] text-[#999]" @click="handleOrderClick('')">
          <span>查看全部订单</span>
          <van-icon name="arrow" size="10" color="#999" />
        </div>
      </div>

      <div class="order-list grid grid-cols-4 gap-1.5">
        <div 
          v-for="item in orderData" 
          :key="item.id"
          class="order-item flex flex-col items-center gap-[2px]"
          @click="handleOrderClick(item.state)"
        >
          <div class="relative">
            <van-badge color="#FF772B" :show-zero="false" :content="item.badge">
              <img :src="item.icon" alt="" class="w-[28px] h-[28px] object-contain">
            </van-badge>
          </div>
          <span class="text-[10px] text-[#333] leading-none">{{ item.title }}</span>
        </div>
      </div>
    </div>
</template>


<script setup>
import { onMounted } from 'vue'
import { getPointOrderStatusCount } from '@/api/points/order'
import { useUserStore } from '@/stores'
import { useRoute } from 'vue-router'
import orderIcon1 from '@/assets/images/my/user/order_icon1.png'
import orderIcon2 from '@/assets/images/my/user/order_icon2.png'
import orderIcon3 from '@/assets/images/my/user/order_icon3.png'
import orderIcon4 from '@/assets/images/my/user/order_icon4.png'


const userStore = useUserStore()
const route = useRoute()
const emit = defineEmits(['toRouterApp', 'toOrderList'])


const orderData = ref([
  {
    id: 1,
    title: '待付款',
    icon: orderIcon1,
    state: 'PAYING',
    badge: 0
  },
  {
    id: 2,
    title: '待发货',
    icon: orderIcon2,
    state: 'WAIT_DELIVER',
    badge: 0
  },
  {
    id: 3,
    title: '待收货',
    icon: orderIcon3,
    state: 'WAIT_RECEIVING',
    badge: 0
  },
  {
    id: 4,
    title: '退款/售后',
    icon: orderIcon4,
    state: 'AFTER_SALES',
    badge: 0
  }
])
const getPointOrderStatusCountFn = async () => {
  if (!userStore.info) return

  const res = await getPointOrderStatusCount()
  const countMap = res.data || {}
  orderData.value = orderData.value.map(item => {
    return {
      ...item,
      badge: countMap[item.state] || 0
    }
  })
  // console.log(111, JSON.stringify(res.data, null , 2));
}
onMounted(()=> {
  getPointOrderStatusCountFn()
})


// 点击跳转
const handleOrderClick = (state = '') => {
  if(state === 'AFTER_SALES'){  //售后
    emit('toRouterApp', 'afterSales')
    return
  }

  emit('toRouterApp', 'orderManage', state)
}
</script>


<style scoped lang="scss">
:deep(.van-badge--top-right) {
  top: 4px;
  right: 4px;
}
</style>