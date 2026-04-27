<template>
  <van-popup
    position="bottom"
    v-model:show="show"
    closeable
    round
    safe-area-inset-bottom
    :style="{ 'max-height': '80%' }"
  >
    <div class="trial-wrapper">
      <div class="header-title">怎么还</div>
      <van-notice-bar
        left-icon="volume"
        color="#FF7A00"
        background="rgba(255,158,13,0.1)"
        text="预计首期还款日，具体以放款后还款计划为准"
      />
      <div class="content">
        <div class="explain">应还总额（元）</div>
        <div class="repay-amount">
          <!-- {{ formatMoney(trialData.trialResponse.repayAmount) }} -->
          {{
            formatMoney(
              (trialData?.trialResponse?.repayAmount ?? 0) +
                (trialData?.trialResponse?.serviceFee ?? 0)
            )
          }}
        </div>
        <div class="total-interest">
          含息费{{ formatMoney(trialData.trialResponse.repayAmount - modelValue) }}元 + 权益费{{
            formatMoney(trialData.trialResponse.serviceFee)
          }}
        </div>
        <div class="bill-list">
          <div
            class="bill-item"
            v-for="(item, index) in trialData.trialResponse?.repayPlan"
            :key="index"
          >
            <div class="left">
              <!-- <div class="period-text">{{ item.periodNo === 1 ? '首' : item.periodNo }}期</div> -->
              <div class="period-text">{{ item.periodNo }}期</div>
              <div class="date">{{ parseTime(item.dueTime, '{y}.{m}.{d}') }}</div>
            </div>
            <div class="division">
              <img src="@/assets/icons/line.png" alt="" />
              <!-- <div class="circle theme-bg"></div>
              <div
                v-if="trialData.trialResponse.repayPlan.length > index + 1"
                class="line theme-bg"
              ></div> -->
            </div>
            <div class="right">
              <div class="title">{{ formatMoney(item.repayAmount) }}</div>
              <div class="repay-info">
                本金：{{ formatMoney(item.repayPrincipal) }} + 息费：{{
                  formatMoney(item.repayInterest)
                }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </van-popup>
</template>

<script setup>
const props = defineProps(['trialData', 'modelValue'])
/* const props = defineProps({
  trialData: {
    type: Object,
    default: () => {}
  },
  modelValue: {
    type: Number,
    default: 0
  }
}) */
const show = ref(false)
defineExpose({ show })
</script>

<style lang="scss" scoped>
.trial-wrapper {
  padding-bottom: 40px;
  .header-title {
    font-size: 18px;
    font-family: PingFang-SC-Bold, PingFang-SC;
    font-weight: bold;
    color: #363636;
    line-height: 25px;
    padding-bottom: 20px;
    text-align: center;
    margin-top: 15px;
  }
  .content {
    padding: 0 13px;
    .explain {
      font-size: 13px;
      font-weight: 400;
      color: rgba(102, 102, 102, 0.74);
      margin-top: 10px;
    }
    .repay-amount {
      font-size: 26px;
      font-weight: 500;
      font-family: Inter, Inter;
      color: #333333;
      margin-top: 12px;
    }
    .total-interest {
      font-size: 13px;
      font-weight: 400;
      font-family: Arial, Arial;
      color: rgba(102, 102, 102, 0.74);
      margin-top: 12px;
    }
    .bill-list {
      margin-top: 20px;
      .bill-item {
        display: flex;
        margin-bottom: 34px;
        align-items: center;
        .left {
          width: 62px;
          .period-text {
            text-align: center;
            font-size: 16px;
            font-weight: 500;
            color: #000000;
            font-family: Inter, Inter;
            text-align: left;
          }
          .date {
            margin-top: 4px;
            font-size: 12px;
            // transform: scale(0.9);
            // transform-origin: left top;
            color: #666666;
            font-weight: 400;
            font-family: Inter, Inter;
          }
        }
        .division {
          display: flex;
          flex-direction: column;
          align-items: center;
          margin: 0 45px 0 27px;
          > img {
            height: 38px;
          }
          // .circle {
          //   width: 6px;
          //   height: 6px;
          //   border-radius: 5000px;
          //   border: 9px solid #ffffff;
          // }
          // .line {
          //   width: 2px;
          //   height: 41px;
          //   border-radius: 1px;
          // }
        }
        .right {
          .title {
            font-size: 16px;
            font-weight: 500;
            color: #333333;
            font-family: Inter, Inter;
          }
          .repay-info {
            margin-top: 5px;
            font-size: 12px;
            font-weight: 400;
            font-family: Inter, Inter;
            color: #666666;
          }
        }
      }
    }
  }
}
</style>
