<template>
    <div class="points-mall-page h-screen min-h-screen overflow-auto flex flex-col">
      <!-- 导航栏 -->
      <navigation-bar
        pageName="积分商城"
        :is-show-back="false"
        :isLine="false"
        :navBarStyle="{
          backgroundImage: `url('@/assets/images/points/mall_top.png')`,
          backgroundSize: '100% 100%',
          backgroundRepeat: 'no-repeat',
          zIndex: 9
        }"
      >
      </navigation-bar>
  
  
      <div class="content py-[10px] ">
        <!-- 当前积分区域 -->
        <div class="points-available-section mb-[10px] mx-[15px]">
          <div class="flex items-center justify-between">
            <div class="flex-1">
              <div class="flex flex-col items-start justify-center gap-0.5">
                <span class="text-[#0090FF] text-[30px] font-bold leading-none">{{ userPoint }}</span>
                <span class="text-[#333333] opacity-60 text-[10px]">当前积分</span>
              </div>
            </div>
            <div class="flex-1">
              <div class="flex flex-col items-start justify-center gap-0.5">
                <span class="text-[#333333] text-[30px] font-bold leading-none">{{ maxDeductAmount }}</span>
                <span class="text-[#333333] opacity-60 text-[10px]">购物最高可抵（元）</span>
              </div>
            </div>
            <div class="bg-[#0090FF] rounded-[40px] py-0.5 px-1 
              flex items-center gap-0.5 cursor-pointer active:opacity-80"
              @click="goEarnFn"
            >
              <img src="@/assets/images/points/gold.png" alt="" class="w-[18px] h-[18px] object-contain">
              <span class="text-white text-[12px] font-medium mt-[2px]">赚积分</span>
            </div>
          </div>
        </div>
  
        <!-- 功能模块 -->
        <div class="bg-[linear-gradient(to_bottom,#ffffff_0%,#ffffff_50%,rgba(255,255,255,0.6)_100%)]
          rounded-[8px] py-[12px] px-[15px] m-[15px]"
        >
          <ul class="function-list flex items-center gap-3 px-[10px]">
            <li class="function-item flex flex-col items-center justify-center gap-1" 
            v-for="item in functionArr" :key="item.id"
            @click="goToFunction(item)"
            >
              <img :src="item.icon" :alt="item.title" class="w-[30px] h-[30px] object-contain">
              <span class="text-[#333333] opacity-80 text-[10px]">{{ item.title }}</span>
            </li>
          </ul>
        </div>
  
        <!-- 积分兑好物/积分兑道具 -->
        <!-- <van-tabs v-model:active="activeTab" class="points-tabs" @change="onTabChange" >
          <van-tab title="积分兑好物" name="goods">
            <div class="filters flex items-center gap-1">
              <div v-for="item in pointsFilters" :key="item.value" 
                class="bg-white px-1 py-0.5 rounded-[40px] cursor-pointer text-[12px]  font-bold"
                :class="activePointsFilter === item.value ? 'text-[#0090FF] opacity-100' : 'text-[#333] opacity-60'"
                @click="changePointsFilterFn(item)"
              >
                {{ item.label }}
              </div>
            </div>
  
            <div class="mt-1">
              <home-product regionType="HOME_TOP"></home-product>
            </div>
          </van-tab>
          <van-tab title="积分兑道具" name="props">
            <div class="filters flex items-center gap-1">
              <div v-for="item in pointsFilters" :key="item.value" 
                class="bg-white px-1 py-0.5 rounded-[40px] cursor-pointer text-[12px]  font-bold"
                :class="activePointsFilter === item.value ? 'text-[#0090FF] opacity-100' : 'text-[#333] opacity-60'"
                @click="changePointsFilterFn(item)"
              >
                {{ item.label }}
              </div>
            </div>
  
            <div class="mt-1">
              <home-product regionType="HOME_TOP"></home-product>
            </div>
          </van-tab>
        </van-tabs> -->
        <div class="filters flex items-center gap-1 overflow-x-auto whitespace-nowrap mb-1">
          <div
            v-for="item in pointsFilters"
            :key="item.value"
            class="bg-white px-1 py-0.5 rounded-[40px] flex items-center justify-center cursor-pointer 
              text-[12px] font-bold flex-shrink-0"
            :class="activePointsFilter === item.value
              ? 'text-[#0090FF] opacity-100'
              : 'text-[#333] opacity-60'"
            @click="changePointsFilterFn(item)"
          >
            {{ item.label }}
          </div>
        </div>
        <point-product
          v-if="giftData.show"
          ref="homeProductRef"
          regionType="HOME_TOP"
          :giftData="giftData"
        ></point-product>
  
      </div>
    </div>
  </template>
  
  
  <script setup>
  import { reactive, ref } from 'vue'
  import { useRouter } from 'vue-router'
  import { useUserStore } from '@/stores'
  import NavigationBar from '@/components/NavigationBar'
  import PointProduct from '@/components/PointProduct/index'
  // import HomeProduct from '@/components/HomeProduct/index'
  import mall1 from '@/assets/images/points/mall1.png'
  import mall2 from '@/assets/images/points/mall2.png'
  import mall3 from '@/assets/images/points/mall3.png'
  import { sendMessageToApp } from '@/utils/appBridge'
  import { postUserPointApi } from '@/api/points/checkin'
  import { getPointDeductApi, pointRangeListApi } from '@/api/points/goods'
  
  
  const userStore = useUserStore()
  const router = useRouter()
  const { proxy } = getCurrentInstance()
  
  
  // 用户可用积分---------------------------------
  const userPoint = ref(0)
  const initUserPoint = async () => {
    if(userStore.info) {
      try {
        const res = await postUserPointApi()
        userPoint.value = res.data
      } catch (error) {
        console.error('获取用户可用积分失败:', error)
      }
    }
  }
  
  // 积分兑换比例---------------------------------
  const pointDeductRatio = ref('')
  const getPointDeductRatio = async () => {
    if(userStore.info) {
      try {
        const res = await getPointDeductApi()
        if(res.rspCode === "0000") {
          // console.log(666, JSON.stringify(res, null, 2));
          pointDeductRatio.value = res.data || '1:1000'
        }
      } catch (error) {
        console.error('获取积分兑换比例失败:', error)
      }
    }
  }
  const maxDeductAmount = computed(() => {  // 计算最高可抵金额（元）
    if (!pointDeductRatio.value || !userPoint.value) return '0.00'
    
    try {
      // 解析 "1:1000" 格式，提取比例
      const [yuan, points] = pointDeductRatio.value.split(':').map(Number)
      if (!yuan || !points || points === 0) return '0.00'
      
      // 计算：积分 / 积分比例 = 可抵金额
      const rawAmount = (userPoint.value / points) * yuan
      const amount = Math.floor(rawAmount * 100) / 100
      return amount.toFixed(2)
    } catch (error) {
      return '0.00'
    }
  })
  
  // 赚积分----------------------
  const goEarnFn = () => {
    if (!userStore.info) {
      proxy.appLogin()
      return
    }
    
    window.__skipNextJumpPage = true
    router.push({
      path: '/points/center',
      query: { activeTab: 'earn' }
    })
  }
  
  
  // 功能模块----------------------
  const functionArr = ref([
    {
      id: 1,
      icon: mall1,
      title: '积分中心',
      to: '/points/center'
    },
    // {
    //   id: 2,
    //   icon: mall2,
    //   title: '我要提现',
    //   to: '/points/withdraw'
    // },
    {
      id: 3,
      icon: mall3,
      title: '我的订单',
      to: ''
    }
  ])
  const goToFunction = (item) => {
    if (!userStore.info) {
      proxy.appLogin()
      return
    }
  
  
    if(item.id === 1) {
      window.__skipNextJumpPage = true
      router.push('/points/center')
    }
    else if(item.id === 2){
  
    }
    else if(item.id === 3){
      proxy.$sendMessageToApp('orderManage', { state: item.to })
    }
  }
  
  
  
  // 积分筛选---------------------------------------
  const activePointsFilter = ref('')
  const pointsFilters = ref([])
  const homeProductRef = ref(null)
  const giftData = reactive({
    show: false,
    minPoints: '',
    maxPoints: '',
  })
  const getPointsFiltersFn = async () => {
    const res = await pointRangeListApi()
    if(res.rspCode === "0000") {
      const list = res.data.map(item=> {
        return {
          label: item,
          value: item
        }
      })
  
      // console.log(111, JSON.stringify(pointsFilters.value, null, 2));
      pointsFilters.value = [...[{ label: '全部积分', value: '' }], ...list]
      giftData.show = true
      giftData.minPoints = ''
      giftData.maxPoints = ''
    }
  }
  const changePointsFilterFn = async (item) => {
    if(activePointsFilter.value === item.value) return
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
    homeProductRef.value.resetList()
  }
  
  
  
  // 初始化-----------------------------------
  onMounted(()=> {
    initUserPoint()
    getPointDeductRatio()
    getPointsFiltersFn()
  })
  </script>
  
  
  <style scoped lang="scss">
  .points-mall-page {
    width: 100%;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    background-color: #f8f8f8;
    box-sizing: border-box;
    background: url('@/assets/images/points/mall_top.png') no-repeat top center;
    background-size: 100% auto;
    -webkit-overflow-scrolling: touch; // iOS 平滑滚动
  
    .content {
      overflow-y: auto;
      overflow-x: hidden;
  
      .points-tabs {
        background: #fff;
        border-top-left-radius: 20px;
        border-top-right-radius: 20px;
        :deep(.van-tabs__wrap) {
          background: transparent;
          margin-bottom: 6px;
  
          .van-tabs__nav {
            background: none !important;
            padding-bottom: 0 !important;
            .van-tab {
              color: #333333;
              opacity: 0.6;
              font-size: 14px;
              &.van-tab--active {
                color: #0090FF;
                font-weight: 800;
                opacity: 1;
              }
            }
          }
          .van-tabs__line {
            background: #098fff;
            width: 28px;
            height: 3px;
            top: 35px;
          }
        }
      }
    }
  }
  </style>