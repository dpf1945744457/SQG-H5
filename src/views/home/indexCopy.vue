<template>
  <div
    class="home-page w-full h-full flex flex-col"
    :style="{ ...navBarStyle }"
  >
    <!-- 搜索栏 -->
    <div class="nav-bar px-[5px] pt-[45px] flex items-center justify-evenly">
      <img
        :src="searchLeft"
        alt=""
        class="w-3 h-3"
        @click="goToPointsCenterFn"
      />
      <div
        class="search flex items-center w-[300px] h-[32px] bg-white rounded-[17px] text-[#666] text-[13px]"
        @click="routerSearchFn"
      >
        <img
          class="w-[16px] ml-[15px] mr-[5px]"
          src="@/assets/icons/search.png"
        />
        <span class="text-[#999999]">搜索词</span>
      </div>
      <img
        :src="searchRight"
        alt=""
        class="w-2.5 h-2.5"
        @click="goToClassifyFn"
      />
    </div>

    <!-- 分类 -->
    <van-tabs
      v-if="classifyList.length"
      v-model:active="activeCategory"
      color="#6E92FF"
      class="home-tabs flex-1 flex flex-col"
      line-width="0.5rem"
      title-active-color="#6E92FF"
      title-inactive-color="#333333"
      duration="0"
      @click-tab="handleTabClick"
    >
      <van-tab title="首页" :name="0">
        <template #title>
          <div class="tab-title-wrapper">
            <span class="tab-text">首页</span>
            <div class="tab-indicator">
              <img v-if="activeCategory === 0" :src="selectCate" alt="" />
            </div>
          </div>
        </template>

        <!-- 自然广告与采量广告 -->
        <div
          class="appstore-box"
          :style="{
            opacity: appstoreBoxOpacity,
            transition: 'opacity 0.3s ease',
          }"
        >
          <!-- VERIFY  非渠道（审核） -->
          <template v-if="currAppStore === 'VERIFY'">
            <div class="adList_box">
              <van-swipe
                class="my_adList"
                indicator-color="white"
                :autoplay="4000"
                @change="onSwipeChange"
              >
                <van-swipe-item
                  v-for="(item, index) in homeTopBannerList"
                  :key="`swipe_item_${index}`"
                  @click="$adRouter(item, sortRule)"
                >
                  <img :src="item.pic" :alt="item.name" class="img" />
                </van-swipe-item>
                <template #indicator="{ active, total }">
                  <div class="custom_indicator">
                    <span
                      class="dot"
                      :class="active + 1 == k ? 'dot_active' : ''"
                      v-for="k in total"
                      :key="`dot_${k}`"
                    ></span>
                  </div>
                </template>
              </van-swipe>
            </div>
          </template>
          <!-- OFFICIAL  渠道（正式） border-2 border-dashed border-[#d0d0d0]-->
          <template v-else>
            <div
              class="limit-banner m-[10px] mt-[0px] p-[8px] rounded-[8px] bg-no-repeat bg-center bg-cover"
              :style="{ backgroundImage: `url(${limitTopBg})` }"
            >
              <div
                class="banner-top flex items-center"
                style="border-bottom: 1px solid #e7e8ea"
              >
                <img :src="limit2" class="w-2.5 h-2.5 object-contain" alt="" />
                <img
                  :src="limit3"
                  class="w-5 h-3 object-contain mx-0.5"
                  alt=""
                />
                <span class="text-[#B39393] opacity-40 text-[10px] mt-[5px]"
                  >先享后付 | 官方质检 | 售后无忧</span
                >
              </div>
              <div
                class="banner-bottom flex items-center justify-between mt-[10px]"
              >
                <div class="banner-bottom-left flex flex-col gap-0.5">
                  <div class="text-[10px] text-[#333333] opacity-60">
                    最高可得额度
                  </div>
                  <div
                    class="flex items-center text-[#8B605F] text-[24px] leading-[22px]"
                  >
                    <span class="font-bold">36,000.00</span>
                    <img
                      :src="limit5"
                      class="w-1.5 h-1.5 object-contain ml-0.5"
                      alt=""
                    />
                  </div>
                </div>
                <div
                  class="banner-bottom-right flex flex-col items-center justify-end relative"
                >
                  <img
                    class="absolute top-[-25px] left-0 w-[116px] h-[24.5px] object-contain"
                    :src="limit1"
                    alt=""
                  />
                  <img
                    class="w-[116px] h-[38px] object-contain"
                    :src="limit4"
                    alt=""
                    @click="handleQuotaPopup"
                  />
                </div>
              </div>
            </div>
          </template>
        </div>

        <!-- 内容 -->
        <!-- 首页二级图标 -->
        <div
          class="twoCategory-box m-[10px] rounded-[8px]"
          v-if="funcGroupPages.length > 0"
        >
          <van-swipe
            class="twoCategory"
            indicator-color="#0090FF"
            :loop="false"
          >
            <van-swipe-item
              v-for="(page, pageIndex) in funcGroupPages"
              :key="pageIndex"
            >
              <div class="action grid grid-cols-5 gap-2 w-full pb-[10px]">
                <div
                  class="action-item text-center text-[#333333] text-[12px]"
                  v-for="(item, index) in page"
                  :key="index"
                  @click="funcRouter(item)"
                >
                  <img
                    :src="item.icon"
                    class="w-[50px] h-[50px] object-contain"
                  />
                  <div class="text mt-[5px]">{{ item.name }}</div>
                </div>
              </div>
            </van-swipe-item>

            <template #indicator="{ active, total }">
              <div class="custom_indicator flex items-center justify-center">
                <span
                  class="dot"
                  :class="active + 1 == k ? 'dot_active' : ''"
                  v-for="k in total"
                  :key="`dot_${k}`"
                >
                </span>
              </div>
            </template>
          </van-swipe>
        </div>

        <!-- 中间广告 -->
        <div
          class="center-ad mb-[10px] mx-[10px]"
          v-if="centerAdSrc"
          @click="handleCenterAdClick"
        >
          <img
            :src="centerAdSrc"
            class="w-full h-[130px] object-contain"
            alt=""
          />
        </div>

        <!-- 活动板块 -->
        <div class="activity-box flex px-[10px] gap-[6px]">
          <!-- 人气热销榜 -->
          <div
            class="activity-item member-goods rounded-[6px] pb-[10px] w-[50%]"
            @click="toClassify('NEW', 'regionType')"
          >
            <div class="title">
              <img
                :src="activity1"
                class="image member-title object-contain"
                alt=""
              />
              <span class="tag">超多大牌好物</span>
            </div>
            <div class="w-full flex items-center justify-between">
              <div
                class="goods-item flex flex-col items-center"
                v-for="item in newProductList"
                :key="item.spuId"
              >
                <img :src="item.image" class="image object-contain" />
                <div class="price flex items-center justify-center">
                  <span class="text-[#FF0301] text-[12px] mr-[12px]"
                    >¥{{ item.vipPrice }}</span
                  >
                </div>
              </div>
            </div>
          </div>
          <!-- 每日必选 -->
          <div
            class="activity-item member-benefits rounded-[6px] pb-[10px]"
            @click="toClassify('MENBER_BENNEFITS', 'regionType')"
          >
            <div class="title">
              <img :src="activity2" class="image object-contain" alt="" />
            </div>
            <div
              class="goods-item flex flex-col items-center"
              v-for="item in memberBenefitsGoodsList"
              :key="item.spuId"
            >
              <img :src="item.image" class="image object-contain" />
              <div class="price flex items-center justify-center mt-[2px]">
                <span class="text-[#FF0301] text-[12px] mr-[8px]"
                  >¥{{ item.vipPrice }}</span
                >
              </div>
            </div>
          </div>
          <!-- 爆款秒杀 -->
          <div
            class="activity-item new-product rounded-[6px] pb-[10px]"
            @click="toClassify('MENBER_ONLY', 'regionType')"
          >
            <div class="title">
              <img :src="activity3" class="image object-contain" alt="" />
            </div>
            <div
              class="goods-item flex flex-col items-center"
              v-for="item in memberGoodsList"
              :key="item.spuId"
            >
              <img :src="item.image" class="image object-contain" />
              <div class="price flex items-center justify-center mt-[2px]">
                <span class="text-[#FF0301] text-[12px] mr-[8px]"
                  >¥{{ item.vipPrice }}</span
                >
              </div>
            </div>
          </div>
        </div>

        <!-- 积分兑换 -->
        <div
          class="point-box rounded-[8px] px-[10px] mt-[10px] mx-[10px]"
          v-if="exchangeProductList.length > 0"
        >
          <div
            class="flex items-center justify-between border-b border-[#f0f0f0] mb-1"
          >
            <div class="title">
              <img :src="activity4" class="image object-contain" alt="" />
              <span class="tag">热销产品</span>
            </div>
            <div
              class="flex items-center text-[#999] text-[12px] cursor-pointer"
              @click="goToExchange"
            >
              <span>热销产品，积分购</span>
              <van-icon name="arrow" size="14" color="#999" />
            </div>
          </div>
          <!-- 横向滚动商品列表 -->
          <div class="exchange-list grid grid-cols-4 gap-1.5">
            <div
              v-for="item in exchangeProductList"
              :key="item.pointProductId"
              class="exchange-item flex-shrink-0 flex flex-col items-center cursor-pointer"
              @click="goToGoodsDetail(item.pointProductId)"
            >
              <div
                class="bg-white rounded-[6px] border border-[#e9e9e9] flex items-center justify-center mb-1"
              >
                <img
                  :src="item.thumbPics"
                  alt=""
                  class="w-[60px] h-[60px] object-contain"
                />
              </div>
              <div class="price flex items-center justify-center mt-[2px]">
                <span class="text-[#FF0301] text-[12px] mr-[8px]">{{
                  item.redeemPoints
                }}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="mt-[10px] px-[5px]">
          <point-product regionType="HOME_TOP"></point-product>
        </div>
      </van-tab>

      <!-- 其他一级分类 -->
      <van-tab
        class="category_item"
        v-for="item in classifyList"
        :key="item.categoryId"
        :name="item.categoryId"
        :title="item.categoryName"
        :ref="(el) => setTabRef(el, item.categoryId)"
      >
        <template #title>
          <div class="tab-title-wrapper">
            <span class="tab-text">{{ item.categoryName }}</span>
            <div class="tab-indicator">
              <img
                v-if="activeCategory === item.categoryId"
                :src="selectCate"
                alt=""
              />
            </div>
          </div>
        </template>

        <!-- 二级分类 -->
        <div
          v-if="
            categoryData[item.categoryId] &&
            getCategoryPages(item.categoryId).length > 0
          "
          class="twoCategory-box m-[10px] bg-[#fff] rounded-[8px]"
        >
          <van-swipe
            class="twoCategory"
            indicator-color="#0090FF"
            :loop="false"
          >
            <van-swipe-item
              v-for="(page, pageIndex) in getCategoryPages(item.categoryId)"
              :key="pageIndex"
            >
              <div class="action grid grid-cols-5 gap-2 w-full pb-[10px]">
                <div
                  class="action-item text-center text-[#333333] text-[12px]"
                  v-for="(category, index) in page"
                  :key="index"
                  @click="toClassify(category, 'category')"
                >
                  <img
                    :src="category.icon"
                    class="w-[50px] h-[50px] object-contain"
                  />
                  <div class="text mt-[5px]">{{ category.categoryName }}</div>
                </div>
              </div>
            </van-swipe-item>

            <template #indicator="{ active, total }">
              <div class="custom_indicator flex items-center justify-center">
                <span
                  class="dot"
                  :class="active + 1 == k ? 'dot_active' : ''"
                  v-for="k in total"
                  :key="`dot_${k}`"
                >
                </span>
              </div>
            </template>
          </van-swipe>
        </div>
        <div class="mt-[10px] px-[5px]">
          <point-product
            v-if="activeCategory === item.categoryId"
            :ref="(el) => setHomeProductRef(el, item.categoryId)"
            :categoryId="item.categoryId"
            :key="`home-product-${item.categoryId}`"
          ></point-product>
        </div>
      </van-tab>
    </van-tabs>

    <!-- 未登录 -->
    <LoginPopup v-if="!userStore.info"></LoginPopup>
    <!-- 未购买会员 -->
    <MemberPopup v-if="userStore.info && !userStore.info.hasVip"></MemberPopup>
    <!-- 填写地址 -->
    <AdressHome></AdressHome>

    <!-- 新弹窗ui  -->
    <LimitFloat
      v-if="currAppStore === 'OFFICIAL' && showLimitFloat"
      @memberClick="handleQuotaPopup"
    />
    <LimitUnique
      v-if="currAppStore === 'OFFICIAL' && !showGiftPopup && uniqueSrc"
      :imageSrc="uniqueSrc"
      @memberClick="handleQuotaPopup"
    />
    <!-- 开卡礼 showGiftPopup-->
    <GiftPopup
      v-if="showGiftPopup"
      :vipId="vipId"
      :giftListData="giftListData"
    />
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
import { getAppVersion, getAppStore } from "@/utils/auth";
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

import PointProduct from "@/components/PointProduct/index";
import LoginPopup from "@/components/LoginPopup";
import MemberPopup from "@/components/MemberPopup/indexNew.vue";
import AdressHome from "@/components/AdressHome";
import HomeDialog from "./components/homeDialog.vue";
import FloatIcon from "@/views/activity/components/floatComponents.vue";
import LimitFloat from "./components/Limit_Float.vue";
import LimitUnique from "./components/Limit_Unique.vue";
import GiftPopup from "./components/Gift_Popup.vue";
import AD_POSITION_HOME_ARR from "./components/AD_POSITION_HOME_ARR.vue";

// 图标
import searchLeft from "@/assets/images/home/new_home/search_l.png";
import searchRight from "@/assets/images/home/new_home/search_r.png";
import selectCate from "@/assets/images/home/new_home/selectCate.png";
import limit1 from "@/assets/images/home/new_home/limit1.png";
import limit2 from "@/assets/images/home/new_home/limit2.png";
import limit3 from "@/assets/images/home/new_home/limit3.png";
import limit4 from "@/assets/images/home/new_home/limit4.png";
import limit5 from "@/assets/images/home/new_home/limit5.png";
import activity1 from "@/assets/images/home/new_home/activity1.png";
import activity2 from "@/assets/images/home/new_home/activity2.png";
import activity3 from "@/assets/images/home/new_home/activity3.png";
import activity4 from "@/assets/images/home/new_home/activity4.png";
import limitBanner from "@/assets/images/home/new_home/limit-banner.png";
import limitTopBg from "@/assets/images/home/new_home/limit-top.png";

const userStore = useUserStore();
const homeStore = useHomeStore();
const { proxy } = getCurrentInstance();
const router = useRouter();
const route = useRoute();
const sortRule = ref("");
provide("sortRule", sortRule);

// 顶部背景图和轮播-------------------------------------
const data = reactive({
  navBarStyle: {
    // background: `url(${homeBg}) no-repeat`,
    background: `url(${limitBanner}) no-repeat`,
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
  proxy.$sendMessageToApp("jumpPage", { jumpUrl: "/goods/classify" });
  router.push("/goods/classify");
};

// 一级分类切换----------------------------------------------
const tabRefs = ref({});
const homeProductRefs = ref({});
const setTabRef = (el, categoryId) => {
  // 获取真实 DOM 元素
  if (el && el.$el) {
    tabRefs.value[categoryId] = el.$el;
  } else if (el) {
    tabRefs.value[categoryId] = el;
  }
};
const handleTabClick = ({ name }) => {
  const el = tabRefs.value[name];
  if (el) {
    scrollToCenter(el);
    getCategoryData(name);
  }
};
const scrollToCenter = (element) => {
  //切换后吸顶
  if (!element) return;

  const parent = element.parentElement;
  const offsetLeft =
    element.offsetLeft - (parent.clientWidth / 2 - element.clientWidth / 2);
  showLimitFloat.value = false;
  parent.scrollTo({
    left: offsetLeft,
    behavior: "smooth",
  });
};
const setHomeProductRef = (el, categoryId) => {
  //其他分类商品列表ref
  if (el) {
    if (!homeProductRefs.value[categoryId]) {
      homeProductRefs.value[categoryId] = el;
    }
  }
};
const categoryData = ref({});
const getCategoryData = (categoryId) => {
  //切换分类数据
  if (
    categoryData.value[categoryId] &&
    categoryData.value[categoryId].level_2_list &&
    categoryData.value[categoryId].level_2_list.length > 0
  ) {
    return;
  }
  if (!categoryData.value[categoryId]) {
    categoryData.value[categoryId] = {
      level_2_list: [],
      goods: [],
    };
  }
  categoryList({ parentId: categoryId, navStatus: "Y" }).then((res) => {
    categoryData.value[categoryId] = {
      level_2_list: res.data,
      goods: [],
    };
    // getCategoryGoods(categoryId)
  });
};
const getCategoryPages = (categoryId) => {
  if (
    !categoryData.value[categoryId] ||
    !categoryData.value[categoryId].level_2_list
  )
    return [];

  const pageSize = 5;
  const list = categoryData.value[categoryId].level_2_list;
  const pages = [];

  for (let i = 0; i < list.length; i += pageSize) {
    pages.push(list.slice(i, i + pageSize));
  }

  return pages;
};

// 首页轮播切换----------------------------------------
const onSwipeChange = (index) => {
  // const currentBanner = homeTopBannerList.value[index]
  // // 假设每个 banner 对象中有 bgImage 字段表示对应顶部导航的背景图
  // if (currentBanner && currentBanner.pic) {
  //   data.navBarStyle.background = `url(${currentBanner.pic}) no-repeat`
  // } else {  // 默认背景图
  //   data.navBarStyle.background = `url(${limitBanner}) no-repeat`
  // }
  // // 强制更新响应式对象
  // data.navBarStyle = { ...data.navBarStyle }
};

// 活动-----------------------------------------------
const toClassify = (categoryItem, type) => {
  if (categoryItem) {
    if (type == "regionType") {
      let titleMenu = {
        MENBER_ONLY: "爆款秒杀",
        MENBER_BENNEFITS: "每日必选",
        NEW: "人气热销榜",
        SEASONAL_DELICACIES: "应季好物",
      };
      router.push(
        `/activity/goodsListByRegionType?regionType=${categoryItem}&title=${titleMenu[categoryItem]}`
      );
    } else if (type == "more") {
      // 通知app切换底部tabbar
      testTab("/goods/classify", false, categoryItem.parentId);
    } else {
      router.push(
        `/goods-list/goodsByCategoryId?categoryId=${categoryItem.categoryId}&title=${categoryItem.categoryName}&type=${type}`
      );
      localStorage.setItem("activeCategory", activeCategory.value);
    }
  } else {
    router.push(`/goods/classify`);
  }
};

// 积分兑换-----------------------------------------------
const goToExchange = () => {
  // router.push('/points/mall')
  proxy.$sendMessageToApp("jumpPage", { jumpUrl: "/member" });
  router.push("/member");
};
const goToGoodsDetail = (id) => {
  appPointGoodsDetail(id);
};

// 监听右侧小弹窗是否可见---------------------------
const showLimitFloat = ref(false);
const handleLimitFloatScroll = (event) => {
  const scrollTop = event.target.scrollTop;

  // 滚动超过 800px 时隐藏，否则显示
  showLimitFloat.value = scrollTop > 600;
};

// 监听滚动事件------------------------------------------
const appstoreBoxOpacity = ref(1);
const handlePanelScroll = (event) => {
  const scrollTop = event.target.scrollTop;
  // 滚动 200px 时完全透明，可以根据需要调整这个值
  const fadeDistance = 200;
  const opacity = Math.max(0, 1 - scrollTop / fadeDistance);
  appstoreBoxOpacity.value = opacity;
};

// 跳转到额度-------------------------------------
const handleQuotaPopup = () => {
  if (!userStore.info) {
    appLogin();
    return;
  }
  proxy.appTabBarController("/limit");
};

// 接口请求----------------------------------------------------------------
// -------------------- version start-----------------------------------
const currAppStore = ref(""); //版本
const getVersionFn = async () => {
  // 判断下载渠道  VERIFY  非渠道（审核）   OFFICIAL  渠道（正式）
  const appStore = getAppVersion();
  currAppStore.value = appStore || "VERIFY";
  try {
    if (userStore.info) {
      // 获取最新的用户信息
      // console.log(666, JSON.stringify(userStore.info, null, 2));
      const res = await version();
      const appVersion = res.data; //判断用户是false正式商店,true渠道引流
      const isShowQuota = localStorage.getItem("lastIsShowQuota") === "true";
      currAppStore.value = appVersion && isShowQuota ? "OFFICIAL" : "VERIFY";
    }
  } catch (error) {
    console.log("error", error);
  } finally {
    console.log("用户身份", currAppStore.value);
  }
};
// -------------------- 用户是否开卡礼 start-----------------------------------
const showGiftPopup = ref(false);
const giftListData = ref([]);
const vipId = ref(0);
const getMemberDetailFn = async () => {
  if (!userStore.info) return;

  try {
    const arr = ["QUARTER_CARD", "YEAR_CARD"];
    if (userStore.info?.hasVip && arr.includes(userStore.info?.cardType)) {
      const res = await getMemberTwoInfo();
      const vipList = res.data.vipHomeList.filter((item) => {
        return item.vipPrice.cardType == userStore.info?.cardType;
      });

      if (vipList.length > 0) {
        const item = vipList[0];
        giftListData.value = item;
        vipId.value = item?.vipPrice?.id;
        giftList(vipList[0]);
      }
    }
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
// -------------------- 商品分类 start-----------------------------------
const classifyList = ref([]); // 商品分类
const categoryId = ref(null); // 当前选中的分类id
const activeCategory = ref(0);
const getCategoryListFn = async () => {
  const res = await categoryList({
    parentId: "0",
    navStatus: "Y",
  });

  let _list = res.data || [];
  classifyList.value = _list;
  // console.log(222, classifyList.value);
  // if(_list.length > 0) {
  //   const first = {
  //     "level": 1,
  //     "icon": "",
  //     "categoryName": "首页",
  //     "parentId": 0,
  //     "categoryId": 1
  //   }
  //   classifyList.value = [first, ..._list]
  //   classifyList.value = _list
  //   categoryId.value = _list[0] ? _list[0].categoryId : null
  //   if (_list[0]) {
  //     getCategoryData(_list[0].categoryId)
  //   }
  // }
};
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
  // console.log(666, JSON.stringify(_obj, null, 2));

  // 轮播图
  const homeTopArr = _obj[proxy.$global.AD_POSITION_HOME_TOP] || [];
  homeTopBannerList.value = homeTopArr;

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
    // console.log(333, JSON.stringify(item, null, 2));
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
const handleCenterAdClick = async () => {
  // 点击中间广告
  if (!userStore.info) {
    appLogin();
    return;
  }

  router.push("/block/newCard");
  // const targetCategoryId = 57
  // activeCategory.value = targetCategoryId
  // await nextTick()
  // getCategoryData(targetCategoryId)
};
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
  // console.log(111, pages);
  return pages;
});
// -------------------- 活动产品 start-----------------------------------
const memberGoodsList = ref([]); // 爆款秒杀产品
const memberBenefitsGoodsList = ref([]); // 每日必选产品
const newProductList = ref([]); // 人气热榜产品
const seasonalDelicaciesList = ref([]); // 应季好物产品
const getActivityGoodsFn = async () => {
  try {
    const res = await getHomePageSpu({
      religionType: [
        "MENBER_ONLY",
        "MENBER_BENNEFITS",
        "NEW",
        "SEASONAL_DELICACIES",
      ],
    });
    if (res.rspCode == "0000") {
      memberGoodsList.value = res.data.MENBER_ONLY.slice(0, 1) || [];
      memberBenefitsGoodsList.value =
        res.data.MENBER_BENNEFITS.slice(0, 1) || [];
      newProductList.value = res.data.NEW.slice(0, 2) || [];
      seasonalDelicaciesList.value = res.data.SEASONAL_DELICACIES || [];
    }
  } catch (error) {
    console.error(error);
  }
};
// -------------------- 积分兑换产品 start-----------------------------------
const exchangeProductList = ref([]);
const getExchangeProductListFn = async () => {
  const res = await freeRedeemGoodsListApi({
    pageNum: 1,
    pageSize: 10,
  });
  if (res.rspCode === "0000") {
    const list = res.data.filter((_, index) => index < 4) || [];
    exchangeProductList.value = list;
  }
};

// 初始化----------------------------------
// const requestEd = ref(false)
const init = async () => {
  await getMemberDetailFn(); // 用户是否开卡礼
  await getVersionFn(); // 版本

  await Promise.all([
    // 获取商品分类
    getCategoryListFn(),
    // 产品
    // getProductFn(),
    // 广告
    getAdListFn(),
    //  // 功能组
    getFunGroupFn1(),
    // 活动产品
    getActivityGoodsFn(),
    // 积分兑换产品
    getExchangeProductListFn(),
  ]);
};
onMounted(async () => {
  await init();

  // 切换分类-----------------------------
  const category = localStorage.getItem("activeCategory");
  if (category) {
    activeCategory.value = Number(category) || 0;
    localStorage.removeItem("activeCategory");
    getCategoryData(activeCategory.value);
  }

  // 监听额度广告的可见性-----------------
  if (currAppStore.value === "OFFICIAL") {
    nextTick(() => {
      const panels = document.querySelectorAll(".van-tab__panel");
      panels.forEach((panel) => {
        panel.addEventListener("scroll", handleLimitFloatScroll);
      });
    });
  }
});
onBeforeUnmount(() => {
  const panels = document.querySelectorAll(".van-tab__panel");
  panels.forEach((panel) => {
    panel.removeEventListener("scroll", handleLimitFloatScroll);
  });
});
</script>


<style scoped lang="scss">
.home-page {
  :deep(.van-tabs) {
    flex: 1; // 关键：让 tabs 占据剩余空间
    display: flex;
    flex-direction: column;
    overflow: hidden; // 新增：防止溢出

    .van-tabs__wrap {
      padding-bottom: 5px !important;
      .van-tabs__nav {
        background: none !important;
        padding-bottom: 0 !important;
        margin-bottom: 0 !important;
        margin-top: 10px;
        .van-tab {
          color: #fff !important;
          &:not(.van-tab--active) {
            opacity: 0.8;
          }

          // 自定义文案
          .tab-title-wrapper {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            min-height: 40px; // 确保有足够高度
            padding: 4px 0;

            .tab-text {
              display: block;
              line-height: 1.2;
              margin-bottom: 2px;
            }

            .tab-indicator {
              width: 20px;
              height: 6px;
              display: flex;
              align-items: center;
              justify-content: center;
              margin-top: 2px;
              flex-shrink: 0; // 防止被压缩

              img {
                width: 16px;
                height: 6px;
                display: block;
                object-fit: contain;
              }
            }
          }
        }

        .van-tabs__line {
          display: none !important;
        }
      }
    }

    .van-tabs__content {
      flex: 1;
      background: #f8f8f8;
      overflow: hidden;

      .van-tab__panel {
        height: 100%; // 占满父容器高度
        overflow-y: auto; // 允许垂直滚动
        -webkit-overflow-scrolling: touch;

        .appstore-box {
          background: linear-gradient(
            180deg,
            #f34a46 0%,
            #fa8a87 30%,
            #fcc5c4 40%,
            #f8f8f8 100%
          );
          .adList_box {
            overflow: hidden;
            box-sizing: border-box;
            margin: 0 10px;
            height: 130px;
            // height: 230px;

            .my_adList {
              width: 100%;
              height: 100%; // 改为 100% 继承父容器高度
              border-radius: 8px;
              overflow: hidden;

              .van-swipe__track {
                width: 100% !important;
                height: 100%;
                .van-swipe-item {
                  position: relative;
                  overflow: hidden;
                  height: 100%;
                  .img {
                    width: 100%;
                    height: 100%;
                    // object-fit: cover;
                    // object-fit: contain;
                    object-position: center;
                    display: block;
                    border-radius: 8px;
                    width: 100%;
                  }
                }
              }
              .custom_indicator {
                position: absolute;
                bottom: 5px;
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
            }
          }
        }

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
                background: #0090ff;
              }
            }
          }
        }

        .center-ad {
          // border: 1px dashed #E5E5E5;
        }

        .activity-box {
          .activity-item {
            padding: 0 5px;
            padding-bottom: 10px;
            box-sizing: border-box;
            display: flex;
            flex-direction: column;
            align-items: center;
            // border: 1px dashed #E5E5E5;
            &.member-goods {
              background: url("@/assets/images/home/new_home/activity_bg1.png");
              background-size: 100% 100%;
              align-items: flex-start;
            }
            &.member-benefits {
              background: url("@/assets/images/home/new_home/activity_bg2.png");
              background-size: 100% 100%;
            }
            &.new-product {
              background: url("@/assets/images/home/new_home/activity_bg3.png");
              background-size: 100% 100%;
            }

            .title {
              margin: 5px 0;
              display: flex;
              align-items: center;
              .image {
                width: 60px;
                height: 15px;
                &.member-title {
                  transform: scale(1.1);
                  margin: 0 5px;
                }
              }
              .tag {
                display: inline-block;
                background: #efae41;
                color: #fff;
                padding: 4px 8px;
                border-radius: 15px 13px 13px 0;
                font-size: 10px;
                margin-left: 5px;
              }
            }
            .goods-item {
              .image {
                width: 60px;
                height: 60px;
              }
              .price {
                background: url("@/assets/images/home/new_home/p-buy.png")
                  no-repeat center center;
                background-size: 100% 100%;
                width: 72px;
                height: 25px;
                line-height: 25px;
              }
            }
          }
        }

        .point-box {
          background: url("@/assets/images/home/new_home/activity_bg4.png");
          background-size: 100% 100%;
          padding: 0 5px;
          padding-bottom: 10px;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          // border: 1px dashed #E5E5E5;
          .title {
            margin: 8px 0;
            display: flex;
            align-items: center;
            .image {
              width: 60px;
              height: 15px;
              transform: scale(1.1);
              margin: 0 5px;
            }
            .tag {
              display: inline-block;
              background: #ef6740;
              color: #fff;
              padding: 4px 8px;
              border-radius: 15px 13px 13px 0;
              font-size: 10px;
              margin-left: 5px;
            }
          }
          .exchange-list {
            .exchange-item {
              .price {
                background: url("@/assets/images/home/new_home/p-exchange.png")
                  no-repeat center center;
                background-size: 100% 100%;
                width: 72px;
                height: 20px;
              }
            }
          }
        }
      }
    }
  }
}
</style>