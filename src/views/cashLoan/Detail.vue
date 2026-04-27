<template>
  <div class="borrow-money-detail-page">
    <navigation-bar
      class="white-bar"
      pageName="悦享付"
      :onLeftClickFn="onBackClick"
      :style="{ background: 'inherit', color: 'white', border: 'none' }"
    ></navigation-bar>
    <div class="borrow-money-detail-page-content" :class="{ 'iphonex-bottom': isIphoneX }">
      <template v-if="!confirmAmountFlag">
        <div class="borrow-money-amount">
          <div class="borrow-money-amount-title">借多少</div>
          <div class="amount-list">
            <div
              :class="`amount-list-item ${amount === quotaData.ultimaCash ? 'active' : ''}`"
              @click="checkAmount(quotaData.ultimaCash)"
            >
              ￥{{ quotaData.ultimaCash }}
            </div>
            <div
              :class="`amount-list-item ${amount === 50000 ? 'active' : ''}`"
              @click="checkAmount(50000)"
            >
              ￥{{ 50000 }}
            </div>
          </div>
        </div>
        <integral-wrapper
          :need-integral="quotaData.integral"
          :integral-data="integralData"
          @updateChecked="updateChecked"
        />
      </template>
      <template v-if="confirmAmountFlag">
        <div class="borrow-money-amount">
          <div class="borrow-money-amount-title">借款金额（元）</div>
          <div class="money-wrapper solid-bottom">
            <div class="amount">
              <span class="amount-icon">¥</span>
              <span class="amount-number">{{ amount }}</span>
            </div>
            <img src="@/assets/icons/edit.png" @click="confirmAmountFlag = false" />
          </div>
          <div class="tips">按天算利息，随时可还，无违约金</div>
        </div>
        <div class="integral-explain">
          <div class="left">优惠</div>
          <div class="right">
            <span>已使用积分兑换申请资格</span
            ><img class="arrow-icon" src="@/assets/icons/icon-arrow.png" />
          </div>
        </div>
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
                    ? 'active theme-text'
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
              <div class="group-text">{{ showFirstName(userStore.info.custIdCard.name) }}</div>
            </div>
            <div class="group">
              <div class="group-label">证件类型</div>
              <div class="group-text">身份证</div>
            </div>
            <div class="group">
              <div class="group-label">证件号码</div>
              <div class="group-text">{{ plusXing(userStore.info.custIdCard.idcard, 1, 1) }}</div>
            </div>
          </div>
        </div>
      </template>
    </div>
    <div
      v-if="confirmAmountFlag"
      :class="`agreement-wrapper solid-top ${isIphoneX ? 'iphonex' : ''}`"
    >
      <div class="tips">请仔细阅读借款协议</div>
      <div class="agreement">
        <van-checkbox v-model="checked">
          <template #icon="props">
            <img class="img-icon" :src="props.checked ? activeIcon : inactiveIcon" />
          </template>
        </van-checkbox>
        <span class="grey">我已阅读并同意签署</span
        ><span class="highlight theme-text" @click="showAgreement = true"
          >《贷款分期相关协议》</span
        >
      </div>
      <div class="agreement-btn theme-bg" @click="onSubmit">确认借款</div>
    </div>
    <div v-else :class="`agreement-wrapper ${isIphoneX ? 'iphonex' : ''}`">
      <div
        :class="`agreement-btn theme-bg ${integralChecked ? '' : 'disabled'}`"
        @click="onConfirmAmount"
      >
        确认
      </div>
    </div>
    <van-popup v-model:show="showLoanUsage" round position="bottom" closeable>
      <div class="loan-usage-content">
        <div class="title">请选择借款原因</div>
        <div class="decs">请选择实际资金用途，请勿用于购房、投资及各种非消费场景</div>
        <div class="loan-usage-list">
          <div
            v-for="(item, index) in $global.LOANUSAGE_OPTIONS2"
            :key="index"
            :class="`item ${item.text === form.orderPreInfo.loanUsage ? 'active theme-text' : ''}`"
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
    <bank-card
      ref="bankCardRef"
      :list="bankCards"
      v-model="checkedBank"
      :channel-id="channelId"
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
  </div>
</template>

<script setup name="cashLoanDetail">
import NavigationBar from '@/components/NavigationBar'
import { showFirstName, plusXing } from '@/utils/common'
import { bankCardList } from '@/api/bankcard'
import { getAgreenment } from '@/api/cashier'
import { trial, saveForm } from '@/api/borrow-money'
import { bankCode } from '@/constant/bank'
import { getIntegral, creditQuota2 } from '@/api/customer'
import RepaymentPlan from './components/RepaymentPlan'
import SmsValid from './components/SmsValid'
import IntegralWrapper from './components/IntegralWrapper'
import BankCard from './components/BankCard'
import LimitPopup from './components/LimitPopup'
import IntegralTips from './components/IntegralTips'
import activeIcon from '@/assets/icons/cashier/active.png'
import inactiveIcon from '@/assets/icons/inactive-circle.png'
import { Toast } from 'vant'
import { useUserStore } from '@/stores'
const userStore = useUserStore()
const { proxy } = getCurrentInstance()
const store = useStore()
const router = useRouter()
const isIphoneX = window.isIphoneX

const route = useRoute()
const bankCards = ref([])
const amount = ref(0)
const checked = ref(true)
const bankCardRef = ref(null)
const repaymentPlanRef = ref(null)
const showAgreement = ref(false)
const smsValidRef = ref(null)
const trialData = ref([])
const confirmAmountFlag = ref(false)
const agreementUrl = ref('')
const channelId = route.query.channelId
let reloadTimes = null
const configData = ref([])
const integralRef = ref(null)
const limitPopupRef = ref(null)
const integralTipRef = ref(null)
const integralChecked = ref(true)
const data = reactive({
  form: {
    id: undefined,
    verifyCode: undefined,
    productId: proxy.$global.CASHLOAN_PRODUCT,
    orderPreInfo: {
      amount: undefined,
      period: undefined,
      custName: userStore.info.custIdCard.name,
      loanUsage: '个人日常消费'
    }
  },
  checkedBank: {},
  checkedPeriod: {},
  integralData: {},
  quotaData: {}
})
// 期数展开
const periodsArrowDown = ref(true)
// 借款用途
const showLoanUsage = ref(false)
const showDetail = ref(false)
const { form, checkedBank, checkedPeriod, integralData, quotaData } = toRefs(data)

onMounted(() => {
  // 个人积分
  getIntegral().then(res => {
    integralData.value = res.data
  })
  creditQuota2({ requestType: 'query', id: proxy.$global.CASHLOAN_PRODUCT }).then(res => {
    quotaData.value = res.data
    amount.value = quotaData.value.ultimaCash
  })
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
const handleRepaymentPlan = () => {
  repaymentPlanRef.value.show = true
}
// 选择金额
const checkAmount = amountVal => {
  amount.value = amountVal
  if (amountVal === 50000) {
    limitPopupRef.value.show = true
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
    if (quotaData.value.integral > integralData.value.avaliableIntegral) {
      integralTipRef.value.show = true
    } else {
      // 发起细算
      trial({ amount: amount.value, productId: proxy.$global.CASHLOAN_PRODUCT }).then(res => {
        confirmAmountFlag.value = true
        form.value.orderPreInfo.amount = amount.value
        trialData.value = res.data
        // form.value.term = trialData.value[0].productResponse.term
        checkedPeriod.value = res.data[res.data.length - 1]
        form.value.orderPreInfo.period = checkedPeriod.value.productResponse.term
        form.value.orderPreInfo.term = trialData.value[0].productResponse.term
      })
    }
  } else {
    Toast('您当前可用现金额度不足' + amount.value)
  }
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
  form.value.integral = quotaData.value.integral
  saveForm(form.value)
    .then(res => {
      smsValidRef.value.show = false
      router.push('/cash-loan-finish')
    })
    .catch(() => {
      smsValidRef.value.show = false
    })
}
const getBankCardList = () => {
  // 查询银行卡列表
  bankCardList({ pageNum: 1, pageSize: 100, bankCardType: 'QUICKPAY', channelId }).then(res => {
    bankCards.value = res.data
    if (res.data.length > 0) {
      checkedBank.value = res.data[0]
    }
  })
}
const updateChecked = val => {
  integralChecked.value = val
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
        display: flex;
        justify-content: space-between;
        flex-flow: row wrap;
        margin-top: 14px;
        margin-bottom: 5px;
        &-item {
          height: 49px;
          width: 150px;
          margin-top: 10px;
          background: #f5f6f7;
          border-radius: 2px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
          font-family: PingFangSC-Regular, PingFang SC;
          overflow: hidden;
        }
        &-item.active {
          background: #eaf1ff;
          color: #ff772b;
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
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      color: #363636;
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
  .agreement-wrapper.opacity {
    opacity: 0.6;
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
      margin-top: 7px;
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
