<template>
  <van-popup position="bottom" v-model:show="show" closeable round safe-area-inset-bottom :style="{'max-height': '80%'}">
    <div class="trial-wrapper">
      <div class="header-title">怎么还</div>
      <van-notice-bar
        left-icon="volume-o"
        color="#FF772B"
        background="#EAF1FF"
        text="预计首期还款日，具体以放款后还款计划为准"
      />
      <div class="content">
        <div class="explain">应还总额（元）</div>
        <div class="repay-amount">{{ formatMoney(trialData.trialResponse.repayAmount) }}</div>
        <div class="total-interest">含服务费{{ formatMoney(trialData.trialResponse.repayAmount-modelValue) }}元</div>
        <div class="bill-list">
          <div class="bill-item" v-for="(item, index) in trialData.trialResponse.repayPlan" :key="index">
            <div class="left">
              <div class="period-text">{{item.periodNo === 1 ? '首': item.periodNo}}期</div>
              <div class="date">{{ parseTime(item.dueTime, '{y}.{m}.{d}') }}</div>
            </div>
            <div class="division">
              <div class="circle theme-bg"></div>
              <div v-if="trialData.trialResponse.repayPlan.length > (index+1)" class="line theme-bg"></div>
            </div>
            <div class="right">
              <div class="title">{{ formatMoney(item.repayAmount) }}</div>
              <div class="repay-info">本金：{{formatMoney(item.repayPrincipal)}} + 息费：{{formatMoney(item.repayInterest)}}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </van-popup>
</template>

<script setup>
  const props = defineProps({
    trialData: {
      type: Object,
      default: () => {}
    },
    modelValue: {
      type: Number,
      default: 0
    }
  })
  const show = ref(false)
  defineExpose({ show })
</script>

<style lang="scss" scoped>
  .trial-wrapper{
    padding-bottom: 40px;
    .header-title{
      font-size: 18px;
      font-family: PingFang-SC-Bold, PingFang-SC;
      font-weight: bold;
      color: #363636;
      line-height: 25px;
      padding-bottom: 20px;
      text-align: center;
      margin-top: 15px;
    }
    .content{
      padding: 0 13px;
      .explain {
        font-size: 12px;
        font-weight: 500;
        color: #A8A8A8;
        line-height: 17px;
        margin-top: 14px;
      }
      .repay-amount {
        font-size: 28px;
        font-weight: 500;
        color: #363636;
        line-height: 40px;
        margin-top: 5px;
      }
      .total-interest {
        font-size: 12px;
        font-weight: 500;
        color: #A8A8A8;
        line-height: 17px;
        margin-top: 5px;
      }
      .bill-list{
        margin-top: 20px;
        .bill-item{
          display: flex;
          .left{
            width: 62px;
            .period-text{
              text-align: center;
              font-size: 16px;
              font-weight: 500;
              color: #363636;
              text-align: left;
            }
            .date{
              margin-top: 8px;
              font-size: 12px;
              transform: scale(0.9);
              transform-origin: left top;
              color: #A8A8A8;
            }
          }
          .division{
            display: flex;
            flex-direction: column;
            align-items: center;
            margin: 0 10px 0 7px;
            .circle{
              width: 6px;
              height: 6px;
              border-radius: 5000px;
              border: 9px solid #ffffff;
            }
            .line{
              width: 2px;
              height: 41px;
              border-radius: 1px;
            }
          }
          .right{
            .title{
              font-size: 17px;
              font-weight: 500;
              color: #363636;
            }
            .repay-info{
              margin-top: 5px;
              font-size: 12px;
              font-family: PingFangSC-Regular, PingFang SC;
              font-weight: 400;
              color: #868686;
            }
          }
        }
      }
    }
  }
</style>