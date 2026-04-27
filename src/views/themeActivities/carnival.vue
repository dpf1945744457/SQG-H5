<template>
  <div class="carnival-page">
    <navigation-bar
      class="top_nav"
      pageName="双11狂欢开抢..."
      :isLine="false"
      :is-show-back="true"
      :isBack="true"
    />

    <div class="carnival-content pt-[81px]">
      <div class="promotional-poster">
        <img src="@/assets/images/home/promotional-poster1.png" alt="" />
      </div>
      <div class="carnival-list">
        <div class="carnival-info ml-[8px] mr-[8px] mb-[12px]">
          <div class="carnival-time text-[10px] leading-[22px]">活动时间：10月27日-11月15日</div>
        </div>
        <div class="title-list flex justify-between pl-[22px] pr-[22px]" ref="tabsContainer">
          <div
            class="title-item text-[14px] leading-[22px] pt-[8px] pl-[20px] pr-[20px] pb-[17px]"
            :class="active == index ? 'active' : ''"
            v-for="(item, index) in tabsList"
            :key="index"
            @click="onTab(item, index)"
          >
            <div class="title-name">{{ item.secondName }}</div>
          </div>
        </div>
        <div class="connect mt-[5px]">
          <img class="connect-bg ml-[14px]" src="@/assets/images/home/connect-bg.png" alt="" />
          <img class="connect-title" src="@/assets/images/home/connect-title.png" alt="" />
          <div class="connect-name text-[20px] leading-[22px]">{{ secondName }}</div>
        </div>
        <div class="list-area pl-[14px] pr-[14px] pb-[18px]">
          <div class="in-list-area pt-[8px]">
            <van-list
              v-model:loading="loading"
              :finished="finished"
              finished-text="没有更多了"
              @load="onLoad"
            >
              <div class="list-content-wrapper">
                <div class="home_product ml-[12px] mr-[12px]">
                  <div class="leftList">
                    <div v-for="(item, index) in leftList" :key="index" @click="$goodsRouter(item)">
                      <van-image :src="item.image || item.icon" class="img" lazy-load />
                      <div class="info">
                        <div class="title">
                          {{ item.spuTitle }}
                        </div>
                        <!-- <div class="tag">
                          <img src="@/assets/images/v-price.png" />
                        </div> -->
                        <div class="price-card">
                          <div class="price">
                            <div class="vip mb-[3px]">
                              <div><span>￥</span>{{ formatMoney(item.vipPrice, 2) }}</div>
                            </div>
                            <div class="origin mb-[5px]">￥{{ formatMoney(item.price, 2) }}</div>
                          </div>
                          <img src="@/assets/images/home/shopping-cart.png" alt="" />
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
                        <!-- <div class="tag">
                          <img src="@/assets/images/v-price.png" />
                        </div> -->
                        <div class="price-card">
                          <div class="price">
                            <div class="vip mb-[3px]">
                              <div><span>￥</span>{{ formatMoney(item.vipPrice, 2) }}</div>
                            </div>
                            <div class="origin mb-[5px]">￥{{ formatMoney(item.price, 2) }}</div>
                          </div>
                          <img src="@/assets/images/home/shopping-cart.png" alt="" />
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
import { reqGetRegionType, getSpuList } from '@/api/goods'
const tabsContainer = ref(null)
const active = ref(0)
const secondName = ref('')
const tabsList = ref([])
const loading = ref(false)
const finished = ref(false)
const pageNum = ref(1)
const pageSize = ref(10)
const currentCategoryId = ref(null)
const leftList = ref([])
const rightList = ref([])

const getRegionType = async () => {
  try {
    const res = await reqGetRegionType('FESTIVAL_PROMOTION')
    if (res.rspCode == '0000') {
      tabsList.value = res.data
      currentCategoryId.value = tabsList.value[0].id
      secondName.value = tabsList.value[0].secondName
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
    // console.log(111, JSON.stringify(res.data, null , 2));
    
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
  secondName.value = item.secondName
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
.carnival-page {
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
.carnival-content {
  position: relative;
  .promotional-poster {
    > img {
      width: 100vw;
      height: 388px;
    }
  }
  .carnival-list {
    background: #ffa953;
    margin-top: -7px;
    .carnival-info {
      height: 74px;
      background: url('@/assets/images/home/carnival-info.png');
      background-size: 100% 100%;
      position: relative;
      .carnival-time {
        height: 22px;
        color: rgba(186, 75, 6, 0.7);
        position: absolute;
        bottom: 5px;
        left: 85px;
      }
    }
    .title-list {
      .title-item {
        height: 22px;
        color: #ffffff;
        background: url('@/assets/images/home/bubble.png');
        background-size: 100% 100%;
      }
      .active {
        color: #b73202;
        font-weight: 700;
        background: url('@/assets/images/home/bubble-active.png');
        background-size: 100% 100%;
      }
    }
    .connect {
      height: 68px;
      position: relative;
      &-bg {
        width: 262px;
        height: 49px;
        position: relative;
      }
      &-title {
        width: 100%;
        height: 77px;
        position: absolute;
        left: 0;
        bottom: 0;
      }
      &-name {
        height: 22px;
        font-weight: bold;
        color: #de2c00;
        position: absolute;
        left: 63px;
        bottom: 30px;
      }
    }

    .list-area {
      background: #ff6e13;
      .in-list-area {
        border-radius: 14px;
        background: #fd3318;

        :deep(.van-list) {
          min-height: 100%;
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
                .price-card {
                  display: flex;
                  justify-content: space-between;
                  align-items: center;
                  .price {
                    .vip {
                      > div {
                        font-weight: 500;
                        font-size: 16px;
                        color: #fa2431;
                        line-height: 19px;
                        > span {
                          font-size: 12px;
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
                  > img {
                    width: 28px;
                    height: 28px;
                  }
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
