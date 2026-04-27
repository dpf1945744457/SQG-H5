<template>
  <div class="middle_page">
    <navigation-bar pageName="" :onLeftClickFn="onBackClick"></navigation-bar>

    <div class="title">正在进入…</div>
    <div class="sub">第三方运营平台</div>
    <div class="img_box">
      <img src="@/assets/images/bank_bg.png" class="img" alt="" />
    </div>
    <div class="desc">
      以下服务与【闪趣购】无关，为保障您的合法权益，请您仔细阅读用户注册协议与隐私政策，如有疑问请咨询客服。
    </div>

    <div class="btn_group">
      <div class="protocol">
        <van-checkbox
          class="van_checkbox"
          v-model="checked"
          icon-size="17px"
          checked-color="#EA614F"
        ></van-checkbox>
        <div class="txt_box">
          <span>已同意并知晓</span>
          <span @click="agreementView('register')" class="c_orange"
            >《用户注册协议》</span
          >
          <span @click="agreementView('privacy')" class="c_orange"
            >《隐私政策》</span
          >
        </div>
      </div>
      <van-button class="btn" round :disabled="!checked" @click="goRetrieve"
        >确定</van-button
      >
    </div>

    <!-- 隐私协议弹框 开始 -->
    <van-popup
      v-model:show="agreementShow"
      safe-area-inset-top
      safe-area-inset-bottom
      :style="{ height: '100%', width: '100%' }"
    >
      <navigation-bar :isShowBack="false" :pageName="agreementName">
        <template #nav-left>
          <van-icon
            name="cross"
            size="22"
            class="text-gray"
            @click="agreementShow = false"
          />
        </template>
      </navigation-bar>
      <iframe
        class="external-links"
        :src="agreementUrl"
        scrolling="auto"
        frameborder="0"
        id="iframe"
      ></iframe>
    </van-popup>
    <!-- 隐私协议弹框 end -->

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
          <van-button
            class="btn"
            round
            :disabled="btnTime > 0"
            @click="closeRiskPopup"
            >{{ btnText }}</van-button
          >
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
const router = useRouter()
const route = useRoute()

//风险提醒弹框
const riskPopup = ref(true)

// 隐私政策
const checked = ref(false)

const agreementName = ref('')
const agreementShow = ref(false)
const agreementUrl = ref('')

// 倒计时按钮
const btnText = ref('我已知悉(5s)')
const btnTime = ref(5)
const tipsInterval = ref(null)

// 查看隐私政策
const agreementView = (title) => {
  agreementName.value = title === 'register' ? '用户注册协议' : '隐私政策'
  agreementUrl.value = title === 'register' ? '/register.htm' : '/privacy.htm'
  agreementShow.value = true
}

// 导航返回事件
const onBackClick = () => {
  router.go(-1)
}

// 关闭弹框
const closeRiskPopup = () => {
  riskPopup.value = false
}

// 去回收
const goRetrieve = () => {
  let _query = route.query || {}
  router.push({
    path: '/my/cardpwd/retrieve',
    query: { orderId: _query.orderId },
  })
}

// 页面生命周期
onMounted(() => {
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
@import '@/styles/middle/index.scss';
</style>
<style lang="scss">
.risk_van_popup {
  border-radius: 8px !important;
}
</style>
