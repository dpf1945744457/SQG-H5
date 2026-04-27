<template>
  <div class="limit-page" ref="pageRef">
    <div class="top_nav h-[197px]">
      <div class="absolute z-[99999999] top-[32px] right-[12px]">
        <img :src="kefuIcon" class="w-[18px] h-[18px]" @click="onCustomerService" />
      </div>
      <navigation-bar pageName="我的额度" :is-show-back="true" :onLeftClickFn="onBackClick" :iconColor="'#fff'"
        :isLine="false" :titleStyle="{ color: `rgba(251, 251, 251, ${titleOpacity})` }" :navBarStyle="{
          zIndex: 9,
        }">
      </navigation-bar>
    </div>
    <!-- 额度信息 -->
    <div :class="['limit_info', 'w-[347px]', showCountdown ? 'h-[321px]' : 'h-[307px]']"
      class="mx-auto -mt-[100px] p-[14px]">
      <div class="flex flex-row items-center">
        <p class="text-[#333333] text-[16px] mr-[4px] font-bold">闪趣购</p>
        <p class="text-[#666666] text-[11px]">精选优质额度推荐</p>
      </div>
      <div class="flex items-center leading-[22px] py-[6px]">
        <template v-for="(item, index) in advantageTipList" :key="index">
          <div class="flex items-center pr-[10px]">
            <img :src="item.icon" class="w-[14px] h-[14px]" />
            <span class="ml-[2px] font-normal text-[12px] text-[#FF5612] leading-[22px]">{{ item.text }}</span>
          </div>
        </template>
      </div>
      <div class="limit_info_content w-[327px] h-[273px] mx-auto flex flex-col items-center font-500">
        <div class="text-[12px] text-[#333333] leading-[22px] my-[14px]">
          {{ stateCardInfo[applyStatus].top }}
        </div>
        <div class="text-[40px] text-[#333333] font-bold leading-[40px] mb-[12px]">
          {{ cardCenterContent }}
        </div>
        <div class="text-[12px] text-[#999999] mb-[10px]">
          年化利率(单利)6.9%-24%
        </div>
        <div v-if="showCountdown" class="countdownTip w-[151px] h-[29px]">
          限时领取 倒计时{{ formattedCountdown }}
        </div>
        <div
          class="login_btn w-[300px] text-center h-[66px] text-[16px] text-[#FFFFFF] leading-[58px] bg-[length:100%_100%] bg-no-repeat"
          :class="{ 'login_btn--disabled': isMainButtonDisabled }" @click="goCashLoanNext">
          {{
            !userStore.info
              ? "去登录"
              : userStore.info.flow !== proxy.$global.USER_FLOW_FINISH
                ? "立即激活"
                : btnText[applyStatus]
          }}
        </div>
        <!-- 立即查看 -->
        <div class="w-full mx-[14px] h-[36px] box-border flex rounded-[8px] items-center justify-between  mt-[16px]"
          @click="lookOrder">
          <div class="flex  items-center ">
            <img src="@/assets/images/limitNew/trumpet.png" class="w-[15px] h-[16px] mr-[3px]" alt="" />
            <p class="text-[#FF5612] text-[12px]">
              您有已审核通过的订单！
            </p>
          </div>
          <img src="@/assets/images/limitNew/more.png" class="w-[9px] h-[8px]" alt="" />
        </div>
      </div>
    </div>

    <!-- 标签导航 -->
    <div class="product_information_tab flex h-[44px] mt-[12px]" ref="tabContainerRef">
      <div v-for="tab in availableTabList" :key="tab.index"
        class="product_information_tab_item flex-1 flex items-center justify-center relative"
        :class="{ active: activeTab === tab.index }" @click="onActive(tab.index, true)">
        <span class="tab-text text-[14px] font-medium text-[#333333] leading-[22px]">{{ tab.label }}</span>
      </div>
    </div>
    <!-- 产品导流信息 -->
    <BorrowMoneyProductNew ref="borrowMoneyProductNewRef" :list="displayProductList" :activeTab="activeTab"
      :agreement="agreement" :regionTypeBorrow="regionTypeBorrow" @product-click="handleProductClick" />

    <MemberPopup></MemberPopup>
    <ProductDialog ref="productDialogRef" :regionTypeBorrow="regionTypeBorrow" />
    <credit-loading ref="loadingRef" />
    <refuse-popup v-if="quotaData && quotaData.allowTime" ref="refusePopupRef" :allow-time="quotaData.allowTime" />
    <refuse-popup v-if="cashLoanData && cashLoanData.allowTime" ref="cashLoanRefusePopupRef"
      :allow-time="cashLoanData.allowTime" />

    <!-- 客服悬停图标 -->
    <!--     <CustomerServiceFloat :from="'limit'" /> -->

    <!-- 会员权益说明 -->
    <MemberRightExplain ref="MemberRightExplainRef" :hideBtn="false" :isQuota="true"></MemberRightExplain>

    <!-- 开卡礼弹框 -->
    <GiftPopup v-if="showGiftPopup" :showCloseBtn="true" :vipId="vipId" :giftListData="giftListData" />

    <EggDialog :show="showEggDialog" @claim="claimEgg" @closeEgg="closeEgg" />

    <!-- 协议 -->
    <AgreementPopup ref="agreementPopupRef" :_key="agreementKey" />

    <SupplementaryInformation @submitForm="handleSubmitForm" v-model="showSupplementaryInformation" />

    <ProductAgreementPopup v-model="showAgreementPopup" :protocol-list="protocolList" @confirm="handleAgreementConfirm"
      @cancel="handleAgreementCancel" />
  </div>
</template>


<script setup>
import { nextTick, watch, computed, ref, onMounted, onUnmounted } from "vue";
import {
  getMemberTwoInfo,
  getMemberList,
  submitMember,
  submitCard,
  submitEgg,
} from "@/api/member";
import { quotaInfo, loanInfo, queryUrl } from "@/api/prescribed";
import { getDefaultAddr } from "@/api/customer";
// 工具函数导入
import { sendMessageToApp } from "@/utils/appBridge";
import { pvuvInsideProduct } from "@/utils/pvuv";
import { submitJoinOrder } from "@/utils/join";
import { formatMoney } from "@/utils/common";
// 组件导入
import NavigationBar from "@/components/NavigationBar";
import BorrowMoneyProductNew from "@/components/BorrowMoneyProductNew";
import MemberPopup from "@/components/MemberPopup/indexNew.vue";
import CreditLoading from "@/components/CreditLoading";
import RefusePopup from "@/views/cashier/components/RefusePopup";
import ProductDialog from "@/components/ProductDialog";
import SupplementaryInformation from "./components/supplementaryInformation.vue";

/* import CustomerServiceFloat from "@/components/CustomerServiceFloat" */
import AgreementPopup from "@/components/agreementPopup/index.vue";
import MemberRightExplain from "./components/MemberRightExplainNew.vue";
import GiftPopup from "@/views/home/components/Gift_Popup.vue";
import EggDialog from "../member/components/EggDialog.vue";

import ProductAgreementPopup from "./components/ProductAgreementPopup.vue";

import { useUserStore, useProductStore } from "@/stores";
import { useRoute, useRouter } from "vue-router";
import { Toast } from "vant";
// 图标
import icon1 from "@/assets/images/limitNew/icon5.png";
import icon2 from "@/assets/images/limitNew/icon6.png";
import icon3 from "@/assets/images/limitNew/icon7.png";
import lookIcon from "@/assets/images/limitNew/lookIcon.png";
import kefuIcon from "@/assets/images/limitNew/kefuIcon1.png";

const { proxy } = getCurrentInstance();
const userStore = useUserStore();
const productStore = useProductStore();
const router = useRouter();
const route = useRoute();

const onBackClick = () => {
  proxy.$sendMessageToApp('jumpPage', { jumpUrl: '/' })
  router.push({ path: '/' })
}

// 12小时倒计时
const countdownTime = ref(43200); // 12小时（单位：秒）
let countdownInterval = null;



// 额度数据值 -------------------------------
const stateCardInfo = reactive({
  WAIT: {
    top: "最高可借款额度(元)",
    center: "20,000",
  },
  ACTIVATION: {
    top: "您可借(元)", //实名认证之后就直接显示   (目前是认证完是WAIT  现在认证完要ACTIVATION)  26.1.6 不走微阳光  后续需要 改回
    center: "15,000",
  }
});
const cardCenterContent = computed(() => {
  const status = applyStatus.value;
  const cardInfo = stateCardInfo[status];

  if (!cardInfo) return "";
  //只操作初始和激活状态
  if (["WAIT", "ACTIVATION"].includes(status)) {
    const fallback = status === "WAIT" ? 20000 : 15000;
    const raw = cardInfo.center;
    const n =
      typeof raw === "string"
        ? parseFloat(raw.replace(/,/g, ""))
        : Number(raw);
    return formatMoney(n || fallback, 2);
  }
  return "";
});

/* 客服 */
const onCustomerService = () => {
  console.log('dsadas');

  router.push({
    path: "/iframe-view/chatlink",
    query: {
      groupid: "af3f3e28a70b8c31bc1265b96c57eed5",
      from: "limit", // 使用传入的来源页面标识
    },
  });
};

// 额度按钮文案----------------------------------  
//实名  未绑卡 未开会员   额度是20000   文案 立即激活   最上文案  可高可借额度（元）
//实名  已绑卡 未开会员   额度是8000   文案 资方审核中   最上文案  可借额度（元） 每次进来倒计时12小时，每次进来更新
//实名  已绑卡 开会员   额度是8000   文案 资方审核中  最上文案  可借额度（元） 每次进来倒计时12小时，每次进来更新

const applyStatus = ref("WAIT");
const btnText = ref({
  WAIT: "立即领取额度", // 默认值
  ACTIVATION: "立即领取", // 实名认证 || 开会员
});

// 优势提示列表----------------------------------
const advantageTipList = ref([
  { icon: icon1, text: "高通过率" },
  { icon: icon2, text: "及时到账" },
  { icon: icon3, text: "利率低" },
]);

// 协议处理----------------------------------
const agreement = ref(true);
const agreementPopupRef = ref(null);
const agreementKey = ref("");
const onAgreement = (keys) => {
  agreementKey.value = keys;
  agreementPopupRef.value.show = true;
};

// 点击立即查看----------------------------------------
const lookOrder = () => {
  if (!userStore.info) {
    proxy.appLogin();
    return;
  }

  router.push("/cash-loan-product-list");
};

// 标签配置数组--------------------------------------
const tabContainerRef = ref(null);
const activeTab = ref(0);
const tabList = [
  { index: 0, label: "通过率高" },
  { index: 1, label: "精选产品" },
  { index: 2, label: "特别推荐" },
  { index: 3, label: "优享产品" },
];
const hasTabData = (tabIndex) => {
  // 判断指定标签索引是否有数据
  const allProducts = productStore.outProductList || [];
  if (!allProducts || allProducts.length === 0) return false;

  // 限制最多24条数据
  const limitedList = allProducts.slice(0, 24);

  // 计算该标签的数据范围， 检查该范围内是否有数据
  const startIndex = tabIndex * 6;
  const endIndex = startIndex + 6;
  return limitedList.slice(startIndex, endIndex).length > 0;
};
const availableTabIndexes = computed(() => {
  // 获取所有有数据的标签索引数组
  const indexes = [];
  for (let i = 0; i < tabList.length; i++) {
    if (hasTabData(i)) {
      indexes.push(i);
    }
  }
  return indexes;
});
const availableTabList = computed(() => {
  // 获取有数据的标签列表
  return tabList.filter((tab) => hasTabData(tab.index));
});
const tabCount = computed(() => {
  // 计算实际显示的标签数量
  return availableTabIndexes.value.length;
});
const displayProductList = computed(() => {
  // 根据当前激活的标签，计算显示的产品列表（每个标签显示6条，最多24条）
  const allProducts = productStore.outProductList || [];
  if (!allProducts || allProducts.length === 0) return [];

  // 限制最多24条数据
  const limitedList = allProducts.slice(0, 24);

  // 根据当前标签索引计算显示范围
  const currentTab = Math.min(activeTab.value, tabCount.value - 1);
  const startIndex = currentTab * 6;
  const endIndex = startIndex + 6;

  return limitedList.slice(startIndex, endIndex);
});
// 自动切换定时器
let intervalId = null;
const startAutoSwitch = () => {
  // 启动自动切换
  // 清除已存在的定时器
  if (intervalId) clearInterval(intervalId);
  if (tabCount.value <= 1) return;

  // 设置新的定时器，循环切换标签
  intervalId = setInterval(() => {
    // 获取当前标签在有数据标签数组中的索引
    const currentIndexInAvailable = availableTabIndexes.value.indexOf(
      activeTab.value
    );

    // 如果当前标签不在有数据的标签中，切换到第一个有数据的标签
    if (currentIndexInAvailable === -1) {
      if (availableTabIndexes.value.length > 0) {
        activeTab.value = availableTabIndexes.value[0];
        onActive(activeTab.value, false);
      }
      return;
    }

    // 计算下一个标签在有数据标签数组中的索引（循环）
    const nextIndexInAvailable =
      (currentIndexInAvailable + 1) % availableTabIndexes.value.length;

    // 切换到下一个有数据的标签
    activeTab.value = availableTabIndexes.value[nextIndexInAvailable];
    onActive(activeTab.value, false);
  }, 3000);
};
const stopAutoSwitch = () => {
  // 停止自动切换
  if (intervalId) {
    clearInterval(intervalId);
    intervalId = null;
  }
};
const resetAutoSwitch = () => {
  // 重置定时器
  stopAutoSwitch();
  startAutoSwitch();
};
const onActive = (tabIndex, isManual) => {
  // 标签页激活处理
  // 确保 tabIndex 是有数据的标签
  if (!hasTabData(tabIndex)) {
    if (availableTabIndexes.value.length > 0) {
      activeTab.value = availableTabIndexes.value[0];
    }
  } else {
    activeTab.value = tabIndex;
  }
  // 如果是手动点击，重置自动切换定时器
  if (isManual) {
    resetAutoSwitch();
  }
};

// 导流产品点击----------------------------------
const handleProductClick = (item, onClose) => {
  // 1. 检查登录和认证状态
  if (handleUserAuthStatus()) return;

  // 2. 检查是否为会员，只有会员才允许继续（包括协议确认）
  if (!isUserMember()) {
    buyMember();
    return;
  }

  // 3. 检查是否有协议需要先确认（仅会员才显示协议）
  if (item.protocolName?.trim()) {
    pendingProduct.value = item;
    pendingCallback.value = onClose;
    showAgreementPopup.value = true;
    return;
  }

  // 4. 检查是否已同意协议
  if (!agreement.value) {
    Toast("请先阅读并同意相关协议");
    return;
  }

  localStorage.setItem("noReload", "/limit");

  // 5. 根据申请状态处理产品跳转
  handleProductJumpByStatus(item, onClose);
};
const handleUserAuthStatus = () => {
  // 检查并处理用户认证状态
  if (!userStore.info) {
    proxy.appLogin();
    return true; // 已处理，需要中断后续流程
  }

  const statusName = cashLoanStatusName.value;
  if (statusName === "去登录") {
    proxy.appLogin();
    return true;
  }

  if (statusName === "立即激活") {
    const flow = userStore.info.flow;
    if (flow === proxy.$global.USER_FLOW_FINISH) {
      return false;
    } else if (flow === proxy.$global.USER_FLOW_IDCARD) {
      router.push("/credit-facilities");
    } else if (flow === proxy.$global.USER_FLOW_INFO) {
      router.push("/cust-info-result-two");
    }
    return true;
  }

  // 如果没绑卡且是第三方进来的
  if (
    !userStore.info.bindCardFlag &&
    userStore.info.flow === proxy.$global.USER_FLOW_FINISH
  ) {
    router.push({
      path: "/my/bankcard/addTwo",
      query: {
        type: userStore.info.cardBindType,
      },
    });
    return true;
  }

  return false; // 无需处理，继续后续流程
};
const cashLoanStatusName = computed(() => {
  return !userStore.info
    ? "去登录"
    : userStore.info.flow !== proxy.$global.USER_FLOW_FINISH
      ? "立即激活"
      : "激活额度";
});
const isMainButtonDisabled = computed(() => {
  if (!userStore.info) return false;
  if (userStore.info.flow !== proxy.$global.USER_FLOW_FINISH) return false;
  return applyStatus.value === "ACTIVATION" && btnText.value.ACTIVATION === "资方审核中";
});

// 格式化倒计时时间为 HH:MM:SS 格式
const formattedCountdown = computed(() => {
  const hours = Math.floor(countdownTime.value / 3600);
  const minutes = Math.floor((countdownTime.value % 3600) / 60);
  const seconds = countdownTime.value % 60;

  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
});


const buyMember = () => {
  // 购买会员
  showMemberRightExplain();
};
const MEMBER_TYPES = {
  QUARTER: "QUARTER_CARD",
  YEAR: "YEAR_CARD",
};
const isUserMember = () => {
  // 判断用户是否为会员
  return (
    userStore.info?.cardType === MEMBER_TYPES.YEAR
  );
};
const handleProductJumpByStatus = (item, onClose) => {
  // 根据申请状态处理产品跳转
  const status = applyStatus.value;

  switch (status) {
    case "WAIT":
      // 这个状态基本不会跳了，因为没有产品在WAIT状态，信息配置完就直接到下个状态买会员
      Toast("额度正在审核中");
      break;

    case "ACTIVATION":
      // ACTIVATION状态：判断是否会员，否就直接购买会员，是则弹出产品信息
      checkMemberStatusAndProceedWithProduct(item, onClose);
      break;

    case "AUDIT":
    case "AUDITFAIL":
    case "AUDITPASS":
    case "PENDINGLOAN":
    case "FAILEDLOAN":
    case "AMOUNTDUE":
      // 审核中、审核失败、审核通过、待放款、放款失败、待还款 - 执行产品跳转
      executeProductJump(item, onClose);
      break;

    default:
      break;
  }
};
// 检查会员状态并执行相应操作（可复用函数，带产品参数）
const checkMemberStatusAndProceedWithProduct = async (
  item,
  onClose,
  options = {}
) => {
  const {
    onNotMember = buyMember, // 非会员时，默认为购买会员
    onIsMember = () => executeProductJump(item, onClose), // 是会员时，默认为执行产品跳转
  } = options;

  try {
    await userStore.GetInfo();
    const isMember = isUserMember();

    if (isMember) {
      // 是会员
      onIsMember();
    } else {
      // 不是会员
      onNotMember();
    }
  } catch (error) {
    console.error("检查会员状态失败:", error);
  }
};

// 显示会员权益说明----------------------------------------
const MemberRightExplainRef = ref(null);
const showMemberRightExplain = (showBtn) => {
  MemberRightExplainRef.value.show = true;
};

// 开卡礼地址弹窗
const showSubmitAddress = ref(false);
const listDataCard = ref();

const status = ref("");
const quotaData = ref(null);
const cashLoanData = ref(null);

//弹窗协议-------------------------
const showAgreementPopup = ref(false);
const showSupplementaryInformation = ref(false);
const pendingProduct = ref(null); // 待跳转的产品信息
const pendingCallback = ref(null); // 待执行的回调函数
const supplementaryProduct = ref(null);
const supplementaryCallback = ref(null);
const handleAgreementConfirm = () => {
  // 协议确认
  showAgreementPopup.value = false;
  // 执行待跳转的逻辑
  if (pendingProduct.value) {
    const product = pendingProduct.value;
    const callback = pendingCallback.value;
    // 清除待跳转信息
    pendingProduct.value = null;
    pendingCallback.value = null;
    // 执行跳转
    if (product.type === "ONLY_FORM") {
      supplementaryProduct.value = product;
      supplementaryCallback.value = callback;
      showSupplementaryInformation.value = true;
    } else {
      executeProductJump(product, callback);
    }
  }
};
const handleSubmitForm = (form) => {
  if (supplementaryProduct.value) {
    const product = supplementaryProduct.value;
    supplementaryProduct.value = null;
    const parenter = {
      ...form,
      id: product.id,
    };
    submitJoinOrder(parenter);
    sendMessageToApp("otherWebView", {
      url: product.link,
    });
  }
};
const parseProtocols = (protocolString) => {
  // 解析协议字符串
  if (!protocolString) return [];
  // 按分号分割各个协议
  const protocols = protocolString.split(";");
  return protocols.map((protocol) => {
    // 按等号分割协议名称和链接
    const [name, url] = protocol.split("=").map((str) => str.trim());
    return {
      name,
      url,
    };
  });
};
const protocolList = computed(() => {
  // 获取当前产品的协议列表
  if (pendingProduct.value && pendingProduct.value.protocolName) {
    return parseProtocols(pendingProduct.value.protocolName);
  }
  return [];
});
const handleAgreementCancel = () => {
  // 暂不同意
  showAgreementPopup.value = false;
  // 清除待跳转信息
  pendingProduct.value = null;
  pendingCallback.value = null;
};
const onProtocol = (url) => {
  if (!userStore.info) {
    proxy.appLogin();
    return;
  } else {
    sendMessageToApp("otherWebView", {
      url,
    });
  }
};
const executeProductJump = (item, onClose) => {
  // 执行产品跳转逻辑（已确保用户已登录）
  /* 判断 如果产品没有配置自己的协议 这里就要判断是否联登表单去触发  */
  if (item.type === "ONLY_FORM") {
    supplementaryProduct.value = item;
    showSupplementaryInformation.value = true;
    return;
  }
  if (item.type === "H5") {
    sendMessageToApp("otherWebView", {
      url: item.link,
    });
    pvuvInsideProduct(item.id, userStore.info.id);
    if (onClose) onClose();
  } else if (item.orderStatus === "WAIT") {
    proxy.$productRouter(item);
    setTimeout(() => {
      if (onClose) onClose();
      productStore.fetchProductList(
        { regionType: regionTypeBorrow.value },
        regionTypeBorrow.value == "OUT_PRODUCT"
      );
    }, 1000);
  } else {
    if (item.type === "FORM") {
      router.push({
        path: "/order-apply",
        params: { productId: item.id },
      });
    } else if (item.type === "JOIN") {
      router.push({
        path: "/product/detail",
        query: { productId: item.id },
      });
    } else if (item.type === "JOIN_ONLY") {
      submitJoinOrder({ id: item.id });
    } else if (item.type === "JOIN_WHOLE") {
      router.push({
        path: "/product/whole-detail",
        query: { productId: item.id },
      });
    } else if (item.type === "CASH_LOAN_SXG") {
      router.push({ path: "/cash-loan" });
    } else if (item.type === "CASH_LOAN_SELF") {
      router.push({
        path: "/cash-loan2",
        query: { productId: item.id },
      });
    }
    if (onClose) onClose();
  }
};
const getToH5 = (item, onClose) => {
  handleProductClick(item, onClose);
};
// 处理按钮点击逻辑（激活额度按钮）
const goCashLoanNext = (productId) => {
  if (isMainButtonDisabled.value) {
    return;
  }

  // 1. 检查登录和认证状态
  if (handleUserAuthStatus()) {
    return;
  }

  // 2. 检查是否已同意协议
  if (!agreement.value) {
    Toast("请先阅读并同意相关协议");
    return;
  }

  // 3. 根据申请状态处理相应操作
  handleButtonClickByStatus();
};
// 根据申请状态处理按钮点击操作
const handleButtonClickByStatus = () => {
  const status = applyStatus.value;

  switch (status) {
    case "WAIT":
      // 这个状态基本不会跳了，因为没有产品在WAIT状态，信息配置完就直接到下个状态买会员
      Toast("额度正在审核中");
      break;

    case "ACTIVATION":
      // ACTIVATION状态：判断是否会员，否就直接购买会员，是则弹出产品信息
      checkMemberStatusAndProceed();
      break;

    case "AUDIT":
    case "AUDITFAIL":
      // 审核中、审核失败 - 弹出产品导流信息
      showNextProduct();
      break;

    case "AUDITPASS":
    case "PENDINGLOAN":
    case "FAILEDLOAN":
    case "AMOUNTDUE":
      // 审核通过、待放款、放款失败、待还款 - 跳转到查询URL
      getQueryUrl();
      break;

    default:
      break;
  }
};
// ==================== API 请求函数 ====================
// 获取查询URL
const getQueryUrl = async () => {
  const res = await queryUrl({
    customerId: userStore.info.id,
    channelId: "",
  });
  sendMessageToApp("otherWebView", {
    url: res.data,
  });
};
// 检查会员状态并执行相应操作（可复用函数）
const checkMemberStatusAndProceed = async (options = {}) => {
  const {
    onNotMember = buyMember, // 非会员时，默认为购买会员
    onIsMember = showNextProduct, // 是会员时，默认为显示产品
  } = options;

  try {
    await userStore.GetInfo();
    const isMember = isUserMember();

    if (isMember) {
      // 是会员
      onIsMember();
    } else {
      // 不是会员
      onNotMember();
    }
  } catch (error) {
    console.error("检查会员状态失败:", error);
  }
};

// 控制倒计时显示的响应式变量
const showCountdown = ref(false);
// 根据第三方状态、绑卡状态和会员状态更新ACTIVATION状态
const updateActivationState = () => {

  // 检查是否已绑卡和是否为会员
  const hasBoundCard = userStore.info.bindCardFlag;
  const hasUserFowFinish = userStore.info.flow === proxy.$global.USER_FLOW_FINISH

  if (!hasBoundCard && hasUserFowFinish) {
    // 第三方用户，未绑卡
    stateCardInfo.ACTIVATION.top = "最高可借款额度(元)";
    stateCardInfo.ACTIVATION.center = "20,000";
    btnText.value.ACTIVATION = "立即激活";
    showCountdown.value = false; // 未绑卡，不显示倒计时
  } else if (hasUserFowFinish && hasBoundCard & !isUserMember()) {

    // 第三方用户，已绑卡（不是会员）
    stateCardInfo.ACTIVATION.top = "可借额度(元)";
    stateCardInfo.ACTIVATION.center = "8,000";
    btnText.value.ACTIVATION = "立即领取";
    showCountdown.value = true; // 已绑卡，显示倒计时
  } else if (hasUserFowFinish && hasBoundCard & isUserMember()) {

    // 第三方用户，已绑卡（无论是否开会员）
    stateCardInfo.ACTIVATION.top = "可借额度(元)";
    stateCardInfo.ACTIVATION.center = "8,000";
    btnText.value.ACTIVATION = "资方审核中";
    showCountdown.value = false; // 已绑卡，显示倒计时
  }
};
// ==================== 产品展示相关 ====================
// 弹出下一个产品信息
const currentProductIndex = ref(0);
const showNextProduct = () => {
  const allProducts = productStore.outProductList || [];
  if (allProducts.length === 0) {
    return;
  }

  // 确保索引在有效范围内
  let currentIndex = currentProductIndex.value;
  if (currentIndex < 0 || currentIndex >= allProducts.length) {
    currentIndex = 0;
    currentProductIndex.value = 0;
  }

  // 获取当前索引的产品
  const product = allProducts[currentIndex];
  if (!product) {
    currentProductIndex.value = 0;
    return;
  }

  getToH5(product);

  // 更新索引，循环到下一个产品
  currentProductIndex.value = (currentIndex + 1) % allProducts.length;
};


// 获取导流产品-------------------------------------
const borrowMoneyProductNewRef = ref(null);
const regionTypeBorrow = ref("");
const getPrimaryProduct = (data) => {
  regionTypeBorrow.value = data;
  productStore.fetchProductList({ regionType: regionTypeBorrow.value }, true);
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
    } else if (res.apiCode === "HP003") {
      pointProductId = res.data.pointProductId;
      getDefaultAddress();
      showEggDialog.value = true;
    }
  } catch (error) {
    console.error("获取会员礼包列表时出错:", error);
  }
};

// 鸡蛋弹框
const showEggDialog = ref(false);
let pointProductId = null;

const addressInfo = ref(null);
const getDefaultAddress = async () => {
  try {
    const res = await getDefaultAddr();
    addressInfo.value = res.data;
  } catch (error) {
    console.log("error", error);
  }
};

const closeEgg = () => {
  showEggDialog.value = false;
  giftList(giftListData.value);
};

proxy.$receiveMessageFromApp("getAddress", function (data) {
  if (data) {
    addressInfo.value = data;
  }
});
const orderId = ref("");
const claimEgg = () => {
  if (!addressInfo.value?.id) {
    proxy.$sendMessageToApp("getAddress");
  } else {
    submitEgg({
      addressId: addressInfo.value.id,
      pointProductId: pointProductId,
    }).then((res) => {
      if (res.data) {
        orderId.value = res.data.orderId;
        proxy.$sendMessageToApp("alipayClient", {
          orderStr: res.data.orderId,
          type: "points",
        });
      }
    });
  }
};

const payResult = (data) => {
  const result = typeof data === "string" ? JSON.parse(data) : data;
  router.replace({
    path: "/pay-result",
    query: {
      orderId: orderId.value,
      state: result.payResult,
      orderSource: proxy.$global.CASHIER_VIP_BUY,
    },
  });
};

// 获取额度状态----------------------------------------
const getQuotaInfo = async () => {
  if (!userStore.info) return;
  const res = await quotaInfo({
    customerId: userStore.info.id,
    channelId: "",
  });
  // console.log('获取额度状态=>', JSON.stringify(res, null, 2));

  if (!res.data || JSON.stringify(res.data) === "{}") {
    getLoanInfo();
  } else {
    const stateMap = {
      0: "AUDIT",
      1: "AUDITPASS",
      2: "AUDITFAIL",
      3: "PENDINGLOAN",
      4: "FAILEDLOAN",
      5: "AMOUNTDUE",
    };
    const status = stateMap[res.data.state];
    if (status) {
      applyStatus.value = status;
      if (status === "AUDITPASS") {
        stateCardInfo.AUDITPASS.center = formatMoney(res.data.creditMoney);
      }
    }
  }
};
const getLoanInfo = async () => {
  // 获取贷款信息
  const { data } = await loanInfo();
  applyStatus.value = data?.applyStatus || "";
};

// 页面滚动事件---------------------------------
const pageRef = ref(null);
const titleOpacity = ref(1);
const handleScroll = () => {
  if (!pageRef.value) return;

  const scrollTop =
    pageRef.value.scrollTop ||
    window.pageYOffset ||
    document.documentElement.scrollTop;

  // 根据滚动位置计算透明度
  // 滚动超过50px开始变透明，超过50px完全透明
  if (scrollTop <= 30) {
    titleOpacity.value = 1;
  } else if (scrollTop >= 50) {
    titleOpacity.value = 0;
  } else {
    // 在50-150px之间线性过渡
    titleOpacity.value = 1 - (scrollTop - 50) / 100;
  }
};

// 监听有数据的标签变化，确保 activeTab 在有效范围内
watch(
  availableTabIndexes,
  (newIndexes) => {
    // 当有数据的标签变化时，重置 activeTab 到第一个有数据的标签并重新启动自动切换
    if (newIndexes.length > 0) {
      // 如果当前 activeTab 不在新的有数据标签列表中，切换到第一个
      if (!newIndexes.includes(activeTab.value)) {
        activeTab.value = newIndexes[0];
      }
      resetAutoSwitch();
    } else {
      stopAutoSwitch();
    }
  },
  { immediate: true }
);

// 监听用户信息、区域类型和申请状态的变化，自动更新ACTIVATION状态
watch(
  [() => userStore.info, () => regionTypeBorrow.value, () => applyStatus.value],
  () => {
    if (!userStore.info) return;
    getMemberDetailFn();
    getQuotaInfo();
    updateActivationState();
  },
  { deep: true, immediate: true }
);

// 初始化------------------------------------
onMounted(async () => {
  getPrimaryProduct("OUT_PRODUCT");
  proxy.$receiveMessageFromApp("payClient", payResult);
  nextTick(() => {
    if (availableTabIndexes.value.length > 0) {
      if (!availableTabIndexes.value.includes(activeTab.value)) {
        activeTab.value = availableTabIndexes.value[0];
      }
    }
    startAutoSwitch();

    if (pageRef.value) {
      pageRef.value.addEventListener("scroll", handleScroll, { passive: true });
    }
  });

  // 启动倒计时定时器
  countdownInterval = setInterval(() => {
    if (countdownTime.value > 0) {
      countdownTime.value--;
    }
  }, 1000);

  if (!userStore.info) return;
  getMemberDetailFn();
  getQuotaInfo();
  updateActivationState();
});
onUnmounted(() => {
  stopAutoSwitch();

  // Clear countdown interval
  if (countdownInterval) {
    clearInterval(countdownInterval);
    countdownInterval = null;
  }

  if (pageRef.value) {
    pageRef.value.removeEventListener("scroll", handleScroll);
  }
});
</script>


<style lang="scss" scoped>
.login_btn {
  background: url("@/assets/images/limitNew/btn-bg.png") no-repeat;
  background-size: 100% 100%;
}

.login_btn--disabled {
  opacity: 0.8;
  pointer-events: none;
}

.countdownTip {
  background: url("@/assets/images/limitNew/countdown-bg.png") no-repeat;
  background-size: 100% 100%;
  font-size: 12px;
  color: #ffffff;
  line-height: 22px;
  margin-bottom: -14px;
  padding: 0 8px;
  text-align: center;
  margin-right: -92px;
  z-index: 99;
}

.limit-page {
  width: 100%;
  height: 100%;
  background: linear-gradient(to bottom, #ff5814 15%, #ffddcc 25%, #f8f8f8 35%);
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;

  .top_nav {
    //background: url("@/assets/images/limitNew/backgroundImage.png") no-repeat;
    background-size: 100% 100%;
    position: relative;
  }

  .premium {
    background: url("@/assets/images/limitNew/premium.png") no-repeat;
    background-size: 100% 100%;
  }

  .limit_info {
    background: url("@/assets/images/limitNew/limitBg.png") no-repeat;
    background-size: 100% 100%;
    position: relative;
    box-sizing: border-box;

    .limit_info_content {
      .step {
        border: 1px solid #ffc9b4;

        .step_number {
          background: url("@/assets/images/limitNew/step1.png") no-repeat;
          background-size: 100% 100%;
        }

        .step_number2 {
          background: url("@/assets/images/limitNew/step2.png") no-repeat;
          background-size: 100% 100%;
        }

        .step_number3 {
          background: url("@/assets/images/limitNew/step3.png") no-repeat;
          background-size: 100% 100%;
        }

        .step_line {
          background: url("@/assets/images/limitNew/arrow.png") no-repeat;
          background-size: 100% 100%;
        }
      }
    }
  }

  .product_information_tab {
    // background: #f5f5f5;
    // background: url("@/assets/images/limitNew/tab_bg.png") no-repeat;
    background: #fff;

    .product_information_tab_item {

      // 选中状态
      &.active {
        height: 44px;
        background-size: 100% 100%;
        flex: 1;

        .tab-text {
          color: #333333;
        }

        // 红色-橙色渐变下划线
        &::after {
          content: "";
          position: absolute;
          bottom: 8px;
          left: 50%;
          transform: translateX(-50%);
          width: 40px;
          height: 0px;
          // border-image: linear-gradient(270deg, rgba(251, 78, 80, 1), rgba(255, 161, 15, 0)) 4 4;
          background: url("@/assets/images/limitNew/tabSelected.png") no-repeat;
          background-size: 100% 100%;
          width: 31px;
          height: 4px;
        }

        // 1个标签页：使用 select_tab_1_1.png
        &:only-child,
        &:first-child:last-child {
          background: url("@/assets/images/limitNew/select_tab_1_1.png") no-repeat;
          background-size: 100% 100%;
        }

        // 2个标签页：第一个用 select_tab_2_1.png，第二个用 select_tab_2_2.png
        &:first-child:not(:last-child):nth-last-child(2) {
          background: url("@/assets/images/limitNew/select_tab_2_1.png") no-repeat;
          background-size: 100% 100%;
        }

        &:last-child:not(:first-child):nth-child(2) {
          background: url("@/assets/images/limitNew/select_tab_2_2.png") no-repeat;
          background-size: 100% 100%;
        }

        // 3个标签页：第一个用 select_tab_3_1.png，第二个和第三个用 select_tab_3_2.png
        &:first-child:nth-last-child(3) {
          background: url("@/assets/images/limitNew/select_tab_3_1.png") no-repeat;
          background-size: 100% 100%;
        }

        &:nth-child(2):nth-last-child(2) {
          background: url("@/assets/images/limitNew/select_tab_3_2.png") no-repeat;
          background-size: 100% 100%;
        }

        &:nth-child(3):nth-last-child(1) {
          background: url("@/assets/images/limitNew/select_tab_3_3.png") no-repeat;
          background-size: 100% 100%;
        }

        // 4个标签页：第一个用 select_tab_4_1.png，第二个和第三个用 select_tab_4_2.png，第四个用 select_tab_4_3.png
        &:first-child:nth-last-child(4) {
          background: url("@/assets/images/limitNew/select_tab_4_1.png") no-repeat;
          background-size: 100% 100%;
        }

        &:nth-child(2):nth-last-child(3),
        &:nth-child(3):nth-last-child(2) {
          background: url("@/assets/images/limitNew/select_tab_4_2.png") no-repeat;
          background-size: 100% 100%;
        }

        &:nth-child(4):nth-last-child(1) {
          background: url("@/assets/images/limitNew/select_tab_4_3.png") no-repeat;
          background-size: 100% 100%;
        }
      }

      // 未选中状态
      &:not(.active) {
        .tab-text {
          color: #666666;
        }
      }
    }
  }
}
</style>