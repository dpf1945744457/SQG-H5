<template>
  <div class="retrieve-list-page">
    <navigation-bar pageName="我的礼品卡" :onLeftClickFn="onBackClick"></navigation-bar>
    <div class="retrieve-list-page-context" :class="{ 'iphonex-bottom': false }">
      <van-notice-bar
        left-icon="volume-o"
        wrapable
        :scrollable="false"
        text="礼包回收由第三方平台提供服务、为保证您的权益安全性，收款账户须与购买商品的本人信息一致"
      />
      <div class="order-info">
        <!-- <div class="order-info-title">订单编号/卡密码</div>
        <div class="order-id">
          {{ orderId }}
        </div> -->
        <div class="row_line">
          <span class="label">卡劵码</span>
          <div class="input_box">{{ cardNo }}</div>
        </div>
        <div class="row_line">
          <span class="label">卡密码</span>
          <div class="input_box">
            <span> {{ cardPassword }}</span>
            <span class="link" v-if="showCopy" @click="onCopy">复制卡密</span>
          </div>
        </div>
        <div class="group">
          <div class="group-label">订单号</div>
          <div class="group-text">{{ orderId }}</div>
        </div>
        <div class="group">
          <div class="group-label">商品名称</div>
          <div class="group-text">{{ retrieveData.cardName }}</div>
        </div>
        <div class="group">
          <div class="group-label">高价回收</div>
          <div class="group-text">
            <span class="last">{{ retrieveData.recoveryPrice }}</span
            >元
          </div>
        </div>
        <div class="tips">* 94折 当前回收金价¥400/g</div>
      </div>
      <div class="bank-list">
        <template v-if="bankList.length > 0">
          <div
            v-for="(item, index) in bankList"
            :key="index"
            class="bank-item"
            @click="checkBank(item)"
          >
            <div :class="`bank-logo ${bankCode(item.bankName)}`"></div>
            <div class="bank-info">
              <div class="bank-name">
                {{ item.bankName }}（{{ stringBankAccount(item.cardNoShort) }}）
              </div>
              <van-radio
                class="radio"
                checked-color="#FF772B"
                :checked="item.id === currentBank"
              ></van-radio>
              <!-- <img
                class="radio"
                v-if="item.id === currentBank"
                src="@/assets/icons/cashier/active.png"
              />
              <img
                class="radio"
                v-else
                src="@/assets/icons/cashier/inactive.png"
              /> -->
            </div>
          </div>
        </template>
        <div class="add" @click="toBindCardBill">
          <img class="add-icon" src="@/assets/icons/cashier/add.png" />
          <div class="text">
            使用新卡支付
            <van-icon size="12" color="#cccccc" name="arrow" />
          </div>
        </div>
      </div>
      <div :class="`agreement-wrapper solid-top ${isIphoneX ? '' : ''}`">
        <!-- <div class="agreement">
          <van-checkbox v-model="checked">
            <template #icon="props">
              <img class="img-icon" :src="props.checked ? activeIcon : inactiveIcon" />
            </template>
          </van-checkbox>
          <span class="grey">我已阅读并同意</span>
          <span class="highlight theme-text">
            <span class="display-inline" @click="openAgreement('retrieve-statement')">《黄金回收委托书》</span>
            <span class="display-inline" @click="openAgreement('retrieve-service')">《黄金回收服务协议》</span>
          </span>
        </div> -->
        <div class="agreement-btn theme-bg" @click="goPage" v-if="showCopy">去第三方回收</div>
        <div class="agreement-btn theme-bg" @click="onSubmit" v-else>立即回收</div>
      </div>
    </div>
    <bill-sms-valid ref="billSmsValidRef" v-model="orderId" @billValidSucc="billValidSucc" />
    <agreement-component ref="agreementRef" />

    <!-- 风险提示弹框 开始 -->
    <popup-risk v-model="showRiskPopup" />
    <!-- 风险提示弹框 end -->
  </div>
</template>

<script setup>
import NavigationBar from '@/components/NavigationBar'
import AgreementComponent from './components/AgreementComponent'
import BillSmsValid from './components/BillSMSValid'
import PopupRisk from '@/components/PopupRisk'
import { bankCardList } from '@/api/bankcard'
import { bankCode } from '@/constant/bank'
import { getRetrieve, submitRetrieve } from '@/api/goods'
import { pwdPlaintext } from '@/api/customer'
// import activeIcon from "@/assets/icons/cashier/active.png";
// import inactiveIcon from "@/assets/icons/inactive-circle.png";
import { Toast } from 'vant'
import { useUserStore } from '@/stores'
const userStore = useUserStore()

const { proxy } = getCurrentInstance()
const isIphoneX = window.isIphoneX
const store = useStore()
const route = useRoute()
const router = useRouter()
const orderId = route.query.orderId
const billSmsValidRef = ref(null)
const bankList = ref([])
const currentBank = ref(0)
const checked = ref(true)
const agreementRef = ref(null)
const smsCode = ref('') //短信验证码
const data = reactive({
  retrieveData: {}
})
const { retrieveData } = toRefs(data)

// 卡劵码
const cardNo = ref('')
// 卡密码
const cardPassword = ref('*******************')

// 风险提示弹框
const showRiskPopup = ref(true)

// 是否展示复制验证码按钮
const showCopy = ref(false)

// 卡信息
const cardInfo = ref({})
const nextUrl = ref('') // 跳转第三方页面

// 复制卡密
const onCopy = () => {
  let oInput = document.createElement('input')
  oInput.value = cardPassword.value.replace(/-/g, '')
  document.body.appendChild(oInput)
  oInput.select()
  document.execCommand('Copy')
  Toast('复制成功')
  oInput.remove()
}

const onBackClick = () => {
  router.go(-1)
}
const getBankList = () => {
  bankCardList({
    pageNum: 1,
    pageSize: 100,
    channelId: retrieveData.value.bankCardChnlId,
    bankCardType: 'QUICKPAY'
  }).then(res => {
    if (res.data.length > 0) {
      if (!currentBank.value) {
        currentBank.value = res.data[0].id
      }
      bankList.value = res.data
    }
  })
}
// 绑卡
const toBindCardBill = () => {
  router.push({
    path: '/my/bankcard/addTwo',
    query: {
      /* channelId: retrieveData.value.bankCardChnlId, */
      type: proxy.$global.PAY_TYPE_QUICKPAY
    }
  })
}
const stringBankAccount = accountNo => {
  if (accountNo) return accountNo.slice(accountNo.length - 4, accountNo.length)
}
const openAgreement = type => {
  agreementRef.value.handleAgreement(type)
}
const checkBank = item => {
  currentBank.value = item.id
}
const onSubmit = () => {
  billSmsValidRef.value.show = true
  billSmsValidRef.value.getCode()
}
// 发送
const billValidSucc = code => {
  // submitRetrieve({
  //   orderId,
  //   id: currentBank.value,
  //   verifyCode: code,
  // }).then((res) => {
  //   router.replace({ path: "/my/cardpwd/retrieve-result" });
  // });

  getPassword(code)
}

// 跳转到第三方回收中间页面
const goPage = () => {
  //let _obj = cardInfo.value || {};
  if (nextUrl.value) {
    proxy.appOtherWebView(nextUrl.value)
  } else {
    router.replace({ path: '/my/cardpwd/retrieve-result' })
  }
  // if (_obj.recoveryMode == "H5" && _obj.returnUrl) {
  //   proxy.appOtherWebView(_obj.returnUrl);
  // } else {
  //   router.replace({ path: "/my/cardpwd/retrieve-result" });
  // }
}

// 查看密码、和 url
const getPassword = code => {
  // let _params = {};
  // _params.verifyCodeType = "VERIFY";
  // _params.verifyCode = code;
  // _params.id = route.query.id;
  // pwdPlaintext(_params).then((res) => {
  //   billSmsValidRef.value.show = false;
  //   cardPassword.value = res.data.ecard.password;
  //   showCopy.value = true;
  //   smsCode.value = code;
  //   cardInfo.value = res.data.ecard || {};
  // });

  submitRetrieve({
    orderId: route.query.orderId,
    id: currentBank.value,
    verifyCode: code
  }).then(res => {
    let _obj = res.data || {}
    cardPassword.value = _obj.recoveryCdKey || _obj.password

    // 如果返回的有密码明文，则展示复制按钮
    if (_obj.recoveryCdKey || _obj.password) {
      showCopy.value = true
    }

    cardInfo.value = _obj
    nextUrl.value = _obj.returnUrl
    billSmsValidRef.value.show = false

    // 如果是api模式，则直接跳转到结果页面
    if (_obj.recoveryMode == 'API') {
      router.replace({ path: '/my/cardpwd/retrieve-result' })
    }
  })
}

onMounted(() => {
  cardNo.value = route.query.cardNo || ''
  if (userStore.info.flow !== proxy.$global.USER_FLOW_FINISH) {
    // 待实名
    const name =
      userStore.info.flow === proxy.$global.USER_FLOW_INFO
        ? proxy.$global.USER_FLOW_INFO_NAME
        : proxy.$global.USER_FLOW_IDCARD_NAME
    router.push({
      name,
      params: { backUrl: '/my/cardpwd/retrieve?orderId=' + orderId.value }
    })
  } else {
    getRetrieve({ orderId }).then(res => {
      retrieveData.value = res.data
      getBankList()
    })
  }
})
</script>

<style lang="scss" scoped>
.retrieve-list-page {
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
    background: #f9f9f9;
    .order-info {
      margin-top: 10px;
      padding: 11px 20px;
      background: #ffffff;
      &-title {
        font-size: 14px;
        font-family: PingFang-SC-Bold, PingFang-SC;
        font-weight: bold;
        color: #222222;
        line-height: 20px;
      }
    }
    .order-id {
      margin-top: 11px;
      height: 39px;
      background: #f6f7f8;
      border-radius: 4px;
      line-height: 39px;
      padding-left: 11px;
      font-size: 15px;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      color: #222222;
    }
    .group {
      display: flex;
      justify-content: space-between;
      font-size: 13px;
      margin-top: 20px;
      .group-text .last {
        font-size: 16px;
        font-weight: 500;
        color: #666666;
      }
    }
    .tips {
      font-size: 12px;
      transform: scale(0.9);
      transform-origin: left top;
      color: #d89e41;
      margin-top: 2px;
    }
  }
}
.bank-list {
  margin-top: 12px;
  background: #ffffff;
  .bank-item {
    display: flex;
    align-items: center;
    padding: 0 20px 0 26px;
    .bank-logo {
      width: 24px;
      height: 24px;
      display: block;
      margin-right: 12px;
    }
    .bank-info {
      flex: 1;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 17px 0;
      .bank-name {
        font-size: 14px;
        font-family: PingFangSC-Regular, PingFang SC;
        font-weight: 400;
        color: #222222;
        line-height: 22px;
      }
    }
  }
  .add {
    display: flex;
    align-items: center;
    color: #999999;
    padding: 0 20px 0 26px;
    .add-icon {
      width: 20px;
      height: 20px;
      margin-right: 14px;
    }
    .text {
      flex: 1;
      padding: 13px 0;
      font-size: 13px;
      font-family: PingFang-SC-Medium, PingFang-SC;
      font-weight: 500;
      color: #363636;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
  }
}
.agreement-wrapper {
  position: fixed;
  bottom: 0;
  left: 0;
  width: calc(100% - 24px);
  background: #ffffff;
  padding: 12px;
  .tips {
    font-family: PingFangSC-Regular, PingFang SC;
    font-size: 12px;
    transform: scale(0.9);
    transform-origin: left top;
    color: #cd3330;
    line-height: 16px;
    margin-left: 2px;
  }
  .agreement {
    margin-top: 2px;
    margin-left: 2px;
    display: flex;
    align-items: center;
    .img-icon {
      width: 15px;
      height: 15px;
      flex-shrink: 0;
    }
    .grey {
      margin-left: 2px;
      font-size: 12px;
      font-weight: 400;
      color: #a8a8a8;
    }
    .highlight {
      font-size: 12px;
    }
  }
  .agreement-btn {
    margin-top: 11px;
    height: 45px;
    line-height: 45px;
    text-align: center;
    border-radius: 22px;
    font-size: 18px;
    font-weight: 500;
    color: #ffffff;
  }
  .agreement-btn.disabled {
    background: #d1d1d1 !important;
    color: #ffffff;
  }
}
.agreement-wrapper.iphonex {
  padding-bottom: 64px;
}

.row_line {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
  .label {
    font-size: 14px;
    font-family: PingFang-SC-Bold-, PingFang-SC-Bold;
    font-weight: normal;
    color: #222222;
    flex-shrink: 0;
  }
  .input_box {
    display: flex;
    justify-content: space-between;
    flex: 1;
    height: 39px;
    background: #f6f7f8;
    border-radius: 4px;
    padding: 0 7px;
    box-sizing: border-box;
    margin-left: 10px;

    font-size: 15px;
    font-family: PingFangSC-Regular-, PingFangSC-Regular;
    font-weight: normal;
    color: #222222;
    line-height: 39px;
    .link {
      font-size: 12px;
      font-family: Microsoft YaHei-Regular, Microsoft YaHei;
      font-weight: 400;
      color: #d33540;
      text-decoration: underline;
    }
  }
}
</style>
