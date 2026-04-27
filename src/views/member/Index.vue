<template>
  <div class="member-page">
    <div class="member-card" :style="memberCardStyle">

      <div class="member-card-content">
        <!-- 卡片 -->
        <van-swipe class="my-swipe" indicator-color="white" :loop="false" :initial-swipe="defaultCardIndex"
          @change="changeMemberCardFn">
          <!-- 隐藏滑动指示器 -->
          <template #indicator="{ }">
            <div class="custom-indicator" style="display: none"></div>
          </template>
          <van-swipe-item v-for="(card, cardIndex) in defaultCardList" :key="cardIndex" class="my-swipe-item">
            <div class="card">
              <!-- 会员卡片 -->
              <div class="h-[97px] p-[16px] mx-[18px] relative z-10"
                :class="getCardConfig(card?.vipPrice?.cardType).cardClass">
                <div class="diamondIcon absolute top-[6px] right-[46px] w-[98px] h-[106px]"></div>
                <div class=" flex">
                  <img class="w-[18px] h-[18px]" :src="getCardConfig(card?.vipPrice?.cardType).cardIcon" alt="">
                  <span class=" text-[17px] font-bold leading-[22px] ml-[5px]"
                    :style="{ color: getCardConfig(card?.vipPrice?.cardType).titleColor }">
                    {{ getCardConfig(card?.vipPrice?.cardType).title }}
                  </span>
                </div>

                <template v-if="userStore.info && card.dict?.invalidTime">
                  <div class="pointText py-[6px] text-[10px]"
                    :style="{ color: getCardConfig(card?.vipPrice?.cardType).pointTextColor }">{{
                      dayjs(card.dict.invalidTime).format('YYYY.M.D') }}到期</div>
                </template>
                <template v-else>
                  <div class="pointText py-[6px] text-[10px] "
                    :style="{ color: getCardConfig(card?.vipPrice?.cardType).pointTextColor }">预计最高可节省<span>{{
                      card.dict?.discount ?? '—' }}元</span></div>
                </template>
                <div class="pointText py-[6px] text-[10px]" @click="pointsRedemption"
                  :style="{ color: getCardConfig(card?.vipPrice?.cardType).pointTextColor }">我的积分<van-icon
                    name="arrow" /></div>
              </div>
              <!-- 会员权益 -->
              <div class="h-[226px] -mt-[37px] z-[99] relative"
                :class="getCardConfig(card?.vipPrice?.cardType).interestsClass">
                <div class=" flex items-center justify-around h-[104px]">
                  <div v-for="(item, idx) in getCardConfig(card?.vipPrice?.cardType).interests" :key="idx"
                    class=" flex flex-col items-center justify-between">
                    <img class="w-[40px] h-[40px]" :src="item.icon" alt="">
                    <span class="text-[12px] font-bold leading-[22px] text-[#B4B4B6]">{{ item.text }}</span>
                  </div>
                </div>
              </div>
            </div>
          </van-swipe-item>

        </van-swipe>

        <!-- vip专属 -->
        <div class="vipExclusive flex-1 relative min-h-0 -mt-[122px] rounded-[8px] flex-col"
          :style="{ '--tab-bg-color': currentCardConfig.tabBgColor }">
          <div class=" pb-[160px] bg-[#feebde] rounded-t-[20px] flex flex-col">
            <img class="w-[230px] h-[50px] mx-auto" src="@/assets/images/points/newMember/exclusiveIcon.png" alt="">
            <!-- 开卡礼 -->
            <div
              v-if="currentCardConfig.type !== 'EXP_CARD' && cardOpeningGiftList.length"
              class=" bg-white rounded-[12px] px-[8px] py-[12px] mx-[14px] mt-[12px]">
              <div class=" flex items-center justify-between">
                <div class="flex items-center justify-between ">
                  <img class="w-[44px] h-[18px]  mr-[8px]" src="@/assets/images/points/newMember/privilege1.png" alt="">
                  <span class="text-[14px] text-[#333333] leading-[22px] font-semibold ">
                    开卡礼
                  </span>
                </div>
                <div class="text-[12px] text-[#8f8f8f] " @click="onViewMoreCardOpeningGift">
                  查看更多<van-icon name="arrow" />
                </div>
              </div>
              <div class="cardOpeningGiftContent flex flex-nowrap gap-[8px] mt-[8px] pb-[4px] ">
                <div v-for="(item, idx) in cardOpeningGiftList" :key="idx"
                  class="cardOpeningGiftItem p-[8px] shrink-0 w-[120px] flex flex-col min-h-[60px] min-w-0 rounded-[12px]">
                  <img class="w-[108px] h-[108px]" :src="item.pic" alt="">
                  <div
                    class=" mt-[4px] text-[12px] text-[#333333] leading-[14px] overflow-hidden text-ellipsis whitespace-nowrap min-w-0">
                    {{ item.title }}</div>
                  <div class=" font-medium text-[12px] text-[#FF3D12] leading-[18px]">{{
                    item.points
                  }}积分</div>
                  <div class="font-medium text-[10px] text-[#999999]">原价：￥{{
                    item.originalPrice
                  }}</div>
                  <div
                    class="cardOpeningGiftItemExchange mt-[4px] text-[12px] text-[#754B35] px-[20px] py-[4px] rounded-[4px]"
                    @click="onCardOpeningGiftExchange(item.regionSpuVO)">立即兑换</div>
                </div>
              </div>
            </div>

            <!-- 优惠卷 -->
            <!--   <div class="coupon  bg-white rounded-[12px] px-[8px] py-[12px] mx-[14px] mt-[12px]">
              <div class="couponHeader flex items-center justify-between w-full">
                <div class="flex items-center justify-between ">
                  <img class="w-[44px] h-[18px]  mr-[8px]" src="@/assets/images/points/newMember/privilege2.png" alt="">
                  <span class="text-[14px] text-[#333333] leading-[22px] font-semibold ">
                    优惠卷
                  </span>
                </div>
                <div class="text-[12px] text-[#8f8f8f] ">
                  查看更多 <van-icon name="arrow" />
                </div>
              </div>
              <div v-for="(coupon, cIdx) in couponList" :key="cIdx" class="couponContent">
                <div class="couponContentLeft">
                  <div class="couponContentLeftTitle">{{ coupon.leftTitle }}</div>
                  <div class="couponContentLeftCount">{{ coupon.leftCount }}</div>
                  <img class="w-[65px] h-[62px]" :src="coupon.leftPic" alt="">
                </div>
                <div class="couponContentRight">
                  <div class="couponContentRightList">
                    <div v-for="(item, iIdx) in coupon.items" :key="iIdx" class="couponContentRightListItem">
                      <img class="w-[36px] h-[36px]" :src="item.icon" alt="">
                      <div class="couponContentRightListItemTitle">{{ item.title }}</div>
                      <div class="couponContentRightListItemPrice">{{ item.points }}积分</div>
                      <div class="couponContentRightListItemOriginalPrice">{{ item.originalPrice }}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div> -->
            <!-- 积分 -->
            <div class="bg-white rounded-[12px] px-[8px] py-[12px] mx-[14px] mt-[12px]">
              <div class="flex flex-row items-center">
                <img :src="currentCardConfig.type === 'EXP_CARD' ? privilege1Icon :privilege2Icon" class="w-[44px] h-[18px]  mr-[8px]" alt="">
                <p class="text-[14px] text-[#333333] leading-[22px] font-semibold">积分抽奖</p>
              </div>
              <div @click="router.push('/turntable')" class="bg-[url('@/assets/images/member/integralBg.png')] bg-[length:100%_100%] bg-no-repeat bg-center h-[95px] flex flex-col justify-center items-start mt-[10px]" >
                  <div class="flex flex-col items-start justify-start pl-[33px]">
                    <div class="text-[#DA730C] text-[18px] font-[500] font-['Roboto-Medium'] leading-[22px] mt-[5px]">666积分起抽好礼</div>
                    <div class="text-[rgba(218,115,12,0.6)] text-[12px] font-['DINAlternate'] leading-[22px] mb-[6px]">等你来玩转大惊喜！</div>
                        <div class="bg-[#DA730C] rounded-[10px] text-center text-[#FFFFFF] text-[10px] w-[36px] h-[16px] leading-[16px]">
                          <span>GO</span>
                          <van-icon
                            size="0.25rem"
                            name="arrow"
                          />
                        </div>
                      </div>
                </div>
            </div>
            <!-- 鸡蛋 -->
            <div class="bg-white rounded-[12px] px-[8px] py-[12px] mx-[14px] mt-[12px]" @click="openEggDialog" v-if="isYearCard">
              <div class="flex flex-row items-center">
                <img :src="privilege3Icon" class="w-[44px] h-[18px]  mr-[8px]" alt="">
                <p class="text-[14px] text-[#333333] leading-[22px] font-semibold">生活特权</p>
              </div>
              <div class="bg-[url('@/assets/images/member/egg-bg.png')] bg-no-repeat bg-cover h-[87px] flex flex-col justify-center items-start pl-[35px] mt-[10px]">
                  <p class="text-[#DA730C] text-[18px] text-[18px] leading-[22px] font-bold mb-[6px] ml-[14px]">领谷物鲜鸡蛋</p>
                  <p class="text-[rgba(218,115,12,0.6)] text-[10px]">价值¥38.8 20枚/800g谷物鲜鸡蛋</p>
                </div>
            </div>

            <!-- 积分兑换 -->
            <div class="  bg-white rounded-[12px] px-[8px] py-[12px] mx-[14px] mt-[12px]">
              <div class=" flex items-center justify-between w-full">
                <div class="flex items-center justify-between ">
                  <img
                    class="w-[44px] h-[18px]  mr-[8px]"
                    :src="currentCardConfig.type === 'EXP_CARD' ? privilege2Icon : isYearCard ? privilege4Icon : privilege3Icon"
                    alt=""
                  >
                  <span class="text-[14px] text-[#333333] leading-[22px] font-semibold ">
                    积分兑换
                  </span>
                </div>
                <div class="text-[12px] text-[#8f8f8f] " @click="pointsRedemption">
                  查看更多 <van-icon name="arrow" />
                </div>
              </div>
              <div class=" flex gap-[6px] mt-[10px] "  >
                <div v-for="(item, idx) in pointsExchangeList" :key="idx" class=" flex flex-col items-center" >
                  <div class=" bg-[#fff5eb]">
                    <img class="w-[76px] h-[76px] rounded-[6px]" :src="item.icon" alt="">
                  </div>
                  <div
                    class="pointsExchangeContentItemTitle box-border my-[7px] pl-[3px] pr-[17px] h-[14px]  text-[10px] text-white flex justify-center items-center" @click="onExchangeIntegralItemClick(item)">
                    <span>{{ item.points }}积分</span>
                  </div>

                </div>
              </div>
            </div>

            <!-- 购物送积分 -->
            <div class=" bg-white px-[8px] py-[12px] mx-[14px] mt-[12px] rounded-[12px]">
              <div class=" flex items-center justify-between w-full">
                <div class="flex items-center justify-between ">
                  <img
                    class="w-[44px] h-[18px]  mr-[8px]"
                    :src="currentCardConfig.type === 'EXP_CARD' ? privilege3Icon : isYearCard ? privilege5Icon : privilege4Icon"
                    alt=""
                  >
                  <span class="text-[14px] text-[#333333] leading-[22px] font-semibold ">
                    购物送积分
                  </span>
                </div>
                <div class="text-[12px] text-[#8f8f8f] "  @click="goToClassifyFn">
                  查看更多<van-icon name="arrow" />
                </div>
              </div>
              <div v-for="(item, index) in dailyRecommendList" :key="item.id || index"
                class="shoppingPointsContent gap-[8px] flex items-center bg-white  px-[10px] py-[12px]">
                <img class="w-[88px] h-[88px]" :src="item.pic" alt="" />
                <div class="flex-1">
                  <div class=" text-[12px] text-[#333333] font-bold leading-[15px] ">
                    {{ item.title }}
                  </div>
                  <div
                    class="shoppingPointsContent-integral pl-[15px]  box-border  w-[63px] h-[14px]   text-[10px] text-white my-[7px]  flex justify-center items-center">
                    <span>{{ item.points }}积分</span>
                  </div>
                  <div class=" flex  justify-between">
                    <div class="text-[12px] text-[#ff5612] font-bold ">¥{{ item.vipPrice }} 券后价</div>
                    <div
                      class="shoppingPointsContent-button flex rounded-full justify-center items-center text-[12px] text-white  w-[72px] h-[25px] "
                      @click="onDailyRecommendBuy(item)">
                      立即抢购</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
        <div>

        </div>
      </div>
    </div>

    <LoginPopup v-if="!userStore.info"></LoginPopup>
    <div class="open-btn" v-else-if="defaultCardItem && !hasBuy" :style="{
      background: currentCardConfig.openBtnBg
    }">
      <div class="btn-text" :style="{
        background: currentCardConfig.openBtnTextBg
      }" @click="toMemberBuy">
        立即开通会员
      </div>
    </div>

    <!-- 任务弹窗 -->
    <!--  <van-popup v-model:show="showTaskListPopup" round position="bottom" :style="{ height: '70%' }">
      <template #default>
        <div class="task-list-popup px-[10px]">
          <van-icon class="popup-close" name="clear" size="22" color="rgba(255,255,255,0.6)"
            @click="showTaskListPopup = false" />
          <img class="popup-img" :src="Task_Top" alt="">
          <div class="popup-title">日常任务</div>
          <div class="popup-content" v-if="earnTaskList.length > 0">
            <div class="task-item flex items-center justify-between px-[5px] py-[15px] " v-for="item in earnTaskList"
              :key="item.taskId" @click="handleTaskClick(item)">
              <div class="task-left flex items-center">
                <img :src="item.icon" class="w-[34px] h-[34px] object-contain mr-[8px]" alt="">
                <div class="flex flex-col gap-[8px]">
                  <div class="text-[14px] text-[#333333]">
                    <span>{{ item.taskTitle }}</span>
                    <span>({{ item.completeCount }}/{{ item.validCount }})</span>
                  </div>
                  <div class="text-[12px] text-[#FFA85C]">
                    <span>+{{ item.rewardValue }}积分</span>
                  </div>
                </div>
              </div>
              <div class="task-right rounded-[4px] text-[#8B3C2F] mt-0.5
                  text-[12px] font-medium  py-1 px-2 flex items-center justify-center" :class="isTaskCompleted(item)
                    ? 'bg-[#d9d9d9] text-[#999] cursor-not-allowed shadow-none'
                    : 'bg-[#FDDBAD] cursor-pointer'" @click="!isTaskCompleted(item) && handleTaskClick(item)">
                {{ isTaskCompleted(item) ? '已完成' : '做任务' }}
              </div>
            </div>
          </div>
        </div>
      </template>
    </van-popup> -->
    <EggDialog :show="showEggDialog" :eggGoods="eggGoods" @closeEgg="showEggDialog=false" />
  </div>
</template>


<script setup>
import { getMemberTwoInfo, queryEgg } from '@/api/member'
import { computed, onMounted, watch } from 'vue'
import { useUserStore } from '@/stores'
import { useRoute, useRouter } from 'vue-router'
import { appPointGoodsDetail } from '@/utils/appJS'
import EggDialog from '../member/components/EggDialog.vue'

import dayjs from 'dayjs'
import LoginPopup from '@/components/LoginPopup'
import { Toast } from 'vant'

import iconTxImg from '@/assets/images/points/newMember/annualCardIcon8.png'
import tvIconImg from '@/assets/images/points/newMember/annualCardIcon8.png'

import AnnualCardIcon1 from '@/assets/images/points/newMember/annualCardIcon1.png'
import AnnualCardIcon2 from '@/assets/images/points/newMember/annualCardIcon2.png'
import AnnualCardIcon3 from '@/assets/images/points/newMember/annualCardIcon3.png'
import AnnualCardIcon4 from '@/assets/images/points/newMember/annualCardIcon4.png'
import AnnualCardIcon5 from '@/assets/images/points/newMember/annualCardIcon5.png'
import AnnualCardIcon8 from '@/assets/images/points/newMember/annualCardIcon8.png'
import SeasonalCard1 from '@/assets/images/points/newMember/seasonalCard1.png'
import SeasonalCard2 from '@/assets/images/points/newMember/seasonalCard2.png'
import SeasonalCard3 from '@/assets/images/points/newMember/seasonalCard3.png'
import SeasonalCard4 from '@/assets/images/points/newMember/seasonalCard4.png'
import SeasonalCard5 from '@/assets/images/points/newMember/seasonalCard5.png'
import WeeklyPass1 from '@/assets/images/points/newMember/weeklyPass1.png'
import WeeklyPass2 from '@/assets/images/points/newMember/weeklyPass2.png'
import WeeklyPass3 from '@/assets/images/points/newMember/weeklyPass3.png'
import WeeklyPass4 from '@/assets/images/points/newMember/weeklyPass4.png'
import WeeklyPass5 from '@/assets/images/points/newMember/weeklyPass5.png'
import privilege1Icon from '@/assets/images/points/newMember/privilege1.png'
import privilege2Icon from '@/assets/images/points/newMember/privilege2.png'
import privilege3Icon from '@/assets/images/points/newMember/privilege33.png'
import privilege4Icon from '@/assets/images/points/newMember/privilege44.png'
import privilege5Icon from '@/assets/images/points/newMember/privilege5.png'

import { categoryList } from "@/api/goods";
import {
  homePointsGoodsListApi,
  homeCategoryGoodsListApi,
} from "@/api/points/goods";


const userStore = useUserStore()
const route = useRoute()
const router = useRouter()
const { proxy } = getCurrentInstance()
const vipDict = proxy.$global.vipDict
// 判断登录
const loginValid = callback => {
  if (userStore.info) {
    callback()
  } else {
    proxy.appLogin()
  }
}



// 会员卡数据----------------------------------------
const hasCardTypeList = ref([])  // 已拥有会员卡列表
const defaultCardList = ref([])  // 默认会员卡列表
const defaultCardItem = ref(null)  // 默认会员卡
const defaultCardIndex = ref(0)  // 默认会员卡索引
const vipId = ref('');
const getCardListFn = async () => {   //请求会员卡列表数据
  const res = await getMemberTwoInfo()
  const data = res.data

  if (data.vipHomeList?.length > 0) {
    // 对已拥有会员卡排序（等级高的在前）
    if (data.hasVip) {
      hasCardTypeList.value = data.vipRecordVO.sort(
        (a, b) => (a.level - b.level > 0 ? -1 : 1)
      )
    }

    const vipList = res.data.vipHomeList.filter((item) => {
      return item.vipPrice.cardType == userStore.info?.cardType;
    });

    if (vipList.length > 0) {
      vipId.value = vipList[0]?.vipPrice?.id;
      getEggGoods();
    }

    // 会员卡类型排序（等级高的在前）
    defaultCardList.value = data.vipHomeList.sort((a, b) => {
      return vipDict[a.vipPrice.cardType].sort - vipDict[b.vipPrice.cardType].sort
    })
    defaultCardList.value.forEach(item => {  // 给每一张会员卡补充 dict 信息
      item.dict = JSON.parse(JSON.stringify(vipDict[item.vipPrice.cardType]))
      if (hasCardTypeList.value.length > 0) {
        // 标记当前用户是否拥有这张卡
        item.dict.default = item.vipPrice.cardType == hasCardTypeList.value[0].cardType
        const hasCardTypeItem = hasCardTypeList.value.find(has =>
          has.cardType === item.vipPrice.cardType && has.partnerChnlId === item.partnerChnlId
        )
        item.dict.invalidTime = hasCardTypeItem?.invalidTime || ''  //填充到期时间
      }
    })

    // 选出“当前主卡”
    defaultCardItem.value = defaultCardList.value.reduce((max, item) => {
      return item?.vipPrice?.vipLevel > max?.vipPrice?.vipLevel ? item : max
    }, defaultCardList.value[0])
    defaultCardIndex.value = defaultCardList.value.findIndex(item => {
      return item?.vipPrice?.vipLevel === defaultCardItem.value?.vipPrice?.vipLevel
    })
  }
}

const changeMemberCardFn = (index) => {  // 切换会员卡
  defaultCardItem.value = defaultCardList.value[index]
  defaultCardIndex.value = index
}
const hasBuy = computed(() => {  // 是否已购买会员卡
  if (!defaultCardItem.value?.vipPrice) return false
  return hasCardTypeList.value
    .map(item => item.cardType + item.partnerChnlId)
    .includes(defaultCardItem.value.vipPrice.cardType + defaultCardItem.value.partnerChnlId)
})
// 当前卡片样式配置------------------------------------------
const INTEREST_LABELS = ['开会员赠积分', '开卡专属礼包', '积分兑好物', '专属优惠券']
const buildInterests = (icons) =>
  INTEREST_LABELS.map((text, i) => ({ icon: icons[i], text }))

const cardConfigList = [  // 会员卡配置（与 IndexYuebei 逻辑一致，此处增加 Index 样式层）
  {
    type: 'YEAR_CARD',
    title: '高级VIP会员',
    textColor: '#D9E1F4',
    gradient: 'linear-gradient(45deg, #3D3F73 0%, #343551 50%, #17172F 100%)',
    tabBgColor: '#4a4b60',
    openBtnBg: 'linear-gradient( 0deg, #FFFFFF 20.67%, #878787 100%)',
    openBtnTextBg: '#664121',
    checkinBg: '#171B38',
    cardClass: 'memberCard',
    interestsClass: 'memberInterests',
    cardIcon: AnnualCardIcon5,
    titleColor: '#ffffff',
    pointTextColor: '#CECECE',
    interests: buildInterests([AnnualCardIcon1, AnnualCardIcon2, AnnualCardIcon3, AnnualCardIcon4]),
  },
  {
    type: 'QUARTER_CARD',
    title: 'VIP会员',
    textColor: '#844D15',
    gradient: 'linear-gradient(45deg, #B38765 0%, #7D5331 50%, #402105 100%)',
    tabBgColor: '#76563d',
    openBtnBg: 'linear-gradient( 0deg, #FFFFFF 20.67%, #FFE4B2 100%)',
    openBtnTextBg: '#B57D33',
    checkinBg: 'linear-gradient(90deg, #FFF2D8 20%, #FFE2AB 100%)',
    cardClass: 'memberCard2',
    interestsClass: 'memberInterests2',
    cardIcon: SeasonalCard5,
    titleColor: '#C99257',
    pointTextColor: '#9E7442',
    interests: buildInterests([SeasonalCard1, SeasonalCard2, SeasonalCard3, SeasonalCard4]),
  },
  {
    type: 'EXP_CARD',
    title: '普通会员',
    textColor: '#41527D',
    gradient: 'linear-gradient(45deg, #78859F 0%, #546178 50%, #304263 100%)',
    tabBgColor: '#4d5e7f',
    openBtnBg: 'linear-gradient( 0deg, #FFFFFF 20.67%, #E3E3E3 100%)',
    openBtnTextBg: '#869BAA',
    checkinBg: 'linear-gradient(90deg, #F9F7F4 20%, #B8D4EE 100%)',
    cardClass: 'memberCard3',
    interestsClass: 'memberInterests3',
    cardIcon: WeeklyPass5,
    titleColor: '#606060',
    pointTextColor: '#828282',
    interests: buildInterests([WeeklyPass1, WeeklyPass2, WeeklyPass3, WeeklyPass4]),
  },
]
const getCardConfig = (cardType = 'YEAR_CARD') => {
  return cardConfigList.find(config => config.type === cardType) || cardConfigList[0]
}

const currentCardConfig = computed(() => {
  const currentCard = defaultCardList.value[defaultCardIndex.value]
  if (currentCard?.vipPrice?.cardType) {
    const config = cardConfigList.find(config => config.type === currentCard.vipPrice.cardType)
    return config || cardConfigList[0]  // 找不到时返回默认配置
  }
  return cardConfigList[0]
})
const memberCardStyle = computed(() => {
  return {
    background: currentCardConfig.value.gradient
  }
})

/* 开卡礼 */
const CARD_OPEN_GIFT_List = computed(() => {  //开卡礼
  let result = []
  try {
    result = defaultCardItem.value.viewMap.CARD_OPEN_GIFT || []
  } catch (e) { }
  return result
})

watch(CARD_OPEN_GIFT_List, (val) => {
}, { deep: true, immediate: true })

// 开卡礼列表：
const cardOpeningGiftList = computed(() => {
  if (currentCardConfig.value.type === 'EXP_CARD') return []
  if (!CARD_OPEN_GIFT_List.value || CARD_OPEN_GIFT_List.value.length === 0) return []
  const query = {
    toPath: '/block/newCard',
    vipId: CARD_OPEN_GIFT_List.value[0].vipId,
    viewCode: CARD_OPEN_GIFT_List.value[0].viewCode,
    cardType: defaultCardItem.value?.vipPrice?.cardType
  }
  return CARD_OPEN_GIFT_List.value.map(item => {
    const vo = item?.regionSpuVO || {}
    return {
      pic: vo.image || AnnualCardIcon8,
      title: vo.spuTitle ?? '—',
      points: vo.exchangePoint ?? '0',
      originalPrice: vo.price ?? '—',
      query,
      ...item
    }
  })
})
const onCardOpeningGiftExchange = (row) => {
  appPointGoodsDetail(row.spuId, true)
}
// 开卡礼「查看更多」：用 cardOpeningGiftList 里子项的 query 跳转
const onViewMoreCardOpeningGift = () => {
  console.log(cardOpeningGiftList.value, 'cardOpeningGiftList.value');
  const list = cardOpeningGiftList.value
  if (!list?.length) return
  const { toPath, ...queryParams } = list[0].query
  router.push({ path: toPath, query: queryParams })
}

/* 优惠券 */
const couponListItem = (n = 4) =>
  Array.from({ length: n }, () => ({
    icon: iconTxImg,
    title: '腾讯视频',
    points: '10000',
    originalPrice: '￥180.6起',
  }))
const couponList = ref([
  {
    leftTitle: '7折影视娱乐',
    leftCount: '共12个',
    leftPic: tvIconImg,
    items: couponListItem(4),
  },
  {
    leftTitle: '7折影视娱乐',
    leftCount: '共12个',
    leftPic: tvIconImg,
    items: couponListItem(4),
  },
])

/* 积分兑换 */   /* 购物送积分（仅此块用 home 的 classifyList + getEarnIntegralListFn 数据） */

const classifyList = ref([]);
const pointsExchangeList = ref([]);
const dailyRecommendList = ref([]);

const onExchangeIntegralItemClick = (item) => {
  appPointGoodsDetail(item.pointProductId);
};

const goToClassifyFn = () => {
  proxy.$sendMessageToApp("jumpPage", { jumpUrl: "/member" });
  router.push("/goods/classify");
};

const pointsRedemption = () => {
  proxy.$sendMessageToApp("jumpPage", { jumpUrl: "/points" });
  router.push("/points");
};

// 与 home 一致：先拉分类，再拉赚积分列表，仅用于填充「购物送积分」dailyRecommendList
const getCategoryListFn = async () => {
  const res = await categoryList({ parentId: "0", navStatus: "Y" });
  classifyList.value = res.data || [];
  getEarnIntegralListFn();
};

const getEarnIntegralListFn = async () => {
  const cid = classifyList.value[1]?.categoryId;
  if (!cid) return;
  try {
    const res = await homeCategoryGoodsListApi({
      groupName: "GOODS_IN",
      categoryId: cid,
      pageNum: 1,
      pageSize: 8,
    });

    const raw = Array.isArray(res?.data)
      ? res.data
      : (res?.data?.list || res?.data?.records || []);
    dailyRecommendList.value = raw.map((item) => ({
      title: item.spuTitle || "",
      points: item.rewardPoints ?? 0,
      vipPrice: item.vipPrice ?? "0",
      pic: item.thumbPics,
      ...item,
    }));
  } catch (e) {
    console.error("获取购物送积分列表失败:", e);
  }
};

const getPointsExchangeListFn = async () => {
  const res = await homePointsGoodsListApi({
    groupName: "GOODS_OUT",
    pageNum: 1,
    pageSize: 4,
  });
  if (res?.data?.length > 0) {
    pointsExchangeList.value = res.data.map((item) => ({
      pointProductId: item.pointProductId,
      icon: item.thumbPics,
      points: item.redeemPoints,
    }));
  }
  // 购物送积分：用 home 同源数据（classifyList + getEarnIntegralListFn）
  await getCategoryListFn();
}
const onDailyRecommendBuy = (item) => {
  if (item.pointProductId) {
    appPointGoodsDetail(item.pointProductId);
  } else {
    funcRouter(item);
  }
};

// 立即开通--------------------------------------------
const toMemberBuy = () => {
  localStorage.setItem('vipRedirectPath', '/member');
  router.push({
    path: '/member/buy',
    query: {
      cardType: defaultCardItem.value.vipPrice.cardType
    }
  })
}

const isYearCard = computed(() => {
  return currentCardConfig.value?.type === "YEAR_CARD"
})

const showEggDialog = ref(false);
const openEggDialog = () => {
  return;
  if(userStore?.info?.cardType !== 'YEAR_CARD'){
    Toast('请开通会员');
  } else {
    showEggDialog.value = true;
  }
}

const eggGoods = ref([]);
const getEggGoods = async () => {
  if(!userStore.info) return;
  const res = await queryEgg({vipId: vipId.value});
  if(Array.isArray(res.data) && res.data?.length > 0){
    eggGoods.value = res.data;
    showEggDialog.value = true;
  }
}


onMounted(() => {
  Promise.all([
    getCardListFn(),
    getPointsExchangeListFn()
  ])
    .then(() => {
      console.log('会员积分页执行完成');
    })
    .catch((error) => {
      console.error('执行函数时出错', error);
    });
})


// 监听 redirect 参数变化
watch(
  () => route.query.redirect,
  (newRedirect) => {
    console.log('redirect 参数变化:', newRedirect);
    if (newRedirect === 'buy') {
      router.replace({
        path: '/member/buy',
        query: {
          cardType: 'YEAR_CARD'
        }
      })
    }
  },
  { immediate: true } // 立即执行一次，处理初始加载的情况
)
</script>


<style scoped lang="scss">
.member-page {
  height: 100%;
  overflow: hidden;
  position: relative;

  .member-card {

    height: 100%;
    padding-top: 70px;
    transition: background 0.3s ease;
    display: flex;
    flex-direction: column;

    .member-card-content {
      flex: 1;
      display: flex;
      flex-direction: column;
      min-height: 0;

      .my-swipe {
        flex-shrink: 0;
        overflow: visible !important;

        .my-swipe-item {
          .card {
            border-radius: 12px;
            z-index: 1;

            .memberCard {
              background: url('@/assets/images/points/newMember/annualCardIcon6.png') no-repeat;
              background-size: 100% 100%;

              .diamondIcon {

                background: url('@/assets/images/points/newMember/annualCardIcon8.png') no-repeat;
                background-size: 100% 100%;
              }
            }

            .memberCard2 {
              background: url('@/assets/images/points/newMember/seasonalCard6.png') no-repeat;
              background-size: 100% 100%;

              .diamondIcon {

                background: url('@/assets/images/points/newMember/seasonalCard8.png') no-repeat;
                background-size: 100% 100%;
              }
            }

            .memberCard3 {
              background: url('@/assets/images/points/newMember/weeklyPass6.png') no-repeat;
              background-size: 100% 100%;

              .diamondIcon {
                background: url('@/assets/images/points/newMember/weeklyPass8.png') no-repeat;
                background-size: 100% 100%;
              }
            }

            .memberInterests {
              background: url('@/assets/images/points/newMember/annualCardIcon7.png') no-repeat;
              background-size: 100% 100%;
            }

            .memberInterests2 {
              background: url('@/assets/images/points/newMember/seasonalCard7.png') no-repeat;
              background-size: 100% 100%;
            }

            .memberInterests3 {
              background: url('@/assets/images/points/newMember/weeklyPass7.png') no-repeat;
              background-size: 100% 100%;
            }
          }

        }
      }

      /* vip专属 */
      .vipExclusive {

        overflow-x: hidden;
        overflow-y: auto;
        -webkit-overflow-scrolling: touch;


        // align-items: center;
        .cardOpeningGiftContent {
          overflow-x: auto;
          overflow-y: hidden;
          -webkit-overflow-scrolling: touch;

          .cardOpeningGiftItem {
            align-items: center;
            background: linear-gradient(153deg, #FFF8F1 0%, #FDEAD9 100%);

            /* 标题行保持省略号并文字居中 */
            >div:first-of-type {
              width: 100%;
              text-align: center;
            }

            .cardOpeningGiftItemExchange {

              background: linear-gradient(90deg, #FCAC79 0%, #FEECDE 100%);
            }
          }
        }

        /* 优惠卷 */
        /*   .coupon {

            .couponHeader {
              width: 100%;
              display: flex;
              justify-content: space-between;
              align-items: center;
            }

            .couponContent {
              margin-top: 10px;
              display: flex;
              justify-content: space-between;
              background: linear-gradient(270deg, #F5E9FF 0%, #F5E9FF 84.13%, #E3C2FF 100%);
              border-radius: 8px 8px 8px 8px;

              .couponContentLeft {
                width: 30%;
                display: flex;
                flex-direction: column;
                // align-items: center;
                // justify-content: center;
                padding-left: 12px;
                padding-top: 14px;

                .couponContentLeftTitle {
                  font-weight: bold;
                  font-size: 15px;
                  color: #463574;
                  line-height: 16px;
                }

                .couponContentLeftCount {
                  font-size: 10px;
                  color: #463574;
                  line-height: 16px;
                }
              }

              .couponContentRight {
                padding: 6px 12px;
                width: 70%;
                display: flex;
                flex-direction: column;
                align-items: flex-start;
                justify-content: center;

                .couponContentRightList {
                  height: 100%;
                  width: 100%;
                  min-width: 0;
                  background: #fff;
                  display: flex;
                  flex-wrap: nowrap;
                  gap: 8px;
                  border-radius: 6px;
                  overflow-x: auto;
                  overflow-y: hidden;
                  -webkit-overflow-scrolling: touch;
                  --visible-w: 100%;
                  padding-right: 10px 12px;

                  .couponContentRightListItem {
                    flex-shrink: 0;
                    width: calc((var(--visible-w) - 22px) / 2.5);
                    min-width: 0;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;

                    .couponContentRightListItemTitle {
                      font-size: 12px;
                      color: #333333;
                      line-height: 16px;
                      font-weight: bold;
                    }

                    .couponContentRightListItemPrice {
                      font-size: 10px;
                      color: #999999;
                      line-height: 16px;
                      text-decoration: line-through;
                    }

                    .couponContentRightListItemOriginalPrice {
                      font-size: 12px;
                      color: #F93A49;
                      line-height: 16px;
                    }
                  }
                }
              }
            }
          } */

        /* 积分兑换 */
        .pointsExchangeContentItemTitle {
          background: url('@/assets/images/points/newMember/exchangeBg.png') no-repeat;
          background-size: 100% 100%;
        }
        /* 购物送积分 */
        .shoppingPointsContent {
          border-bottom: 1px solid #f3f3f3;
        }

        .shoppingPointsContent-integral {
          background: url("@/assets/images/points/newMember/giveIcon.png")  no-repeat;
          background-size: 100% 100%;
        }

        .shoppingPointsContent-button {
          background: linear-gradient(270deg, #ff8112 0%, #ff3d12 100%);
        }
      }




    }

  }

  .open-btn {
    width: 100%;
    position: fixed;
    bottom: 0;
    left: 0;
    z-index: 1;
    border-top-left-radius: 16px;
    border-top-right-radius: 16px;
    padding: 10px;
    box-sizing: border-box;

    .btn-text {
      color: #fff;
      width: 100%;
      height: 46px;
      border-radius: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 16px;
    }
  }


  :deep(.van-overlay) {
    background: rgba(0, 0, 0, 0.6) !important;
  }

  :deep(.van-popup--bottom) {
    overflow: visible !important;

    .task-list-popup {
      height: 100%;
      padding: 20px 15px 20px;
      box-sizing: border-box;
      background: linear-gradient(to bottom, #FEE3C2 0%, #FFF6EB 100%);
      display: flex;
      flex-direction: column;
      position: relative;
      border-top-left-radius: 20px;
      border-top-right-radius: 20px;

      .popup-close {
        position: absolute;
        top: -30px;
        right: 10px;
      }

      .popup-img {
        position: absolute;
        top: -100px;
        left: 50%;
        transform: translateX(-50%);
        width: 60%;
        height: auto;
        object-fit: contain;
      }

      .popup-title {
        text-align: left;
        font-size: 16px;
        color: #333;
      }

      .popup-content {
        background: #fff;
        border-radius: 8px;
        padding: 10px;
        flex: 1;
        overflow-y: auto;

        .task-item {
          border-bottom: 0.5px solid rgba(51, 51, 51, 0.1);

          &:last-child {
            border-bottom: none !important;
          }
        }
      }
    }
  }
}
</style>