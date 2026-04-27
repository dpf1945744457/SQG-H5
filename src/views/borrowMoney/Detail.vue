<template>
  <div class="borrow-money-detail-page">
    <navigation-bar
      class="white-bar"
      pageName="借钱"
      :onLeftClickFn="onBackClick"
      :style="{ background: 'inherit', color: 'white', border: 'none' }"
    ></navigation-bar>
    <div class="borrow-money-detail-page-content" :class="{ 'iphonex-bottom': false }">
      <div class="borrow-money-amount">
        <div class="borrow-money-amount-title">借多少</div>
        <div class="input-wrapper solid-bottom padding-bottom-sm">
          <span class="amount-icon">¥</span>
          <input
            class="input"
            maxlength="6"
            v-model="amount"
            placeholder="最高可借200000"
            type="number"
            pattern="[0-9]*"
          />
        </div>
        <div class="tips">单笔可借1000-200000元，请输入100的整数倍</div>
      </div>
      <template v-if="trialData.length > 0">
        <div v-if="!showDetail" class="trial-info">
          <div class="trial-periods">
            <div class="hcsp55">
              <div class="trial-l">借多久</div>
              <div class="trial-r">
                {{ checkedPeriod.productResponse.term }}个月
                <img
                  v-if="periodsArrowDown"
                  class="arrow-icon"
                  src="@/assets/icons/icon-arrow-top.png"
                />
                <img v-else class="arrow-icon" src="@/assets/icons/icon-arrow-down.png" />
              </div>
            </div>
            <div class="periods-num solid-top solid-bottom">
              <div
                v-for="(item, index) in trialData"
                :key="index"
                :class="`num-item ${
                  item.productResponse.term === checkedPeriod.productResponse.term
                    ? 'active text-[#1c2a39]'
                    : ''
                }`"
                @click="checkedPeriod = item"
              >
                {{ item.productResponse.term }}个月
              </div>
            </div>
          </div>
          <div class="trial-data hcsp55 solid-bottom">
            <div class="trial-l">怎么还</div>
            <div class="trial-r" @click="handleRepaymentPlan">
              每月应还{{ formatMoney(checkedPeriod.productResponse.monthlyPayment) }}
              <img class="arrow-icon" src="@/assets/icons/icon-arrow.png" />
            </div>
          </div>
          <div class="bank-account hcsp55">
            <div class="trial-l">收款账户</div>
            <div class="trial-r bank-wrap">
              <div v-if="checkedBank.bankName" class="bank" @click="onBankCard">
                <div :class="`bank-logo ${bankCode(checkedBank.bankName)}`"></div>
                <span
                  >{{ checkedBank.bankName }}({{ stringBankAccount(checkedBank.cardNoShort) }})
                </span>
              </div>
              <span v-else @click="onBankCard" class="text-gray">请添加银行卡</span>
              <img class="arrow-icon" src="@/assets/icons/icon-arrow.png" />
            </div>
          </div>
        </div>
        <div class="trial-detail">
          <div class="hcsp55">
            <div class="trial-l">借款用途</div>
            <div class="trial-r" @click="showLoanUsage = true">
              {{ form.orderPreInfo.loanUsage }}
              <img class="arrow-icon" src="@/assets/icons/icon-arrow.png" />
            </div>
          </div>
          <div class="hcsp55">
            <div class="trial-l">借款详细</div>
            <div class="trial-r" @click="onShowDetail">
              查看确认
              <img v-if="showDetail" class="arrow-icon" src="@/assets/icons/icon-arrow-top.png" />
              <img v-else class="arrow-icon" src="@/assets/icons/icon-arrow-down.png" />
            </div>
          </div>
          <div v-if="showDetail" class="trial-detail-content solid-top">
            <div class="group">
              <div class="group-label">借款金额</div>
              <div class="group-text">¥{{ formatMoney(form.orderPreInfo.amount) }}</div>
            </div>
            <div class="group">
              <div class="group-label">收款账户</div>
              <div class="group-text">
                {{ checkedBank.bankName }}({{ stringBankAccount(checkedBank.cardNoShort) }})
              </div>
            </div>
            <div class="group">
              <div class="group-label">初始年利率(单利)</div>
              <div class="group-text">{{ checkedPeriod.trialResponse.yearRate }}%</div>
            </div>
            <div class="group">
              <div class="group-label">还款方式</div>
              <div class="group-text">每月等额</div>
            </div>
            <div class="group">
              <div class="group-label">还款日</div>
              <div class="group-text">
                <div class="p1">
                  每月{{ parseTime(checkedPeriod.trialResponse.repayPlan[0].dueTime, '{d}日') }}，
                  首次还款{{
                    parseTime(checkedPeriod.trialResponse.repayPlan[0].dueTime, '{m}月{d}日')
                  }}
                </div>
                <div class="p2 scale">预计首期还款日，具体以放款后还款计划为准</div>
              </div>
            </div>
            <div class="group">
              <div class="group-label">总利率</div>
              <div class="group-text">
                借满{{ checkedPeriod.productResponse.term }}个月，共¥{{
                  formatMoney(checkedPeriod.trialResponse.repayAmount - form.orderPreInfo.amount)
                }}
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
        </div>
      </template>
    </div>
    <div v-if="trialData.length > 0" :class="`agreement-wrapper solid-top ${isIphoneX ? '' : ''}`">
      <div class="tips">请仔细阅读借款协议</div>
      <div class="agreement">
        <van-checkbox v-model="checked">
          <template #icon="props">
            <img class="img-icon" :src="props.checked ? activeIcon : inactiveIcon" />
          </template>
        </van-checkbox>
        <span class="grey">我已阅读并同意签署</span
        ><span class="highlight text-[#1c2a39]" @click="showAgreement = true"
          >《贷款分期相关协议》</span
        >
      </div>
      <div class="agreement-btn theme-bg" @click="onSubmit">确认借款</div>
    </div>
    <van-popup v-model:show="showLoanUsage" round position="bottom" closeable>
      <div class="loan-usage-content">
        <div class="title">请选择借款原因</div>
        <div class="decs">请选择实际资金用途，请勿用于购房、投资及各种非消费场景</div>
        <div class="loan-usage-list">
          <div
            v-for="(item, index) in $global.LOANUSAGE_OPTIONS2"
            :key="index"
            :class="`item ${item.text === form.orderPreInfo.loanUsage ? 'active text-[#1c2a39]' : ''}`"
            @click="form.orderPreInfo.loanUsage = item.text"
          >
            {{ item.text }}
          </div>
        </div>
      </div>
    </van-popup>
    <van-popup
      v-model:show="showAgreement"
      safe-area-inset-top
      safe-area-inset-bottom
      :style="{ height: '100%', width: '100%' }"
    >
      <navigation-bar :isShowBack="false" pageName="贷款分期相关协议">
        <template #nav-left>
          <van-icon name="cross" size="22" class="text-gray" @click="showAgreement = false" />
        </template>
      </navigation-bar>
      <iframe
        class="external-links"
        src="/credit-service.htm"
        scrolling="auto"
        frameborder="0"
        id="iframe"
      ></iframe>
    </van-popup>
    <bank-card ref="bankCardRef" :list="bankCards" v-model="checkedBank"></bank-card>
    <repayment-plan
      ref="repaymentPlanRef"
      :trial-data="checkedPeriod"
      v-model="amount"
    ></repayment-plan>
    <sms-valid ref="smsValidRef" @validSucc="validSucc"></sms-valid>
  </div>
</template>

<script setup name="borrowMoneyDetail">
import NavigationBar from '@/components/NavigationBar'
import { showFirstName, plusXing } from '@/utils/common'
import { bankCardList } from '@/api/bankcard'
import { getAgreenment } from '@/api/cashier'
import RepaymentPlan from './components/RepaymentPlan'
import SmsValid from './components/SmsValid'
import { trial, saveForm } from '@/api/borrow-money'
import BankCard from './components/BankCard'
import { bankCode } from '@/constant/bank'
import activeIcon from '@/assets/images/active.png'
import inactiveIcon from '@/assets/icons/inactive-circle.png'
import { Toast } from 'vant'
const { proxy } = getCurrentInstance()
const store = useStore()
const router = useRouter()
const isIphoneX = window.isIphoneX
import { useUserStore } from '@/stores'
const userStore = useUserStore()

const route = useRoute()
const bankCards = ref([])
const amount = ref(null)
const checked = ref(true)
const bankCardRef = ref(null)
const repaymentPlanRef = ref(null)
const showAgreement = ref(false)
const smsValidRef = ref(null)
const trialData = ref([])
const agreementUrl = ref('')
const ultimaEncash = localStorage.getItem('ultimaEncash')
let reloadTimes = null
const data = reactive({
  form: {
    id: undefined,
    verifyCode: undefined,
    orderPreInfo: {
      amount: undefined,
      period: undefined,
      custName: userStore.info.custIdCard.name,
      loanUsage: '个人日常消费'
    }
  },
  checkedBank: {},
  checkedPeriod: {}
})
watch(
  amount,
  (newVal, oldVal) => {
    if (newVal) {
      clearTimeout(reloadTimes)
      reloadTimes = null
      reloadTimes = setTimeout(() => {
        getTrialData(newVal)
      }, 1500)
    }
  },
  { immediate: true, deep: true }
)

// 期数展开
const periodsArrowDown = ref(true)
// 借款用途
const showLoanUsage = ref(false)
const showDetail = ref(false)
const { form, checkedBank, checkedPeriod } = toRefs(data)

onMounted(() => {
  // 协议连接
  getAgreenment({ agreementType: '4' }).then(res => {})
})
// 返回触发
onActivated(() => {
  getBankCardList()
})
// 获取试算数据
const getTrialData = val => {
  if (val < 1000) {
    Toast('不能低于1000')
  } else {
    if (val <= Number(ultimaEncash) && val % 100 === 0) {
      trial({ amount: val }).then(res => {
        form.value.orderPreInfo.amount = val
        trialData.value = res.data
        checkedPeriod.value = res.data[res.data.length - 1]
        form.value.orderPreInfo.period = checkedPeriod.value.productResponse.term
      })
    } else if (val > Number(ultimaEncash)) {
      Toast({
        message: '不可超过您的现金可用额度，' + ultimaEncash,
        duration: 5000
      })
    } else {
      Toast('请输入100的整数倍')
    }
  }
}
const onBackClick = () => {
  router.go(-1)
}
const onShowDetail = () => {
  showDetail.value = !showDetail.value
}
const stringBankAccount = accountNo => {
  if (accountNo) return accountNo.slice(accountNo.length - 4, accountNo.length)
}
const handleRepaymentPlan = () => {
  repaymentPlanRef.value.show = true
}
// 打开银行窗口
const onBankCard = () => {
  bankCardRef.value.show = true
}
const onSubmit = () => {
  if (amount.value) {
    if (checked.value) {
      if (checkedBank.value.id) {
        form.value.id = checkedBank.value.id
        smsValidRef.value.show = true
        smsValidRef.value.getCode()
      } else {
        Toast('请选择收款账户')
      }
    } else {
      Toast('请阅读协议并同意')
    }
  } else {
    Toast('请输入金额')
  }
}
// 发起借款
const validSucc = code => {
  form.value.verifyCode = code
  saveForm(form.value)
    .then(res => {
      smsValidRef.value.show = false
      router.push('/borrow-money-finish')
    })
    .catch(() => {
      smsValidRef.value.show = false
    })
}
const getBankCardList = () => {
  // 查询银行卡列表
  bankCardList({ pageNum: 1, pageSize: 100, bankCardType: 'CREDIT' }).then(res => {
    bankCards.value = res.data
    if (res.data.length > 0) {
      res.data.map(item => {
        if (item.isDefault === 'Y') {
          checkedBank.value = item
        }
      })
    }
  })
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
  background: url('@/assets/images/borrow-money-detail-bg.png');
  background-repeat: no-repeat;
  background-size: 100% auto;
  :deep(.white-bar .center .page-title) {
    color: #ffffff;
  }
  &-content {
    flex-grow: 1;
    overflow: hidden;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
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
      .input-wrapper {
        margin-top: 13px;
        display: flex;
        align-items: flex-end;
        position: relative;
        .amount-icon {
          font-weight: 600;
          color: #363636;
          font-size: 22px;
          position: absolute;
          top: 9px;
        }
        input {
          width: 100%;
          font-size: 28px;
          padding: 0;
          padding-left: 20px;
        }
        input::-webkit-input-placeholder {
          color: #eeeeee;
        }
      }
      .tips {
        margin-top: 13px;
        font-size: 12px;
        font-weight: 500;
        color: #909090;
      }
    }
    .trial-info {
      background: #ffffff;
      border-radius: 8px;
      margin: 12px;
      margin-top: 0;
      .periods-num {
        padding: 11px 0;
        display: flex;
        justify-content: flex-start;
        margin-left: 17px;
        .num-item {
          width: 90px;
          height: 44px;
          background: url('@/assets/icons/borrow-money/period-bg.png') no-repeat;
          background-size: 100% 100%;
          text-align: center;
          line-height: 44px;
          color: #363636;
          font-size: 15px;
          margin-right: 10px;
        }
        .num-item:last-child {
          margin-right: 0;
        }
        .num-item.active {
          background: url('@/assets/icons/borrow-money/period-active-bg.png') no-repeat;
          background-size: 100% 100%;
        }
      }
    }
    .trial-detail {
      background: #ffffff;
      border-radius: 8px;
      margin: 12px;
      margin-top: 0;
      margin-bottom: 120px;
      .trial-detail-content {
        .group {
          display: flex;
          justify-content: space-between;
          padding: 12px 15px;
          font-size: 14px;
          font-family: PingFangSC-Regular, PingFang SC;
          &-label {
            color: #a8a8a8;
          }
          &-text {
            color: #363636;
            text-align: right;
            .p2.scale {
              margin-top: 2px;
              font-size: 12px;
              transform: scale(0.9);
              transform-origin: right top;
              color: #a8a8a8;
            }
          }
        }
      }
    }
    .hcsp55 {
      height: 55px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 15px;
      font-size: 15px;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      color: #363636;
      .arrow-icon {
        width: 12px;
        height: 12px;
      }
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
  .agreement-wrapper {
    position: fixed;
    bottom: 0;
    left: 0;
    width: calc(100% - 24px);
    padding: 12px;
    background: #ffffff;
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
      margin-top: 7px;
      height: 45px;
      line-height: 45px;
      text-align: center;
      border-radius: 22px;
      font-size: 18px;
      font-weight: 500;
      color: #ffffff;
    }
  }
  .agreement-wrapper.iphonex {
    padding-bottom: 34px;
  }
}
.loan-usage-content {
  padding-bottom: 60px;
  .title {
    font-size: 18px;
    font-family: PingFangSC-Medium, PingFang SC;
    font-weight: 500;
    color: #363636;
    line-height: 23px;
    text-align: center;
    padding: 13px 0;
  }
  .decs {
    text-align: center;
    font-size: 12px;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    color: #a8a8a8;
    line-height: 17px;
  }
  .loan-usage-list {
    margin: 10px 17px;
    display: flex;
    justify-content: space-between;
    flex-flow: wrap;
    .item {
      width: 168px;
      height: 49px;
      line-height: 49px;
      text-align: center;
      font-size: 16px;
      color: #363636;
      background: url('@/assets/icons/borrow-money/loan-usage-bg.png');
      background-size: 100% 100%;
      margin-top: 6px;
    }
    .item.active {
      background: url('@/assets/icons/borrow-money/loan-usage-active-bg.png');
      background-size: 100% 100%;
    }
  }
}
</style>
