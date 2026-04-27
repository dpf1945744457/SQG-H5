<template>
  <div class="block" @scroll="onScroll">
    <!-- 活动规则 -->
    <div class="block-bar">
      <navigation-bar
        class="block-nav"
        :class="`block-nav${page}`"
        :isLine="false"
        isBack
        :titleStyle="{ color: '#fff' }"
        :iconColor="'#fff'"
        pageName=""
      >
        <template #nav-right>
          <div class="rules-btn " @click="showRules">活动规则</div>
        </template>
      </navigation-bar>
    </div>
    
    <!-- 开通会员 -->
    <template v-if="page === '1' && showMemberBuy">
      <div class="open-box open-box1" >
        <div class="w-full  flex items-center justify-between text-[#4C2504]">
          <div class="flex flex-col items-start gap-0.5">
            <div class="flex items-center">
              <img src="@/assets/images/block/newCard/vip.png" class="w-[24px] h-[24px] object-contain" alt="">
              <span class="italic bg-[linear-gradient(to_bottom,#FC9972_0%,#FE3C30_100%)] 
                bg-clip-text text-transparent font-bold text-[16px] " 
              >
                开通会员
              </span>
            </div>
            <span class="font-bold ml-[24px] text-[11px]">会员均可<span class="text-[#FF9841]">免费领取</span></span>
          </div>
          <div class="open-btn font-bold rounded-[40px] flex items-center justify-center h-[25px] w-[74px] text-[12px] 
            bg-[linear-gradient(to_right,#FFD5C0_0%,#FF8772_100%)]"
            @click="toMemberBuy"
          >
            <span class="mt-[4px]  ml-[5px]">立即开通</span>
            <van-icon name="arrow" color="#4C2504" class="font-bold mt-[2px]" />
          </div>
        </div>
      </div>
    </template>
    <template v-if="page === '2' && showMemberBuy">
      <div class="open-box open-box2" >
        <div class="eventTime">活动时间: 2026.2.6 - 3.6</div>
        <div class="content w-full">
          <div class="content-title">开通会员福利</div>
          <div class="flex items-center justify-between my-[8px] px-[15px]">
            <div class="flex items-center gap-[5px]">
              <img src="@/assets/images/block/newCard/vip.png" class="w-[32px] h-[32px] object-contain" alt="">
              <span class="content-span">会员均可免费领取<span class="text-[18px]">1</span>次</span>
            </div>
            <div class="open-btn" @click="toMemberBuy">
              <img src="@/assets/images/block/newCard/open_btn2.png" class="w-[74px] h-[30px] object-contain" alt="">
              <span>去开通</span>
              <van-icon name="arrow" color="#ffffff" class="" />
            </div>
          </div>
        </div>
      </div>
    </template>

    <!-- 开卡礼列表 -->
    <div class="opening-gift" :class="`opening-gift${page}`" :style="{ marginTop: showMemberBuy ? '-10px' : '-80px' }">
      <div class="ul grid grid-cols-2 gap-1">
        <div  
          class="item bg-[#fff] rounded-[8px] flex flex-col items-start gap-1 pb-[10px]"
          v-for="item in cardGiftList" 
          :key="item.spuId"
          @click="goToGoodsDetail(item)"
        >
          <van-image :src="item.thumbPics" class="img block w-full rounded-[8px] overflow-hidden" style="overflow: hidden;" lazy-load />
          <div class="flex flex-col items-start gap-1 px-[5px]">
            <div class="spuTitle line-clamp-1 leading-[20px] text-[14px] text-[#333333]">{{ item.spuTitle }}</div>
            <div class="text-[0px] flex h-[18px] leading-[16px]">
              <img src="@/assets/images/v-price.png" class="w-[50px] h-[16px]" />
            </div>
            <div class="redeemPoints text-[#E22E35] text-[15px] font-bold">{{ item.redeemPoints }}积分</div>
          </div>
        </div>
      </div>
      <div class="text-center text-[12px] mt-[20px]">
        <span v-if="loading">加载中...</span>
        <span v-else-if="finished">没有更多了</span>
      </div>
    </div>
  </div>


  <!-- 活动规则 -->
  <van-dialog
    v-model:show="show"
    closeOnClickOverlay
    title="活动规则"
    confirmButtonText="我知道了"
    confirmButtonColor="#222222"
    class="rules-dialog"
  >
    <template #title>
      <div class="rules-title">
        <div>活动规则</div>
      </div>
    </template>
    <div class="rules-content">
      <p>1.年卡/季卡新会员，均可免费领取会员礼品1次，最终礼品以领取页面为准;</p>
      <p>2.年卡/季卡会员费分期用户需在账单还款后陆续发放礼品;</p>
      <p>
        3.开通会员且登记礼品收货地址后，如您在15天内未选择礼品，系统将自动为您推荐派发会员礼品不可退换;
      </p>
      <p>4.登记地址后符合发货要求的礼品订单15天内发货，如15天未发货请联系在线客服;</p>
      <p>5.平台有权根据实际情况优化调整礼品内容和会员权益，最终解释权归闪趣购商城所有。</p>
    </div>
  </van-dialog>
</template>


<script setup>
import HomeProduct from '@/components/HomeProduct/index'
// import vipBg from '@/assets/images/block/newCard/vip_bg.png'
import { cardGiftListApi } from '@/api/points/goods'
import { useUserStore } from '@/stores'
import { onMounted, reactive, ref } from 'vue'
import { goodsRouter } from '@/utils/toRouter'
import { appPointGoodsDetail, appLogin } from '@/utils/appJS'


const router = useRouter()
const route = useRoute()
const store = useStore()
const userStore = useUserStore()
const { proxy } = getCurrentInstance()


// 1是常规，2是新年
const page = computed(() => {
  return '1'
  const now = new Date()
  // const startTime = new Date('2026-02-05 00:00:00')
  // const endTime = new Date('2026-02-05 09:52:00')
  const startTime = new Date('2026-02-06 00:00:00')
  const endTime = new Date('2026-03-06 23:59:59')
  
  if (now >= startTime && now <= endTime) return '2'  // 新年活动版本
  return '1'  // 常规版本
})


// const blockContentRef = ref(null)
// 规则------------------
const show = ref(false)
const showRules = () => {
  show.value = true
}


// 会员开通-----------------------------------
const showMemberBuy = computed(() => {
  // return false
  return !['YEAR_CARD','QUARTER_CARD'].includes(userInfo.value?.cardType) || !userInfo.value.hasVip
})
const toMemberBuy = () => {
  if (!userInfo.value) {
    appLogin()
    return
  }
  
  router.push({
    path: '/member/buy',
    query: {
      from: '/block/newCard',
      cardType: 'YEAR_CARD'
    }
  })
}


const requestParams = reactive({
  pageNum: 1,
  pageSize: 5,
})
const loading = ref(false)       // 是否正在请求
const finished = ref(false)      // 是否已经没有下一页
const cardGiftList = ref([])
const getCardGiftListApiFn = async () => {
  if (loading.value || finished.value) return
  loading.value = true

  try {
    const res = await cardGiftListApi(requestParams)
    if (res.rspCode === '0000') {
      const list = res.data || []

      if (requestParams.pageNum === 1) {
        cardGiftList.value = list
      } else {
        cardGiftList.value.push(...list)
      }

      // 👉 判断是否还有下一页
      if (cardGiftList.value.length >= res.total) {
        finished.value = true
      } else {
        requestParams.pageNum++
      }
    }
  } finally {
    loading.value = false
  }
}
const onScroll = (e) => {
  const target = e.target
  const scrollTop = target.scrollTop
  const clientHeight = target.clientHeight
  const scrollHeight = target.scrollHeight

  // 距离底部 50px 触发
  if (scrollTop + clientHeight >= scrollHeight - 50) {
    getCardGiftListApiFn()
  }
}


// 跳转商品详情-----------------------------------
const goToGoodsDetail = (item) => {
  if(item.pointProductId) {
    appPointGoodsDetail(item.spuId, true)
  }
}


const userInfo = ref(null)
onMounted(async ()=> {
  userInfo.value = useUserStore().info
  
  getCardGiftListApiFn()
})

</script>


<style lang="scss" scoped>
.block {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow-y: auto;
  background: #FEB787;
  // 顶部和背景
  .block-bar {
    width: 100%;
    .block-nav {
      color: #fff;
      &.block-nav1 {
        background: url('@/assets/images/block/newCard/top_bg1.png') no-repeat;
        height: 400px;
        background-size: 100%;
      }
      &.block-nav2 {
        background: url('@/assets/images/block/newCard/top_bg2.png') no-repeat;
        height: 620px;
        background-size: 100%;
      }


      .rules-btn {
        font-size: 14px;
        font-weight: 500;
        margin-right: 5px;
        color: white;
      }
    }
  }
  
  // 开通会员
  .open-box {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 15px;
    z-index: 99;
    margin-left: 15px;
    margin-right: 15px;
    margin-bottom: 20px;
    border-radius: 8px;

    &.open-box1 {
      margin-top: -30px;
      background: url('@/assets/images/block/newCard/vip_bg1.png') no-repeat;
      background-size: 100%;
    }
    &.open-box2 {
      margin-top: -110px;
      background: url('@/assets/images/block/newCard/vip_bg2.png') no-repeat;
      background-size: 100%;

      display: flex;
      flex-direction: column;
      position: relative;
      .eventTime {
        position: absolute;
        top: -20px;
        left: 0;
        right: 0;
        width: 100%;
        text-align: center;
        font-size: 16px;
        color: #fff;
        text-shadow: 0px 2px 3.2px #D7051A;
      }
      .content {
        .content-title {
          font-size: 18px;
          text-align: center;
          font-weight: 600;
          line-height: 22px;
          background: linear-gradient(
            180deg,
            #FFFFFF 0%,
            #FFEFC4 100%
          );
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
        .content-span {
          font-size: 14px;
          font-weight: 500;
          background: linear-gradient(
            90deg,
            #8A0101 0%,
            #C60102 100%
          );
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
        .open-btn {
          font-size: 14px;
          color: white;
          position: relative;
          padding-right: 5px;
          >img {
            position: absolute;
            top: 50%;
            right: 0;
            transform: translateY(-50%);
            z-index: -1;
          }
        }
      }
    }
  }

  // 积分列表
  .opening-gift {
    padding: 0 15px;
    &.opening-gift1 {
      background-color: #FEB787;
    }
    &.opening-gift2 {
      // margin-top: -10px;
      background: linear-gradient(
        180deg,
        #FB2C3F 0%,
        #F22630 50%,
        #DA0A08 100%
      );
    }
  }

  // .block-content {
  //   flex: 1;
  //   position: relative;
  //   height: 305px;
  //   // .listWrap {
  //   //   padding: 15px;
  //   // }
  //   .img {
  //     position: absolute;
  //     bottom: 0;
  //     padding: 0 16px;
  //     > img {
  //       width: 100%;
  //       height: 48px;
  //       // margin-top: -90px;
  //     }
  //     .img1 {
  //       // width: 360px;
  //       margin: 0 auto;
  //       display: block;
  //     }
  //     .desc-box-main {
  //       width: 100%;
  //       position: absolute;
  //       left: 50%;
  //       bottom: 10px;
  //       transform: translateX(-50%);
  //       .desc-box {
  //         display: flex;
  //         align-items: center;
  //         justify-content: space-evenly;
  //         > .desc3 {
  //           color: #000006;
  //           font-size: 13px;
  //           font-weight: 400;
  //           text-shadow: 
  //             /* 基础八向 */ 0 -1px 0 white, /* 上 */ 1px -1px 0 white,
  //             /* 右上 */ 1px 0 0 white, /* 右 */ 1px 1px 0 white, /* 右下 */ 0 1px 0 white,
  //             /* 下 */ -1px 1px 0 white, /* 左下 */ -1px 0 0 white, /* 左 */ -1px -1px 0 white,
  //             /* 左上 */ /* 抗锯齿优化层 */ 0 0 2px rgba(255, 255, 255, 0.3); /* 右下 */ /* 左上白阴影（可选，增强立体感） */
  //           > span {
  //             font-family: Inter, Inter;
  //             font-weight: bold;
  //             font-size: 25px;
  //             color: #000;
  //             text-shadow: -1px -1px 0 #c2e11e, 1px -1px 0 #c2e11e, -1px 1px 0 #c2e11e,
  //               1px 1px 0 #c2e11e;
  //           }
  //         }
  //         .btn {
  //           width: 77px;
  //           height: 28px;
  //           background: #ffc410;
  //           // box-shadow: 0px 2px 2px 0px #fff;
  //           border-radius: 23px 23px 23px 23px;
  //           font-size: 14px;
  //           font-weight: bold;
  //           text-align: center;
  //           line-height: 28px;
  //           color: #000;
  //           // background: url('@/assets/images/block/newCard/btn@2x.png') no-repeat;
  //           // background-size: 100% auto;

  //           // position: absolute;
  //           // left: 50%;
  //           // bottom: 27px;
  //           // transform: translateX(-50%);
  //         }
  //       }
  //     }
  //   }
  //   :deep(.van-tabs) {
  //     .van-tabs__nav--line {
  //       background: #fff;
  //       padding-bottom: 9px;
  //     }
  //   }
  // }

  // .tabList-box {
  //   padding: 0 10px;
  //   box-sizing: border-box;
  //   $custom_height: 396px;
  //   min-height: calc(100vh - #{$custom_height});
  //   background: #e0ee90;
  //   position: relative;
  //   .YEAR_CARD {
  //     width: 50%;
  //     height: 45px;
  //     position: absolute;
  //     left: 10px;
  //     z-index: 1;
  //     background: #c0e11c;
  //     border-radius: 10px 60px 0 0;
  //   }
  //   .QUARTER_CARD {
  //     width: 50%;
  //     height: 45px;
  //     position: absolute;
  //     right: 10px;
  //     z-index: 1;
  //     background: #c0e11c;
  //     border-radius: 60px 10px 0 0;
  //   }
  //   :deep(.van-tabs__wrap) {
  //     border-radius: 12px 12px 0 0;
  //     // margin: 12px 0 14px;
  //     // border: 1px solid #ffffff;
  //     .van-tab {
  //       z-index: 2;
  //       font-size: 15px;
  //       font-weight: 500;
  //       line-height: 21px;
  //       color: #000;
  //       // height: 30px;
  //       // margin-top: 6px;
  //     }

  //     .van-tab--active {
  //       .van-tab__text {
  //         border-bottom: 1px solid #000;
  //       }
  //     }
  //     .van-tabs__line {
  //       background: transparent !important;
  //     }
  //   }

  //   .home-product {
  //     padding: 10px 8px;
  //     background: #c0e11c;
  //   }

  //   // &.YEAR_CARD {
  //   //   background: url('@/assets/images/block/newCard/YEAR_CARD_NAV_BG@2x.png') no-repeat;
  //   //   background-size: 100% auto;
  //   //   background-position: center 15px;
  //   // }
  //   // &.QUARTER_CARD {
  //   //   background: url('@/assets/images/block/newCard/QUARTER_CARD_NAV_BG@2x.png') no-repeat;
  //   //   background-size: 100% auto;
  //   //   background-position: center 15px;
  //   // }
  // }

  // .bottom-img {
  //   width: 58px;
  //   position: fixed;
  //   top: 180px;
  //   right: 6px;
  //   > img {
  //     width: 100%;
  //   }
  //   .desc {
  //     margin-top: -27px;
  //     text-align: center;
  //     font-size: 13px;
  //     font-weight: bold;
  //     color: #7b371b;
  //   }
  // }
  // .my_prize {
  //   animation: zoom 1.2s infinite alternate;
  // }
  // @keyframes zoom {
  //   0% {
  //     transform: scale(1);
  //   }

  //   100% {
  //     transform: scale(1.1);
  //   }
  // }
}


.rules-dialog {
  .van-dialog__header {
    .rules-title {
      font-size: 16px;
      font-weight: bold;
      color: #363636;
    }
  }

  .van-dialog__content {
    .rules-content {
      padding: 10px 20px 20px 20px;
      line-height: 26px;
      font-size: 13px;
      color: #999999;
    }
  }
}
</style>
