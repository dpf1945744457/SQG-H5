<template>
  <div class="points-page  h-screen min-h-screen overflow-auto flex flex-col">
    <!-- 导航栏 -->
    <navigation-bar
      pageName="积分中心"
      :is-show-back="true"
      :isBack="true"
      :isLine="false"
      :navBarStyle="{
        backgroundImage: `url('@/assets/images/points/bg.png')`,
        backgroundSize: '100% 100%',
        backgroundRepeat: 'no-repeat',
        zIndex: 9
      }"
    >
      <template #nav-right>
        <div class="flex items-center gap-2">
          <span class="text-[#333] opacity-80 text-[12px] cursor-pointer" @click="router.push('/points/rules')">规则</span>
        </div>
      </template>
    </navigation-bar>


    <div class="content px-[10px] pt-[10px]">
      <!-- 可用积分区域 -->
      <div class="points-available-section mb-[10px]">
        <div class="flex items-center justify-between">
          <div class="flex-1">
            <div class="text-[#6e8999] text-[12px]">可用积分</div>
            <div class="flex items-center gap-0.5 mt-0.5" @click="router.push('/points/detail')">
              <span class="text-[#0090ff] text-[30px] font-bold leading-none">{{ userPoint }}</span>
              <van-icon name="arrow" size="16" color="#6e8999"  />
            </div>
          </div>
          <!-- 我要提现 -->
          <!-- <div
            class="bg-[#0090FF] rounded-[40px] h-[20px] leading-[20px]
            py-0.5 px-1 flex items-center gap-0.5 cursor-pointer active:opacity-80"
            @click="router.push('/points/withdraw')"
          >
            <img src="@/assets/images/points/withdraw.png" alt="" class="w-[18px] h-[18px] object-contain">
            <span class="text-white text-[12px] font-medium">我要提现</span>
          </div> -->
        </div>
      </div>

      <!-- 标签页 -->
      <van-tabs v-model:active="activeTab" class="points-tabs" @change="onTabChange" >
        <van-tab title="每日签到" name="checkin">
          <CheckinTab ref="checkinTabRef" @signin-success="initUserPoint" />
        </van-tab>

        <van-tab title="赚积分" name="earn">
          <EarnTab ref="earnTabRef" />
        </van-tab>
      </van-tabs>


      <!-- 积分免费兑换好礼  -->
      <div class="exchange-section bg-white rounded-[8px] px-[10px] py-[15px] mt-2" v-if="exchangeProductList.length > 0">
        <div class="flex items-center justify-between border-b border-[#f0f0f0] mb-1" >
          <span class="text-[#333] text-[14px] font-bold">积分免费兑换好礼</span>
          <div class="flex items-center text-[#999] text-[12px] cursor-pointer" @click="goToExchange">
            <span>去逛逛</span>
            <van-icon name="arrow" size="14" color="#999" />
          </div>
        </div>
        <!-- 横向滚动商品列表 -->
        <div class="exchange-list grid grid-cols-4 gap-1.5">
          <div 
            v-for="item in exchangeProductList" 
            :key="item.pointProductId"
            class="exchange-item flex-shrink-0 flex flex-col items-center cursor-pointer"
            @click="goToGoodsDetail(item.pointProductId)"
          >
            <div class=" bg-white rounded-[6px] border border-[#e9e9e9] flex items-center justify-center mb-1">
              <img :src="item.thumbPics" alt="" class="w-[56px] h-[56px] object-contain">
            </div>
            <div class="text-[#333] opacity-80 text-[11px] text-center line-clamp-1 leading-[14px]">
              {{ item.spuTitle }}
            </div>
          </div>
        </div>
      </div>

      <!-- 积分兑好物/积分兑道具 -->
      <div class="products-section rounded-[8px] mt-1 mb-4">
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
  </div>
</template>


<script setup>
import { ref, onMounted } from 'vue'
import { useUserStore } from '@/stores'
import { useRouter, useRoute } from 'vue-router'
import NavigationBar from '@/components/NavigationBar'
import PointProduct from '@/components/PointProduct/index'
import HomeProduct from '@/components/HomeProduct/index'
import CheckinTab from './CheckinTab.vue'
import EarnTab from './EarnTab.vue'
// import goodsImg from '@/assets/images/points/goods.png'
// import good1 from '@/assets/images/points/good1.png'
// import good2 from '@/assets/images/points/good2.png'
// import good3 from '@/assets/images/points/good3.png'
// import good4 from '@/assets/images/points/good4.png'

import { postUserPointApi } from '@/api/points/checkin'
import { freeRedeemGoodsListApi, pointRangeListApi } from '@/api/points/goods'
import { appPointGoodsDetail } from '@/utils/appJS'


const userStore = useUserStore()
const router = useRouter()
const route = useRoute()
const { proxy } = getCurrentInstance()


// 规则------------------------------
const goToRules = ()=> {
  router.push('/points/rules')
}


// 用户可用积分---------------------------------
const userPoint = ref(0)
const initUserPoint = async () => {
  if(userStore.info) {
    const res = await postUserPointApi()
    userPoint.value = res.data
  }
}


// 标签页----------------------------------
const activeTab = ref('checkin')
const checkinTabRef = ref(null)
const earnTabRef = ref(null)
const onTabChange = (name) => {
  if (name === 'checkin' && checkinTabRef.value){
    checkinTabRef.value.initCheckinData()
  }
  else if (name === 'earn' && earnTabRef.value){
    earnTabRef.value.initTaskList()
  }
}


// 积分兑换产品列表（横向滚动）
const exchangeProductList = ref([])
const getExchangeProductListFn = async () => {
  const res = await freeRedeemGoodsListApi({
    pageNum: 1,
    pageSize: 10
  })
  if(res.rspCode === "0000") {
    const list = res.data.filter((_, index) => index < 4) || []
    exchangeProductList.value = list
  }
}


// 积分范围筛选
// const activeProductsTab = ref('goods')
// const productsTab = ref([
//   { label: '积分兑好物', value: 'goods' },
//   { label: '积分兑道具', value: 'props' }
// ])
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
const changePointsFilterFn = (item) => {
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


// 去逛逛-----------------------------
const goToExchange = () => {
  // proxy.$sendMessageToApp('jumpPage', { jumpUrl: '/points/mall' })
  router.push('/points/mall')
}
const goToGoodsDetail = (id) => {
  appPointGoodsDetail(id)
  // router.push({
  //   path: '/points/goods-detail',
  //   query: { id }
  // })
}


// 初始化-----------------------------------
onMounted(()=> {
  activeTab.value = route.query.activeTab

  initUserPoint()
  getExchangeProductListFn()
  getPointsFiltersFn()
})
</script>


<style scoped lang="scss">
.points-page {
  width: 100%;
  min-height: 100vh;
  
  display: flex;
  flex-direction: column;
  background-color: #f3f3f3;
  box-sizing: border-box;
  background: url('@/assets/images/points/bg.png') no-repeat top center;
  background-size: 100% auto;
  -webkit-overflow-scrolling: touch; // iOS 平滑滚动

  .content {
    overflow-y: auto;
    overflow-x: hidden;

    .points-tabs {
      :deep(.van-tabs__wrap) {
        background: transparent;
        margin-bottom: 6px;

        .van-tabs__nav {
          background: none !important;
          
          .van-tab {
            color: #2c2d2e;
            font-size: 14px;
            font-weight: 500;
            &.van-tab--active {
              color: #098fff;
            }
          }
        }
        .van-tabs__line {
          background: #098fff;
          width: 20px;
          height: 3px;
          top: 35px;
        }
      }
    }
  }
}
</style>