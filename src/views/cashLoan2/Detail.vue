<template>
  <div class="borrow-money-detail-page">
    <navigation-bar
      class="white-bar"
      pageName="闪趣购"
      :onLeftClickFn="onBackClick"
    ></navigation-bar>
    <van-notice-bar
      left-icon="volume"
      color="#FF7A00"
      background="rgba(255,158,13,0.1)"
      text="温馨提示:谨防诈骗，提现时我方不会要求您向任何个人/公司转账汇款;严禁贷款资金涉足股市、债券、期货及理财市场"
    />
    <div class="borrow-money-detail-page-content">
      <template v-if="confirmAmountFlag">
        <div class="borrow-money-amount">
          <div class="borrow-money-amount-title">借款金额（元）</div>
          <div class="amount-list">
            <div class="list-item">
              <span>￥</span>
              <div class="input-wrapper">
                <input v-model="amount" @blur="handleBlurInput" />
                <span v-if="!amount && amount != 0" class="placeholder-text"
                  >请输入1000的整数倍</span
                >
                <!-- <span v-if="!amount" class="placeholder-text-2">1000</span>
                <span v-if="!amount" class="placeholder-text-3">的整数倍</span> -->
              </div>
            </div>
            <div class="amount-tips">（最高额度{{ quotaData.ultimaCash }}）</div>
            <!-- <div
              v-for="item in extraUltimaCashList"
              :key="item"
              :class="`amount-list-item ${amount === item ? 'active' : ''}`"
              @click="checkAmount(item)"
            >
              ￥{{ item }}
            </div> -->
          </div>
        </div>
        <!-- <integral-wrapper
          :need-integral="needIntegral"
          :integral-data="integralData"
          @updateChecked="updateChecked"
        /> -->
        <div class="trial-info">
          <div class="trial-periods">
            <div class="trial-data hcsp55">
              <div class="trial-l">应付详情</div>
              <div class="trial-r" @click="handleRepaymentPlan">
                每期应还{{ formatMoney(checkedPeriod.productResponse.monthlyPayment) }}
                <img class="arrow-icon" src="@/assets/icons/icon-arrow.png" />
              </div>
            </div>
            <div class="hcsp55">
              <div class="trial-l">借款期数</div>
              <div class="trial-r" @click="periodsArrowDown = true">
                {{
                  checkedPeriod.productResponse.termType === 'DAY'
                    ? new Decimal(checkedPeriod.productResponse.termTypeValue).mul(
                        checkedPeriod.productResponse.term
                      ) + '天'
                    : new Decimal(checkedPeriod.productResponse.termTypeValue).mul(
                        checkedPeriod.productResponse.term
                      ) + '个月'
                }}
                <!-- 请选择 -->

                <img class="arrow-icon" src="@/assets/icons/icon-arrow.png" />
                <!-- <img
                  v-if="periodsArrowDown"
                  class="arrow-icon"
                  src="@/assets/icons/icon-arrow-top.png"
                />
                <img v-else class="arrow-icon" src="@/assets/icons/icon-arrow-down.png" /> -->
              </div>
            </div>
            <!-- <div class="periods-num solid-top solid-bottom">
              <div
                v-for="(item, index) in trialData"
                :key="index"
                :class="`num-item ${
                  item.productResponse.subProductId === checkedPeriod.productResponse.subProductId
                    ? 'active'
                    : ''
                }`"
                @click="checkedPeriod = item"
              >
                {{
                  item.productResponse.termType === 'DAY'
                    ? new Decimal(item.productResponse.termTypeValue).mul(
                        item.productResponse.term
                      ) + '天'
                    : new Decimal(item.productResponse.termTypeValue).mul(
                        item.productResponse.term
                      ) + '个月'
                }}
              </div>
            </div> -->
            <!-- &nbsp;x {{ item.productResponse.term }} -->
          </div>
          <div class="hcsp55 solid-bottom">
            <div class="trial-l">借款用途</div>
            <div class="trial-r" @click="showLoanUsage = true">
              {{ form.orderPreInfo.loanUsage }}
              <img class="arrow-icon" src="@/assets/icons/icon-arrow.png" />
            </div>
          </div>
          <div class="bank-account hcsp55">
            <div class="trial-l">收/还款账户</div>
            <div class="trial-r bank-wrap">
              <div v-if="checkedBank.bankName" class="bank" @click="onBankCard">
                <div :class="`bank-logo ${bankCode(checkedBank.bankName)}`"></div>
                <span
                  >{{ checkedBank.bankName }}({{ stringBankAccount(checkedBank.cardNoShort) }})
                </span>
              </div>
              <span v-else @click="onBankCard" class="text-col">请添加银行卡</span>
              <img class="arrow-icon" src="@/assets/icons/icon-arrow.png" />
            </div>
          </div>
        </div>
        <div class="trial-detail">
          <div class="hcsp55">
            <div class="trial-l">借款详情</div>
            <div class="trial-r" @click="onShowDetail">
              查看确认
              <img v-if="showDetail" class="arrow-icon" src="@/assets/icons/icon-arrow-top.png" />
              <img v-else class="arrow-icon" src="@/assets/icons/icon-arrow-down.png" />
            </div>
          </div>
          <div v-if="showDetail" class="trial-detail-content solid-top">
            <div class="group">
              <div class="group-label">借款金额</div>
              <div class="group-text">¥{{ formatMoney(amount) }}</div>
            </div>
            <div class="group">
              <div class="group-label">收款账户</div>
              <div class="group-text">
                {{ checkedBank.bankName }}({{ stringBankAccount(checkedBank.cardNoShort) }})
              </div>
            </div>
            <div class="group">
              <div class="group-label">初始年利率(单利)</div>
              <div class="group-text">{{ checkedPeriod.trialResponse.yearRate * 100 }}%</div>
            </div>
            <div class="group">
              <div class="group-label">还款方式</div>
              <div class="group-text">
                {{ form.orderPreInfo.repayTypeName }}
              </div>
            </div>
            <div class="group">
              <div class="group-label">还款日</div>
              <div class="group-text">
                <div class="p1">
                  <span v-if="checkedPeriod.productResponse.termType === 'MONTH'"
                    >每月{{
                      parseTime(checkedPeriod.trialResponse.repayPlan[0].dueTime, '{d}日')
                    }}，</span
                  >
                  首次还款{{
                    parseTime(checkedPeriod.trialResponse.repayPlan[0].dueTime, '{m}月{d}日')
                  }}
                </div>
                <div class="p2 scale">预计首期还贷日，具体以放款后还款计划为准</div>
              </div>
            </div>
            <div class="group">
              <div class="group-label">总利率</div>
              <div class="group-text">
                借满{{
                  checkedPeriod.productResponse.termTypeValue * checkedPeriod.productResponse.term
                }}
                {{ checkedPeriod.productResponse.termType === 'DAY' ? '天' : '个月' }}，共¥{{
                  formatMoney(checkedPeriod.trialResponse.repayAmount - form.orderPreInfo.amount)
                }}
              </div>
            </div>
            <div class="group">
              <div class="group-label">服务费</div>
              <div class="group-text">
                ¥{{ formatMoney(checkedPeriod.trialResponse.serviceFee) }}
              </div>
            </div>
            <div class="group">
              <div class="group-label">借款人</div>
              <div class="group-text">
                {{ showFirstName(userStore.info.custIdCard.name) }}
              </div>
            </div>
            <div class="group">
              <div class="group-label">证件类型</div>
              <div class="group-text">身份证</div>
            </div>
            <div class="group">
              <div class="group-label">证件号码</div>
              <div class="group-text">
                {{ plusXing(userStore.info.custIdCard.idcard, 1, 1) }}
              </div>
            </div>
          </div>
          <div class="hcsp55">
            <div class="group-label label-col">放款机构</div>
            <div class="group-text text-col">持牌金融机构(以最终放款结果为准)</div>
          </div>
        </div>
        <div class="mb-140 pl-12 pr-12">
          <div class="detail-image">
            <div class="detail-image-left">
              <span class="font-size-13">￥</span>
              <span class="font-size-26">{{ checkedPeriod?.trialResponse?.copyServiceFee }}</span>
            </div>
            <div class="detail-image-right">
              <div class="ml-6">
                <div class="font-size-16 text-bold mb-4">开通权益礼包</div>
                <div class="font-size-12">
                  畅享各项权益，省更多
                  <div class="more" @click="toLook()">点击查看 ></div>
                </div>
              </div>
              <div class="mr-8">
                <van-switch
                  v-model="equityChecked"
                  inactive-color="#AAAAAA"
                  active-color="#187CC9"
                  @change="changeCheck"
                />
              </div>
            </div>
          </div>
        </div>
      </template>
    </div>

    <div v-if="confirmAmountFlag" :class="`agreement-wrapper solid-top`">
      <div class="tips">请仔细阅读借款协议</div>
      <div class="agreement">
        <span class="grey">我已阅读并同意签署</span
        ><span class="highlight theme-text" @click="showAgreementList">《借款分期相关协议》</span>
        <van-checkbox v-model="checked" class="check-box" checked-color="#6E92FF"> </van-checkbox>
      </div>
      <div class="agreement-btn" @click="onSubmit">确认提交</div>
    </div>
    <div v-else :class="`agreement-wrapper`">
      <div :class="`agreement-btn ${integralChecked ? '' : 'disabled'}`" @click="onConfirmAmount">
        确认
      </div>
    </div>
    <van-popup
      v-model:show="periodsArrowDown"
      round
      position="bottom"
      :close-on-click-overlay="false"
      closeable
    >
      <div class="repayment-periods-content">
        <div class="title">借多久</div>
        <div class="repayment-periods-list">
          <div
            v-for="(item, index) in trialData"
            :key="index"
            :class="`num-item ${
              item.productResponse.subProductId === checkedPeriod.productResponse.subProductId
                ? 'active'
                : ''
            }`"
            @click="checkedPeriod = item"
          >
            {{
              item.productResponse.termType === 'DAY'
                ? new Decimal(item.productResponse.termTypeValue).mul(item.productResponse.term) +
                  '天'
                : new Decimal(item.productResponse.termTypeValue).mul(item.productResponse.term) +
                  '个月'
            }}
          </div>
        </div>
        <div class="repayment-periods-btn" @click="periodsArrowDown = false">确认</div>
      </div>
    </van-popup>
    <van-popup v-model:show="showLoanUsage" round position="bottom" closeable>
      <div class="loan-usage-content">
        <div class="title">请选择借款用途</div>
        <div class="decs">请选择实际资金用途，请勿用于购房、投资及各种非消费场景.</div>
        <div class="loan-usage-list">
          <div
            v-for="(item, index) in $global.LOANUSAGE_OPTIONS2"
            :key="index"
            :class="`item ${item.text === form.orderPreInfo.loanUsage ? 'active' : ''}`"
            @click="form.orderPreInfo.loanUsage = item.text"
          >
            {{ item.text }}
          </div>
        </div>
      </div>
    </van-popup>
    <agreement-component ref="AgreementListRef" :agreementList="agreementList" />
    <!-- <agreement-component ref="AgreementRef" v-model="showAgreementList" /> -->
    <!-- <van-popup
      v-model:show="showAgreement"
      safe-area-inset-top
      safe-area-inset-bottom
      :style="{ height: '100%', width: '100%'}"
    >
      <navigation-bar :isShowBack="false" pageName="贷款分期相关协议">
        <template #nav-left>
          <van-icon name="cross" size="22" class="text-gray" @click="showAgreement=false"/>
        </template>
      </navigation-bar>
      <iframe class="external-links" src="/credit-service.htm" scrolling="auto" frameborder="0" id="iframe"></iframe>
    </van-popup> -->
    <bank-card
      ref="bankCardRef"
      :list="bankCards"
      v-model="checkedBank"
      :channel-id="bankcardChnlId"
      :productId="productId"
      :bankCardStorage="bankCardStorage"
    ></bank-card>
    <repayment-plan
      ref="repaymentPlanRef"
      :trial-data="checkedPeriod"
      v-model="amount"
    ></repayment-plan>
    <sms-valid ref="smsValidRef" @validSucc="validSucc"></sms-valid>
    <limit-popup ref="limitPopupRef" @hideLimit="hideLimit" />
    <!-- 积分不足提示 -->
    <integral-tips ref="integralTipRef" />
    <benefit-iframe
      ref="benefitIframeRef"
      :equityUrl="checkedPeriod?.trialResponse?.equityUrl"
    ></benefit-iframe>
  </div>
</template>

<script setup name="cashLoanDetail2">
import { Decimal } from 'decimal.js'
import NavigationBar from '@/components/NavigationBar'
import { showFirstName, plusXing } from '@/utils/common'
import { bankCardList } from '@/api/bankcard'
import { getAgreenment } from '@/api/cashier'
import { trial, saveForm } from '@/api/borrow-money'
import { bankCode } from '@/constant/bank'
import { getChannelProtocol } from '@/api/base.js'
import { getIntegral, creditQuota2 } from '@/api/customer'
import RepaymentPlan from '../cashLoan/components/RepaymentPlan'
import SmsValid from '../cashLoan/components/SmsValid'
import IntegralWrapper from '../cashLoan/components/IntegralWrapper'
import BankCard from '../cashLoan/components/BankCard'
import LimitPopup from '../cashLoan/components/LimitPopup'
import IntegralTips from '../cashLoan/components/IntegralTips'
import AgreementComponent from './components/AgreementComponent'
import activeIcon from '@/assets/icons/cashier/active.png'
import inactiveIcon from '@/assets/icons/inactive-circle.png'
import { Toast, Dialog } from 'vant'
import { useUserStore } from '@/stores'
import fdAuthService from '@/utils/fdAuthService'
import BenefitIframe from '@/components/BenefitIframe'

const userStore = useUserStore()
const { proxy } = getCurrentInstance()
const store = useStore()
const router = useRouter()
const isIphoneX = window.isIphoneX

const route = useRoute()
const bankCards = ref([])
const amount = ref(null)
const needIntegral = computed(() => {
  return amount.value === 1000 ? 'L3' : 'L3'
})
const checked = ref(false)
const bankCardRef = ref(null)
const repaymentPlanRef = ref(null)
const AgreementListRef = ref(null) // 协议列表
const subProductId = ref(null)
const loanInfo = reactive({
  loanAmount: '',
  yearRate: '',
  loanMethod: '',
  bankCardId: ''
})
// 缓存的数据
const bankCardStorage = ref({})

const { loanAmount, yearRate, loanMethod, bankCardId } = toRefs(loanInfo)
provide('subProductId', subProductId)
provide('loanInfo', loanInfo)

const smsValidRef = ref(null)
const trialData = ref([])
const confirmAmountFlag = ref(false)
const bankcardChnlId = route.query.bankcardChnlId
const productId = route.query.productId || proxy.$global.CASHLOAN_PRODUCT
const channelIds = route.query.channelIds?.split(',')
let reloadTimes = null
const configData = ref([])
const integralRef = ref(null)
const limitPopupRef = ref(null)
const integralTipRef = ref(null)
const integralChecked = ref(true)
const data = reactive({
  form: {
    id: undefined,
    sid: undefined,
    verifyCode: undefined,
    productId: productId,
    orderPreInfo: {}
  },
  checkedBank: {},
  checkedPeriod: {},
  integralData: {},
  quotaData: {}
})
// 期数展开
const periodsArrowDown = ref(false)
// 借款用途
const showLoanUsage = ref(false)
const showDetail = ref(false)
const { form, checkedBank, checkedPeriod, integralData, quotaData } = toRefs(data)
const agreementList = ref([])

const equityChecked = ref(true)

const benefitIframeRef = ref(null)

const showAgreementList = async type => {
  const checkItem = trialData.value?.find(item => {
    return item.productResponse.term == checkedPeriod.value.productResponse.term
  })
  subProductId.value = checkItem.productResponse.subProductId
  loanAmount.value = amount.value
  yearRate.value = checkedPeriod.value.trialResponse.yearRate * 100
  loanMethod.value = checkedPeriod.value.productResponse.productId
  bankCardId.value = checkedBank.value.id
  await getChannelProtocol({
    custId: userStore.info ? userStore.info.id : null,
    channelId: 'C080'
  }).then(res => {
    console.log('协议列表', res.data)
    agreementList.value = res.data.agreementList
    AgreementListRef.value.showAgreementList = true
  })
}
// 检查认证回调
const checkAuthCallback = async () => {
  const result = await fdAuthService.checkAuthCallback({ type: 'fz' })
  if (!result.cached) return
  // 回显表单数据
  if (result.cached.bizData) {
    // 回显所有状态
    const bizData = result.cached.bizData
    form.value = bizData.form
    checkedBank.value = bizData.checkedBank
    checkedPeriod.value = bizData.checkedPeriod
    amount.value = bizData.amount
    checked.value = bizData.checked
    trialData.value = bizData.trialData
    showDetail.value = bizData.showDetail
    confirmAmountFlag.value = bizData.confirmAmountFlag
    periodsArrowDown.value = bizData.periodsArrowDown
    showLoanUsage.value = bizData.showLoanUsage
    integralChecked.value = bizData.integralChecked
    integralData.value = bizData.integralData
    quotaData.value = bizData.quotaData
    equityChecked.value = bizData.equityChecked
  }

  if (result.success) {
    // 认证成功，继续操作
    handleFaceNext()
  } else {
    Toast.fail('人脸识别失败，请重试')
  }
}
// U不申请开通，A申请开通
watch(equityChecked, val => {
  console.log('权益开通', val)
  if (val) {
    form.value.equityFlag = 'A'
  } else {
    form.value.equityFlag = 'U'
  }
})

onMounted(() => {
  // 个人积分(暂时不用 先注释)
  /* getIntegral().then(res => {
    integralData.value = res.data
  }) */
  creditQuota2({ requestType: 'query', id: productId }).then(res => {
    // res.data.ultimaCash = 5000
    quotaData.value = res.data
    if (sessionStorage.getItem('bankCardStorage')) {
      amount.value = JSON.parse(sessionStorage.getItem('bankCardStorage')).amount
    } else {
      amount.value = quotaData.value.ultimaCash
    }

    /* amount.value = 1000 */
    onConfirmAmount()
  })
  getBankCardList()
  // 检查认证回调
  checkAuthCallback()
})
// 返回触发
onActivated(() => {
  getBankCardList()
})

const onBackClick = () => {
  router.go(-1)
}
const onShowDetail = () => {
  showDetail.value = !showDetail.value
}
const stringBankAccount = accountNo => {
  if (accountNo) return accountNo.slice(accountNo.length - 4, accountNo.length)
}
const handleBlurInput = () => {
  if (!+amount.value || +amount.value % 1000 !== 0) {
    amount.value = null
    Toast('请输入1000的整数倍')
  }
  if (new Decimal(amount.value).greaterThan(new Decimal(quotaData.value.ultimaCash))) {
    amount.value = quotaData.value.ultimaCash
    Toast(`您最多可借${quotaData.value.ultimaCash}元`)
  }
  onConfirmAmount()
}
const handleRepaymentPlan = () => {
  repaymentPlanRef.value.show = true
}
const extraUltimaCashList = computed(() => {
  let arr = []
  if (quotaData.value && quotaData.value.ultimaCash) {
    let extraUltimaCash = quotaData.value.ultimaCash
    arr.push(extraUltimaCash)
    while (extraUltimaCash) {
      extraUltimaCash = extraUltimaCash - 1000
      if (extraUltimaCash >= 1000) arr.push(extraUltimaCash)
    }
  }
  //目前需求规定都是按照整数的来配,没有说不是整数的情况
  if (!arr.length) arr = [1000]
  return arr.reverse()
})
// 选择金额
const checkAmount = amountVal => {
  if (amountVal === 50000) {
    amount.value = amountVal
    limitPopupRef.value.show = true
  } else {
    amount.value = amountVal
    onConfirmAmount()
  }
}
// 隐藏提额说明
const hideLimit = () => {
  amount.value = quotaData.value.ultimaCash
}
// 确认金额
const onConfirmAmount = () => {
  if (!integralChecked.value) return
  if (amount.value <= quotaData.value.ultimaCash) {
    // if (amount.value * 10 * quotaData.value.limitRatio/100 > integralData.value.avaliableIntegral) {
    //   integralTipRef.value.show = true;
    // } else {
    //   // 发起细算
    //   trial({ amount: amount.value, productId: productId }).then((res) => {
    //     confirmAmountFlag.value = true;
    //     trialData.value = res.data;
    //     checkedPeriod.value = res.data[0];
    //     form.value.orderPreInfo = checkedPeriod.value.productResponse;
    //     form.value.orderPreInfo.loanUsage = "个人日常消费";
    //     form.value.orderPreInfo.amount = amount.value;
    //   });
    // }
    trial({ amount: amount.value, productId: productId }).then(res => {
      console.log('细算结果', res.data)
      res.data.forEach(item => {
        item.trialResponse.copyServiceFee = item.trialResponse.serviceFee
      })
      confirmAmountFlag.value = true
      trialData.value = res.data
      if (sessionStorage.getItem('bankCardStorage')) {
        checkedPeriod.value = JSON.parse(sessionStorage.getItem('bankCardStorage')).checkedPeriod
        form.value.orderPreInfo = checkedPeriod.value.productResponse
        form.value.orderPreInfo.loanUsage = JSON.parse(
          sessionStorage.getItem('bankCardStorage')
        ).loanUsage
        sessionStorage.removeItem('bankCardStorage')
      } else {
        checkedPeriod.value = res.data[0]
        form.value.orderPreInfo = checkedPeriod.value.productResponse
        form.value.orderPreInfo.loanUsage = '个人日常消费'
      }

      form.value.orderPreInfo.amount = amount.value
      form.value.equityFlag = 'A'
    })
  } else {
    Toast('您当前可用现金额度不足' + amount.value)
  }
}
// 打开银行窗口
const onBankCard = () => {
  bankCardStorage.value = {
    amount: amount.value,
    checkedPeriod: checkedPeriod.value,
    loanUsage: form.value.orderPreInfo.loanUsage
  }
  bankCardRef.value.show = true
}
// 绑定银行卡
const toBindCardBill = bankCard => {
  router.push({
    path: '/my/bankcard/add',
    query: {
      channelId: bankcardChnlId,
      type: 'QUICKPAY',
      productId: productId,
      bankCard: JSON.stringify(bankCard)
    }
  })
}
const checkSigned = bankCard => {
  let allSigned = true
  bankCard.shouldSign?.forEach(item => {
    if (!bankCard.signed.includes(item)) allSigned = false
  })
  return allSigned
}
const onSubmit = async () => {
  if (userStore.info.hasVip) {
    if (amount.value) {
      if (checked.value) {
        if (checkedBank.value.id) {
          if (!checkSigned(checkedBank.value)) {
            toBindCardBill(checkedBank.value)
            return
          }
          form.value.id = checkedBank.value.id
          form.value.sid = checkedBank.value.sid
          form.value.equityPreviewUrl = checkedPeriod.value.trialResponse.equityUrl

          try {
            // 保存当前状态
            const currentState = {
              form: form.value,
              checkedBank: checkedBank.value,
              checkedPeriod: checkedPeriod.value,
              amount: amount.value,
              checked: checked.value,
              trialData: trialData.value,
              showDetail: showDetail.value,
              confirmAmountFlag: confirmAmountFlag.value,
              periodsArrowDown: periodsArrowDown.value,
              showLoanUsage: showLoanUsage.value,
              integralChecked: integralChecked.value,
              integralData: integralData.value,
              quotaData: quotaData.value,
              equityChecked: equityChecked.value
            }
            const keys = (import.meta.env.VITE_APP_ENV == 'staging' || import.meta.env.VITE_APP_ENV =='development')? 
            ['ACCOUNT_AUTH','FACE_RECOGNITION','INFO_AUTHORIZATION'] :
            ['ACCOUNT_AUTH','FACE_RECOGNITION','INFO_AUTHORIZATION','TONGLIAN_PERSON_LOAN_CONTRACT']

            /* const keys = [
              'ACCOUNT_AUTH',
              'FACE_RECOGNITION',
              'INFO_AUTHORIZATION',
              'TONGLIAN_PERSON_LOAN_CONTRACT'
            ] */

            // 调用人脸识别服务
            const result = await fdAuthService.startIdentityAuth({
              keys: keys,
              bizData: currentState, // 保存当前状态，用于回显
              type: 'fz'
            })
            if (!result.success) {
              Toast.fail(result.error || '启动认证失败')
              return
            }

            if (!result.needAuth) {
              if (result.agreementNeedFace) {
                // 如果协议需要人脸识别，则人脸识别过了是不需要弹验证码的
                handleFaceNext()
              } else {
                smsValidRef.value.show = true
                smsValidRef.value.getCode()
              }
            }
          } catch (error) {
            Toast('启动认证失败，请重试')
          }
        } else {
          Toast('请选择收款账户')
        }
      } else {
        Toast('请阅读协议并同意')
      }
    } else {
      Toast('请输入金额')
    }
  } else {
    Toast('请先购买会员')
  }
}

const handleFaceNext = () => {
  validSucc('FACEPASS')
}

// 发起借款
const validSucc = code => {
  form.value.verifyCode = code
  // form.value.integral = amount.value * 10 * quotaData.value.limitRatio/100;
  saveForm(form.value)
    .then(res => {
      smsValidRef.value.show = false
      router.replace('/cash-loan-finish')
    })
    .catch(() => {
      smsValidRef.value.show = false
    })
}
const getBankCardList = async () => {
  // 查询银行卡列表
  bankCardList({
    pageNum: 1,
    pageSize: 100,
    productId,
    channelIds,
    bankCardType: 'QUICKPAY'
  }).then(res => {
    bankCards.value = res.data
    if (res.data.length > 0) {
      checkedBank.value = res.data[0]
    }
  })
}
const updateChecked = val => {
  integralChecked.value = val
}

const toLook = () => {
  benefitIframeRef.value.show = true
}

const changeCheck = val => {
  if (!val) {
    Dialog.alert({
      title: '提示',
      message: '取消权益会影响借款审核，谨慎取消！！'
    })
    trialData.value.forEach(item => {
      item.trialResponse.serviceFee = 0
    })
  } else {
    trialData.value.forEach(item => {
      item.trialResponse.serviceFee = item.trialResponse.copyServiceFee
    })
  }
}
</script>

<style lang="scss" scoped>
.borrow-money-detail-page {
  width: 100%;
  height: 100%;
  overflow: hidden;
  position: absolute;
  display: flex;
  flex-direction: column;
  background-repeat: no-repeat;
  background-size: 100% auto;
  box-sizing: border-box;
  &-content {
    flex-grow: 1;
    overflow: hidden;
    overflow-y: auto;
    // display: flex;
    // flex-direction: column;
    .borrow-money-amount {
      background: #ffffff;
      border-radius: 8px;
      padding: 21px 20px 14px 20px;
      margin: 12px;
      &-title {
        font-size: 17px;
        font-weight: 500;
        color: #363636;
      }
      .tips {
        margin-top: 10px;
        font-size: 12px;
        font-family: PingFang-SC-Medium, PingFang-SC;
        font-weight: 500;
        color: #909090;
        line-height: 17px;
      }
      .money-wrapper {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 15px 0 12px 0;
        .amount {
          .amount-icon {
            font-size: 22px;
            font-family: PingFangSC-Semibold, PingFang SC;
            font-weight: 600;
            color: #363636;
          }
          .amount-number {
            height: 43px;
            font-size: 36px;
            font-family: SFPro-Medium, SFPro;
            font-weight: 500;
            color: #363636;
          }
        }
        img {
          width: 20px;
          height: 20px;
          display: block;
        }
      }
      .amount-list {
        // display: flex;
        // justify-content: space-between;
        gap: 10px;
        // flex-flow: row wrap;
        // overflow-x: auto;
        margin-top: 14px;
        margin-bottom: 5px;
        &-item {
          flex-shrink: 0;
          box-sizing: border-box;
          border: 1px solid #d1d1d1;
          height: 35px;
          width: 100px;
          margin-top: 10px;
          background: rgba(0, 0, 0, 0.03);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
          font-family: PingFangSC-Regular, PingFang SC;
          overflow: hidden;
        }
        &-item.active {
          padding-right: 10px;
          background: rgba(33, 206, 153, 0.1);
          color: #ff772b;
          border: 1px solid #ff772b;
          box-sizing: border-box;
          position: relative;
        }
        /* 三角形 */
        &-item.active::after {
          content: '';
          position: absolute;
          bottom: 0px;
          right: 0px;
          border-bottom: 18px solid #ff772b;
          border-left: 18px solid transparent;
        }

        /* 三角形勾 */
        &-item.active::before {
          content: '';
          position: absolute;
          width: 7px;
          height: 4px;
          background: transparent;
          bottom: 5px;
          right: 2px;
          border: 1px solid white;
          border-top: none;
          border-right: none;
          transform: rotate(-55deg);
          z-index: 9;
        }
        .mr-10 {
          margin-right: 10px;
        }
        .list-item {
          font-size: 15px;
          color: #333333;
          display: flex;
          align-items: end;
        }
        .input-wrapper {
          width: 70vw;
          height: 20px;
          line-height: 20px;
          font-size: 18px;
          font-family: Arial, Arial;
          font-weight: 400;
          position: relative;
          margin-left: 2px;
        }
        .input-wrapper input {
          background: transparent;
          outline: none;
        }
        .input-wrapper input::placeholder {
          color: transparent;
        }
        .placeholder-text,
        .placeholder-text-2,
        .placeholder-text-3 {
          position: absolute;
          pointer-events: none;
          color: #666666;
          left: 0px;
          top: 50%;
          transform: translateY(-50%);
        }
        .placeholder-text-2 {
          left: 56px;
          color: #333333;
        }
        .placeholder-text-3 {
          left: 95px;
          color: #666666;
        }
        .amount-tips {
          height: 18px;
          font-family: Arial, Arial;
          font-weight: 400;
          font-size: 15px;
          color: #666666;
          line-height: 18px;
          margin-top: 10px;
        }
      }
    }
    .integral-explain {
      padding: 16px;
      padding-right: 13px;
      margin: 12px;
      margin-top: 0;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 15px;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      color: #363636;
      background: #ffffff;
      border-radius: 8px;
      span {
        margin-right: 2px;
      }
    }
    .trial-info {
      background: #ffffff;
      border-radius: 8px;
      margin: 12px;
      margin-top: 10px;
      .periods-num {
        padding: 11px 0;
        display: flex;
        justify-content: flex-start;
        margin-left: 17px;
      }
    }
    .trial-detail {
      background: #ffffff;
      border-radius: 8px;
      margin: 12px;
      margin-top: 0;
      /* margin-bottom: 140px; */
      .trial-detail-content {
        .group {
          display: flex;
          justify-content: space-between;
          padding: 12px 15px;
          font-size: 14px;
          font-family: PingFangSC-Regular, PingFang SC;
          &-label {
            color: #666666;
          }
          &-text {
            color: #27343d;
            text-align: right;
            .p2.scale {
              margin-top: 2px;
              font-size: 11px;
              font-weight: 400;
              // transform: scale(0.9);
              transform-origin: right top;
              color: #9f9f9f;
            }
          }
        }
      }
    }
    .arrow-icon {
      width: 12px;
      height: 12px;
    }
    .hcsp55 {
      height: 55px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 15px;
      font-size: 15px;
      font-family: Arial, Arial;
      font-weight: 400;
      color: #646363;
      border-bottom: 1px solid rgba(0, 0, 0, 0.06);
      .bank-wrap {
        display: flex;
        align-items: center;
        .bank {
          display: flex;
          align-items: center;
          .bank-logo {
            width: 18px;
            height: 18px;
            margin-right: 2px;
          }
        }
      }
      .trial-r {
        color: #27343d;
      }
      .label-col {
        color: #333333;
      }
      .text-col {
        color: #646363;
      }
    }
    .hcsp55::after {
      content: ' ';
      width: 200%;
      height: 200%;
      position: absolute;
      top: 0;
      left: 0;
      border-radius: inherit;
      transform: scale(0.5);
      transform-origin: 0 0;
      pointer-events: none;
      box-sizing: border-box;
    }
  }
  .agreement-wrapper.opacity {
    opacity: 0.6;
  }
  .agreement-wrapper {
    position: fixed;
    bottom: 0;
    left: 0;
    width: calc(100% - 26px);
    background: #ffffff;
    padding: 12px;
    border-radius: 16px 16px 0 0;
    .tips {
      font-size: 14px;
      font-weight: 400;
      font-family: Arial, Arial;
      transform: scale(0.9);
      transform-origin: left top;
      color: #ff2c2c;
      margin: 4px 0 0 8px;
    }
    .agreement {
      margin-top: 14px;
      margin-left: 8px;
      display: flex;
      align-items: center;
      position: relative;
      .img-icon {
        width: 15px;
        height: 15px;
        flex-shrink: 0;
      }
      .grey {
        margin-left: 2px;
        font-size: 14px;
        font-weight: 400;
        color: #8e8e8e;
      }
      .highlight {
        font-size: 14px;
        color: #27343d;
      }
      .check-box {
        position: absolute;
        top: -20px;
        right: 8px;
        width: 24px;
        height: 24px;
        /* background-color: pink; */
        .img-icon {
          width: 100%;
          height: 100%;
        }
      }
    }
    .agreement-btn {
      margin-top: 7px;
      height: 45px;
      line-height: 45px;
      text-align: center;
      border-radius: 22px;
      font-size: 18px;
      font-weight: 500;
      color: #ffffff;
      background: #6e92ff;
    }
    .agreement-btn.disabled {
      background: #d1d1d1 !important;
      color: #ffffff;
    }
  }
  .agreement-wrapper.iphonex {
    padding-bottom: 64px;
  }
}
.repayment-periods-content {
  padding: 0 20px 40px;
  .title {
    margin: 16px 0 12px;
    height: 18px;
    font-size: 16px;
    font-weight: 500;
    font-family: Inter, Inter;
    color: #333333;
  }
  .repayment-periods-list {
    display: flex;
    width: 100%;
    overflow-x: auto;
    white-space: nowrap;
    .num-item {
      width: 90px;
      height: 97px;
      border-radius: 8px;
      font-size: 18px;
      font-weight: 400;
      font-family: Arial, Arial;
      color: #333333;
      flex-shrink: 0;
      display: flex;
      justify-content: center;
      align-items: center;
      border: 1px solid rgba(0, 0, 0, 0.15);
      background: #f6f7f9;
      margin-right: 10px;
      // box-sizing: border-box;
      // border: 1px solid #d1d1d1;
      // height: 35px;
      // width: 100px;
      // border-radius: 10px;
      // overflow: hidden;
      // background: url('@/assets/icons/borrow-money/period-bg.png') no-repeat;
      // background-size: 100% 100%;
      // text-align: center;
      // line-height: 35px;
      // color: #363636;
      // font-size: 15px;
      // margin-right: 10px;
    }
    .num-item:last-child {
      margin-right: 0;
    }
    .num-item.active {
      color: #6e92ff;
      border: 1px solid #6e92ff;
      background: rgba(110, 146, 255, 0.21);
      // background: rgba(33, 206, 153, 0.1);
      // color: #ff772b;
      // border: 1px solid #ff772b;
      // box-sizing: border-box;
      // position: relative;width: 47px;
      // color: #6e92ff;
    }
    // /* 三角形 */
    // .num-item.active::after {
    //   content: '';
    //   position: absolute;
    //   bottom: 0px;
    //   right: 0px;
    //   border-bottom: 18px solid #ff772b;
    //   border-left: 18px solid transparent;
    // }

    // /* 三角形勾 */
    // .num-item.active::before {
    //   content: '';
    //   position: absolute;
    //   width: 7px;
    //   height: 4px;
    //   background: transparent;
    //   bottom: 5px;
    //   right: 2px;
    //   border: 1px solid white;
    //   border-top: none;
    //   border-right: none;
    //   transform: rotate(-55deg);
    //   z-index: 9;
    // }
  }
  .repayment-periods-btn {
    height: 42px;
    font-size: 20px;
    font-weight: 400;
    font-family: Arial, Arial;
    color: #ffffff;
    margin-top: 12px;
    border-radius: 75px;
    background: #6e92ff;
    text-align: center;
    line-height: 42px;
  }
}
.loan-usage-content {
  padding: 0 8px 26px;
  .title {
    font-size: 16px;
    font-weight: 500;
    font-family: Inter, Inter;
    color: #333333;
    line-height: 18px;
    padding: 16px 0 10px 10px;
    text-align: left;
  }
  .decs {
    font-size: 12px;
    font-weight: 400;
    font-family: Arial, Arial;
    color: rgba(102, 102, 102, 0.74);
    text-align: left;
    margin-left: 10px;
  }
  .loan-usage-list {
    margin: 11px 2px;
    display: flex;
    flex-direction: column;
    // justify-content: space-between;
    // flex-flow: wrap;
    .item {
      // box-sizing: border-box;
      // border: 1px solid #d1d1d1;
      // width: 168px;
      height: 19px;
      // border-radius: 10px;
      overflow: hidden;
      line-height: 19px;
      text-align: left;
      font-size: 18px;
      font-weight: 400;
      font-family: Arial, Arial;
      color: #666666;
      padding-left: 12px;
      // background: url('@/assets/icons/borrow-money/loan-usage-bg.png');
      // background-size: 100% 100%;
      margin-bottom: 19px;
    }
    .item.active {
      height: 44px;
      line-height: 44px;
      background: rgba(110, 146, 255, 0.18);
      border-radius: 6px 6px 6px 6px;
      // color: #ff772b;
      // border: 1px solid #ff772b;
      // box-sizing: border-box;
      position: relative;
    }
    /* 三角形 */
    .item.active::after {
      content: '';
      width: 22px;
      height: 22px;
      position: absolute;
      top: 50%;
      right: 0px;
      margin-top: -11px;
      margin-right: 18px;
      background: url('@/assets/icons/item-active.png');
      background-size: 100% 100%;
      // border-bottom: 18px solid #ff772b;
      // border-left: 18px solid transparent;
    }

    /* 三角形勾 */
    // .item.active::before {
    //   content: '';
    //   position: absolute;
    //   width: 7px;
    //   height: 4px;
    //   background: transparent;
    //   bottom: 5px;
    //   right: 2px;
    //   border: 1px solid white;
    //   border-top: none;
    //   border-right: none;
    //   transform: rotate(-55deg);
    //   z-index: 9;
    // }
  }
}

.detail-image {
  width: 100%;
  height: 70px;
  background: url('@/assets/images/cash-loan2/detail_bg.png');
  background-size: 100% 100%;
  color: #187cc9;
  display: flex;

  &-left {
    height: 70px;
    padding-left: 6px;
    padding-right: 11px;
    line-height: 70px;
    background: url('@/assets/images/cash-loan2/detail_left.png');
    background-size: 100% 100%;
    font-weight: bold;
  }
  &-right {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: space-between;
    .more {
      display: inline-block;
      padding: 1px 4px;
      margin-left: 4px;
      background-color: #187cc9;
      color: #fff;
      border-radius: 8px;
      font-size: 10px;
      font-weight: 400;
    }
  }
}
</style>
