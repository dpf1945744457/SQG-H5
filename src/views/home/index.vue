<template>
  <div class="home-page w-full h-full flex flex-col overflow-hidden">
    <div class="h-[210px] shrink-0">
      <div class=" w-full h-[210px] bg-[#e9edf8] z-2 fixed top-0 box-border pt-[45px]" :style="{ ...navBarStyle }">
        <div class="flex justify-evenly items-center">
          <div class=" w-[300px] h-[32px] bg-white rounded-[17px] flex items-center text-[#666666] text-[13px]"
            @click="routerSearch">
            <img class="w-[16px] mx-[15px]" src="@/assets/icons/search.png" />
            <span style="color: #999999">搜索商品关键词</span>
          </div>
          <img :src="searchLeft" alt="" class="w-3 h-3" @click="pointsCheckIn" />
          <img :src="searchRight" alt="" class="w-2.5 h-2.5" @click="goToClassifyFn" />
        </div>

        <div class="swiper_box overflow-hidden w-full box-border fixed top-0">
          <van-swipe class=" w-full" indicator-color="white" :autoplay="4000" @change="onSwipeChange">
            <van-swipe-item class=" relative overflow-hidden" v-for="(item, index) in homeTopBannerList"
              :key="`swipe_item_${index}`" @click="$adRouter(item, sortRule)">
              <img :src="item.pic" alt="" class=" h-auto block" v-if="item.pic" style="width: 100%" height="100%" />
            </van-swipe-item>
            <template #indicator="{ active, total }">
              <div class="custom_indicator">
                <span class="dot" :class="active + 1 == k ? 'dot_active' : ''" v-for="k in total"
                  :key="`dot_${k}`"></span>
              </div>
            </template>
          </van-swipe>
        </div>
      </div>
    </div>


    <!-- 内容 -->
    <div class="Homepage-content flex-1 min-h-0">
      <!-- 内容 -->
      <!-- 首页二级图标 -->
      <div class="twoCategory-box m-[10px] rounded-[8px]" v-if="funcGroupPages.length > 0">
        <van-swipe class="twoCategory" indicator-color="#0090FF" :loop="false">
          <van-swipe-item v-for="(page, pageIndex) in funcGroupPages" :key="pageIndex">
            <div class="action grid grid-cols-5 gap-2 w-full pb-[10px]">
              <div class="action-item text-center text-[#333333] text-[12px]" v-for="(item, index) in page" :key="index"
                @click="funcRouter(item)">
                <img :src="item.icon" class="w-[50px] h-[50px] object-contain" />
                <div class="text mt-[5px]">{{ item.name }}</div>
              </div>
            </div>
          </van-swipe-item>

          <template #indicator="{ active, total }">
            <div class="custom_indicator flex items-center justify-center">
              <span class="dot" :class="active + 1 == k ? 'dot_active' : ''" v-for="k in total" :key="`dot_${k}`">
              </span>
            </div>
          </template>
        </van-swipe>
      </div>

      <!-----------------------------------会员专属 ------------------------------>
      <div class="members-only mx-[10px] mt-[10px] p-[10px] relative">
        <div class=" absolute top-[6px] right-[14px] text-[16px] text-white leading-[22px]" @click="goToPointsCenterFn"
          v-if="!userStore.info?.hasVip">
          立即开通
          <van-icon name="arrow" />
        </div>
        <div class=" absolute top-[-12px] right-[58px] text-[16px] text-white leading-[22px]"
          @click="goToPointsCenterFn" v-else>
          <img :src="crownIconImg" class="w-[50px] h-[50px] object-contain" />
        </div>
        <div class="flex">
          <div class="members-only-title w-[62px] h-[14px]"></div>
          <div class="members-only-more ml-[3px] leading-[14px] text-[10px] text-[#ffb66a]  text-center">
            享受更多<span>优惠</span>！开启更多<span>权益</span>！
          </div>
        </div>

        <!-- 会员福利 -->
        <div class="members-only-welfare-box flex mt-[17px] rounded-[10px] ">
          <div class=" w-[100%] bg-[#ffffff] py-[9px] px-[4px] mr-[9px] rounded-[10px] ">
            <div class="welfare-title w-[57px] h-[12px]"></div>
            <div class=" flex mt-[7px] ">
              <div v-for="(gift, gi) in welfareGiftList" :key="gi"
                class=" w-[25%] bg-[#fff9f1] py-[3px] px-[8px] text-center"
                @click="router.push({ path: gift.toPath, query: gift.query })">
                <div
                  class="gift-point w-[63px] h-[12px]  box-border pl-[10px] text-[10px] text-white  mb-[4px] pt-[2px]">
                  {{
                    gift.points }}
                </div>
                <img class="w-[57px] h-[57px]" :src="gift.img" alt="" />
              </div>
            </div>
          </div>
        </div>
        <!-- 会员图标 -->
        <div class=" flex mt-[10px] gap-[8px] justify-between">
          <div v-for="(func, fi) in membersOnlyFuncList" :key="fi"
            class=" flex-1 p-[8px] bg-white rounded-[6px] text-center" @click="onMembersOnlyFunc(func)">
            <img class="w-[24px] h-[24px] rounded-[6px]" :src="func.icon" alt="" />
            <div class=" text-[12px] text-[#663a38] leading-[18px] ">{{ func.title }}</div>
            <div class=" text-[12px] text-[#663a38] leading-[18px] ">{{ func.subTitle }}</div>
          </div>
        </div>
      </div>

      <!---------------------------------- 每日推荐 ------------------------------>
      <div class="daily-recommend mx-[10px] ">
        <div class=" flex justify-between items-center h-[44px]">
          <div class="text-[14px] text-[#333333] font-bold">每日推荐</div>
          <div class=" text-[12px] text-[#666666] font-bold" @click="scrollToPointProduct">
            更多 <van-icon name="arrow" />
          </div>
        </div>
        <div v-for="(item, index) in dailyRecommendList" :key="item.id || index"
          class="daily-recommend-content gap-[8px] flex items-center bg-white rounded-[12px] px-[10px] py-[12px] mb-[10px]"
          :class="{ 'mt-[10px]': index > 0 }">
          <img class=" w-[88px] h-[88px] rounded-[6px]" :src="item.pic" alt="" />
          <div class="flex-1">
            <div class=" text-[12px] text-[#333333] font-bold leading-[15px] ">
              {{ item.title }}
            </div>
            <div
              class="daily-recommend-integral w-[63px] h-[14px] pt-[3px]  pl-[19px]   text-[10px]  text-white box-border my-[7px] text-center">
              {{ item.points }}积分</div>
            <div class=" flex  justify-between">
              <div class="text-[12px] text-[#ff5612]  ">¥{{ item.price }} 券后价</div>
              <div
                class="daily-recommend-button rounded-full justify-center items-center text-[12px] text-white w-[72px] h-[25px] flex"
                @click="onDailyRecommendBuy(item)">
                立即抢购</div>
            </div>
          </div>
        </div>
      </div>

      <!---------------------------------- 赚积分 ---------------------------------->
      <div class="earn-integral mx-[10px] mt-[-10px]">
        <div class="flex justify-between items-center h-[44px]">
          <div class=" text-[14px] text-[#333333] font-bold">赚积分</div>
          <div class=" text-[12px] text-[#666666] font-bold" @click="goToClassifyFn">更多 <van-icon name="arrow" /></div>
        </div>

        <div class="earn-integral-content">
          <div class="earn-integral-grid">
            <div v-for="(item, index) in earnIntegralList" :key="index"
              class="earn-integral-item relative flex flex-col  mr-[10px] bg-white rounded-[6px]"
              @click="onEarnIntegralItemClick(item)">
              <div
                class="earn-integral-img absolute top-0 left-0 w-[56px] h-[14px] text-right text-[10px] text-white leading-[16px] pl-[4px] ">
                {{ item.points }}</div>
              <img class="w-[109px] h-[109px] rounded-[6px]" :src="item.img" alt="" />
              <div class=" max-w-[100px] px-[4px] py-[5px] box-border whitespace-nowrap ">
                <div
                  class=" text-[12px] text-[#333333] leading-[14px] whitespace-nowrap font-bold overflow-hidden text-ellipsis">
                  {{ item.title }}</div>
                <div class=" text-[10px] text-[#ff5612] leading-[14px] font-bold ">¥{{ item.vipPrice }} 券后价</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- -----------------------------积分兑换-------------------------------- -->

      <div class="earn-integral-exchange mx-[10px] " v-if="exchangeProductList.length > 0">
        <div class=" flex justify-between items-center h-[44px]">
          <div class="earn-integral-exchange-title text-[14px] text-[#333333] font-bold">积分兑换</div>
          <div class="earn-integral-exchange-titles text-[12px] text-[#666666] font-bold" @click="pointsRedemption">
            更多 <van-icon name="arrow" />
          </div>
        </div>
        <div>
          <div class="earn-integral-exchange-grid">
            <div v-for="(item, index) in exchangeProductList" :key="index"
              class="earn-integral-exchange-item relative flex flex-col  mr-[10px] bg-white rounded-[6px]"
              @click="onExchangeIntegralItemClick(item)">
              <img class="w-[109px] h-[109px]  rounded-[6px]" :src="item.thumbPics" alt="" />
              <div class="earn-integral-exchange-info max-w-[100px] py-[5px] px-[4px] box-border whitespace-nowrap">
                <div
                  class=" text-[12px] text-[#333333] leading-[14px] whitespace-nowrap font-bold overflow-hidden text-ellipsis">
                  {{ item.spuTitle }}
                </div>
                <div class="earn-integral-exchange-desc text-[10px] text-[#ff5612] leading-[14px] font-bold ">¥ {{
                  item.redeemPrice + ' + ' + item.redeemPoints }} 积分
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="mt-[20px] px-[5px]" id="homePointProduct">
        <HeaderRecommend />
      </div>
    </div>

    <!-- 未登录 -->
    <LoginPopup v-if="!userStore.info"></LoginPopup>
    <!-- 未购买会员 -->
    <MemberPopup v-if="userStore.info && !userStore.info.hasVip"></MemberPopup>
    <!-- 填写地址 -->
    <AdressHome></AdressHome>

    <!-- 新弹窗ui  -->
    <LimitFloat v-if="currAppStore === 'OFFICIAL' && showLimitFloat" @memberClick="handleQuotaPopup" />
    <LimitUnique v-if="currAppStore === 'OFFICIAL' && !showGiftPopup && uniqueSrc" :imageSrc="uniqueSrc"
      @memberClick="handleQuotaPopup" />
    <!-- 开卡礼 showGiftPopup-->
    <GiftPopup v-if="showGiftPopup" :showCloseBtn="true" :vipId="vipId" :giftListData="giftListData" />
    <TurntableFloat v-if="currAppStore !== 'OFFICIAL'" />
  </div>
</template>


<script setup>
import {
  ref,
  reactive,
  toRefs,
  computed,
  watch,
  onMounted,
  onBeforeUnmount,
  nextTick,
  provide,
  getCurrentInstance,
} from "vue";
import { useRouter } from 'vue-router'
import { getAppVersion } from "@/utils/auth";
import { goodsRouter } from "@/utils/toRouter";
import {
  regionGoods,
  categoryList,
  GET_PRODUCT_LIST,
  getHomePageSpu,
} from "@/api/goods";
import { getFunGroup, version } from "@/api/home";
import { getAdList } from "@/api/base";
import { getMemberTwoInfo, getMemberList } from "@/api/member";
import { freeRedeemGoodsListApi } from "@/api/points/goods";
import { funcRouter } from "@/utils/toRouter";
import { useUserStore, useHomeStore } from "@/stores";
import { appPointGoodsDetail, appLogin } from "@/utils/appJS";

import HeaderRecommend from './components/HeaderRecommend'
import LoginPopup from "@/components/LoginPopup";
import MemberPopup from "@/components/MemberPopup/indexNew.vue";
import TurntableFloat from './components/turntable_Float.vue'
import AdressHome from "@/components/AdressHome";
import LimitFloat from "./components/Limit_Float.vue";
import LimitUnique from "./components/Limit_Unique.vue";
import GiftPopup from "./components/Gift_Popup.vue";

// 图标
import searchLeft from "@/assets/images/home/new_home/search_l1.png";
import searchRight from "@/assets/images/home/new_home/search_r1.png";

import limitBanner from "@/assets/images/home/new_home/topBanner.png";
import imgIconTx from "@/assets/images/home/new_home/iconTx.png";
import imgIcon11 from "@/assets/images/home/new_home/icon11.png";
import imgIcon22 from "@/assets/images/home/new_home/icon22.png";
import imgIcon33 from "@/assets/images/home/new_home/icon33.png";
import imgIcon44 from "@/assets/images/home/new_home/icon44.png";
import imgRecommend from "@/assets/images/home/new_home/topBanner1.png";
import crownIconImg from "@/assets/images/home/new_home/crownIcon.png";
import {
  homePointsGoodsListApi,
  homeCategoryGoodsListApi,
} from "@/api/points/goods";

const userStore = useUserStore();
const homeStore = useHomeStore();
const { proxy } = getCurrentInstance();
const router = useRouter();
const sortRule = ref("");
provide("sortRule", sortRule);

// 顶部背景图和轮播-------------------------------------
const data = reactive({
  navBarStyle: {
    // background: `url(${homeBg}) no-repeat`,
    background: `url(${imgRecommend}) no-repeat`,
    backgroundSize: "100%",
  },
  advertises: {},
  queryParams: {
    pageNum: "1",
    pageSize: "2",
  },
});
const { navBarStyle, advertises, queryParams } = toRefs(data);

// 积分会员页
const goToPointsCenterFn = () => {
  proxy.$sendMessageToApp("jumpPage", { jumpUrl: "/member" });
  router.push("/member");
};
// 点击搜索--------------------------------------------
const routerSearchFn = () => {
  router.push("/base-search");
};
// 前往分类-------------------------------------------------
const goToClassifyFn = () => {
  proxy.$sendMessageToApp("jumpPage", { jumpUrl: "/" });
  router.push("/goods/classify");
};

// 监听右侧小弹窗是否可见---------------------------
const showLimitFloat = ref(false);
const handleLimitFloatScroll = (event) => {
  const scrollTop = event.target.scrollTop;

  // 滚动超过 800px 时隐藏，否则显示
  showLimitFloat.value = scrollTop > 600;
};

// 跳转到额度-------------------------------------
const handleQuotaPopup = () => {
  if (!userStore.info) {
    appLogin();
    return;
  }
  proxy.appTabBarController("/limit");
};



//////////////////////////////////////会员专属 - 会员专区福利、券列表
const welfareGiftList = ref([
]);
const membersOnlyCouponList = ref([
  { name: '腾讯视频', price: '￥180.6起', icon: imgIconTx },
  { name: '爱奇艺', price: '￥180.6起', icon: imgIconTx },
  { name: '腾讯视频', price: '￥180.6起', icon: imgIconTx },
  { name: '优酷', price: '￥180.6起', icon: imgIconTx },
  { name: '哔哩哔哩', price: '￥180.6起', icon: imgIconTx },
  { name: '芒果TV', price: '￥180.6起', icon: imgIconTx },
]);
const membersOnlyFuncList = ref([
  { icon: imgIcon11, title: '积分赚好礼', subTitle: '购物赚积分' },
  { icon: imgIcon22, title: '开卡礼', subTitle: '享专属礼品' },
  { icon: imgIcon33, title: '会员价', subTitle: '精选价' },
  { icon: imgIcon44, title: '开通会员', subTitle: '赠送积分' },
]);
const onMembersOnlyFunc = (item) => { /* 底部入口点击 */ };

const showGiftPopup = ref(false);
const giftListData = ref([]);
const vipId = ref(0);
const getMemberDetailFn = async () => {
  // if (!userStore.info) return;

  try {
    const arr = ["QUARTER_CARD", "YEAR_CARD"];
    const res = await getMemberTwoInfo();
    let vipList = [];
    if (userStore.info?.hasVip && arr.includes(userStore.info?.cardType)) {
      vipList = res.data.vipHomeList.filter((item) => {
        return item.vipPrice.cardType == userStore.info?.cardType;
      });
    } else {
      vipList = res.data.vipHomeList.filter((item) => {
        return item.vipPrice.cardType == "YEAR_CARD";
      });
    }
    if (vipList.length > 0) {
      const item = vipList[0];
      giftListData.value = item;
      vipId.value = item?.vipPrice?.id;

      mapVipBenefitsToHome(item);

      if (userStore.info?.hasVip && arr.includes(userStore.info?.cardType)) {
        giftList(item);
      }
    }
    // }
  } catch (error) {
    console.error("获取会员信息时出错:", error);
  }
};
const giftList = async (item) => {
  try {
    const res = await getMemberList({ vipId: item?.vipPrice?.id });
    const status = res.data.status;
    if (status === "WAIT_RECEIVING") {
      showGiftPopup.value = true;
    }
  } catch (error) {
    console.error("获取会员礼包列表时出错:", error);
  }
};

// 映射开卡礼到首页会员福利展示
const mapVipBenefitsToHome = (item) => {
  /* 会员福利 */
  const CARD_OPEN_GIFT_List = computed(() => {
    let result = [];
    try {
      result = item.viewMap.CARD_OPEN_GIFT || [];
    } catch (e) { }
    return result;
  });

  try {
    const cardOpenGift = (item.viewMap && item.viewMap.CARD_OPEN_GIFT) || [];
    if (cardOpenGift.length > 0) {
      welfareGiftList.value = cardOpenGift.slice(0, 4).map((gift) => {
        const vo = gift?.regionSpuVO || {};
        const points = vo.exchangePoint ?? "0";
        return {
          toPath: "/block/newCard",
          vipId: CARD_OPEN_GIFT_List.value[0].vipId,
          viewCode: CARD_OPEN_GIFT_List.value[0].viewCode,
          cardType: userStore.info?.cardType || null,
          points: `${points}积分`,
          img: vo.image || limitBanner,
        };
      });
    }
  } catch (e) {
    console.error("映射开卡礼到首页会员福利失败:", e);
  }
};




//////////////////////////////////////// 每日推荐

const dailyRecommendList = ref([
]);
const getPointsExchangeListFn = async () => {
  const res = await homePointsGoodsListApi({
    groupName: "GOODS_OUT",
    pageNum: 1,
    pageSize: 3,
  })
  if (res.data.length > 0) {
    dailyRecommendList.value = res.data.map((item, index) => {
      return {
        pointProductId: item.pointProductId,
        spuId: item.spuId,
        title: item.spuTitle,
        points: item.redeemPoints,
        price: item.redeemPrice,
        pic: item.thumbPics,
      }
    })

  }
}

const onDailyRecommendBuy = (item) => {
  if (item.pointProductId) {
    appPointGoodsDetail(item.pointProductId);
  } else {
    goodsRouter(item);
  }
};

// 滚动到积分商品区（PointProduct）
const scrollToPointProduct = async () => {
  await nextTick();
  const el = document.querySelector("#homePointProduct");
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  }
};

////////////////////////////////////////赚积分
const classifyList = ref([]); // 商品分类
const getCategoryListFn = async () => {
  const res = await categoryList({
    parentId: "0",
    navStatus: "Y",
  });

  let _list = res.data || [];
  classifyList.value = _list;
  /* 赚积分 */
  getEarnIntegralListFn()
};
const earnIntegralList = ref([]);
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

    earnIntegralList.value = raw.map((item) => ({
      points: `${item.rewardPoints ?? 0}积分`,
      img: item.thumbPics,
      title: item.spuTitle || "",
      vipPrice: `¥${item.vipPrice ?? "0"} `,
      ...item,
    }));

  } catch (e) {
    console.error("获取赚积分列表失败:", e);
  }
};
const onEarnIntegralItemClick = (item) => {
  if (item.pointProductId) {
    appPointGoodsDetail(item.pointProductId);
  } else {
    funcRouter(item);
  }
};

////////////////////////////////////////积分兑换

const exchangeProductList = ref([]);
const getExchangeProductListFn = async () => {
  const res = await freeRedeemGoodsListApi({
    pageNum: 1,
    pageSize: 10,
  });
  if (res.rspCode === "0000") {
    const list = res.data || [];
    exchangeProductList.value = list;
  }
};

const onExchangeIntegralItemClick = (item) => {
  appPointGoodsDetail(item.pointProductId);
};
const pointsRedemption = () => {
  router.push({ path: "/points", query: { tab: "specialRights" } });
};
const pointsCheckIn = () => {
  router.push({ path: "/points", query: { tab: "integralMall" } });
};


// 接口请求----------------------------------------------------------------
// -------------------- version start-----------------------------------
const currAppStore = ref('VERIFY')  //版本
const getVersionFn = async () => {
  // 判断下载渠道  VERIFY  非渠道（审核）   OFFICIAL  渠道（正式）
  try {
    await userStore.GetInfo()
    if (userStore.info) {  // 获取最新的用户信息
      const res = await version()
      const appVersion = res.data   //判断用户是false正式商店,true渠道引流
      const isShowQuota = localStorage.getItem('lastIsShowQuota') === 'true'
      currAppStore.value = (appVersion && isShowQuota) ? 'OFFICIAL' : 'VERIFY'
      // currAppStore.value = 'VERIFY'
    } else {
      const appStore = getAppVersion()
      currAppStore.value = appStore || 'VERIFY'
    }
  } catch (error) {
    console.log('error', error);
  } finally {
    navBarStyle.value.background =
      currAppStore.value === "OFFICIAL"
        ? `url(${limitBanner}) no-repeat`
        : `url(${imgRecommend}) no-repeat`;
    console.log('用户身份', currAppStore.value);
  }
}


// -------------------- 广告 start-----------------------------------

const homeTopBannerList = ref([]); // 广告
const uniqueSrc = ref("");
const centerAdSrc = ref("");
const getAdListFn = async () => {
  const res = await getAdList({
    regionType: [
      proxy.$global.AD_POSITION_HOME_POPUP,
      proxy.$global.AD_POSITION_HOME_MIDDLE,
      proxy.$global.AD_POSITION_HOME_BANNAR,
      proxy.$global.AD_POSITION_HOME_ML_BANNAR,
      proxy.$global.AD_POSITION_HOME_MRT_BANNAR,
      proxy.$global.AD_POSITION_HOME_MRB_BANNAR,
      proxy.$global.AD_POSITION_HOME_TOP,
      proxy.$global.AD_POSITION_HOME_POPUP_QUOTA,
      proxy.$global.AD_POSITION_HOME_ARR,
    ],
  });
  let _obj = res.data || {};
  advertises.value = _obj;

  // 轮播图
  const homeTopArr = _obj[proxy.$global.AD_POSITION_HOME_TOP] || []
  homeTopBannerList.value = homeTopArr
  if (homeTopBannerList.value.length) {
    navBarStyle.value.background = `url(${homeTopBannerList.value[0].pic}) no-repeat`
  }

  // 额度弹窗
  const uniqueArr = _obj[proxy.$global.AD_POSITION_HOME_POPUP_QUOTA] || [];
  if (uniqueArr.length > 0) {
    const item = uniqueArr[0];
    const now = Date.now();
    const startTime = item.startTime ? new Date(item.startTime).getTime() : 0;
    const endTime = item.endTime ? new Date(item.endTime).getTime() : Infinity;
    if (now >= startTime && now <= endTime) {
      uniqueSrc.value = item.pic || "";
    }
  }

  // 中间广告图
  const centerAdArr = _obj[proxy.$global.AD_POSITION_HOME_ARR] || [];
  if (centerAdArr.length > 0) {
    const item = centerAdArr[0];
    const now = Date.now();
    const startTime = item.startTime ? new Date(item.startTime).getTime() : 0;
    const endTime = item.endTime ? new Date(item.endTime).getTime() : Infinity;
    if (now >= startTime && now <= endTime) {
      centerAdSrc.value = item.pic || "";
    }
    // console.log(111, JSON.stringify(item, null, 2));
  }
};

const onSwipeChange = index => {
  const currentBanner = homeTopBannerList.value[index]

  // 假设每个 banner 对象中有 bgImage 字段表示对应顶部导航的背景图
  if (currentBanner && currentBanner.pic) {
    data.navBarStyle.background = `url(${currentBanner.pic}) no-repeat`
  } else {
    // 默认背景图
    data.navBarStyle.background = `url(${homeBg}) no-repeat`
  }

  // 强制更新响应式对象
  data.navBarStyle = { ...data.navBarStyle }
}

// -------------------- 功能组 start-----------------------------------
const funcGroup = ref([]);
const getFunGroupFn1 = async () => {
  const res = await getFunGroup({
    funcRegion: proxy.$global.ICON_FUN_APP_HOME,
  });
  funcGroup.value = res.data;
};
const funcGroupPages = computed(() => {
  const pageSize = 5;
  const pages = [];
  for (let i = 0; i < funcGroup.value.length; i += pageSize) {
    pages.push(funcGroup.value.slice(i, i + pageSize));
  }
  return pages;
});

// 初始化----------------------------------
// const requestEd = ref(false)
const init = async () => {
  await getMemberDetailFn(); // 用户是否开卡礼
  await getVersionFn(); // 版本

  await Promise.all([
    // 广告
    getAdListFn(),
    // 获取商品分类
    getCategoryListFn(),
    //  // 功能组
    getFunGroupFn1(),
    // 积分兑换产品
    getExchangeProductListFn(),
    /* 每日推荐 */
    getPointsExchangeListFn(),

  ]);
};
onMounted(async () => {
  await init();
  // 监听额度广告的可见性-----------------
  if (currAppStore.value === 'OFFICIAL') {
    nextTick(() => {
      const content = document.querySelector('.Homepage-content')
      if (content) {
        content.addEventListener('scroll', handleLimitFloatScroll)
      }
    })
  }

});



onBeforeUnmount(() => {
  const content = document.querySelector(".Homepage-content");
  if (content) {
    content.removeEventListener("scroll", handleLimitFloatScroll);
  }
});
</script>


<style scoped lang="scss">
.home-page {
  height: 100%;

  .swiper_box {
    clip-path: inset(85px 20px 10px 20px round 10px);

    .van-swipe__track {
      width: 100% !important;
    }

    .custom_indicator {
      position: absolute;
      bottom: 10px;
      left: 50%;
      transform: translateX(-50%);
      display: flex;

      .dot {
        width: 4px;
        height: 4px;
        background: #ffffff;
        border-radius: 3px;
        opacity: 0.5;
        margin: 0 2px;
      }

      .dot_active {
        width: 14px;
        height: 4px;
        background: #ffffff;
        border-radius: 3px;
        opacity: 1;
      }
    }

    .img {
      width: 100%;
    }
  }


  .Homepage-content {
    background: #f8f8f8;
    border-radius: 20px 20px 0px 0px;
    height: 100%;
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;

    .twoCategory-box {
      .custom_indicator {
        .dot {
          width: 5px;
          height: 5px;
          background: #e7e7e7;
          border-radius: 50%;
          margin: 0 2px;

          &.dot_active {
            width: 20px;
            border-radius: 40px;
            background: #ff3d12;
          }
        }
      }
    }

    .members-only {
      background: url("@/assets/images/home/new_home/onlyVipBG.png");
      background-size: 100% 100%;

      .members-only-title {
        background: url("@/assets/images/home/new_home/onlyVip.png");
        background-size: 100% 100%;
      }

      .members-only-more {
        border-radius: 8px 8px 8px 0px;
        border: 1px solid #ffb66a;

        &>span {
          color: #ff8350;
        }
      }

      .members-only-welfare-box {
        .welfare-title {
          background: url("@/assets/images/home/new_home/couponBG.png");
          background-size: 100% 100%;
        }


        .gift-point {
          background: url("@/assets/images/home/new_home/exchange.png");
          background-size: 100% 100%;
        }

        .coupon-center {
          .coupon-title {
            background: url("@/assets/images/home/new_home/vipWelfare.png");
            background-size: 100% 100%;
          }

          .coupon-scroll-container {
            display: flex;
            overflow-x: auto;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none; // Firefox
            -ms-overflow-style: none; // IE and Edge

            &::-webkit-scrollbar {
              display: none; // Chrome, Safari, Opera
            }
          }

          .coupon-list {
            &:last-child {
              margin-right: 0; // 最后一个元素不需要右边距
            }
          }
        }
      }
    }

    .daily-recommend {
      .daily-recommend-integral {
        background: url("@/assets/images/home/new_home/giveIcon.png");
        background-size: 100% 100%;
      }

      .daily-recommend-button {
        background: linear-gradient(270deg, #ff8112 0%, #ff3d12 100%);
      }
    }

    .earn-integral {

      .earn-integral-content {
        .earn-integral-grid {
          display: flex;
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: none;
          -ms-overflow-style: none;
        }

        .earn-integral-grid::-webkit-scrollbar {
          display: none;
        }

        .earn-integral-item {
          flex: 0 0 calc(33% - 7px);
          max-width: calc(33% - 7px);

          .earn-integral-img {
            background: url("@/assets/images/home/new_home/giveIcon.png");
            background-size: 100% 100%;
          }
        }

        .earn-integral-item:last-child {
          margin-right: 0;
        }
      }
    }

    .earn-integral-exchange {

      .earn-integral-exchange-grid {
        display: flex;
        overflow-x: auto;
        -webkit-overflow-scrolling: touch;
        scrollbar-width: none;
        -ms-overflow-style: none;
      }

      .earn-integral-exchange-grid::-webkit-scrollbar {
        display: none;
      }

      .earn-integral-exchange-item {

        flex: 0 0 calc(33% - 7px);
        max-width: calc(33% - 7px);
      }

      .earn-integral-exchange-item:last-child {
        margin-right: 0;
      }
    }
  }

}
</style>