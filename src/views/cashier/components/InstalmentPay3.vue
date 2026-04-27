<template>
  <div class="instalment-context">
    <div class="pay-product-header solid-bottom" @click="checkedPay">
      <div class="pay-info">
        <img class="logo" :src="payInfo.channelIcon" />
        <span class="name">{{ payInfo.payName }}</span>
        <!-- 新增一行提示语 -->
        <span class="info">{{ payInfo.payInfo }}</span>
      </div>
      <van-radio
        class="radio"
        checked-color="#FF772B"
        :checked="payInfo.id === modelValue"
      ></van-radio>
    </div>
    <div v-show="payInfo.id === modelValue" class="instalment-info">
      <div class="redit-state" v-if="payInfo.creditInfo.creditStatus !== 'SUCC'">
        {{
          payInfo.creditInfo.creditStatus === 'NON' || userStore.info.flow !== 'FINISH'
            ? '您未获得授信额度，请先授信激活'
            : payInfo.creditInfo.creditStatus === 'APPLY'
            ? '您提交授信额度计算中，请耐心等待'
            : '您的授信未能通过，不支持该方式支付'
        }}
      </div>
      <div v-else-if="billFlag === 'N'" class="redit-state">
        该订单暂不支持分期，请选择其他方式支付
      </div>
      <div
        v-if="
          payInfo.creditInfo.creditStatus !== 'FIAL' &&
          new Date().getTime() < payInfo.creditInfo.allowTime
        "
        class="text-df text-grey mt-[5px]"
      >
        下次可发起授信时间：{{ parseTime(payInfo.creditInfo.allowTime) }}
      </div>
      <div v-else class="redit-succ">
        <div class="quota text-black" v-if="payInfo.quota && billFlag !== 'N'">
          可用额度({{ formatMoney(payInfo.quota.ultimaConsum, 0) }}元)
        </div>
        <div class="product-periods">
          <div
            :class="`periods-item text-center ${
              item.productResponse.subProductId === subProductId
                ? 'active theme-text theme-border'
                : ''
            }`"
            v-for="item in payInfo.trials"
            :key="item.term"
            @click="checkPeriods(item)"
          >
            <!-- 期数大于1的情况 -->
            <div v-if="item.productResponse.term > 1">
              <span
                ><span>￥{{ formatMoney(item.productResponse.monthlyPayment) }}</span>
                x
                <!-- 按月显示 -->
                <span v-if="item.productResponse.termType == 'MONTH'">
                  {{ item.productResponse.term + '期' }}
                </span>
                <!-- 按天显示 -->
                <span v-else>
                  {{ item.productResponse.term }}
                  ({{ item.productResponse.termTypeValue }}天/期)
                </span>
                <p style="margin-top: -20px; font-size: 10px; color: #b1b1b1">
                  {{ item.productResponse.svcRate }}%服务费
                </p>
              </span>
            </div>
            <div v-else>
              <span>不分期</span>
              <p style="margin-top: -20px; font-size: 10px; color: #b1b1b1">
                {{ item.productResponse.termTypeValue
                }}<span>{{ item.productResponse.termType == 'MONTH' ? '月' : '天' }}</span
                >免费服务
                <!-- 15天免费服务 -->
              </p>
            </div>
          </div>
        </div>
        <div
          v-if="payInfo.trials && payInfo.trials.length > 0"
          class="periods-detail"
          @click="handleBill"
        >
          <img src="@/assets/icons/info.png" />
          <span class="text">查看明细</span>
          <!-- <div
            v-if="productResponse && productResponse.term > 1"
            class="product-period"
          >
            （分{{ productResponse.term }}期还款/每期{{
              productResponse.termTypeValue
            }}天）
          </div> -->
        </div>
      </div>
    </div>
    <van-popup position="bottom" v-model:show="showBill" closeable round safe-area-inset-bottom>
      <div class="bill-wrapper">
        <div class="header-title solid-bottom">白条明细</div>
        <div class="explain solid-bottom">先享后付,白条免息</div>
        <div class="bill-list">
          <div class="bill-item" v-for="item in billData.repayPlan" :key="item.periodNo">
            <div class="left theme-text">{{ item.periodNo }}期</div>
            <div class="division">
              <div class="circle"></div>
              <div class="line"></div>
            </div>
            <div class="right">
              <div class="title">{{ formatMoney(item.repayAmount) }}</div>
              <div class="repay-info">
                本金：{{ formatMoney(item.repayPrincipal) }}+息费：{{
                  formatMoney(item.repayInterest)
                }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </van-popup>
  </div>
</template>

<script setup>
import { billDetail } from '@/api/cashier'
import { accAdd } from '@/utils/common'
import { Toast } from 'vant'
import { useUserStore } from '@/stores'
const userStore = useUserStore()
const store = useStore()
const { proxy } = getCurrentInstance()

const subProductId = ref(0)
const showBill = ref(false)
const periodProduct = ref('')
const data = reactive({
  billData: {},
  checkedProduct: {},
  productResponse: {}
})
const { billData, checkedProduct, productResponse } = toRefs(data)
const props = defineProps({
  payInfo: {
    type: Object,
    default: () => {}
  },
  modelValue: {
    type: Number,
    default: null
  },
  orderId: {
    type: String,
    default: ''
  },
  billFlag: {
    type: String,
    default: ''
  }
})
const initProduct = payInfo => {
  if (payInfo.trials && payInfo.trials.length > 0) {
    subProductId.value = payInfo.trials[0].productResponse.subProductId
    checkedProduct.value = payInfo.trials[0]
    productResponse.value = payInfo.trials[0].productResponse
    emit('updatePeriods', checkedProduct.value.productResponse.productId, true)
    emit('updateSubProduct', checkedProduct.value.productResponse.subProductId)
  }
}
watch(
  () => props.payInfo,
  (v1, v2) => {
    if (v1 !== v2) {
      initProduct(v1)
    }
  },
  { deep: true, immediate: true }
)
// const productId = computed(() => { // 默认第一条
//   let id = 0
//   if(props.payInfo.trials && props.payInfo.trials.length > 0) {
//     id = props.payInfo.trials[0].productResponse.subProductId
//     checkedProduct.value = props.payInfo.trials[0]
//     emit('updatePeriods', checkedProduct.value.productResponse.productId, true)
//     emit('updateSubProduct', checkedProduct.value.productResponse.subProductId)
//   }
//   return id
// })
const emit = defineEmits([
  'update:modelValue',
  'updatePayProduct',
  'updatePeriods',
  'updateSubProduct'
])
const checkedPay = () => {
  emit('update:modelValue', props.payInfo.id)
  emit('updatePayProduct')
}
const checkPeriods = item => {
  checkedProduct.value = item
  subProductId.value = item.productResponse.subProductId
  productResponse.value = item.productResponse
  emit('update:modelValue', props.payInfo.id)
  emit('updatePeriods', item.productResponse.productId)
  emit('updateSubProduct', item.productResponse.subProductId)
}
// 还款计划
const handleBill = () => {
  if (subProductId.value) {
    billData.value = checkedProduct.value.trialResponse
    let total = 0
    billData.value.repayPlan.map(item => {
      total = accAdd(total, item.repayInterest)
    })
    billData.value.totalInterest = total
    showBill.value = true
  } else {
    Toast('请选择期数')
  }
}
</script>

<style lang="scss" scoped>
.instalment-context {
  border-radius: 4px;
  background: #ffffff;

  .pay-product-header {
    height: 50px;
  }
  .instalment-info {
    padding: 10px 14px;
    .redit-succ {
      .quota {
        font-size: 14px;
      }
      .product-periods {
        display: flex;
        justify-content: space-between;
        flex-wrap: wrap;
        margin-top: 10px;
        width: 100%;
        word-wrap: break-word;
        margin-top: 10px 0;
        .periods-item {
          margin: 2px 0;
          width: 160px;
          box-sizing: border-box;
          min-height: 45px;
          line-height: 40px;
          background: #f4f4f4;
          border-radius: 4px;
          border: 1px solid #f4f4f4;
          font-size: 13px;
          font-family: PingFangSC-Regular, PingFang SC;
          font-weight: 400;
          color: #000000;
          padding-left: 10px;
        }
        .periods-item.active {
          background: #fff0da;
        }
      }
    }
    .redit-state {
      font-size: 14px;
      color: #e9362e;
    }
    .periods-detail {
      color: #999999;
      display: flex;
      align-items: center;
      margin-top: 10px;
      img {
        width: 13px;
        height: 13px;
      }
      .text {
        display: inline-block;
        margin-left: 3px;
        font-size: 12px;
        transform: scale(0.9);
        transform-origin: left center;
        font-family: PingFangSC-Regular, PingFang SC;
        font-weight: 400;
        color: #333333;
        line-height: 22px;
      }
      .product-period {
        font-size: 12px;
        color: #e9362e;
      }
    }
  }
  .bill-wrapper {
    padding: 30px;
    .header-title {
      font-size: 18px;
      font-family: PingFang-SC-Bold, PingFang-SC;
      font-weight: bold;
      color: #363636;
      line-height: 25px;
      padding-bottom: 20px;
    }
    .explain {
      padding: 15px 0 18px 0;
      font-size: 13px;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      color: #666666;
      line-height: 18px;
    }
    .bill-list {
      margin-top: 20px;
      .bill-item {
        display: flex;
        .left {
          width: 44px;
          height: 24px;
          line-height: 24px;
          text-align: center;
          background: #eaf1ff;
          border-radius: 2px;
          font-size: 15px;
          font-family: PingFangSC-Regular, PingFang SC;
          font-weight: 400;
        }
        .division {
          display: flex;
          flex-direction: column;
          align-items: center;
          margin: 0 7px;
          .circle {
            width: 6px;
            height: 6px;
            background: #d8d8d8;
            border-radius: 5000px;
            border: 9px solid #ffffff;
          }
          .line {
            width: 2px;
            height: 41px;
            background: #ececec;
            border-radius: 1px;
          }
        }
        .right {
          .title {
            font-size: 17px;
            font-family: PingFang-SC-Bold, PingFang-SC;
            font-weight: bold;
            color: #222222;
            line-height: 24px;
          }
          .repay-info {
            margin-top: 6px;
            font-size: 14px;
            font-family: PingFangSC-Regular, PingFang SC;
            font-weight: 400;
            color: #868686;
            line-height: 20px;
          }
        }
      }
    }
  }
}
</style>
