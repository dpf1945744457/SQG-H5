<template>
  <div class="register-page">
    <navigation-bar :onLeftClickFn="onBackClick"></navigation-bar>
    <div class="register-page-content">
      <div class="title">欢迎注册/登录</div>
      <div class="desc">未注册的手机号验证后自动创建闪趣购账号</div>
      <input
        type="tel"
        class="input-number"
        maxlength="11"
        v-model="phone"
        placeholder="请输入手机号码"
      />
      <div class="register-btn" @click="getCode">{{ codeText }}</div>
      <div class="agreement flex">
        <van-checkbox
          v-model="agreement"
          icon-size="15px"
          checked-color="#FF772B"
        ></van-checkbox>
        <div class="text">
          <span>我已阅读并同意</span>
          <span
            class="deepen"
            @click="onAgreement('《用户注册协议》', '/register.htm')"
            >《用户注册协议》</span
          >及
          <span
            class="deepen"
            @click="onAgreement('《隐私政策》', '/privacy.htm')"
            >《隐私政策》</span
          >
        </div>
      </div>
      <!-- <div class="agreement flex">
          <van-checkbox v-model="agreement" icon-size="17px"></van-checkbox>
          <div class="text">
            <span>我已阅读并同意</span>
            <span class="deepen">
              <span @click="agreementView('register')">用户注册协议</span>、
              <span @click="agreementView('privacy')">隐私政策</span></span>
            <span>，并授权平台获取本机号码</span>
          </div>
        </div> -->
    </div>
    <van-popup
      v-model:show="show"
      close-icon-position="top-left"
      :style="{ height: '100%', width: '100%' }"
    >
      <SMSCaptcha
        v-model="times"
        :phone="phone"
        @get-code="getCode"
        @on-close="show = false"
      />
    </van-popup>
    <agreement-popup
      ref="agreementPopupRef"
      :url="agreementUrl"
      :title="agreementTitle"
    />
    <!-- <van-popup
      v-model:show="agreementShow"
      safe-area-inset-top
      safe-area-inset-bottom
      :style="{ height: '100%', width: '100%'}"
    >
      <navigation-bar :isShowBack="false" :pageName="agreementName">
        <template #nav-left>
          <van-icon name="cross" size="22" class="text-gray" @click="agreementShow=false"/>
        </template>
      </navigation-bar>
      <iframe class="external-links" :src="agreementUrl" scrolling="auto" frameborder="0" id="iframe"></iframe>
    </van-popup> -->
  </div>
</template>

<script setup name="Register">
import NavigationBar from '@/components/NavigationBar'
import { smsCode } from '@/api/base'
import SMSCaptcha from './SMSCaptcha.vue'
import { Toast } from 'vant'
const router = useRouter()
const { proxy } = getCurrentInstance()
const phone = ref('')
// const agreement = ref(false)
const codeText = ref('获取验证码')
const times = ref(0)
// const show = ref(false)
// const agreementName = ref('')
// const agreementShow = ref(false)
// const agreementUrl = ref('')
// 获取短信验证码
const getCode = () => {
  if (agreement.value && times.value === 0) {
    if (!proxy.validPhone(phone.value)) {
      Toast.fail('请正确输入手机号码')
      return
    }
    times.value = 60
    codeText.value = times.value + '秒重发'
    const timer = setInterval(function () {
      times.value--
      codeText.value = times.value + '秒重发'
      if (times.value === 0) {
        clearInterval(timer)
        codeText.value = '获取验证码'
      }
    }, 1000)
    smsCode({ phone: phone.value }).then((res) => {
      show.value = true
    })
  } else if (!agreement.value) {
    Toast('请先阅读并同意相关协议')
  }
}
// const agreementView = (title) => {
//   agreementName.value = title === 'register' ? '用户注册协议' : '隐私政策'
//   agreementUrl.value = title === 'register' ? '/register.htm' : '/privacy.htm'
//   agreementShow.value = true
// }
import agreementPopup from '@/components/agreementPopup/index.vue'
const agreement = ref(false)
const agreementPopupRef = ref(null)
const agreementTitle = ref('')
const agreementUrl = ref('')
const onAgreement = (_agreementTitle, _agreementUrl) => {
  agreementPopupRef.value.show = true
  agreementTitle.value = _agreementTitle
  agreementUrl.value = _agreementUrl
}
const onBackClick = () => {
  agreementShow.value = false
  router.go(-1)
}
</script>

<style lang="scss" scoped>
.register-page {
  position: absolute;
  height: 100%;
  width: 100%;
  background-color: white;
  overflow: hidden;
  &-content {
    padding: 25px;
    .title {
      margin-top: 10px;
      font-size: 26px;
      color: #363636;
      font-weight: bold;
      line-height: 37px;
    }
    .desc {
      font-size: 14px;
      color: #868686;
      line-height: 20px;
    }
    .input-number {
      padding: 15px 0;
      font-size: 34px;
      margin-top: 32px;
      border-bottom: 1px solid#D1D1D3;
      width: 100%;
    }
    .register-btn {
      width: 100%;
      background: #ff772b;
      border-radius: 22px;
      height: 44px;
      line-height: 44px;
      color: #ffffff;
      text-align: center;
      font-size: 16px;
      margin-top: 24px;
    }
    .register-btn.disabled {
      background: #dddddd;
    }
    .agreement {
      color: #a8a8a8;
      text-align: left;
      margin-top: 19px;
      .van-checkbox {
        align-items: flex-start;
        overflow: inherit;
      }
      .text {
        line-height: 18px;
        font-size: 13px;
        margin-top: -1px;
        margin-left: 5px;
        .deepen {
          color: #363636;
        }
      }
    }
  }
  input::-webkit-input-placeholder {
    font-family: PingFangSC-Regular, PingFang SC;
    color: #cccccc;
  }
}
</style>
