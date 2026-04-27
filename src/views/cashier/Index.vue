<template>
  <div class="cashier-page">
    <navigation-bar pageName="收银台" :onLeftClickFn="() => leftClikckFn()"></navigation-bar>
    <div class="cashier-page-context" :class="{ 'iphonex-bottom': false }">
      <div class="amount-time">
        <div class="amount"><span class="price-icon">￥</span>{{ formatMoney(amount) }}</div>
        <div class="time">支付剩余时间：<van-count-down :time="time" @finish="finishTime" /></div>
      </div>
      <div class="pay-list">
        <div class="pay-item" v-for="item in payList" :key="item.id">
          <!-- 旧恰客消费分期 -->
          <instalment-pay
            ref="instalmentRef"
            v-if="item.payType === $global.PAY_TYPE_BILLPAY && item.financeProductId === 0"
            v-model="paycheck"
            :order-id="orderId"
            :pay-info="item"
            :bill-flag="billFlag"
            @updatePayProduct="updatePayProduct"
            @updatePeriods="updatePeriods"
          />
          <!-- 白条支付 -->
          <instalment-pay3
            ref="instalmentRef3"
            v-if="item.payType === $global.PAY_TYPE_CREDITSALES && item.financeProductId !== 0"
            v-model="paycheck"
            :order-id="orderId"
            :pay-info="item"
            :bill-flag="billFlag"
            @updatePayProduct="updatePayProduct"
            @updatePeriods="updatePeriods"
            @updateSubProduct="updateSubProduct"
          />
          <!-- 新消费分期 -->
          <instalment-pay2
            ref="instalmentRef2"
            v-else-if="item.payType === $global.PAY_TYPE_BILLPAY && item.financeProductId !== 0"
            v-model="paycheck"
            :order-id="orderId"
            :pay-info="item"
            :bill-flag="billFlag"
            @updatePayProduct="updatePayProduct"
            @updatePeriods="updatePeriods"
            @updateSubProduct="updateSubProduct"
          />
          <!-- 银行卡支付 -->
          <bank-card-pay
            :ref="el=>bankCardPayRef = el"
            v-else-if="item.payType === $global.PAY_TYPE_QUICKPAY"
            v-model="paycheck"
            :pay-info="item"
            :order-id="orderId"
            @updatePayProduct="updatePayProduct"
            @updateCheckBank="updateCheckBank"
          />
          <member-pay
            v-else-if="item.payType === $global.PAY_TYPE_MEMBERPAY"
            v-model="paycheck"
            :pay-info="item"
            :order-id="orderId"
            :orderSource="orderSource"
            @updatePayProduct="updatePayProduct"
            @updateCheckBank="updateCheckBank"
            :bill-flag="billFlag"
            @updatePeriods="updatePeriods"
            @updateSubProduct="updateSubProduct"
          />
          <other-pay
            v-else
            v-model="paycheck"
            :pay-info="item"
            @updatePayProduct="updatePayProduct"
          />
        </div>
      </div>

      <div :class="`bottom-confirm`">
        <div
          class="agreement"
          v-if="currentPay && currentPay.payType === $global.PAY_TYPE_CREDITSALES"
        >
          <van-checkbox v-model="checked" icon-size="16px" checked-color="#FF772B" />
          <span class="agree text-black"
            >勾选同意<span
              class="highlight text-[#1c2a39]"
              @click="showAgreementList(currentPay.payType)"
              >《信用赊购服务合同》</span
            ></span
          >
        </div>
        <div class="agreement" v-if="currentPay && currentPay.payType === $global.PAY_TYPE_BILLPAY">
          <van-checkbox v-model="checked" icon-size="16px" checked-color="#FF772B" />
          <span class="agree text-black"
            >勾选同意<span
              class="highlight text-[#1c2a39]"
              @click="showAgreementList(currentPay.payType)"
              >《借款合同》</span
            ></span
          >
        </div>
        <van-button class="pay-btn theme-bg" :disabled="disabledPay" block @click="onConfirmPay">{{
          btnMsg
        }}</van-button>
        <!-- <div :class="`pay-btn ${disabledPay?'disabled':''}`" @click="onConfirmPay">
            {{ btnMsg }}
          </div> -->
      </div>
    </div>
    <agreement-component ref="AgreementListRef" />
    <van-popup v-model:show="retainShow" :style="{ borderRadius: '7px' }">
      <div class="retain-context">
        <div class="title">确认离开收银台？</div>
        <div class="tips">
          <span>您的订单在</span
          ><van-count-down
            style="display: inline-block"
            :time="time"
            format="HH时 mm分 ss秒"
          /><span><br />内未支付将被取消，请尽快支付</span>
        </div>
        <div class="btn-group">
          <div class="btn pay theme-bg" @click="retainShow = false">继续支付</div>
          <div class="btn back" @click="onBackClick">确认离开</div>
        </div>
      </div>
    </van-popup>
    <authorize-popup
      ref="authorizePopupRef"
      @authorizeGet="authorizeGet"
      @authorizeOut="submiCreditQuota"
    />
    <bind-card-explain ref="bindCardExplainRef" @toBindCard="toBindCardBill" />
    <bill-sms-valid ref="billSmsValidRef" v-model="orderId" @billValidSucc="billValidSucc" />
    <member-popup ref="memberPopupRef" scene-code="CASHIER"></member-popup>
    <credit-loading ref="loadingRef" />
    <refuse-popup
      v-if="currentPay.creditInfo && currentPay.creditInfo.allowTime"
      ref="refusePopupRef"
      :allow-time="currentPay.creditInfo.allowTime"
    />
  </div>
</template>

<script setup>
import NavigationBar from '@/components/NavigationBar'
import InstalmentPay from './components/InstalmentPay'
import InstalmentPay2 from './components/InstalmentPay2'
import InstalmentPay3 from './components/InstalmentPay3'
import BankCardPay from './components/BankCardPay'
import MemberPay from './components/MemberPay'
import OtherPay from './components/OtherPay'
import { payProduct, submitPay, chnlSmsSubmit } from '@/api/cashier'
import { payPointsProduct, postPointOrderPay } from '@/api/points/order'
import { submitMemberOrder } from '@/api/member'
import { payVipProduct } from '@/api/vipCashier'
import { bankCardTWOList } from '@/api/bankcard'
import { creditQuota2, saveContacts } from '@/api/customer'
import { Toast, Dialog } from 'vant'
import BindCardExplain from './components/BindCardExplain'
import BillSmsValid from './components/BillSMSValid'
import MemberPopup from '@/components/MemberPopup'
import CreditLoading from '@/components/CreditLoading'
import AgreementComponent from './components/AgreementComponent'
import RefusePopup from './components/RefusePopup'
import AuthorizePopup from './components/authorizePopup'
import { useUserStore } from '@/stores'
import { useCardStore } from '@/store/modules/card'
import { storeToRefs } from 'pinia'
const cardStore = useCardStore()
const { defaultCheckCardFlag } = storeToRefs(cardStore)
const userStore = useUserStore()
const { proxy } = getCurrentInstance()
const isIphoneX = window.isIphoneX
const router = useRouter()
const route = useRoute()
const store = useStore()

const checked = ref(false) // 协议勾选
const AgreementListRef = ref(null) // 协议列表
const showAgreementList = type => {
  AgreementListRef.value.type = type
  AgreementListRef.value.showAgreementList = true
}
const agreemnetListShow = ref(false) // 协议列表
const agreementName = ref('')
const agreementUrl = ref('')
const agreementShow = ref(false)
const retainShow = ref(false) // 挽留
const instalmentRef = ref(null)
const bindCardExplainRef = ref(null)
const billSmsValidRef = ref(null)
const refusePopupRef = ref(null)
const orderId = ref('')
const orderSource = ref('')
const isPoint = ref(false)
const payList = ref([])
const paycheck = ref(0) //支付产品选择
const amount = ref(0) // 订单金额
const btnMsg = ref('确定') // 底部按钮
const vipBuyFlag = ref('N') // 会员商品标识
const memberPopupRef = ref(null)
const loadingRef = ref(null)
const loading = ref(false) // 下拉刷新
const data = reactive({
  currentPay: {}
})
const authorizePopupRef = ref(null)
const { currentPay } = toRefs(data)
const payType = ref('') // 支付类型
const billFlag = ref('') // 是否支持分期
const creditState = ref('') // 授信状态
const disabledPay = ref(false)
const periodsChecked = ref(0)
const subProduct = ref(0) // 新消费分期产品id
const checkBankId = ref(0)
const time = ref(60000)
const bankCardPayRef = ref(null)

const agreementView = title => {
  agreementName.value = title === 'register' ? '用户注册协议' : '隐私政策'
  agreementUrl.value = title === 'register' ? '/register.htm' : '/privacy.htm'
  agreementShow.value = true
}
import { throttle } from '@/utils/common'
// 确认支付
const onConfirmPay = throttle(() => {
  if (payList.value.length == 0) {
    Dialog.alert({
      title: '提示',
      message: '当前订单已取消'
    })
      .then(() => {
        onBackClick()
      })
      .catch(() => {})
  } else {
    if (checked.value) {
      // 协议勾选
      if (paycheck.value) {
        // 支付方式勾选
        payHandle()
      } else {
        Toast('请选择支付方式')
      }
    } else {
      Dialog.alert({
        title: '提示',
        message: '请先勾选同意协议!'
      })
    }
  }
})
// 支付处理
const payHandle = () => {
  if (
    currentPay.value.payType === proxy.$global.PAY_TYPE_BILLPAY ||
    currentPay.value.payType === proxy.$global.PAY_TYPE_CREDITSALES
  ) {
    billPay()
  } else if (currentPay.value.payType === proxy.$global.PAY_TYPE_ALIPAY) {
    alipay()
  } else if (currentPay.value.payType === proxy.$global.PAY_TYPE_WECHATPAY) {
    wxpay()
  } else if (currentPay.value.payType === proxy.$global.PAY_TYPE_QUICKPAY) {
    quickPay()
  } else if (currentPay.value.payType === proxy.$global.PAY_TYPE_MEMBERPAY) {
    memberPayFn()
  }
}
// 分期支付
const billPay = () => {
  if (userStore.info.flow !== proxy.$global.USER_FLOW_FINISH) {
    // 待实名
    const name =
      userStore.info.flow === proxy.$global.USER_FLOW_INFO
        ? proxy.$global.USER_FLOW_INFO_NAME
        : proxy.$global.USER_FLOW_IDCARD_NAME
    localStorage.setItem(proxy.$global.LOCAL_CREDIT_PRODUCT, currentPay.value.financeProductId) // 实名授信通道
    router.push({
      name,
      params: { backUrl: '/cashier?orderId=' + orderId.value }
    })
  } else if (currentPay.value.creditInfo.creditStatus === 'NON') {
    if (userStore.info?.cardType !== 'QUARTER_CARD' && userStore.info?.cardType !== 'YEAR_CARD') {
      Toast('请开通更高等级会员！')
      return
    }
    // 待授信
    if (userStore.info.contactsFlag !== 'Y') {
      // 获取通讯录
      authorizePopupRef.value.show = true
    } else {
      // 直接申请授信
      submiCreditQuota()
    }
  } else if (currentPay.value.creditInfo.creditStatus === 'APPLY') {
    Dialog.alert({
      title: '提示',
      message: '您提交授信额度计算中，请耐心等待'
    }).then(() => {
      // on close
    })
  } else if (currentPay.value.creditInfo.creditStatus === 'FAIL') {
    Dialog.alert({
      title: '提示',
      message: '当前支付方式未通过授信'
    })
      .then(() => {
        // on close
      })
      .catch(() => {})
  } else if (currentPay.value.existBill) {
    Dialog.alert({
      title: '提示',
      message: '您有消费分期订单未结清，请还款后再申请!'
    })
      .then(() => {
        router.push('/my/bill')
      })
      .catch(() => {})
  } else if (currentPay.value.creditInfo.creditStatus === 'SUCC') {
    if (billFlag.value === 'N') {
      // 非分期订单
      Toast('该订单不支持分期支付！')
      return
    }
    if (amount.value < proxy.$global.MIN_INSTALLMENT_AMOUNT) {
      // 非分期订单
      Toast(`订单金额小于${proxy.$global.MIN_INSTALLMENT_AMOUNT}不支持分期支付！`)
      return
    }
    if (currentPay.value.quota.ultimaConsum < amount.value) {
      // 消费额度
      Toast('消费额度不足！')
      return
    }
    if (!periodsChecked.value) {
      Toast('请选择分期期数')
      return
    }
    if (
      currentPay.value.creditInfo.loanVerifyFlag === 'N' &&
      new Date().getTime() < currentPay.value.creditInfo.allowTime
    ) {
      // 用信审核不通过
      refusePopupRef.value.show = true
      return
    }
    // 是否需要获取通讯录
    if (userStore.info.contactsFlag !== 'Y') {
      authorizePopupRef.value.show = true
    } else {
      resultSubmit()
    }
  }
}
const resultSubmit = () => {
  // 先判断会员再进行账单支付
  const result = memberPopupRef.value.memberCheck()
  if (!result) {
    if (userStore.info?.cardType !== 'QUARTER_CARD' && userStore.info?.cardType !== 'YEAR_CARD') {
      Toast('请开通更高等级会员！')
      return
    }
    // 无需弹框
    billPayBank()
  }
}
// 绑卡处理
const billPayBank = () => {
  // 获取银行卡
  bankCardTWOList({
    pageNum: 1,
    pageSize: 100,
    type: currentPay.value.cardBindType
  }).then(res => {
    if (res.data.length > 0) {
      billSmsValidRef.value.show = true
      billSmsValidRef.value.getCode()
    } else {
      bindCardExplainRef.value.show = true
    }
  })
}
//
const updateSubProduct = val => {
  // 新消费分期
  subProduct.value = val
}
// 绑卡
const toBindCardBill = () => {
  router.push({
    path: '/my/bankcard/addTwo',
    query: {
      /* channelId: currentPay.value.bankChannelId, */
      type: currentPay.value.cardBindType,
      returnUrl: '/cashier?orderId=' + orderId.value
    }
  })
}
// 发送
const billValidSucc = code => {
  const params = {
    payType: currentPay.value.payType,
    orderId: orderId.value,
    verifyCode: code
  }
  if (currentPay.value.paySmsFlag === 'Y') {
    // 通道验证码提交订单
    chnlSmsSubmit(params).then(res => {
      submitPayRoute(params.payType)
    })
  } else {
    if (currentPay.value.payType === proxy.$global.PAY_TYPE_QUICKPAY) {
      // 快捷
      params.id = checkBankId.value
    }
    else if (
      currentPay.value.payType === proxy.$global.PAY_TYPE_BILLPAY ||
      currentPay.value.payType === proxy.$global.PAY_TYPE_CREDITSALES
    ) {
      if (currentPay.value.financeProductId !== 0) {
        // 新消费分期
        params.subProductId = subProduct.value
      }
      params.productId = periodsChecked.value
    }
    else if (currentPay.value.payType === proxy.$global.PAY_TYPE_MEMBERPAY) {
      params.bankCardId = checkBankId.value
      params.productId = periodsChecked.value
      // 会员
      submitMemberOrder(params).then(res => {
        submitPayRoute(params.payType)
      })
      return
    }
    else if (currentPay.value.payType === proxy.$global.PAY_TYPE_CREDITSALES) {
      const agreementDict = proxy.$global.agreementDict
      params.keys = [
        agreementDict['SIGNATURE_AUTHORIZATION'],
        agreementDict['CREDIT_AUTHORIZATION'],
        agreementDict['FACE_RECOGNITION'],
        agreementDict['CREDIT_SALES']
      ].join(',')
    }

    
    if(isPoint.value){   //积分发起支付
      // console.log(111, JSON.stringify(params, null, 2));
      postPointOrderPay(params).then(res => {
        submitPayRoute(params.payType)
      })
    }else {
      submitPay(params).then(res => {
        submitPayRoute(params.payType)
      })
    }
  }
}
// 支付提交后的路由跳转
const submitPayRoute = payType => {
  router.replace({
    path: '/pay-result',
    query: {
      orderId: orderId.value,
      orderType: isPoint.value ? 'pointOrder' : 'msOrder',
      state: 'Y',
      type: payType,
      orderSource: orderSource.value ? orderSource.value : proxy.$global.CASHIER_GOODS_ORDER
    }
  })
}
// 支付宝支付
const alipay = () => {
  // uni.postMessage({
  //   data: {
  //     action: "alipayClient",
  //     data: { orderStr: orderId.value },
  //   },
  // });
  // proxy.$sendMessageToApp("alipayClient", { orderStr: orderId.value });
  if(isPoint.value) {   //积分
    proxy.$sendMessageToApp('alipayClient', {
      orderStr: orderId.value,
      type: 'points'
    })
  }else {
    proxy.$sendMessageToApp('alipayClient', {
      orderStr: orderId.value,
      type: 'alipayClient'
    })
  }
}
// 微信支付
const wxpay = () => {
  // uni.postMessage({
  //   data: {
  //     action: "wxPayClient",
  //     data: { orderStr: orderId.value },
  //   },
  // });
  proxy.$sendMessageToApp('wxPayClient', { orderStr: orderId.value })
}
// 快捷支付
const quickPay = () => {
  if (!checkBankId.value) {
    Toast('请选择支付银行卡！')
    return
  }
  // console.log(111, JSON.stringify(currentPay.value, null, 2));
  if (currentPay.value.paySmsFlag === 'Y') {
    // 渠道短验
    const params = {
      payType: currentPay.value.payType,
      orderId: orderId.value
    }
    if (currentPay.value.payType === proxy.$global.PAY_TYPE_QUICKPAY) {
      // 快捷
      params.id = checkBankId.value
    }
    submitPay(params).then(res => {
      billSmsValidRef.value.show = true
    })
  } else {
    // 平台短验
    billSmsValidRef.value.show = true
    billSmsValidRef.value.getCode()
  }
}
// 会员支付
const memberPayFn = async () => {
  // 检查是否绑定过银行卡
  await bankCardTWOList({
    pageNum: 1,
    pageSize: 100,
    type: currentPay.value.cardBindType
  }).then(res => {
    if (!res.data.length) {
      bindCardExplainRef.value.show = true
      return
    }
  })
  if (!checkBankId.value) {
    Toast('请选择支付银行卡！')
    return
  }

  //
  if (userStore.info.flow !== proxy.$global.USER_FLOW_FINISH) {
    // 待实名
    Dialog.alert({
      title: '提示',
      message: '您还未实名认证，请先完成实名认证'
    }).then(() => {
      const name =
        userStore.info.flow === proxy.$global.USER_FLOW_INFO
          ? proxy.$global.USER_FLOW_INFO_NAME
          : proxy.$global.USER_FLOW_IDCARD_NAME
      localStorage.setItem(proxy.$global.LOCAL_CREDIT_PRODUCT, currentPay.value.financeProductId) // 实名授信通道
      router.push({
        name,
        params: {
          backUrl: '/cashier?orderId=' + orderId.value + '&orderSource=' + orderSource.value
        }
      })
    })
    return
  } else if (currentPay.value.creditInfo.creditStatus === 'NON') {
    // 待授信
    if (userStore.info.contactsFlag !== 'Y') {
      // 获取通讯录
      authorizePopupRef.value.show = true
    } else {
      // 直接申请授信
      submiCreditQuota()
    }
    return
  } else if (currentPay.value.creditInfo.creditStatus === 'APPLY') {
    Dialog.alert({
      title: '提示',
      message: '您提交授信额度计算中，请耐心等待'
    })
    return
  } else if (currentPay.value.creditInfo.creditStatus === 'FAIL') {
    Dialog.alert({
      title: '提示',
      message: '当前支付方式未通过授信'
    })
    return
  } else if (currentPay.value.existBill) {
    Dialog.alert({
      title: '提示',
      message: '您有消费分期订单未结清，请还款后再申请!'
    }).then(() => {
      router.push('/my/bill')
    })
    return
  } else if (currentPay.value.creditInfo.creditStatus === 'SUCC') {
    if (!checked.value) {
      // 协议勾选
      Dialog.alert({
        title: '提示',
        message: '请先勾选同意协议!'
      })
      return
    }
    if (billFlag.value === 'N') {
      // 非分期订单
      Toast('该订单不支持分期支付！')
      return
    }
    if (!periodsChecked.value) {
      Toast('请选择分期期数')
      return
    }

    if (
      currentPay.value.creditInfo.loanVerifyFlag === 'N' &&
      new Date().getTime() < currentPay.value.creditInfo.allowTime
    ) {
      // 用信审核不通过
      refusePopupRef.value.show = true
      return
    }
    // 是否需要获取通讯录
    if (userStore.info.contactsFlag !== 'Y') {
      authorizePopupRef.value.show = true
      return
    }
  }
  // 条件通过后进行短验
  if (currentPay.value.paySmsFlag === 'Y') {
    // 渠道短验
    const params = {
      payType: currentPay.value.payType,
      orderId: orderId.value
    }
    if (currentPay.value.payType === proxy.$global.PAY_TYPE_MEMBERPAY) {
      // 快捷
      params.id = checkBankId.value
    }
    submitPay(params).then(res => {
      billSmsValidRef.value.show = true
    })
  } else {
    // 平台短验
    billSmsValidRef.value.show = true
    billSmsValidRef.value.getCode()
  }
}
// 当前选择快捷银行
const updateCheckBank = id => {
  checkBankId.value = id
}
// 返回订单详情页
const onBackClick = () => {
  if (orderSource.value) {
    router.go(-1)
  } else {
    proxy.appTabBarController('/')
    // proxy.appOrderDetail(orderId.value);
  }
}
// 切换支付类型
const updatePayProduct = () => {
  const payObject = payList.value.filter(item => item.id === paycheck.value)
  currentPay.value = payObject[0]
  // 如果是支付宝/微信/银行卡 不需要协议
  if (
    currentPay.value.payType === proxy.$global.PAY_TYPE_BILLPAY ||
    currentPay.value.payType === proxy.$global.PAY_TYPE_CREDITSALES
  ) {
    checked.value = false
  } else {
    checked.value = true
  }
  if (
    payObject.length > 0 &&
    (payObject[0].payType === proxy.$global.PAY_TYPE_BILLPAY ||
      payObject[0].payType === proxy.$global.PAY_TYPE_CREDITSALES)
  ) {
    // 分期、走授信状态处理
    const creditInfo = payObject[0].creditInfo
    if (
      creditInfo.creditStatus === 'NON' ||
      userStore.info.flow !== proxy.$global.USER_FLOW_FINISH
    ) {
      // 未授信
      btnMsg.value = '去授信'
      disabledPay.value = false
    } else if (creditInfo.creditStatus === 'SUCC') {
      btnMsg.value = '确定'
      disabledPay.value = false
    } else {
      disabledPay.value = true
    }
  } else {
    periodsChecked.value = 0
    btnMsg.value = '确认'
    disabledPay.value = false
  }
}
// 分期期数选择
const updatePeriods = (val, update) => {
  periodsChecked.value = val
  if (!update) {
    // 默认选中分期不更新、
    updatePayProduct()
  }
}

const paySuccessHandle = res => {
  // console.log('获取收银台=>', JSON.stringify(res, null, 2));
  loading.value = false
  // res.data.cashiers.map((item) => {
  //   item.creditInfo = userStore.info.creditInfos[0];
  // });
  time.value = res.data.outTime * 1000
  amount.value = res.data.payAmount
  vipBuyFlag.value = res.data.vipBuyFlag
  payList.value = res.data.cashiers
  billFlag.value = res.data.billFlag
  nextTick(()=>{
  if (res.data.billFlag === 'N') {
    // 不支持分期
    for (let i = 0; i <= payList.value.length; i++) {
      const data = defaultCheckCardFlag.value? payList.value[i].payType == 'QUICKPAY' : (payList.value[i].payType !== proxy.$global.PAY_TYPE_BILLPAY && payList.value[i].payType !== proxy.$global.PAY_TYPE_CREDITSALES)
      if (data) {
        if(defaultCheckCardFlag.value)bankCardPayRef.value.checkedPay()
        // 排除分期第一条
        paycheck.value = payList.value[i].id
        defaultCheckCardFlag.value = false
        break
      }
    }
  } else {
    paycheck.value = payList.value[0].id
  }

  updatePayProduct()
})
}
const getPayProduct = async () => {
  if (orderSource.value == proxy.$global.CASHIER_VIP_BUY) {
    payVipProduct({ orderId: orderId.value })
      .then(paySuccessHandle)
      .catch(() => {
        // 跳转首页
        // proxy.appTabBarController("/");
      })
  }
  else if (isPoint.value) {   //积分订单
    const res = await payPointsProduct({orderId: orderId.value})
    paySuccessHandle(res)
  }
  else {
    payProduct({ orderId: orderId.value })
      .then(paySuccessHandle)
      .catch(() => {
        // 跳转首页
        // proxy.appTabBarController("/");
      })
  }
}
// 支付宝支付返回结果
const payResult = data => {
  const result = typeof data === 'string' ? JSON.parse(data) : data
  router.replace({
    path: '/pay-result',
    query: {
      orderId: orderId.value,
      orderType: isPoint.value ? 'pointOrder' : 'msOrder',
      state: result.payResult,
      orderSource: orderSource.value ? orderSource.value : proxy.$global.CASHIER_GOODS_ORDER
    }
  })
}
// 授信
const submiCreditQuota = data => {
  loadingRef.value.show = true
  const creditParam = {
    requestType: 'credit',
    id: currentPay.value.financeProductId
  }
  if (data) {
    creditParam.useDevice = data
  }
  creditQuota2({ requestType: 'credit', id: currentPay.value.financeProductId })
    .then(res => {
      setTimeout(() => {
        loadingRef.value.show = false
        proxy.$sendMessageToApp('runJS', {
          effect: '/limit',
          func: 'runJS_reloadPage()'
        })
        // 授信后重新获取账单信息
        getPayProduct()
      }, 1500)
    })
    .catch(() => {
      loadingRef.value.show = false
    })
}
// 通讯录回调
const getPhoneInfo = data => {
  if (data && data.length > 0) {
    saveContacts({ contacts: data }).then(res => {
      // store.dispatch("GetInfo");
      // userStore.GetInfo();
      proxy.$sendMessageToApp('reloadUser')
    })
  }
  if (currentPay.value.creditInfo.creditStatus === 'NON') {
    // 发起授信
    submiCreditQuota()
  } else {
    // 发起用信
    resultSubmit()
  }
}
// 经纬度回调
const getLocationInfo = data => {}
// 发起授权
const authorizeGet = type => {
  if (type === 'getPhoneInfo') {
    // 通讯录
    // uni.postMessage({
    //   data: {
    //     action: "getPhoneInfo",
    //   },
    // });
    proxy.$sendMessageToApp('getPhoneInfo')
  } else {
    // 经纬度、
    // uni.postMessage({
    //   data: {
    //     action: "getLocationInfo",
    //   },
    // });
    proxy.$sendMessageToApp('getLocationInfo')
  }
}

const finishTime = () => {
  time.value = 0
}

const leftClikckFn = () => {
  if (time.value === 0) {
    onBackClick()
  } else {
    // 获取后端传的订单过期时间，使弹出框剩余时间和页面剩余时间保持一致
    getPayProduct()
    retainShow.value = true
  }
}

onMounted(() => {
  orderId.value = route.query.orderId
  orderSource.value = route.query.orderSource
  isPoint.value = route.query.isPoint === 'true'
  
  getPayProduct()
  // 注册支付结果桥
  //window.payClient = payClient
  // window.getPhoneInfo = getPhoneInfo;
  // window.getLocationInfo = getLocationInfo;
  proxy.$receiveMessageFromApp('payClient', payResult)
  proxy.$receiveMessageFromApp('getPhoneInfo', getPhoneInfo)
  proxy.$receiveMessageFromApp('getLocationInfo', getLocationInfo)
  // store.dispatch("GetInfo");
  userStore.GetInfo()
})
// 下拉刷新
const onRefresh = () => {
  getPayProduct()
}
</script>

<style lang="scss" scoped>
.cashier-page {
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  // position: absolute;
  &-context {
    flex-grow: 1;
    overflow: hidden;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    background: #f4f4f4;
    .amount-time {
      background: #ffffff;
      border-radius: 4px;
      margin: 10px;
      padding: 20px 0;
      text-align: center;
      .amount {
        font-size: 28px;
        font-family: PingFang-SC-Bold, PingFang-SC;
        font-weight: bold;
        color: #e9362e;
        line-height: 40px;
        .price-icon {
          font-size: 15px;
        }
      }
      .time {
        font-size: 12px;
        font-family: PingFangSC-Regular, PingFang SC;
        font-weight: 400;
        color: #666666;
        line-height: 22px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    }
    .bottom-confirm {
      width: calc(100% - 32px);
      position: fixed;
      // padding-bottom: constant(safe-area-inset-bottom); /*兼容 IOS<11.2*/
      // padding-bottom: env(safe-area-inset-bottom); /*兼容 IOS>11.2*/
      bottom: 0;
      background: #ffffff;
      padding: 0 16px;
      .agreement {
        display: flex;
        font-size: 12px;
        align-items: center;
        line-height: 22px;
        margin-top: 7px;
        padding-bottom: 5px;
        .agree {
          margin-left: 3px;
        }
        .highlight {
          display: inline-block;
        }
      }
      .pay-btn {
        text-align: center;
        height: 40px;
        border-radius: 20px;
        font-size: 14px;
        font-family: PingFangSC-Regular, PingFang SC;
        font-weight: 400;
        color: #ffffff;
        line-height: 40px;
        margin-top: 5px;
        margin-bottom: 10px;
      }
      .pay-btn.disabled {
        background: #dddddd;
      }
    }
    .bottom-confirm.iphonex {
      padding-bottom: 34px;
    }
    .pay-list {
      margin: 0 10px;
      .pay-item {
        border-radius: 4px;
        .title {
          display: flex;
          justify-content: space-between;
          align-items: center;
          img {
            width: 16px;
            height: 16px;
          }
        }
      }
      .pay-item + .pay-item {
        margin-top: 10px;
      }
    }
  }
  .agrenmnet-title {
    padding: 16px 0;
    text-align: center;
    font-size: 16px;
    font-family: PingFang-SC-Bold, PingFang-SC;
    font-weight: bold;
    color: #363636;
    line-height: 22px;
  }
  .agrenment-item {
    padding: 10px 0;
    text-align: center;
    font-size: 14px;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    color: #222222;
    line-height: 20px;
  }
}
.retain-context {
  background: #ffffff;
  padding: 20px;
  .title {
    font-size: 16px;
    font-family: PingFang-SC-Bold, PingFang-SC;
    font-weight: bold;
    color: #222222;
    line-height: 22px;
    text-align: center;
  }
  .tips {
    font-size: 13px;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    color: #666666;
    line-height: 18px;
    margin-top: 10px;
  }
  .btn-group {
    display: flex;
    margin-top: 26px;
    .btn {
      width: 90px;
      height: 32px;
      border-radius: 16px;
      font-size: 14px;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      line-height: 32px;
      text-align: center;
    }
    .btn.pay {
      color: #ffffff;
    }
    .btn.back {
      background: #eeeeee;
      color: #333333;
      margin-left: 13px;
    }
  }
}
.cell_box {
  border-radius: 4px;
  margin: 10px;
  padding: 10px;
  background: #ffffff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  .name {
    flex-shrink: 0;
    color: #333;
    font-size: 14px;
  }
  .txt_box {
    flex: 1;
    display: flex;
    align-items: center;
    .a_input {
      text-align: right;
      font-size: 14px;
      width: 100%;
      color: #333;
    }
  }
}
</style>
