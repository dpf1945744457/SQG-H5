<template>
  <div class="points-detail-page">
    <!-- 导航栏 -->
    <navigation-bar
      pageName="积分明细"
      :is-show-back="true"
      :isBack="false"
      :onLeftClickFn="handleGoBack"
      :isLine="false"
    >
      <template #nav-right>
        <div class="flex items-center gap-2">
          <span class="text-[#333] opacity-80 text-[12px] cursor-pointer" @click="router.push('/points/rules?from=detail')">规则</span>
        </div>
      </template>
    </navigation-bar>

    <!-- 内容 -->
    <div class="content">
        <van-tabs v-model:active="activeDetailTab" class="detail-tabs" @change="onTabChange">
            <van-tab v-for="item in tabList" :key="item.value" :title="item.name" :name="item.value" >
                <div class="details-list m-[10px] rounded-[10px]"
                    ref="scrollContainer" @scroll="onScroll"
                >
                    <div class="details-item flex justify-between items-center p-[10px] bg-white"
                        v-for="(detail, index) in detailsList" :key="index"
                        :style="{ borderBottom: index === detailsList.length - 1 ? 'none' : '0.5px solid #e5e5e5' }"
                    >
                        <div class="item-left flex-shrink-0" style="width: 60%">
                            <div class="item-left-type text-[14px] text-[#333]">
                                {{ detail.pointDetail }}
                            </div>
                            <div class="item-left-time text-[12px] text-[#333333] opacity-60 mt-0.5">
                                {{ detail.createTime }}
                            </div>
                        </div>
                        <div class="item-right flex-shrink-0">
                            <div class="item-right-points text-[14px] font-medium text-[#333]" >
                                {{ formatStatusFn(detail.pointStatus) }} {{ detail.pointValue }}
                            </div>
                        </div>
                    </div>

                     <!-- 加载状态和没有更多提示 -->
                    <div v-if="detailData.loading" class="loading-more text-center py-3 text-[#999] text-[12px]">
                        <van-loading size="16px" vertical>加载中...</van-loading>
                    </div>
                    <div v-else-if="detailData.finished && detailsList.length > 0" class="no-more text-center py-3 text-[#999] text-[12px]">
                        没有更多了
                    </div>
                    <div v-else-if="detailsList.length === 0 && !detailData.loading" class="empty text-center py-8 text-[#999] text-[14px]">
                        暂无数据
                    </div>
                </div>
            </van-tab>
        </van-tabs>
    </div>
  </div>
</template>

<script setup>
import NavigationBar from '@/components/NavigationBar'
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { postUserPointDetailApi } from '@/api/points/checkin'


const router = useRouter()
const { proxy } = getCurrentInstance()


// 返回------------------------------
const handleGoBack = ()=> {
  window.__skipNextJumpPage = true
  proxy.$sendMessageToApp('jumpPage', { 
    jumpUrl: '/points/center',
    query: { twoPageBack: true }
  })

  router.go(-1)
}


// tab-------------------------------------------
const activeDetailTab = ref('earning')
const tabList = ref([
    {
        name: '收支明细',
        value: 'earning',
        type: '+'
    },
    {
        name: '兑换记录',
        value: 'exchange',
        type: '-'
    }
])
const onTabChange = (name) => {
    detailData.pageNum = 1
    detailData.type = name === 'earning' ? 'INCOME' : 'OUT'
    detailData.finished = false
    detailsList.value = []
    initPointDetails()
}



// 获取积分明细--------------------------------
const detailData = reactive({
    pageNum: 1,
    pageSize: 20,
    type: 'INCOME',   //INCOME 收入，OUT 兑换
    loading: false,
    finished: false
})
const detailsList = ref([])
const scrollContainer = ref(null)
const initPointDetails = async () => {
    if(detailData.loading || detailData.finished) return
    // console.log(111);
    try{
        detailData.loading= true
        const res = await postUserPointDetailApi({
            pageNum: detailData.pageNum,
            pageSize: detailData.pageSize,
            type: detailData.type
        })
        const arr = res.data.list || []
        // const arr = [
        //     {
        //     "pointDetail": "购买商品",
        //     "pointValue": 110,
        //     "createTime": "2026.01.07 17:32:55",
        //     "pointStatus": "FREEZE"
        //     },
        //     {
        //     "pointDetail": "商城购物赠送积分",
        //     "pointValue": 9,
        //     "createTime": "2026.01.07 17:32:55",
        //     "pointStatus": "FREEZE"
        //     },
        //     {
        //     "pointDetail": "购买商品",
        //     "pointValue": 100,
        //     "createTime": "2026.01.07 17:24:13",
        //     "pointStatus": "FREEZE"
        //     },
        //     {
        //     "pointDetail": "商城购物赠送积分",
        //     "pointValue": 9,
        //     "createTime": "2026.01.07 17:24:13",
        //     "pointStatus": "FREEZE"
        //     },
        //     {
        //     "pointDetail": "商城消费满0.01元",
        //     "pointValue": 10,
        //     "createTime": "2026.01.07 17:24:13",
        //     "pointStatus": "FREEZE"
        //     },
        //     {
        //     "pointDetail": "购买商品",
        //     "pointValue": 100,
        //     "createTime": "2026.01.07 17:17:32",
        //     "pointStatus": "FREEZE"
        //     },
        //     {
        //     "pointDetail": "商城购物赠送积分",
        //     "pointValue": 9,
        //     "createTime": "2026.01.07 17:17:32",
        //     "pointStatus": "FREEZE"
        //     },
        //     {
        //     "pointDetail": "购买商品",
        //     "pointValue": 10,
        //     "createTime": "2026.01.07 17:16:05",
        //     "pointStatus": "STOP"
        //     },
        //     {
        //     "pointDetail": "商城购物赠送积分",
        //     "pointValue": 9,
        //     "createTime": "2026.01.07 17:16:05",
        //     "pointStatus": "STOP"
        //     },
        //     {
        //     "pointDetail": "商城消费满0.01元",
        //     "pointValue": 10,
        //     "createTime": "2026.01.07 17:16:05",
        //     "pointStatus": "STOP"
        //     },
        //     {
        //     "pointDetail": "购买商品",
        //     "pointValue": 110,
        //     "createTime": "2026.01.07 17:32:55",
        //     "pointStatus": "FREEZE"
        //     },
        //     {
        //     "pointDetail": "商城购物赠送积分",
        //     "pointValue": 9,
        //     "createTime": "2026.01.07 17:32:55",
        //     "pointStatus": "FREEZE"
        //     },
        //     {
        //     "pointDetail": "购买商品",
        //     "pointValue": 100,
        //     "createTime": "2026.01.07 17:24:13",
        //     "pointStatus": "FREEZE"
        //     },
        //     {
        //     "pointDetail": "商城购物赠送积分",
        //     "pointValue": 9,
        //     "createTime": "2026.01.07 17:24:13",
        //     "pointStatus": "FREEZE"
        //     },
        //     {
        //     "pointDetail": "商城消费满0.01元",
        //     "pointValue": 10,
        //     "createTime": "2026.01.07 17:24:13",
        //     "pointStatus": "FREEZE"
        //     },
        //     {
        //     "pointDetail": "购买商品",
        //     "pointValue": 100,
        //     "createTime": "2026.01.07 17:17:32",
        //     "pointStatus": "FREEZE"
        //     },
        //     {
        //     "pointDetail": "商城购物赠送积分",
        //     "pointValue": 9,
        //     "createTime": "2026.01.07 17:17:32",
        //     "pointStatus": "FREEZE"
        //     },
        //     {
        //     "pointDetail": "购买商品",
        //     "pointValue": 10,
        //     "createTime": "2026.01.07 17:16:05",
        //     "pointStatus": "STOP"
        //     },
        //     {
        //     "pointDetail": "商城购物赠送积分",
        //     "pointValue": 9,
        //     "createTime": "2026.01.07 17:16:05",
        //     "pointStatus": "STOP"
        //     },
        //     {
        //     "pointDetail": "商城消费满0.01元",
        //     "pointValue": 10,
        //     "createTime": "2026.01.07 17:16:05",
        //     "pointStatus": "STOP"
        //     }
        // ]
        detailsList.value = detailData.pageNum === 1 ? arr : detailsList.value.concat(arr)

        if (!res.data.hasNextPage || res.data.isLastPage) detailData.finished = true
        // console.log(`${detailData.type === 'INCOME' ? '收入' : '兑换'}明细=>`, JSON.stringify(res.data, null, 2));
    } catch (error) {
        console.log(error);
    } finally {
        detailData.loading = false
    }
}
const onScroll = (e) => {
  const target = e.target
  const scrollTop = target.scrollTop
  const scrollHeight = target.scrollHeight
  const clientHeight = target.clientHeight
  
  // 触底判断：距离底部 50px 时触发加载
  if (scrollHeight - scrollTop - clientHeight < 50 && !detailData.loading && !detailData.finished) {
    detailData.pageNum++
    initPointDetails()
  }
}


const formatStatusFn = (status) => {
  if (detailData.type === 'INCOME') {
    return ['VALID', 'FREEZE', 'STOP'].includes(status) ? '+' : '-'
  } else {
    return ['VALID', 'STOP'].includes(status) ? '-' : '+'
  }
}


// 初始化----------------------------------
onMounted(()=> {
  initPointDetails()
})
</script>

<style lang="scss" scoped> 

.points-detail-page {
    width: 100%;
    height: 100vh;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    .content {
        flex: 1;
        min-height: 0; // 重要：允许 flex 子元素收缩
        overflow: hidden;
        display: flex;
        flex-direction: column;
    }
    .detail-tabs{
        flex: 1;
        min-height: 0;
        display: flex;
        flex-direction: column;
        
        :deep(.van-tabs__wrap) {
            // margin-bottom: 6px;

            .van-tabs__nav {
            // background: none !important;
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
                // width: 20px;
                height: 3px;
                top: 35px;
            }
        }
        :deep(.van-tabs__content) {
            flex: 1;
            min-height: 0;
            overflow: hidden;
            .van-tab__panel {
                height: 100%;
                // overflow-y: auto;
                -webkit-overflow-scrolling: touch;
                padding-bottom: 40px;
                .details-list {
                    height: 100%; // 设置高度
                    overflow-y: auto; // 让它成为滚动容器
                    -webkit-overflow-scrolling: touch;
                    // padding-bottom: 40px;
                }
            }
        }
    }

    .details-item {
        .item-left {
            width: 60%;
            min-width: 0; // 重要：允许 flex 子元素收缩
            
            .item-left-type {
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
                width: 100%;
                display: block;
            }
            
            .item-left-time {
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }
        }
        
        .item-right {
            flex-shrink: 0;
            text-align: right;
        }
    }
}
</style>