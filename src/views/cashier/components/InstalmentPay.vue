<template>
  <div class="instalment-context">
    <div class="pay-product-header solid-bottom" @click="checkedPay">
      <div class="pay-info"><img class="logo" :src="payInfo.channelIcon"><span class="name">{{ payInfo.payName }}</span></div>
      <van-radio class="radio" checked-color="#FF772B" :checked="payInfo.id === modelValue"></van-radio>
    </div>
    <div class="instalment-info">
      <div class="redit-state" v-if="payInfo.creditInfo.creditStatus !== 'SUCC'">
      {{ (payInfo.creditInfo.creditStatus === 'NON' || userStore.info.flow !== 'FINISH') ? '您未获得授信额度，请先授信激活' :
      payInfo.creditInfo.creditStatus === 'APPLY' ? '您提交授信额度计算中，请耐心等待' : '您的授信未能通过，不支持该方式支付' }}
      </div>
      <div v-else-if="billFlag==='N'" class="redit-state">
        该订单暂不支持分期，请选择其他方式支付
      </div>
      <div  v-else class="redit-succ">
        <div class="quota" v-if="payInfo.quota">可用额度({{ formatMoney(payInfo.quota.ultimaConsum, 0) }}元)</div>
        <div class="product-periods">
          <div 
            :class="`periods-item ${item.productId === productId ? 'active theme-text theme-border' : ''}`"
            v-for="item in payInfo.productResponses"
            :key="item.term"
            @click="checkPeriods(item.productId)"
          >
            <span>￥{{formatMoney(item.monthlyPayment)}}</span> x <span>{{item.term}}期</span>
          </div>
        </div>
        <div v-if="payInfo.productResponses" class="periods-detail" @click="handleBill"><img src="@/assets/icons/info.png"><span class="text">查看分期明细</span></div>
      </div>
    </div>
    <van-popup position="bottom" v-model:show="showBill" closeable round safe-area-inset-bottom>
      <div class="bill-wrapper">
        <div class="header-title solid-bottom">还款计划</div>
        <div class="explain solid-bottom">年化综合资金成本 {{formatMoney(billData.yearRate)}}%，总息费 ¥{{formatMoney(billData.totalInterest)}}</div>
        <div class="bill-list">
          <div class="bill-item" v-for="item in billData.repayPlan" :key="item.periodNo">
            <div class="left theme-text">{{item.periodNo === 1 ? '首': item.periodNo}}期</div>
            <div class="division">
              <div class="circle"></div>
              <div class="line"></div>
            </div>
            <div class="right">
              <div class="title">{{ formatMoney(item.repayAmount) }}</div>
              <div class="repay-info">本金：{{formatMoney(item.repayPrincipal)}}+息费：{{formatMoney(item.repayInterest)}}</div>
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
const userStore = useUserStore();
  const store = useStore()
  const { proxy } = getCurrentInstance()
  
  const productId = ref(0)
  const showBill = ref(false)
  const data = reactive({
    billData: {}
  })
  const { billData } = toRefs(data)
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
  const emit = defineEmits(['update:modelValue','updatePayProduct', 'updatePeriods'])
  const checkedPay = () => {
    emit('update:modelValue', props.payInfo.id)
    emit('updatePayProduct')
  }
  const checkPeriods = (val) => {
    productId.value = val
    emit('update:modelValue', props.payInfo.id)
    emit('updatePeriods', val)
  }
  // 还款计划
  const handleBill = () => {
    if(productId.value) {
      const periods = props.payInfo.productResponses.filter(item => item.productId === productId.value)
      billDetail({loanPeriod: periods[0].term, orderId: props.orderId }).then(res => {
        billData.value = res.data
        let total = 0
        res.data.repayPlan.map(item => {
          total = accAdd(total, item.repayInterest)
        })
        billData.value.totalInterest = total
        showBill.value = true
      })
    } else {
      Toast('请选择期数')
    }
  }
  defineExpose({ productId })
</script>

<style lang="scss" scoped>
  .instalment-context{
    border-radius: 4px;
    .pay-product-header{
      height: 50px;
    }
    .instalment-info{
      padding: 10px 14px;
      .redit-succ{
        .quota{
          font-size: 14px;
        }
        .product-periods {
          display: flex;
          justify-content: space-between;
          margin-top: 10px;
          .periods-item{
            width: 160px;
            box-sizing: border-box;
            height: 45px;
            line-height: 45px;
            background: #F4F4F4;
            border-radius: 4px;
            border: 1px solid #F4F4F4;
            font-size: 14px;
            font-family: PingFangSC-Regular, PingFang SC;
            font-weight: 400;
            padding-left: 14px;
          }
          .periods-item.active{
            background: #EAF1FF;
          }
        }
      }
      .redit-state{
        font-size: 14px;
        color: #E9362E;
      }
      .periods-detail{
        color: #999999;
        display: flex;
        align-items: center;
        margin-top: 5px;
        img{
          width: 13px;
          height: 13px;
        }
        .text{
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
      }
    }
    .bill-wrapper{
      padding: 30px;
      .header-title{
        font-size: 18px;
        font-family: PingFang-SC-Bold, PingFang-SC;
        font-weight: bold;
        color: #363636;
        line-height: 25px;
        padding-bottom: 20px;
      }
      .explain{
        padding: 15px 0 18px 0;
        font-size: 13px;
        font-family: PingFangSC-Regular, PingFang SC;
        font-weight: 400;
        color: #666666;
        line-height: 18px;
      }
      .bill-list{
        margin-top: 20px;
        .bill-item{
          display: flex;
          .left{
            width: 44px;
            height: 24px;
            line-height: 24px;
            text-align: center;
            background: #EAF1FF;
            border-radius: 2px;
            font-size: 15px;
            font-family: PingFangSC-Regular, PingFang SC;
            font-weight: 400;
          }
          .division{
            display: flex;
            flex-direction: column;
            align-items: center;
            margin: 0 7px;
            .circle{
              width: 6px;
              height: 6px;
              background: #D8D8D8;
              border-radius: 5000px;
              border: 9px solid #ffffff;
            }
            .line{
              width: 2px;
              height: 41px;
              background: #ECECEC;
              border-radius: 1px;
            }
          }
          .right{
            .title{
              font-size: 17px;
              font-family: PingFang-SC-Bold, PingFang-SC;
              font-weight: bold;
              color: #222222;
              line-height: 24px;
            }
            .repay-info{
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