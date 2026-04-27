<template>
  <div class="shoppingCredit-page" ref="scrollContainer">
    <div class="top-bg" :style="{ backgroundImage: `url(${TopBg})` }">
      <van-icon
        v-if="showBack"
        size="0.5rem"
        name="arrow-left"
        color="#333333"
        @click="handleBackFn"
      />
    </div>

    <div class="content">
      <!-- <div class="virtual-card">
        <img class="img" :src="VirtualCardGif" alt="">
      </div> -->

      <!-- 过滤-->
      <div class="goods-filter" id="filterContainer" ref="filterRef">
        <div class="filter-item" 
          v-for="item in filterOptions" 
          :key="item.id"
          @click="clickFilterItem(item)"
        >
          <span class="item-text" :class="item.type !== 'select' && 'default-color'">{{ item.text }}</span>
          <template v-if="item.type === 'select'">
            <img class="item-img" :src="SortDesc" alt="">
          </template>
          <template v-else>
            <img class="item-img" v-if="item.desc === ''" :src="Sort" alt="">
            <img class="item-img" v-else-if="item.desc === 'ASC'" :src="SortAsc" alt="">
            <img class="item-img" v-else-if="item.desc === 'DESC'" :src="SortDesc" alt="">
          </template>
        </div>
      </div>

      <!-- 列表 -->
      <div class="goods">
        <van-list
          v-model:loading="loading"
          :finished="finished"
          finished-text="没有更多了"
          @load="getListFn"
          :scroller="scrollContainer"
        >
          <GoodList 
            :list="goodsList" 
            :mark="showRecommendPopup" 
            @clickMask="clickMaskFn" 
          />
        </van-list>
      </div>
    </div>


    <!-- :style="{ top: recommendPosition }" -->
    <van-popup
      v-if="filterMounted"
      v-model:show="showRecommendPopup"
      round
      position="top"
      teleport="#filterContainer"
    >
      <van-radio-group v-model="recommendRadioValue">
        <van-cell-group>
          <van-cell
            v-for="(item, index) in recommendOptions"
            :key="index"
            :title="item.label"
            clickable
            @click="changeRecommend(item.value)"
          >
            <template #right-icon>
              <van-radio icon-size="16px" checked-color="#FF772B" :name="item.value" />
            </template>
          </van-cell>
        </van-cell-group>
      </van-radio-group>
    </van-popup>
  </div>
</template>


<script setup>
import { onMounted, reactive, ref } from 'vue'
import { courtesyActivityPointGoodsListApi } from '@/api/shoppingCredit'
import NavigationBar from '@/components/NavigationBar'
import GoodList from './components/GoodList.vue'
import TopBg from '@/assets/images/shoppingCredit/index/top_bg.png'
// import VirtualCardGif from '@/assets/images/shoppingCredit/index/virtualCard.gif'
import Sort from '@/assets/images/shoppingCredit/index/sort.png'
import SortAsc from '@/assets/images/shoppingCredit/index/sort-asc.png'
import SortDesc from '@/assets/images/shoppingCredit/index/sort-desc.png'
import Choose from '@/assets/images/shoppingCredit/index/choose.png'
import ChooseActive from '@/assets/images/shoppingCredit/index/choose-active.png'
import { useRoute, useRouter } from 'vue-router'


const route = useRoute()
const router = useRouter()


const handleBackFn = () => {
  router.back()
}


// 获取活动专区商品列表--------------------------------------------
const scrollContainer = ref(null)
const goodsList = ref([])
const loading = ref(false);
const finished = ref(false);
const requestParams = reactive({
  pageNum: 1,
  pageSize: 20,
  activityName: 'COUPON',  // 活动标记 （目前优惠券专区固定传：COUPON）
  sortType: null,  // SALE-销量 / PRICE-价格 / 不传-综合推荐
  sortRule: null   // ASC-升序 / DESC-降序   排序类型不传的时候这个字段也不传
})
const getListFn = async () => {
  try {
    const res = await courtesyActivityPointGoodsListApi(requestParams)
    if(res.rspCode === '0000'){
      const arr = res.data || []
      goodsList.value = [...goodsList.value, ...arr]
      
      loading.value = false;
      if (goodsList.value.length >= res.total) {
        finished.value = true;
      }else {
        requestParams.pageNum++;
      }
      // console.log(111, goodsList.value);
    }else {
      loading.value = false;
      finished.value = true;
    }
  }catch(error){
    console.error('获取购物金专区列表失败:', error);
    loading.value = false;
    finished.value = true;
  }
}
const resetList = () => {
  loading.value = true
  finished.value = false
  requestParams.pageNum = 1
  goodsList.value = []
  getListFn()
}


// 帅选条件--------------------------------------------
const filterRef = ref(null)
const filterOptions = ref([
  {
    id: 1,
    type: 'select',
    text: '综合推荐',
    value: '',
    desc: ''
  },
  {
    id: 2,
    type: 'sort',
    text: '销量',
    value: 'SALE',
    desc: ''
  },
  {
    id: 3,
    type: 'sort',
    text: '价格',
    value: 'PRICE',
    desc: ''
  }
])
const clickFilterItem = (item) => {
  if(item.id === 1) {
    showRecommendPopup.value = !showRecommendPopup.value
    return
  }

  // 1. 先把其他非当前项的 desc 重置为空字符串
  filterOptions.value.forEach(option => {
    if (option.id === 1) return
    if (option.id === item.id) {
      option.desc = option.desc === 'ASC' ? 'DESC' : 'ASC'
    } else {
      option.desc = ''
    }
  })
  // 更新请求参数
  showRecommendPopup.value = false
  recommendRadioValue.value = ''
  requestParams.sortType = item.value
  requestParams.sortRule = filterOptions.value.find(opt => opt.id === item.id).desc
  resetList()
}


// 综合推荐弹窗-----------------------------------------
const filterMounted = ref(false)
const recommendRadioValue = ref('z')
const showRecommendPopup = ref(false)
const recommendOptions = [
  { label: '根据综合推荐', value: 'z' },
  // { label: 'hahah', value: 'y' }
]
const changeRecommend = (value) => {
  if(value === recommendRadioValue.value) {
    showRecommendPopup.value = false
    return
  }

  filterOptions.value.forEach(item => item.desc = '')
  recommendRadioValue.value = value
  showRecommendPopup.value = false
  requestParams.sortType = null
  requestParams.sortRule = null
  resetList()
}
const clickMaskFn = () => {
  showRecommendPopup.value = false
}



// 初始化-----------------------------------
const showBack = ref(false)
onMounted(()=>{
  showBack.value = route.query.showBack === 'true'
  if(filterRef.value) {
    filterMounted.value = true
  }
})
</script>


<style scoped lang="scss">
.shoppingCredit-page {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
  overflow-y: auto;

  .navigation-bar {

  }

  .top-bg {
    flex-shrink: 0;
    width: 100%;
    height: 375px;
    background-repeat: no-repeat;
    background-size: 100%;
    z-index: 2001;
    position: relative;

    .van-icon-arrow-left {
      position: absolute;
      left: 10px;
      top: 50px;
    }
  }

  .content {
    width: 100%;
    flex-shrink: 0;
    background: #fdfcfd;
    margin-top: -45px;
    border-radius: 20px 20px 0 0;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    z-index: 2001;
    overflow: hidden;
    
    // .virtual-card {
    //   width: 100%;
    //   height: 150px;
    //   padding: 0 20px;
    //   box-sizing: border-box;
    //   z-index: 2001;
    //   margin-top: -10px;
    //   .img {
    //     width: 100%;
    //     height: 100%;
    //     object-fit: contain;
    //   }
    // }

    .goods-filter {
      flex-shrink: 0;
      width: 100%;
      padding: 0 20px;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      gap: 50px;
      position: relative;
      z-index: 2001;

      .filter-item {
        display: flex;
        align-items: center;
        height: 40px;
        .item-text {
          font-size: 14px;
          color: #f87d37;
          font-weight: 600;
          &.default-color {
            color: #1c2a39;
          }
        }
        .item-img {
          width: 10px;
          height: 10px;
          object-fit: contain;
          margin-left: 5px;
        }
      }
      :deep(.van-overlay){
        position: absolute !important;
        top: 40px !important;
        display: none !important;
      }
      :deep(.van-popup--top) {
        position: absolute !important;
        top: 40px !important;
        width: 100%;
        .van-radio-group{
          width: 100% !important;
          .van-cell-group {
            box-sizing: border-box !important;
            width: 100% !important;
            .van-cell {
              box-sizing: border-box !important;
              width: 100% !important;
              justify-content: space-between;
              .van-cell__title {
                font-size: 13px !important;
                font-weight: 400 !important;
                color: #222222 !important;
              }
            }
          }
        }
      }
    }

    .goods {
      // flex: 1;           // ✅ 占据剩余空间
      // min-height: 0;     // ✅ 允许缩小
      padding: 10px;
      box-sizing: border-box;
      background: #f5f5f5;
      // overflow-y: auto;  // ✅ 滚动在这里
    }
  }
}
</style>