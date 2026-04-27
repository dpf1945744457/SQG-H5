<template>
  <div class="member-page">
    <navigation-bar pageName="会员中心" :is-show-back="route.query.noTab ? true : false">
    </navigation-bar>
    <div :class="`member-page-context ${isBuy ? 'vip' : ''} ${isIphoneX ? 'iphonex-bottom' : ''}`">
      <!-- 会员购买 -->
      <member-tab v-if="memberInfo && !isBuy" v-model="curTab" :tabs="memberInfo.vipHomeList" />
      <!-- 非会员 -->
      <non-member-main
        v-if="memberInfo && !isBuy"
        :member-info="memberInfo"
        v-model="curTab"
        @showRules="showRules"
        @vipBuy="vipBuy"
        @onMemberFun="onMemberFun"
        @showRecive="showRecive"
      />
      <member-main
        v-if="memberInfo && isBuy"
        :member-info="memberInfo"
        v-model="curTab"
        @showRules="showRules"
        @onMemberFun="onMemberFun"
      />
      <block-title class="title-top" title="会员尊享特权" />
      <!-- 金融特权 -->
      <financial-privileges
        v-if="
          memberInfo.vipHomeList &&
          memberInfo.vipHomeList[curTab].viewMap.RIGHT &&
          memberInfo.vipHomeList[curTab].viewMap.RIGHT.length > 0
        "
        :list="memberInfo.vipHomeList[curTab].viewMap.RIGHT"
        @onMemberFun="onMemberFun"
      />
      <!-- 话费充值 -->
      <Recharge
        v-if="
          memberInfo.vipHomeList &&
          memberInfo.vipHomeList[curTab].viewMap.RECHARGE &&
          memberInfo.vipHomeList[curTab].viewMap.RECHARGE.length > 0
        "
        :list="memberInfo.vipHomeList[curTab].viewMap.RECHARGE"
        @onMemberFun="onMemberFun"
      />
      <!-- 广告 -->
      <!-- <div v-if="swiperDatas.length>0" class="swiper-wrap">
        <my-swiper :swiperDatas="swiperDatas"></my-swiper>
      </div> -->
      <div
        v-if="memberInfo.vipHomeList && memberInfo.vipHomeList[curTab].homeOutLink"
        class="swiper-wrap"
        @click="toWanHeng(memberInfo.vipHomeList[curTab].homeOutLink)"
      >
        <img class="wanheng-img" src="@/assets/images/member-wanheng.png" />
      </div>
      <!-- 吃喝玩乐 -->
      <party
        v-if="
          memberInfo.vipHomeList &&
          memberInfo.vipHomeList[curTab].viewMap.FUN &&
          memberInfo.vipHomeList[curTab].viewMap.FUN.length > 0
        "
        :list="memberInfo.vipHomeList[curTab].viewMap.FUN"
        :is-vip="memberInfo.hasVip"
        @onMemberFun="onMemberFun"
      />
    </div>
    <div class="empty" v-if="memberInfo && !isBuy"></div>
    <receive-popup
      v-if="memberInfo.vipHomeList && !isBuy"
      :member-info="memberInfo.vipHomeList[curTab]"
      ref="ReceivePopupRef"
      @vipBuy="vipBuy"
    />
    <!-- 底部购买 -->
    <buy-wrap
      v-if="memberInfo.vipHomeList && !isBuy"
      :vip-price="memberInfo.vipHomeList[curTab].vipPrice"
      @vipBuy="vipBuy"
    />
    <rules-popup
      ref="rulesPopupRef"
      v-if="
        memberInfo.vipHomeList &&
        memberInfo.vipHomeList[curTab].viewMap.VIP &&
        memberInfo.vipHomeList[curTab].viewMap.VIP.length > 0
      "
      :member-info="memberInfo"
      v-model="curTab"
      @vipBuy="vipBuy"
    />
  </div>
</template>

<script setup>
import { getMemberInfo, submitMemberOrder, getBuyUrl } from '@/api/member'
import NavigationBar from '@/components/NavigationBar'
import MemberTab from './components/MemberTab'
import BuyWrap from './components/BuyWrap'
import RulesPopup from './components/RulesPopup'
import MemberMain from './components/MemberMain'
import NonMemberMain from './components/NonMemberMain'
import BlockTitle from '@/components/BlockTitle'
import FinancialPrivileges from './components/FinancialPrivileges'
import ReceivePopup from './components/ReceivePopup'
import Recharge from './components/Recharge'
import Party from './components/Party'
import MySwiper from '@/components/MySwiper'
import { getAdList } from '@/api/base'
import { Toast } from 'vant'
import { useUserStore } from '@/stores'
const userStore = useUserStore()
const { proxy } = getCurrentInstance()
const isIphoneX = window.isIphoneX
const store = useStore()
const router = useRouter()
const route = useRoute()

const isBuy = ref(false)
const swiperDatas = ref([])
const rulesPopupRef = ref(null)
const ReceivePopupRef = ref(null)
const curTab = ref(0)
const data = reactive({
  memberInfo: {}
})
const { memberInfo } = toRefs(data)
const toLogin = () => {
  proxy.appLogin()
}
const onBackClick = () => {
  router.go(-1)
}
const showRules = () => {
  rulesPopupRef.value.show = true
}
const showRecive = () => {
  ReceivePopupRef.value.show = true
}
onMounted(() => {
  getAdList({ regionType: [proxy.$global.AD_POSITION_MEMBER] }).then(res => {
    if (res.data && JSON.stringify(res.data) !== '{}') {
      swiperDatas.value = res.data[proxy.$global.AD_POSITION_MEMBER]
    }
  })
  if (userStore.info) {
    var data = {}
    if (route.query.partnerId) {
      data.partnerId = route.query.partnerId
    }
    getMemberInfo(data).then(res => {
      // 数据赋值
      memberInfo.value = res.data
      isBuy.value = memberInfo.value.hasVip
      if (route.query.partnerId) {
        // 会员购买、
        isBuy.value = false // 强制成非会员状态
        // memberInfo.value.vipHomeList = memberInfo.value.vipHomeList.filter(item => (''+item.partnerId) === route.query.partnerId)
      }
    })
  } else {
    toLogin()
  }
})
// 会员购买
const vipBuy = () => {
  const curVip = memberInfo.value.vipHomeList[curTab.value]
  // 内部会员购买
  if (curVip.cashierType === 'IN') {
    submitMemberOrder({ virtualMsg: { productId: curVip.vipPrice.id } }).then(res => {
      router.push(
        '/cashier?orderId=' + res.data.orderId + '&orderSource=' + proxy.$global.CASHIER_VIP_BUY
      )
    })
  } else {
    getBuyUrl({ virtualMsg: { productId: curVip.vipPrice.id } }).then(res => {
      proxy.appOtherWebView(res.data)
    })
  }
}
// 权益点击
const onMemberFun = item => {
  proxy.$funcRouter(item)
  return
  if (memberInfo.value.hasVip) {
    proxy.$funcRouter(item)
  } else {
    showRules()
  }
}
const onOrder = () => {
  router.push('/member/equity-order')
}
const toWanHeng = url => {
  proxy.appOtherWebView(url)
}
</script>

<style lang="scss" scoped>
.member-page {
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  position: absolute;
  &-context {
    flex-grow: 1;
    overflow: hidden;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    background: url('@/assets/images/member/default-bg.png') no-repeat;
    background-size: 100% auto;
  }
  &-content.vip {
    background: url('@/assets/images/member/vip-bg.png') no-repeat;
  }
}
.empty {
  height: 180px;
}
.nav-right {
  font-size: 14px;
  font-weight: 500;
  color: #363636;
  position: absolute;
  width: 120px;
  left: -30px;
}
.swiper-wrap {
  margin: 15px 12px 0 12px !important;
  .wanheng-img {
    width: 100%;
    display: block;
  }
}
.title-top {
  margin-top: 16px;
}
</style>
