<template>
  <!-- `${route.query.cardType ? vipDict[route.query.cardType].cardName : ''}0元购` -->
  <div class="block">
    <navigation-bar
      :isLine="false"
      isBack
      class="block-nav"
      pageName=""
      :navBarStyle="{ color: '#fff' }"
    >
      <template #nav-right>
        <div class="rulesBtn" @click="showRules">活动规则</div>
      </template>
    </navigation-bar>

    <div>
      <div class="img">
        <!-- <img src="@/assets/images/block/zeroBuy/zeroBuy2.png" alt="" /> -->
        <!-- <div class="desc1">尊享您的会员礼</div> -->
        <!-- <div class="desc2">0元购</div> -->
        <!-- 未开通季卡年卡 -->
        <!--  <template v-if="!getPreferentialData.length">
          <div class="desc3" v-if="route.query.cardType">
            <span> 开通{{ vipDict[route.query.cardType].cardName }}会员可</span>
          </div>
          <div class="desc3" v-else><span>开通会员可</span></div>
          <div class="desc4">
            <div class="desc4-1">
              <div class="desc4-2"><span>免费</span>获得0元购兑换资格</div>
              <div class="btn" @click="$router.push('/member?noTab=true')">
                立即开通
              </div>
            </div>
          </div>
        </template> -->
        <!-- 已开通季卡年卡 -->
        <!--  <template v-if="getPreferentialData.length">
          <div class="desc3">
            <span>
              {{ cardNameList.join("、") }}会员{{
                cardNameList.length > 1 ? "均" : ""
              }}可</span
            >
          </div>
          <div class="desc4">
            <div class="desc4-1">
              <div class="desc4-2"><span>免费</span>获得0元购兑换资格</div>
              <div class="btn" v-if="hasRight" @click="useRight">去领用</div>
              <div class="btn" v-else>已领用</div>
            </div>
          </div
        </template> -->
      </div>
    </div>

    <div class="block-content" id="product-zone-gift-content">
      <div class="card-img cf">
        <div class="content-box">
          <div class="top">年卡、季卡、周卡会员均可</div>
          <div class="bottom">
            <div class="content">
              <span class="free">免费</span>
              <span>获得0元购兑换资格</span>
            </div>
            <!-- $router.push('/member?noTab=true') -->
            <template v-if="!getPreferentialData.length">
              <div class="btn" @click="toMemberBuy">立即开通</div>
            </template>
            <template v-else>
              <div class="btn" v-if="hasRight" @click="useRight">去领用</div>
              <div class="btn" v-else>已领用</div>
            </template>
          </div>
        </div>
        <!-- <template v-if="!getPreferentialData.length">
          <div class="content-box">
            <div class="open-card" v-if="route.query.cardType">
              <div class="desc3" v-if="route.query.cardType">
                <span>开通{{ vipDict[route.query.cardType].cardName }}会员即可</span>
              </div>
              <div class="desc3" v-else><span>开通会员即可</span></div>
            </div>
            <div class="left">免费</div>
            <div class="center">获得0元购兑换资格</div>
            <div class="right" @click="$router.push('/member?noTab=true')">立即开通</div>
          </div>
        </template>
        <template v-if="getPreferentialData.length">
          <div class="content-box">
            <div class="open-card">
              <span>
                {{ cardNameList.join('、') }}会员{{ cardNameList.length > 1 ? '均' : '' }}可</span
              >
            </div>
            <div class="left">免费</div>
            <div class="center">获得0元购兑换资格</div>
            <div class="right" v-if="hasRight" @click="useRight">去领用</div>
            <div class="btn" v-else>已领用</div>
          </div>
        </template> -->
      </div>
      <div>
        <div id="scroll_nav" class="tabList-box">
          <van-tabs
            v-model:active="active"
            sticky
            offset-top="2.3rem"
            color="#363a5d"
            background="#efc9a4"
            line-width="1rem"
            title-active-color="#efc9a4"
            title-inactive-color="#363a5d"
            type="card"
          >
            <van-tab
              class="category_item"
              v-for="item in cardList"
              :key="item.cardType"
              :name="item.cardType"
              :title="item.title"
            >
              <home-product
                style="margin-top: 10px; padding: 0 10px"
                :giftData="{
                  viewCode: 'ZERO_BUY ',
                  cardType: item.cardType
                }"
              ></home-product>
            </van-tab>
          </van-tabs>
        </div>
      </div>
      <!-- <div id="scroll_nav" class="listWrap">
        <template v-if="route.query.cardType">
          <home-product
            :card="{
              vipId: route.query.vipId,
              viewCode: route.query.viewCode,
              cardType: route.query.cardType,
            }"
          ></home-product>
        </template>
        <template v-else>
          <home-product
            :regionType="proxy.$global.GOODS_REGION_BLOCK_ZEROBUY"
          ></home-product>
        </template>
      </div> -->
    </div>
  </div>

  <van-dialog
    v-model:show="show"
    closeOnClickOverlay
    title="活动规则"
    confirmButtonText="我知道了"
    confirmButtonColor="#222222"
  >
    <template #title>
      <div class="rules-title">
        <div>活动规则</div>
      </div>
    </template>
    <div class="rules-content">
      <!-- 给每一行加p标签 -->
      <p>1、本活动福利限会员用户参加，支付邮费即可领取;</p>
      <p>
        2、周卡会员可领{{ expNum }}次，季卡会员可领取{{ quarTerNum }}次，年卡会员可领取{{
          yearNum
        }}次;
      </p>
      <p>3、0元购商品领取成功后48小时内发货，如未发货请咨询在线客服查询:</p>
      <p>4、平台有权根据实际情况优化调整权益内容</p>
    </div>
  </van-dialog>
</template>

<script setup>
import HomeProduct from '@/components/HomeProduct/index'
import { useRouter, useRoute } from 'vue-router'
import { getPreferential, getActivitiesNum } from '@/api/member'
import { onMounted } from 'vue'
import { useUserStore } from '@/stores'


const route = useRoute()
const router = useRouter()
const store = useStore()
const userStore = useUserStore()
const { proxy } = getCurrentInstance()


// 活动规则-----------------------------------
const show = ref(false)
const activitiesData = reactive({
  quarTerNum: '10',
  expNum: '2',
  yearNum: '24'
})
const { yearNum, quarTerNum, expNum } = toRefs(activitiesData)
const showRules = () => {
  getActivitiesNum('MEMBER_ZERO_NUMBER').then(res => {
    if (res.rspCode === '0000') {
      if (res.data.configValue) {
        let cardList = JSON.parse(res.data.configValue)
        cardList.forEach(item => {
          switch (item.cardType) {
            case 'YEAR_CARD':
              yearNum.value = item.number
              break
            case 'QUARTER_CARD':
              quarTerNum.value = item.number
              break
            case 'EXP_CARD':
              expNum.value = item.number
              break
            default:
              break
          }
        })
        show.value = true
      }
    }
  })
}


// 初始化-----------------------------------
const active = ref('YEAR_CARD')
const cardList = ref([
  {
    cardType: 'YEAR_CARD',
    title: '年卡'
  },
  {
    cardType: 'QUARTER_CARD',
    title: '季卡'
  },
  {
    cardType: 'EXP_CARD',
    title: '周卡'
  }
])
onMounted(() => {
  active.value = route.query.cardType
})
const { vipDict } = proxy.$global
const cardNameList = computed(() => {
  let arr = []
  if (getPreferentialData.value.length) {
    getPreferentialData.value.map(item => {
      arr.push(vipDict[item.cardType].cardName)
    })
  }
  return arr
})
const hasRight = computed(() => {
  let flag = false
  getPreferentialData.value.map(item => {
    if (item.zeroNumber) flag = true
  })
  return flag
})
const getPreferentialData = ref([])
if (userStore.info) {
  getPreferential().then(res => {
    // if (route.query.cardType) {
    //   res.data = res.data.filter(item => item.cardType == route.query.cardType)
    // }
    // getPreferentialData.value = res.data
    const order = { YEAR_CARD: 0, QUARTER_CARD: 1, EXP_CARD: 2 }
    const sortedData = res.data.sort((a, b) => order[a.cardType] - order[b.cardType])
    getPreferentialData.value = sortedData
  })
}

// 去开通
const toMemberBuy = () => {
  // router.push('/member?noTab=true')
  // router.push({   //购买页
  //   path: '/member/buy',
  //   query: {
  //     from: '/block/newCard',
  //     cardType: active.value
  //   }
  // })
  proxy.$sendMessageToApp('jumpPage', { jumpUrl: '/member' })
  if(route.query.push) {
    router.push('/member')
  }
}
// 去领用
const useRight = () => {
  document.querySelector('#scroll_nav').scrollIntoView({
    behavior: 'smooth' // 滚动的行为，这里使用平滑滚动
  })
}
const changeTab = () => {
  // setTimeout(()=>{
  //   document.getElementById("product-zone-gift-content").scrollTop = 315;
  // },3000)
}
</script>

<style lang="scss" scoped>
.rules-title {
  font-size: 16px;
  font-weight: bold;
  color: #363636;
}

.card-img {
  width: 100%;
  height: 280px;
  background: url('@/assets/images/block/zeroBuy/zeroBuy4.png');
  background-size: 100% 100%;
  position: relative;
  // margin-top: -93px;
}
.rules-content {
  padding: 10px 20px 20px 20px;
  line-height: 26px;
  font-size: 13px;
  color: #999999;
}
.block {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  .rulesBtn {
    font-size: 12px;
    color: #ffffff;
    margin-right: 20px;
    font-weight: 400;
  }
  &-content {
    flex: 1;
    overflow-y: auto;
    .listWrap {
      padding: 15px;
    }
    .img {
      position: relative;
      > img {
        width: 100%;
      }
      > .desc1 {
        width: 80%;
        text-align: center;
        height: 24px;
        font-size: 18px;
        color: #f8e9d2;
        position: absolute;
        left: 50%;
        bottom: 320px;
        transform: translateX(-50%);
        > span {
          font-size: 26px;
          font-weight: bold;
          margin: 0 5px;
        }
      }
      > .desc2 {
        width: 80%;
        text-align: center;
        height: 24px;
        font-size: 18px;
        color: #f8e9d2;
        position: absolute;
        left: 50%;
        bottom: 280px;
        transform: translateX(-50%);
        > span {
          font-size: 26px;
          font-weight: bold;
          margin: 0 5px;
        }
      }
      > .desc3 {
        width: 355px;
        height: 41px;
        background: linear-gradient(90deg, #f09879 0%, #ea4437 76%, #f3b382 100%);
        box-shadow: inset 0px 4px 6px 0px #ffb1a1;
        border-radius: 12px 12px 0px 0px;
        text-align: left;
        // line-height: 41px;
        position: absolute;
        left: 50%;
        bottom: 60px;
        transform: translateX(-50%);
        > span {
          font-size: 18px;
          color: #ffffff;
          text-shadow: 0px 1px 2px #d35141;
          font-weight: bold;
          margin-left: 16px;
        }
      }
      > .desc4 {
        width: 355px;
        height: 58px;
        background: #ffffff;
        border-radius: 0px 0px 12px 12px;
        text-align: center;
        // height: 24px;
        font-size: 18px;
        position: absolute;
        left: 50%;
        bottom: 2px;
        transform: translateX(-50%);
        .desc4-1 {
          width: 355px;
          height: 58px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 20px;
          .desc4-2 {
            color: #dab452;
          }
          span {
            color: #ed692f;
            font-size: 26px;
            font-weight: bold;
            margin: 0 5px;
          }
        }
      }
      .btn {
        width: 102px;
        height: 35px;
        line-height: 35px;
        background: linear-gradient(180deg, #f8a548 0%, #ed6f2f 55%, #ed6b35 100%);
        box-shadow: inset 0px 4px 4px 0px #ffad69, 0px 2px 2px 0px #f6ccbb;
        border-radius: 23px 23px 23px 23px;
        color: #ffffff;
        font-weight: 700;
        // position: absolute;
        // left: 50%;
        // bottom: 27px;
        // transform: translateX(-50%);
      }
    }
    .tabList-box {
      padding-top: 10px;
      $custom_height: 90px;
      min-height: calc(100vh - #{$custom_height});
      background: #1f2136;
      :deep(.van-tabs__nav--card) {
        margin: 0 8px;
        border: none;
        border-radius: 6px;
        padding: 1px;
      }
      :deep(.van-tab--card) {
        border: none;
      }
      :deep(.van-tab--active) {
        background-color: #363a5d;
        border-radius: 6px;
      }
    }
  }
}

.open-card {
  text-align: center;
  font-size: 12px;
  color: #b70d51;
  font-weight: bold;
  width: 72px;
  line-height: 14px;
}

.block-nav {
  // background: url('@/assets/images/block/zeroBuy/zeroBuy2.png') no-repeat;
  // background-size: 100%;
  background-color: #111217 !important;
}
.content-box {
  width: 265px;
  height: 45px;
  background: url('@/assets/images/block/zeroBuy/tip2.png');
  background-size: cover;
  background-position: center;
  position: absolute;
  z-index: 1;
  bottom: 5px;
  left: 55px;
  .top {
    font-family: Source Han Sans, Source Han Sans;
    font-weight: 500;
    font-size: 10px;
    color: #414258;
    height: 17px;
    line-height: 17px;
    margin-left: 12px;
  }
  .bottom {
    font-family: Source Han Sans, Source Han Sans;
    font-weight: 500;
    font-size: 13px;
    color: #f3d3b2;
    display: flex;
    justify-content: space-between;
    // margin-top: 6px;
    .content {
      margin-top: 6px;
      .free {
        font-weight: 700;
        font-size: 17px;
        margin: 0 5px 0 12px;
      }
    }
    .btn {
      height: 28px;
      width: 80px;
      line-height: 28px;
      text-align: center;
      background: linear-gradient(90deg, #ffecd6 0%, #e1ab7a 100%);
      border-radius: 40px;
      color: #414258;
    }
  }

  // display: flex;
  // align-items: center;
  // justify-content: space-between;
  // clear: both;
  // padding: 0 10px 0 5px;

  // .left {
  //   height: 27px;
  //   margin: 0 2px 0 18px;
  //   font-size: 16px;
  //   color: #ffffff;
  //   font-family: Source Han Sans CN, Source Han Sans CN;
  //   line-height: 27px;
  //   font-weight: bold;
  // }
  // .center {
  //   color: #fff;
  //   font-family: Source Han Sans CN, Source Han Sans CN;
  //   font-weight: 500;
  //   font-size: 12px;
  // }
  // .right {
  //   width: 81px;
  //   height: 28px;
  //   line-height: 28px;
  //   text-align: center;
  //   background: linear-gradient(180deg, #fbbba2 0%, #fdf2dc 45%, #fabaa1 100%);
  //   box-shadow: 0px 1px 1px 1px rgba(5, 30, 64, 0.16);
  //   border-radius: 14px;
  //   font-size: 14px;
  //   border: 1px solid #ffffff;
  //   color: #b70d51;
  //   margin: 0 0 4px 10px;
  // }
}
</style>
