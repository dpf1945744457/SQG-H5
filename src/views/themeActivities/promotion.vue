<template>
  <div class="promotion-page">
    <navigation-bar
      class="top_nav"
      pageName="情满中秋 迎国庆"
      :isLine="false"
      :is-show-back="true"
      :isBack="true"
    />
    <div class="promotion-content">
      <div class="promotional-poster">
        <img src="@/assets/images/home/promotional-poster.png" alt="" />
      </div>
      <div class="promotion-list pl-14 pr-14 pb-10">
        <div class="title-area pl-12 pr-12">
          <div class="promotion-title font-size-16 line-height-22 pt-51">
            中秋国庆福利劲爆来袭！
          </div>
          <div class="promotion-time font-size-10 line-height-22 mb-9">
            活动时间：9月19日-10月18日
          </div>
          <div class="title-list" ref="tabsContainer">
            <div
              :class="
                active == index
                  ? 'title-item active pt-5 pl-12 mr-4 ml-4'
                  : 'title-item pt-5 pl-12 mr-4 ml-4'
              "
              v-for="(item, index) in tabsList"
              :key="index"
              @click="onTab(item, index)"
            >
              <div class="sub-text">{{ subTextList[index] }}</div>
              <div class="title-name">{{ item.secondName }}</div>
            </div>
          </div>
        </div>
        <div class="connect">
          <img src="@/assets/images/home/connect.png" alt="" />
          <img src="@/assets/images/home/connect.png" alt="" />
        </div>
        <div class="list-area mt-10">
          <div class="in-list-area pt-30">
            <van-list
              v-model:loading="loading"
              :finished="finished"
              finished-text="没有更多了"
              @load="onLoad"
            >
              <div class="list-content-wrapper">
                <div class="home_product ml-12 mr-12">
                  <div class="leftList">
                    <div v-for="(item, index) in leftList" :key="index" @click="$goodsRouter(item)">
                      <van-image :src="item.image || item.icon" class="img" lazy-load />
                      <div class="info">
                        <div class="title">
                          {{ item.spuTitle }}
                        </div>
                        <div class="tag">
                          <img src="@/assets/images/v-price.png" />
                        </div>
                        <div class="price">
                          <div class="vip">
                            <div><span>￥</span>{{ formatMoney(item.vipPrice, 2) }}</div>
                          </div>
                          <div class="origin">￥{{ formatMoney(item.price, 2) }}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="rightList">
                    <div
                      v-for="(item, index) in rightList"
                      :key="index"
                      @click="$goodsRouter(item)"
                    >
                      <van-image :src="item.image || item.icon" class="img" lazy-load />
                      <div class="info">
                        <div class="title">
                          {{ item.spuTitle }}
                        </div>
                        <div class="tag">
                          <img src="@/assets/images/v-price.png" />
                        </div>
                        <div class="price">
                          <div class="vip">
                            <div><span>￥</span>{{ formatMoney(item.vipPrice, 2) }}</div>
                          </div>
                          <div class="origin">￥{{ formatMoney(item.price, 2) }}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </van-list>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reqGetRegionType, regionGoods, getSpuList } from '@/api/goods'
const tabsContainer = ref(null)
const active = ref(0)
const loading = ref(false)
const finished = ref(false)
const pageNum = ref(1)
const pageSize = ref(10)
const subTextList = ref(['低至3.8折', '千里共婵娟', '惬意好时光'])
const tabsList = ref([])
const currentCategoryId = ref(null)
const leftList = ref([])
const rightList = ref([])

const getRegionType = async () => {
  try {
    const res = await reqGetRegionType('FESTIVAL_PROMOTION')
    if (res.rspCode == '0000') {
      tabsList.value = res.data
      currentCategoryId.value = tabsList.value[0].id
      getList(tabsList.value[0].id)
    }
  } catch (error) {
    console.error(error)
  }
}

const onLoad = async () => {
  if (currentCategoryId.value) {
    getList(currentCategoryId.value)
  }
}

const getList = async categoryId => {
  try {
    loading.value = true
    const res = await getSpuList({
      categoryId,
      pageNum: pageNum.value,
      pageSize: pageSize.value
    })
    if (res.data?.list?.length > 0) {
      leftList.value = [
        ...leftList.value,
        ...res.data.list.filter((item, index) => index % 2 === 0)
      ]
      rightList.value = [
        ...rightList.value,
        ...res.data.list.filter((item, index) => index % 2 !== 0)
      ]
      pageNum.value += 1
    }
    // 判断是否还有更多数据
    if (!res.data.total || leftList.value.length + rightList.value.length >= res.data.total) {
      finished.value = true
    }
  } catch (error) {
    console.error('获取商品列表失败:', error)
  } finally {
    loading.value = false
  }
}

const onTab = (item, index) => {
  active.value = index
  pageNum.value = 1
  finished.value = false
  leftList.value = []
  rightList.value = []
  currentCategoryId.value = item.id
  getList(item.id)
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

onMounted(() => {
  getRegionType()
})
</script>

<style lang="scss" scoped>
.promotion-page {
  width: 100%;
  height: 100%;
  overflow-y: auto;
  position: relative;
}
.top_nav {
  width: 100%;
  height: 81px;
  box-sizing: border-box;
  position: relative;
  z-index: 9;
  background: unset;
  position: fixed;
}
.promotion-content {
  padding-top: 81px;
  position: relative;
  .promotional-poster {
    > img {
      width: 100vw;
      height: 388px;
    }
  }
  .promotion-list {
    background: url('@/assets/images/home/promotion-list-bg.png');
    background-size: 100% 100%;
    .title-area {
      height: 177px;
      margin-top: -15px;
      position: relative;
      z-index: 2;
      background: url('@/assets/images/home/title-area-bg.png');
      background-size: 100% 100%;
      .promotion-title {
        font-family: PingFang SC, PingFang SC;
        font-weight: 600;
        color: #6c1c18;
      }
      .promotion-time {
        font-family: PingFang SC, PingFang SC;
        font-weight: 400;
        color: rgba(108, 28, 24, 0.6);
      }
      .title-list {
        display: flex;
        .title-item {
          width: 102px;
          height: 53px;
          background: url('@/assets/images/home/title-bg.png');
          background-size: 100% 100%;
          .sub-text {
            font-family: PingFang SC, PingFang SC;
            font-weight: 400;
            font-size: 10px;
            color: #9e653c;
            line-height: 22px;
          }
          .title-name {
            font-family: PingFang SC, PingFang SC;
            font-weight: 600;
            font-size: 14px;
            color: #671412;
            line-height: 22px;
          }
        }
        .active {
          background: url('@/assets/images/home/title-bg-active.png');
          background-size: 100% 100%;
          .sub-text {
            color: rgba(255, 255, 255, 0.8);
          }
          .title-name {
            color: #ffffff;
          }
        }
      }
    }
    .connect {
      width: 274px;
      position: absolute;
      top: 625px;
      left: 50px;
      display: flex;
      justify-content: space-between;
      z-index: 5;
      > img {
        width: 10px;
        height: 46px;
      }
    }
    .list-area {
      border: 5px solid #ffb889;
      border-radius: 10px;

      .in-list-area {
        border-radius: 5px;
        background: #fa9759;

        :deep(.van-list) {
          min-height: 100%;
        }
      }

      .home_product {
        display: flex;
        flex-wrap: nowrap;
        justify-content: space-between;

        > .leftList,
        > .rightList {
          width: 48.5%;
          > div {
            background-color: #fff;
            border-radius: 10px;
            overflow: hidden;
            box-sizing: content-box;
            width: 100%;
            margin-bottom: 10px;
            > .img {
              display: block;
              width: 100%;
              background-color: unset;
              border-radius: 10px;
              overflow: hidden;
            }
            .info {
              padding: 7px;

              .title {
                display: -webkit-box;
                -webkit-box-orient: vertical;
                -webkit-line-clamp: 1;
                overflow: hidden;
                font-size: 14px;
                color: #333333;
                margin-bottom: 5px;
                line-height: 16px;
              }
              .tag {
                font-size: 0;
                margin-bottom: 6px;
                height: 16px;
                line-height: 16px;
                display: flex;
              }
              .price {
                display: flex;
                justify-content: space-between;
                align-items: center;
                .vip {
                  > div {
                    font-weight: 500;
                    font-size: 16px;
                    color: #fa2431;
                    line-height: 19px;
                    > span {
                      font-size: 14px;
                      font-weight: 300;
                    }
                  }
                }
                .origin {
                  color: #999999;
                  font-size: 12px;
                  // 中间划线
                  text-decoration: line-through;
                }
              }
            }
          }
        }
      }
    }
  }
}
</style>
