<template>
  <div class="block">
    <navigation-bar :isLine="false" isBack :pageName="$route.query.title || '商品列表'">
    </navigation-bar>
    <div class="block-content">
      <div class="tabs">
        <div class="tabs-container" ref="tabsContainer">
          <div
            :class="active == index ? 'tabs-item active' : 'tabs-item'"
            v-for="(item, index) in tabsList"
            :key="index"
            @click="onTab(item, index)"
          >
            {{ item.secondName }}
          </div>
        </div>
      </div>
      <div class="listWrap">
        <van-list
          v-model:loading="loading"
          :finished="finished"
          finished-text="没有更多了"
          @load="onLoad"
        >
          <div
            class="list-item"
            v-for="(item, index) in goodsList"
            :key="index"
            @click="$goodsRouter(item)"
          >
            <div class="item-img">
              <van-image
                width="100"
                height="100"
                :src="item.image || item.icon"
                class="img"
                lazy-load
              />
            </div>
            <div class="item-info">
              <div class="item-title">{{ item.spuTitle }}</div>
              <div class="item-sub-title">{{ item.detailTitle }}</div>
              <div class="item-vip-sales">
                <img src="@/assets/images/v-price.png" alt="" />
                <div class="sales">已售{{ item.sale }}</div>
              </div>
              <div class="item-price-buy">
                <div class="price-info">
                  <div class="vipPrice"><span>￥</span>{{ item.vipPrice }}</div>
                  <div class="price">￥{{ item.price }}</div>
                </div>
                <div class="buy-btn">立即购买</div>
              </div>
            </div>
          </div>
        </van-list>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { reqGetRegionType, getSpuList } from '@/api/goods'
import { onMounted } from 'vue'
const route = useRoute()
const regionType = route.query.regionType

const goodsList = ref([])
const loading = ref(false)
const finished = ref(false)
const pageNum = ref(1)
const pageSize = ref(10)
const active = ref(0)
const tabsList = ref([])
const tabsContainer = ref(null)
const currentCategoryId = ref(null)

const getList = async categoryId => {
  loading.value = true
  try {
    const res = await getSpuList({
      categoryId,
      pageNum: pageNum.value,
      pageSize: pageSize.value
    })

    if (res.data?.list?.length > 0) {
      goodsList.value = [...goodsList.value, ...res.data.list]
      pageNum.value += 1
    }

    // 判断是否还有更多数据
    if (!res.data.total || goodsList.value.length >= res.data.total) {
      finished.value = true
    }
  } catch (error) {
    console.error('获取商品列表失败:', error)
  } finally {
    loading.value = false
  }
}
const onLoad = () => {
  if (currentCategoryId.value) {
    getList(currentCategoryId.value)
  }
}
const onTab = (data, index) => {
  active.value = index
  pageNum.value = 1
  finished.value = false
  goodsList.value = []
  currentCategoryId.value = data.id
  getList(data.id)

  nextTick(() => {
    const container = tabsContainer.value
    if (!container) return
    const selectedItem = container.children[index]
    if (!selectedItem) return
    const containerRect = container.getBoundingClientRect()
    const itemRect = selectedItem.getBoundingClientRect()
    const scrollPosition =
      itemRect.left - containerRect.left + selectedItem.offsetWidth / 2 - container.offsetWidth / 2
    container.scrollTo({
      left: scrollPosition,
      behavior: 'smooth'
    })
  })
}

const getRegionType = async () => {
  try {
    const res = await reqGetRegionType(regionType)
    if (res.rspCode == '0000') {
      tabsList.value = res.data
      currentCategoryId.value = tabsList.value[0].id
      getList(tabsList.value[0].id)
    }
  } catch (error) {
    console.error(error)
  }
}

onMounted(() => {
  getRegionType()
})
</script>

<style lang="scss" scoped>
.block {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  &-content {
    flex: 1;
    overflow-y: auto;
    background: #720001;

    .tabs {
      padding: 11px 15px;
      background: #720001;
      position: sticky;
      top: 0;
      z-index: 9;
      &-container {
        display: flex;
        white-space: nowrap;
        overflow-x: auto;
        -webkit-overflow-scrolling: touch;
      }
      &-item {
        background: rgba(255, 255, 255, 0.2);
        border-radius: 15px;
        width: 102px;
        height: 28px;
        font-family: Source Han Sans, Source Han Sans;
        font-weight: 500;
        font-size: 15px;
        color: #ffffff;
        line-height: 28px;
        text-align: center;
        font-style: normal;
        text-transform: none;
        margin-right: 19px;
        flex-shrink: 0;
      }
      &-item:last-child {
        margin-right: 0;
      }
      .active {
        color: #720001;
        background: #ffffff;
      }
    }
    .listWrap {
      margin: 11px 13px 0;
    }
  }
  .list-item {
    width: 100%;
    height: 130px;
    display: flex;
    border-radius: 8px;
    background: #fff;
    margin-bottom: 8px;
    .item-img {
      width: 127px;
      display: flex;
      justify-content: center;
      align-items: center;
    }
    .item-info {
      width: calc(100% - 127px);
      padding: 11px 9px 5px 6px;
      .item-title {
        height: 40px;
        font-family: Source Han Sans, Source Han Sans;
        font-weight: 500;
        font-size: 13px;
        color: #000000;
        line-height: 20px;
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 2;
        overflow: hidden;
        text-overflow: ellipsis;
        margin-top: 3px;
      }
      .item-sub-title {
        height: 15px;
        font-family: Source Han Sans, Source Han Sans;
        font-weight: 400;
        font-size: 10px;
        color: #c58e62;
        line-height: 15px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        margin: 3px 0 8px;
      }
      .item-vip-sales {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 2px;
        > img {
          width: 52px;
          height: 12px;
        }
        .sales {
          height: 15px;
          font-family: Source Han Sans, Source Han Sans;
          font-weight: 400;
          font-size: 10px;
          color: #808080;
          line-height: 15px;
          margin-right: 19px;
        }
      }
      .item-price-buy {
        display: flex;
        justify-content: space-between;
        align-items: flex-end;
        .price-info {
          display: flex;
        }
        .vipPrice {
          height: 15px;
          font-family: Source Han Sans, Source Han Sans;
          font-weight: 700;
          font-size: 18px;
          color: #fa2431;
          line-height: 18px;
          span {
            font-size: 12px;
          }
        }
        .price {
          height: 15px;
          font-family: Source Han Sans, Source Han Sans;
          font-weight: 400;
          font-size: 12px;
          color: #808080;
          line-height: 15px;
          font-style: normal;
          text-decoration-line: line-through;
          text-transform: none;
          margin: 4px 0 0 4px;
        }
        .buy-btn {
          width: 69px;
          height: 24px;
          background: #fa2431;
          border-radius: 12px;
          font-family: Source Han Sans, Source Han Sans;
          font-weight: 400;
          font-size: 12px;
          color: #ffffff;
          line-height: 24px;
          text-align: center;
        }
      }
    }
  }
}
</style>
