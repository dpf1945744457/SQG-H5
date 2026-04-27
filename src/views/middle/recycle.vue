<template>
  <div class="recycle_page">
    <navigation-bar
      pageName=""
      :onLeftClickFn="onBackClick"
      :nav-bar-style="navBarStyle"
    ></navigation-bar>

    <!-- 顶部信息 开始 -->
    <div class="top_banner">
      <h2 class="h2">第三方回收平台</h2>
      <h3 class="h3">仅推荐，请自主选择！</h3>
    </div>
    <!-- 顶部信息 end -->

    <!-- 列表 开始 -->
    <div class="list_box">
      <!-- 单行 开始 -->
      <div class="cell_box" v-for="(item, index) in list" :key="`cell_box_${index}`">
        <div class="cell_head">{{ item.name }}</div>
        <div class="cell_content">
          <div class="avatar">
            <img :src="item.icon" class="logo" alt="" v-if="item.icon" />
            <img src="@/assets/images/bees_logo.jpg" class="logo" alt="" v-else />
          </div>
          <div class="info">
            <span>{{ item.desc }}</span>
          </div>
          <div class="btn_box">
            <van-button class="btn" @click="goRecycle(item)">闲置回收</van-button>
          </div>
        </div>
      </div>
      <!-- 单行 end -->
    </div>
    <!-- 列表 end -->

    <!-- 风险提醒弹框 开始 -->
    <van-popup
      v-model:show="riskPopup"
      class="risk_van_popup"
      safe-area-inset-top
      safe-area-inset-bottom
      round
      :close-on-click-overlay="false"
    >
      <div class="risk_popup">
        <div class="popup_title">风险提示</div>
        <div class="popup_content">
          <p>回收服务由第三方提供服务，如有问题请前往第三方平台进行咨询。</p>
          <p>您即将前往第三方页面，请注意您的帐号和财产安全!</p>
        </div>
        <div class="btn_box">
          <van-button class="btn" round :disabled="btnTime > 0" @click="closeRiskPopup">{{
            btnText
          }}</van-button>
        </div>
      </div>
    </van-popup>
    <!-- 风险提醒弹框 end -->
  </div>
</template>
<script setup>
import NavigationBar from '@/components/NavigationBar/index'
import { useRouter, useRoute } from 'vue-router'
import { onMounted, ref } from 'vue'
import { Toast, Dialog } from 'vant'
import { urlStringify } from '@/utils/utils'

// 引入部分合作方logo图片
import beesLogo from '@/assets/images/bees_logo.jpg'
import kaLogo from '@/assets/images/70ka_logo.png'
import shoukaLogo from '@/assets/images/shouka_logo.png'
import kakaLogo from '@/assets/images/kaka_logo.jpeg'
import yyrecLogo from '@/assets/images/yyrec_logo.jpeg'
import yishouLogo from '@/assets/images/yishou_logo.png'

const { proxy } = getCurrentInstance()
const route = useRoute()
const router = useRouter()
// 导航样式
const navBarStyle = ref({
  backgroundColor: 'transparent',
  color: '#fff'
})

// 第三方合作方列表
const list = ref([
  {
    name: '蜜蜂汇云',
    desc: '蜜蜂汇云黄金转卖平台',
    icon: beesLogo,
    //url: "http://test.h5.feedov.com/#/mfcard/otherqgpage/otherqgpage?sku=SK000487&frompage=gold",
    url: 'https://h5.feedov.com/#/mfcard/otherqgpage/otherqgpage?sku=SK000487&frompage=gold',
    id: 'bees'
  },
  // {
  //   name: "70KA礼品网",
  //   desc: "高价回收 急速汇款",
  //   icon: kaLogo,
  //   url: "https://fz.70ka.com/jingdongeka.html",
  // },
  {
    name: '收卡云',
    desc: '极速销卡、安全可靠的卡回收平台',
    icon: shoukaLogo,
    url: 'https://www.shoukayun.com/merchant?merchant=42399'
  },
  // {
  //   name: "易收卡",
  //   desc: "一手交卡 一手交钱",
  //   icon: yishouLogo,
  //   url: "https://yishouka.cn/?uid=368",
  // },
  {
    name: '卡卡礼品网',
    desc: '高价回收、急速到账、安全保障、行业标杆',
    icon: kakaLogo,
    url: 'https://auth.kaka.com/apisell?uid=296099&id=2&ac=index&form=h5'
  },
  {
    name: '沃友回收',
    desc: '全国1小时上门回收手机',
    icon: yyrecLogo,
    url: 'https://m.yyrec.com/#/pages/index/index?channelNo=UhnE7uTj4mtM42'
  }
])

//风险提醒弹框
const riskPopup = ref(true)

// 倒计时按钮
const btnText = ref('我已知悉(5s)')
const btnTime = ref(5)
const tipsInterval = ref(null)

// 导航返回事件
const onBackClick = () => {
  let query = route.query || {}
  if (!query.faceValue && !query.orderId) {
    //router.go(-1);
    window.history.go(-1)
    return false
  }

  if (query.status == 'USED') {
    //router.go(-1);
    window.history.go(-1)
    return false
  }

  //router.go(-2);
  window.history.go(-2)
}

// 关闭弹框
const closeRiskPopup = () => {
  riskPopup.value = false
}

// 闲置回收
const goRecycle = row => {
  let query = route.query || {}
  //let _url = `http://test.h5.feedov.com/#/mfcard/otherqgpage/otherqgpage?sku=SK000487&frompage=gold`;
  let _url = row.url
  let _params = {}

  if (query.faceValue) {
    //_url = `${_url}&face_val=${query.faceValue}`;
    _params.face_val = query.faceValue
  }

  if (query.orderId) {
    //_url = `${_url}&third_order_id=${query.orderId}`;
    _params.third_order_id = query.orderId
  }

  _url = urlStringify(_params, row.url)

  // 如果从礼品卡回收页面过来，则跳转到第三方首页
  if (!query.faceValue && !query.orderId && row.id == 'bees') {
    _url = 'https://h5.feedov.com/#/'
  }

  // if (!query.orderId || query.orderId == undefined) {
  //   Toast("缺少orderId");
  //   return false;
  // }

  // if (query.actionFlag == "RECOVERY" && query.status == "USED") {
  //   _url = `http://test.h5.feedov.com/#/pages/withdrawal/withdrawal`;
  // }
  // Dialog({ message: _url }).then(() => {
  //   proxy.appOtherWebView(_url);
  // });
  proxy.appOtherWebView(_url)
  // if (query.selfApp) {
  //   proxy.appOtherWebView(_url);
  // } else {
  //   location.href = _url;
  // }
}

// 页面生命周期
onMounted(() => {
  //   let query = route.query || {};
  //   if (query.actionFlag == "RECOVERY" && query.status == "USED") {
  //     proxy.appOtherWebView('http://test.h5.feedov.com/#/pages/withdrawal/withdrawal')
  //   }
  if (tipsInterval.value) {
    return false
  }

  tipsInterval.value = setInterval(function () {
    if (btnTime.value == 0) {
      clearInterval(tipsInterval.value)
      btnText.value = '我已知悉'
      return false
    }
    btnTime.value -= 1
    if (btnTime.value > 0) {
      btnText.value = `我已知悉(${btnTime.value}s)`
    } else {
      btnText.value = '我已知悉'
    }
  }, 1000)
})
</script>
<style lang="scss" scoped>
@import '@/styles/middle/recycle.scss';
</style>
