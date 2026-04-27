<template>
  <div class="goods-list-page">
    <div class="goods-list-top" :style="{ 'z-index': topZindex }">
      <navigation-bar isBack :isDefault="false">
        <template #nav-left>
          <img class="back-img" src="@/assets/icons/back.png" />
        </template>
        
        <template #nav-center>
          <form action="/">
            <van-search
              v-model="queryParams.keywords"
              shape="round"
              maxlength="30"
              placeholder="请输入搜索关键词"
              @search="onRefresh"
              clearable
            >
              <template #left-icon>
                <img src="@/assets/icons/search-gray.png" />
              </template>
            </van-search>
          </form>
        </template>

        <template #nav-right>
          <img
            @click="changeStyle"
            v-if="goodsListStyle === 'ROW'"
            class="component-icon"
            src="@/assets/icons/goods-row.png"
          />
          <img
            @click="changeStyle"
            v-if="goodsListStyle === 'CARD'"
            class="component-icon"
            src="@/assets/icons/goods-card.png"
          />
        </template>
      </navigation-bar>

      
      <div class="filter-wrapper" ref="filterRef">
        <div class="filter-item" @click="handleRecommend">
          <span>{{ foramtRecommend(queryParams.recommend) }}</span>
          <img v-if="showRecommend" src="@/assets/icons/sort-asc.png" />
          <img v-else src="@/assets/icons/sort-desc.png" />
        </div>
        <div class="filter-item" @click="handleSort('SALE')">
          <span :class="`${queryParams.sortType === 'SALE' ? 'active theme-text' : ''}`">销量</span>
          <img
            v-if="queryParams.sortType === 'SALE' && queryParams.sortRule === 'ASC'"
            src="@/assets/icons/sort-asc.png"
          />
          <img
            v-else-if="queryParams.sortType === 'SALE' && queryParams.sortRule === 'DESC'"
            src="@/assets/icons/sort-desc.png"
          />
          <img v-else src="@/assets/icons/sort.png" />
        </div>
        <div class="filter-item" @click="handleSort('PRICE')">
          <span :class="`${queryParams.sortType === 'PRICE' ? 'active theme-text' : ''}`"
            >价格</span
          >
          <img
            v-if="queryParams.sortType === 'PRICE' && queryParams.sortRule === 'ASC'"
            src="@/assets/icons/sort-asc.png"
          />
          <img
            v-else-if="queryParams.sortType === 'PRICE' && queryParams.sortRule === 'DESC'"
            src="@/assets/icons/sort-desc.png"
          />
          <img v-else src="@/assets/icons/sort.png" />
        </div>
        <div class="filter-item"></div>
      </div>
    </div>
    <div class="goods-list-page-context" :class="{ 'iphonex-bottom': false }">
      <van-list
        v-model:loading="loading"
        :finished="finished"
        finished-text="——没有更多了——"
        @load="getList"
      >
        <goods-row v-if="goodsListStyle === 'ROW'" :goods-list="list" />
        <goods-card v-if="goodsListStyle === 'CARD'" :goods-list="list" />
      </van-list>
    </div>

    <van-popup
      v-model:show="showRecommend"
      round
      position="top"
      :style="{ top: recommendPosition }"
    >
      <van-radio-group v-model="queryParams.recommend">
        <van-cell-group>
          <van-cell
            v-for="(item, index) in recommendOptions"
            :title="item.label"
            clickable
            @click="changeRecommend(item.value)"
            :key="index"
            :title-style="{ fontSize: '13px', fontWeight: '400', color: '#222222' }"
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
import NavigationBar from '@/components/NavigationBar'
import GoodsRow from '@/views/goods/components/GoodsRow.vue'
import GoodsCard from '@/views/goods/components/GoodsCard.vue'
import { goodsList, regionGoods } from '@/api/goods'
import { searchGoodsListApi } from '@/api/points/goods'
const { proxy } = getCurrentInstance()
const isIphoneX = window.isIphoneX
const route = useRoute()
const router = useRouter()
const keywords = ref('')
const filterRef = ref(null)
const showRecommend = ref(false)
const list = ref([])
const goodsListStyle = ref('')
const topZindex = ref(3000)
const loading = ref(false)
const finished = ref(false)
const recommendOptions = [
  { label: '根据综合推荐', value: 'z' }
  /* { label: '根据新品推荐', value: 'n' } */
]
const recommendPosition = ref(0)
const data = reactive({
  queryParams: {
    recommend: 'z',
    sortType: undefined,
    sortRule: undefined,
    categoryId: undefined,
    keywords: undefined,
    pageNum: 1,
    pageSize: 20,
    regionType: 'NEW'
  }
})
const SEARCH_HISTORY = 'searchHistory'
const searchHistory = ref([])
const { queryParams } = toRefs(data)
const onSearch = () => {
  onRefresh()
  getList()
}
const onBackClick = () => {
  // 临时处理 两个都加
  router.go(-1)
  proxy.appGoBack()
}
const handleRecommend = () => {
  showRecommend.value = true
  topZindex.value = 3000
}
const foramtRecommend = () => {
  const recommends = recommendOptions.filter(item => item.value === queryParams.value.recommend)
  return recommends[0].label.replace('根据', '')
}
const changeRecommend = value => {
  queryParams.value.recommend = value
  showRecommend.value = false
  queryParams.value.sortRule = null
  queryParams.value.sortType = null
  onRefresh()
}
const handleSort = value => {
  if (value !== queryParams.value.sortType) {
    queryParams.value.sortRule = 'ASC'
  } else {
    queryParams.value.sortRule = queryParams.value.sortRule === 'ASC' ? 'DESC' : 'ASC'
  }
  queryParams.value.sortType = value
  onRefresh()
}
const changeStyle = () => {
  goodsListStyle.value = goodsListStyle.value === 'ROW' ? 'CARD' : 'ROW'
  localStorage.setItem(proxy.$global.GOODS_LIST_STYLE, goodsListStyle.value)
}
const getList = async () => {
  loading.value = true
  // console.log(111, JSON.stringify({
  //   groupName: 'GOODS_IN',
  //   ...queryParams.value
  // }, null, 2));
  
  searchGoodsListApi({
    groupName: 'GOODS_IN',
    ...queryParams.value
  }).then(res => {
    loading.value = false
    // console.log(222, JSON.stringify(res, null, 2));
    list.value = [...list.value, ...res.data]
    if (list.value.length >= res.total) {
      finished.value = true
    } else {
      queryParams.value.pageNum++
    }
  })
  .catch(() => {
    loading.value = false
    finished.value = true 
  })
  // if (queryParams.value.recommend === 'z') {
  //   // 普通
  //   goodsList(queryParams.value)
  //     .then(res => {
  //       loading.value = false
  //       list.value = [...list.value, ...res.data]
  //       if (list.value.length >= res.total) {
  //         finished.value = true
  //       } else {
  //         queryParams.value.pageNum++
  //       }
  //     })
  //     .catch(() => {
  //       loading.value = false
  //       finished.value = true // 防止死循环
  //     })
  // } else if (queryParams.value.recommend === 'n') {
  //   // 新品
  //   regionGoods(queryParams.value)
  //     .then(res => {
  //       loading.value = false
  //       list.value = [...list.value, ...res.data]
  //       if (list.value.length >= res.total) {
  //         finished.value = true
  //       } else {
  //         queryParams.value.pageNum++
  //       }
  //     })
  //     .catch(() => {
  //       loading.value = false
  //       finished.value = true // 防止死循环
  //     })
  // }
}
// 重置列表数据
const onRefresh = () => {
  list.value = []
  finished.value = false
  loading.value = true
  queryParams.value.pageNum = 1
  getList()
  if (queryParams.value.keywords.trim() != '') {
    searchHistory.value.forEach(function (item, index) {
      let i = 9 //最多缓存10条
      if (item.name == queryParams.value.keywords) {
        searchHistory.value.splice(index, 1)
        i++
      }
      if (index >= i) {
        searchHistory.value.splice(index, 1)
      }
    })
    searchHistory.value.unshift({
      name: queryParams.value.keywords
    })
    localStorage.setItem(SEARCH_HISTORY, JSON.stringify(searchHistory.value))
  }
}
onMounted(() => {
  queryParams.value.categoryId = route.query.categoryId
  queryParams.value.keywords = route.query.keywords
  // 推荐定位
  recommendPosition.value = filterRef.value.offsetTop + 37 + 'px'
  // 排版
  goodsListStyle.value = localStorage.getItem(proxy.$global.GOODS_LIST_STYLE) || 'ROW'
  searchHistory.value = localStorage.getItem(SEARCH_HISTORY)
    ? JSON.parse(localStorage.getItem(SEARCH_HISTORY))
    : []
})
</script>

<style lang="scss" scoped>
.goods-list-page {
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  position: absolute;
  .goods-list-top {
    z-index: 3000;
    position: relative;
  }
  &-context {
    flex-grow: 1;
    overflow: hidden;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    padding-top: 10px;
  }
  .van-search {
    flex: 1;
  }
  .component-icon {
    width: 18px;
    height: 18px;
  }
  .filter-wrapper {
    display: flex;
    height: 38px;
    align-items: center;
    background: #fff;
    .filter-item {
      display: flex;
      justify-content: center;
      flex: 1;
      font-size: 13px;
      font-family: PingFang-SC-Bold, PingFang-SC;
      font-weight: bold;
      img {
        width: 8px;
        object-fit: contain;
        margin-left: 2px;
      }
      .filter-img {
        width: 10px;
      }
    }
    .filter-item:first-child {
      color: #ff772b;
    }
  }
}
</style>
