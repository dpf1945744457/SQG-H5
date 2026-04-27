<template>
  <div class="credit-wrapper">
    <img class="header-img" src="@/assets/images/cash-loan/credit-content-header.png" />
    <div class="amount-label">
      {{ orderInfo.detailStatus === 'CASH_SUCC' ? '下期可借额度' : '您可以借（元）' }}
    </div>
    <div class="amount-value">
      {{
        orderInfo.detailStatus === 'CASH_SUCC' ? modelValue.nextPreAmount : modelValue.ultimaCash
      }}
    </div>
    <div
      class="tips"
      v-if="
        orderInfo.detailStatus !== 'CASH_WAIT' &&
        orderInfo.detailStatus !== 'CASH_SUCC' &&
        orderInfo.detailStatus !== 'CASH_SUPPLEMENT'
      "
    >
      <span class="text">您的额度有效时间：</span>
      <van-count-down :time="modelValue.time" @finish="onFinish" format="DD 天 HH 时 mm 分 ss 秒">
      </van-count-down>
    </div>
    <div class="order-tips" v-if="orderInfo.detailStatus === 'CASH_FAIL'">
      您最近一笔申请悦享付审核未能通过
    </div>
    <div class="order-succ" v-if="orderInfo.detailStatus === 'CASH_WAIT'">
      您有一笔订单放款处理中,请耐心等待
    </div>
    <div class="order-succ" v-if="orderInfo.detailStatus === 'CASH_SUCC'">
      您有一笔订单已放款成功,请按时还款
    </div>
    <div class="order-succ" v-if="orderInfo.detailStatus === 'CASH_SUPPLEMENT'">
      您的申请在资方需进行补件
    </div>
    <div class="apply-btn" @click="onCashLoan">
      {{
        orderInfo.detailStatus === 'CASH_WAIT'
          ? '资方审核中'
          : orderInfo.detailStatus === 'CASH_SUCC'
          ? '查账还款'
          : orderInfo.detailStatus === 'CASH_SUPPLEMENT'
          ? '借款补件'
          : '马上借钱'
      }}
    </div>
    <div class="borrow-btn">
      <!-- <div class="borrow-quota" @click="toQuotaRouter">
        <div class="p1">额度管理</div>
        <div class="p2">总额度{{ formatMoney(modelValue.creditAmount, 0) }}</div>
      </div> -->
      <div class="borrow-btn-divider"></div>
      <div class="borrow-quota">
        <div class="p1" @click="toRepayment">查账还款</div>
        <div class="p2">保持良好信用</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Toast } from 'vant'

const props = defineProps({
  modelValue: {
    type: Object,
    default: () => {}
  },
  orderInfo: {
    type: Object,
    default: () => {}
  }
})
const { proxy } = getCurrentInstance()
const router = useRouter()
const emit = defineEmits(['onCashLoan', 'toRepayment', 'toCashSupplement'])
const toQuotaRouter = () => {
  // router.push("/my/quota");
  router.push('/cust-info-result')
}
const toRepayment = () => {
  emit('toRepayment')
}
const onCashLoan = () => {
  if (props.orderInfo.detailStatus === 'CASH_WAIT') {
    Toast('放款处理中,请耐心等待')
  } else if (props.orderInfo.detailStatus === 'CASH_SUCC') {
    toRepayment()
  } else if (props.orderInfo.detailStatus === 'CASH_SUPPLEMENT') {
    emit('toCashSupplement')
  } else {
    emit('onCashLoan')
  }
}
const onFinish = () => {}
</script>

<style lang="scss" scoped>
.credit-wrapper {
  margin: 12px;
  background: #ffffff;
  border-radius: 8px;
  text-align: center;
  padding-bottom: 20px;
  .header-img {
    width: 132px;
    height: 27px;
    display: block;
    margin: 0 auto;
  }
  .amount-label {
    margin-top: 32px;
    font-size: 14px;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    color: #696a6c;
    line-height: 20px;
  }
  .amount-value {
    margin-top: 8px;
    font-size: 53px;
    font-weight: 500;
    font-family: PingFangSC-Medium, PingFang SC;
    color: #323334;
    line-height: 60px;
  }
  .tips {
    font-size: 13px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: 19px;
    color: #323334;
    .van-count-down {
      font-weight: bold;
    }
    .text {
      font-size: 13px;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
    }
    .block {
      display: inline-block;
      width: 23px;
      color: #323334;
      font-size: 13px;
      text-align: center;
      background-color: #f5f6f7;
      border-radius: 4px;
    }
  }
  .order-tips {
    color: #a54e21;
    font-size: 13px;
    margin-top: 5px;
  }
  .order-succ {
    margin-top: 19px;
    font-size: 13px;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    color: #323334;
    line-height: 18px;
  }
  .apply-btn {
    width: 299px;
    height: 50px;
    margin: 0 auto;
    background: #ff772b;
    border-radius: 4px;
    margin-top: 10px;
    line-height: 50px;
    font-size: 18px;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    color: #ffffff;
  }
  .borrow-btn {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 19px;
    &-divider {
      width: 1px;
      height: 38px;
      background: #f4f4f4;
      border-radius: 4px;
    }
    .borrow-quota {
      text-align: center;
      flex: 1;
      .p1 {
        font-size: 15px;
        font-family: PingFangSC-Medium, PingFang SC;
        font-weight: 500;
        color: #363636;
        line-height: 21px;
      }
      .p2 {
        margin-top: 3px;
        font-size: 12px;
        font-family: PingFang-SC-Medium, PingFang-SC;
        font-weight: 500;
        color: #a8a8a8;
        line-height: 17px;
      }
    }
  }
}
</style>
