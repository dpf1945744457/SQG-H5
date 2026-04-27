<template>
  <div class="member-pay-context">
    <div class="member-pay-info">
      <div class="title">分期支付（先享后付）</div>
      <div
        class="redit-state"
        v-if="payInfo.creditInfo.creditStatus !== 'SUCC'"
      >
        {{
          payInfo.creditInfo.creditStatus === "NON" || userStore.info.flow !== "FINISH"
            ? "您未获得授信额度，请先授信激活"
            : payInfo.creditInfo.creditStatus === "APPLY"
            ? "您提交授信额度计算中，请耐心等待"
            : "您的授信未能通过，不支持该方式支付"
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
        <!-- <div class="quota text-black" v-if="payInfo.quota && billFlag!=='N'">可用额度({{ formatMoney(payInfo.quota.ultimaConsum, 0) }}元)</div> -->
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
            <span v-if="item.productResponse.term > 1"
              ><span
                >￥{{ formatMoney(item.productResponse.monthlyPayment) }}</span
              >
              x
              <span
                >{{ item.productResponse.term }}（{{
                  item.productResponse.term *
                  item.productResponse.termTypeValue
                }}{{
                  item.productResponse.termType == "DAY" ? "天" : "个月"
                }}）</span
              ></span
            >
            <span v-else
              >￥{{ formatMoney(item.productResponse.monthlyPayment) }}（{{
                item.productResponse.termTypeValue
              }}{{
                item.productResponse.termType == "DAY" ? "天" : "个月"
              }}）</span
            >
          </div>
        </div>
        <div
          v-if="payInfo.trials && payInfo.trials.length > 0"
          class="periods-detail"
          @click="handleBill"
        >
          <img src="@/assets/icons/info.png" />
          <span class="text">查看分期明细</span>
          <div
            v-if="productResponse && productResponse.term > 1"
            class="product-period"
          >
            （分{{ productResponse.term }}期还款/每期{{
              productResponse.termTypeValue
            }}{{ productResponse.termType == "DAY" ? "天" : "个月" }}）
          </div>
        </div>
      </div>
    </div>
    <div class="bank-list" v-if="payInfo.id === modelValue">
      <div class="title">去绑定银行卡</div>
      <template v-if="bankList.length > 0">
        <div
          v-for="(item, index) in bankList"
          :key="index"
          class="bank-item"
          @click="checkBank(item)"
        >
          <div :class="`bank-logo ${bankCode(item.bankName)}`"></div>
          <div class="bank-info solid-top">
            <div class="bank-name">
              {{ item.bankName }}（{{ stringBankAccount(item.cardNoShort) }}）
            </div>
            <van-radio class="radio" checked-color="#FF772B" :checked="item.id === currentBank"></van-radio>
          </div>
        </div>
      </template>
      <div class="add" @click="toBindCardBill">
        <img class="add-icon" src="@/assets/icons/cashier/add.png" />
        <div class="text solid-top">
          添加银行卡
          <van-icon size="12" color="#cccccc" name="arrow" />
        </div>
      </div>
    </div>
    <van-popup
      position="bottom"
      v-model:show="showBill"
      closeable
      round
      safe-area-inset-bottom
    >
      <div class="bill-wrapper">
        <div class="header-title solid-bottom">分期明细</div>
        <div class="explain solid-bottom">先享后付，免息</div>
        <div class="bill-list">
          <div
            class="bill-item"
            v-for="item in billData.repayPlan"
            :key="item.periodNo"
          >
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
import { billDetail } from "@/api/cashier";
import { accAdd } from "@/utils/common";
import { Toast } from "vant";
import { useUserStore } from '@/stores'
const userStore = useUserStore();
const store = useStore();
const { proxy } = getCurrentInstance();

const subProductId = ref(0);
const showBill = ref(false);
const periodProduct = ref("");
const data = reactive({
  billData: {},
  checkedProduct: {},
  productResponse: {},
});
const { billData, checkedProduct, productResponse } = toRefs(data);
const props = defineProps({
  payInfo: {
    type: Object,
    default: () => {},
  },
  modelValue: {
    type: Number,
    default: null,
  },
  orderId: {
    type: String,
    default: "",
  },
  billFlag: {
    type: String,
    default: "",
  },
  orderSource: {
    type: String,
    default: "",
  },
});
const initProduct = (payInfo) => {
  if (payInfo.trials && payInfo.trials.length > 0) {
    subProductId.value = payInfo.trials[0].productResponse.subProductId;
    checkedProduct.value = payInfo.trials[0];
    productResponse.value = payInfo.trials[0].productResponse;
    emit("updatePeriods", checkedProduct.value.productResponse.productId, true);
    emit("updateSubProduct", checkedProduct.value.productResponse.subProductId);
  }
};
watch(
  () => props.payInfo,
  (v1, v2) => {
    if (v1 !== v2) {
      initProduct(v1);
    }
  },
  { deep: true, immediate: true }
);

const emit = defineEmits([
  "update:modelValue",
  "updatePayProduct",
  "updatePeriods",
  "updateSubProduct",
  "updateCheckBank",
]);

const checkPeriods = (item) => {
  checkedProduct.value = item;
  subProductId.value = item.productResponse.subProductId;
  productResponse.value = item.productResponse;
  emit("update:modelValue", props.payInfo.id);
  emit("updatePeriods", item.productResponse.productId);
  emit("updateSubProduct", item.productResponse.subProductId);
};
// 还款计划
const handleBill = () => {
  if (subProductId.value) {
    billData.value = checkedProduct.value.trialResponse;
    let total = 0;
    billData.value.repayPlan.map((item) => {
      total = accAdd(total, item.repayInterest);
    });
    billData.value.totalInterest = total;
    showBill.value = true;
  } else {
    Toast("请选择期数");
  }
};

// 银行卡信息
import { bankCardList } from "@/api/bankcard";
import { bankCode } from "@/constant/bank";
const router = useRouter();

const bankList = ref([]);
const currentBank = ref(0);
onMounted(() => {
  getBankList();
});
const getBankList = () => {
  bankCardList({
    pageNum: 1,
    pageSize: 100,
    channelId: props.payInfo.channelId,
    bankCardType: "QUICKPAY",
  }).then((res) => {
    if (res.data.length > 0) {
      if (!currentBank.value) {
        currentBank.value = res.data[0].id;
        emit("updateCheckBank", res.data[0].id);
      }
      bankList.value = res.data;
    }
  });
};
// 绑卡
const toBindCardBill = () => {
  router.push({
    path: "/my/bankcard/addTwo",
    query: {
      /* channelId: props.payInfo.bankChannelId, */
      type: props.payInfo.cardBindType,
      returnUrl:
        "/cashier?orderId=" +
        props.orderId +
        "&orderSource=" +
        props.orderSource,
    },
  });
};
const checkBank = (item) => {
  currentBank.value = item.id;
  emit("updateCheckBank", item.id);
};

const stringBankAccount = (accountNo) => {
  if (accountNo) return accountNo.slice(accountNo.length - 4, accountNo.length);
};
</script>

<style lang="scss" scoped>
.member-pay-context {
  border-radius: 4px;
  .pay-product-header {
    height: 50px;
  }
  .member-pay-info {
    background: #ffffff;
    padding: 10px 14px;
    margin-bottom: 10px;
    border-radius: 4px;
    > .title {
      box-sizing: border-box;
      border-radius: 4px;
      font-size: 14px;
      color: #222222;
      line-height: 30px;
      padding-bottom: 5px;
      border-bottom: 1px solid #f8f8f8;
    }
    .redit-succ {
      .quota {
        font-size: 14px;
      }
      .product-periods {
        display: flex;
        justify-content: space-between;
        margin-top: 10px;
        .periods-item {
          width: 160px;
          box-sizing: border-box;
          height: 45px;
          line-height: 45px;
          background: #fff;
          border-radius: 4px;
          border: 1px solid #FF772B;
          font-size: 14px;
          font-family: PingFangSC-Regular, PingFang SC;
          font-weight: 400;
          color: #FF772B;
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
          background: #fff0da;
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

  .bank-list {
    background: #ffffff;
    border-radius: 4px;
    padding: 10px 14px;
    padding-bottom: 0;
    > .title {
      box-sizing: border-box;
      border-radius: 4px;
      font-size: 14px;
      color: #222222;
      line-height: 30px;
      padding-bottom: 5px;
      border-bottom: 1px solid #f8f8f8;
    }
    .bank-item {
      display: flex;
      align-items: center;
      .bank-logo {
        width: 24px;
        height: 24px;
        display: block;
        margin-right: 12px;
      }
      .bank-info {
        flex: 1;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 17px 0;
        padding-right: 10px;
        .bank-name {
          font-size: 14px;
          font-family: PingFangSC-Regular, PingFang SC;
          font-weight: 400;
          color: #222222;
          line-height: 22px;
        }
      }
    }
    .add {
      display: flex;
      align-items: center;
      color: #999999;
      .add-icon {
        width: 20px;
        height: 20px;
        margin-right: 12px;
      }
      .text {
        flex: 1;
        padding: 17px 0;
        font-size: 13px;
        font-family: PingFang-SC-Medium, PingFang-SC;
        font-weight: 500;
        color: #363636;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding-right: 10px;
      }
    }
  }
}
</style>
