<template>
  <div class="recommend-area-page">
    <div class="content">
    <div class="xffq">
        <div class="background">
           <div class="mt-18 ml-30 text-white" >
              <div class="font-size-22 line-height-26 font-bold">悦享付<span class="font-size-15 font-400 ml-2">(优质客户专享)</span></div>
              <div class="font-size-15 mt-9 mb-8 line-height-18 font-400">
          {{
          orderInfo.status === 'CASH_WAIT' ||
          orderInfo.status === 'APPLY_VERIFY' ||
          orderInfo.status === 'CASH_VERIFY' ||
          (orderInfo.status === 'CASH_FAIL' && modelValue.ultimaCash == 0)
            ? '额度审核中'
            : orderInfo.status === 'CASH_SUCC'
            ? '近期待还（元）'
            : '您可以借（元）'
        }}

              </div>
              <div class="font-size-34 line-height-40 font-bold">
                {{
            orderInfo.status === "CASH_WAIT" ||
            orderInfo.status === "APPLY_VERIFY" ||
            orderInfo.status === "CASH_VERIFY" ||
            (orderInfo.status === "CASH_FAIL" && modelValue.ultimaCash == 0)
              ? (modelValue.cashAmount - modelValue.ultimaCash || 4000)
              : orderInfo.status === 'CASH_SUCC'
              ? orderInfo.recentAmount
              : modelValue.ultimaCash
          }}
              </div>
           </div>
           
           <div class="use font-size-20"  @click="onCashLoan">
            {{
              orderInfo.status === "CASH_WAIT" ||
              orderInfo.status === "APPLY_VERIFY" ||
              orderInfo.status === "CASH_VERIFY" ||
              (orderInfo.status === "CASH_FAIL" && modelValue.ultimaCash == 0)
                ? "审核中"
                : orderInfo.status === "CASH_SUCC"
                ? "去还款"
                : orderInfo.status === "CASH_SUPPLEMENT"
                ? "借款补件"
                : "马上领用"
            }}
           </div>
           <div
       
        class="tips"
        v-if="
          orderInfo.status !== 'CASH_WAIT' &&
          orderInfo.status !== 'APPLY_VERIFY' &&
          orderInfo.status !== 'CASH_VERIFY' &&
          !(orderInfo.status === 'CASH_FAIL' && modelValue.ultimaCash == 0) &&
          orderInfo.status !== 'CASH_SUCC' &&
          orderInfo.status !== 'CASH_SUPPLEMENT'
        "
      >
        <div>您的额度有效时间：</div>
        <div class="time">
          <van-count-down
            :time="modelValue.time"
            @finish="onFinish"
            format="DD 天 HH 时 mm 分 ss 秒"
          >
          </van-count-down>
        </div>
      </div>
      <div
        class="tips"
        v-if="
          orderInfo.status === 'CASH_WAIT' ||
          orderInfo.status === 'APPLY_VERIFY' ||
          orderInfo.status === 'CASH_VERIFY' ||
          (orderInfo.status === 'CASH_FAIL' && modelValue.ultimaCash == 0)
        "
      >
        您有一笔订单放款处理中,请耐心等待
      </div>
      <div class="tips" v-if="orderInfo.status === 'CASH_SUCC'">
        您有一笔订单已放款成功,请按时还款
      </div>
      <div class="tips" v-if="orderInfo.status === 'CASH_SUPPLEMENT'">您的申请在资方需进行补件</div>


       
       </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Toast } from 'vant'
// import GuideProductListDialog from "@/components/GuideProductListDialog";
// const GuideProductListDialogRef = ref(null);
// const showGuideProductListDialog = () => {
//   GuideProductListDialogRef.value.showGuideProductDialog();
// };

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
  router.push('/limit/detail')
}
const toRepayment = () => {
  emit('toRepayment')
}
const onCashLoan = () => {
  if (
    props.orderInfo.status === 'CASH_WAIT' ||
    props.orderInfo.status === 'APPLY_VERIFY' ||
    props.orderInfo.status === 'CASH_VERIFY' ||
    (props.orderInfo.status === 'CASH_FAIL' && props.modelValue.ultimaCash == 0)
  ) {
    // showGuideProductListDialog();
    // router.push({ path: "/cash-loan-product-list" });
    Toast('资方审核中')
  } else if (props.orderInfo.status === 'CASH_SUCC') {
    toRepayment()
  } else if (props.orderInfo.status === 'CASH_SUPPLEMENT') {
    emit('toCashSupplement')
  } else if (props.orderInfo.status === 'CASH_FAIL' || props.orderInfo.status === 'APPLY_FAIL') {
    // 被拒，统一弹出导流弹框
    emit('onCashLoan')
    // showGuideProductListDialog();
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
  .amount-label2 {
    margin-top: 32px;
    font-size: 18px;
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
.page {
  position: relative;
  overflow: hidden;
  > .content {
    margin: 20px 10px 0;
    position: relative;
    background: #ffffff;
    border-radius: 10px 10px 10px 10px;
    z-index: 1;
    overflow: hidden;
    box-sizing: border-box;
    padding: 0 15px 10px;
    &::before {
      width: calc(100% - 4px);
      height: calc(100% - 4px);
      content: '';
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: linear-gradient(180deg, rgba(249, 234, 220, 1) 0%, rgba(249, 234, 220, 0) 100%);
      z-index: -1;
      border-radius: 10px 10px 10px 10px;
    }
    &::after {
      content: '';
      right: 50px;
      top: 50%;
      transform: translate(0, -60%);
      position: absolute;
      width: 135px;
      height: 142px;
      background: url('@/assets/images/limit/蒙版组1362@2x.png') no-repeat;
      background-size: 100% 100%;
      z-index: -1;
    }

    > .title {
      display: flex;
      margin-top: 22px;
      align-items: center;
      .left {
        width: 43px;
        height: 18px;
        background: #e14540;
        border-radius: 3px 3px 3px 3px;

        font-family: SimHei, SimHei;
        font-weight: 400;
        font-size: 12px;
        color: #ffffff;
        line-height: 18px;
        text-align: center;
        font-style: normal;
        text-transform: none;
      }
      .right {
        height: 20px;
        font-family: Microsoft YaHei, Microsoft YaHei;
        font-weight: bold;
        font-size: 15px;
        color: #303231;
        line-height: 20px;
        text-align: left;
        font-style: normal;
        text-transform: none;
        margin-left: 10px;
      }
    }
    > .desc {
      height: 19px;
      font-family: Microsoft YaHei, Microsoft YaHei;
      font-weight: 400;
      font-size: 14px;
      color: #95664a;
      line-height: 19px;
      text-align: left;
      font-style: normal;
      text-transform: none;
      margin-top: 23px;
    }
    > .amount {
      display: flex;
      justify-content: space-between;
      align-items: center;
      .value {
        height: 72px;
        font-family: Segoe UI, Segoe UI;
        font-weight: 600;
        font-size: 54px;
        color: #4e0905;
        line-height: 72px;
        text-align: left;
        font-style: normal;
        text-transform: none;
      }
      > .btn {
        min-width: 120px;
        :deep(.van-button__text) {
          color: #95664a !important;
        }
      }
    }
    > .tips {
      margin-top: 8px;
      display: flex;
      align-items: center;

      font-family: Microsoft YaHei, Microsoft YaHei;
      font-weight: 400;
      font-size: 12px;
      color: #95664a;
      text-align: left;
      font-style: normal;
      text-transform: none;
      > .time {
        height: 21px;
        font-family: Microsoft YaHei, Microsoft YaHei;
        font-weight: 400;
        font-size: 16px;
        color: #95664a;
        line-height: 21px;
        text-align: left;
        font-style: normal;
        text-transform: none;
      }
    }
  }
  .borrow-btn {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 12px;
    background: #ffffff;
    border-radius: 8px;
    &-divider {
      width: 1px;
      height: 38px;
      background: #f4f4f4;
      border-radius: 4px;
      margin: 13px 0;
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
  > .step {
    margin: 10px;
    width: 350px;
    height: 96px;
    background: #ffffff;
    border-radius: 8px 8px 8px 8px;
    overflow: hidden;
    > .title {
      height: 19px;
      font-family: Microsoft YaHei, Microsoft YaHei;
      font-weight: 400;
      font-size: 14px;
      color: #363636;
      line-height: 19px;
      text-align: center;
      font-style: normal;
      text-transform: none;
      margin-top: 20px;
    }
    > .list {
      display: flex;
      justify-content: center;
      align-items: center;
      position: relative;
      &::before {
        content: '';
        background: url('@/assets/images/cash-loan2/组1400@2x.png');
        background-size: 100% 100%;
        width: 66px;
        height: 6px;
        position: absolute;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
      }
      > .item {
        position: relative;
        z-index: 1;
        &:not(:first-child) {
          margin-left: 120px;
        }
        > .step {
          position: absolute;
          font-size: 35px;
          opacity: 0.1;
          font-style: oblique;
          font-weight: bold;
          left: -20px;
        }
        > .desc {
          height: 16px;
          font-family: Microsoft YaHei, Microsoft YaHei;
          font-weight: 400;
          font-size: 12px;
          color: #666666;
          line-height: 16px;
          text-align: center;
          font-style: normal;
          text-transform: none;
          margin-top: 20px;
        }
      }
    }
  }
  > .icons {
    margin: 10px;
    width: 350px;
    height: 96px;
    background: #ffffff;
    border-radius: 8px 8px 8px 8px;
    overflow: hidden;
    > .list {
      display: flex;
      justify-content: space-around;
      align-items: center;
      position: relative;
      margin-top: 28px;
      > .item {
        display: flex;
        flex-direction: column;
        align-items: center;
        position: relative;
        z-index: 1;
        &:not(:first-child) {
          &::before {
            content: '';
            position: absolute;
            height: 60%;
            width: 1px;
            background: #f4f4f4;
            left: -34px;
          }
        }
        > img {
          display: block;
          width: 24px;
          height: 24px;
        }
        > .desc {
          height: 16px;
          font-family: Microsoft YaHei, Microsoft YaHei;
          font-weight: 400;
          font-size: 12px;
          color: #666666;
          line-height: 16px;
          text-align: center;
          font-style: normal;
          text-transform: none;
          margin-top: 10px;
        }
      }
    }
  }
}

.xffq {
      position: relative;
      z-index: 1;
      overflow: hidden;
      height: 247px;
      &::before {
        content: "";
        left: 0;
        top: 0;
        position: absolute;
        width: 375px;
        height: calc(280px - 81px);
        background: url("@/assets/images/limit/Rectangle.png") no-repeat bottom;
        background-size: cover;
        z-index: -1;
      }
      &::after {
        content: "";
        left: 0;
        top: 0;
        position: absolute;
        width: 375px;
        height: calc(180px - 81px);
        background: url("@/assets/images/limit/蒙版组1376@2x.png") no-repeat bottom;
        background-size: cover;
        z-index: -1;
      }

      >.background{
        width: calc(100% - 20px);
        margin-left: 10px;
        height: 247px;
        background-image: url('@/assets/images/limit/借钱@2x.png');
        background-size: 100% 100%;
        position: absolute;
        z-index:2;
        top: 0;
        left: 0;
        
        .use{
          width: 323px;
          height: 53px;
          line-height: 53px;
          text-align: center;
          font-weight: 500;
          background: linear-gradient( 90deg, #1B4198 0%, #173372 100%);
          margin: 0 auto;
          margin-top: 30px;
          color:white;
          border-radius: 8px;
        }
       
        .check-img{
          width: 14px;
          height: 14px;
        }
        .tip-text{
          color:#565656;
        }
      }

      > .title {
        margin: calc(88px - 81px) 20px 20px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        > .left {
          height: 30px;
          line-height: 30px;
          font-weight: 400;
          font-size: 30px;
          color: #57250e;
          text-align: left;
          font-style: normal;
          text-transform: none;
        }
        > .right {
          width: 200px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          > span {
            font-family: Segoe UI, Segoe UI;
            font-weight: 400;
            font-size: 13px;
            color: #af5d27;
            height: 16px;
            line-height: 16px;
            text-align: left;
            font-style: normal;
            text-transform: none;
            display: flex;
            align-items: center;
            &::before {
              content: "";
              display: inline-block;
              width: 18px;
              height: 18px;
              background: url("@/assets/images/limit/蒙版组1373@2x.png") no-repeat;
              background-size: 100% 100%;
              margin-right: 5px;
            }
          }
        }
      }
      > .amount {
        display: flex;
        align-items: center;
        overflow: hidden;
        > .value {
          font-family: Bahnschrift, Bahnschrift;
          font-weight: 400;
          font-size: 42px;
          color: #1c2a39;
          height: 42px;
          line-height: 42px;
          text-align: left;
          font-style: normal;
          text-transform: none;
          margin-left: 26px;
        }
        > .desc {
          height: 21px;
          font-family: Segoe UI, Segoe UI;
          font-weight: bold;
          font-size: 16px;
          color: #af5d27;
          line-height: 21px;
          text-align: left;
          font-style: normal;
          text-transform: none;
          margin-left: 5px;
          margin-top: 5px;
        }
      }
      > .btn {
        overflow: hidden;
        padding: 0 25px;
        margin-top: 10px;
        :deep(.van-button__text) {
          color: #1c2a39 !important;
        }
      }
      .notice {
        position: absolute;
        width: 100%;
        bottom: 0;
      }
    }
    .tips {
    font-size: 13px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: 12px;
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
</style>
