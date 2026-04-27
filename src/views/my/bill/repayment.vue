<template>
  <div class="bill-repayment-page">
    <navigation-bar
      pageName="查账还款"
      :onLeftClickFn="onBackClick"
    ></navigation-bar>
    <div
      class="bill-repayment-page-context"
      :class="{ 'iphonex-bottom': false }"
    >
      <div class="header">
        <div class="label">
          还款日会自动扣款
          <img src="@/assets/icons/my/question.png" @click="showTips" />
        </div>
        <div class="tips">您也可手动还款</div>
      </div>
      <template v-if="billData.billVO">
        <div class="repayment-date">
          最近还款日{{ billData.billVO.repayDay }}
        </div>
        <div class="period-content">
          <div class="period-title" v-if="billData.billVO.term && billData.billVO.principal">
            {{ billData.billVO.principal }}元 / {{ billData.billVO.term }}期
          </div>
          <div class="period-list">
            <van-checkbox-group v-model="indexs">
              <div
                v-for="(item, index) in billData.billPlanList"
                :key="item.planId"
                :class="`period-item ${
                  billData.billPlanList.length > index + 1 ? 'solid-bottom' : ''
                }`"
              >
                <van-checkbox
                  checked-color="#FF772B"
                  :disabled="item.status === 'SETTLE' ? true : false"
                  :name="index"
                  @click="click = clickPeriod(event, index)"
                >
                  <div class="period-number">
                    <div class="period-date">{{ item.repayDay }}</div>
                    <div class="period-current" v-if="billData.billVO.term && item.term">
                      {{ item.term }}/{{ item.totalTerm }}期
                    </div>
                  </div>
                </van-checkbox>
                <div class="period-amount text-right">
                  <div class="repay-amount">
                    ￥{{ item.status === SETTLE ? "0" : item.repayAmount }}
                  </div>
                  <div class="period-status">
                    {{
                      item.status === SETTLE
                        ? "结清"
                        : item.status === "OVERDUE"
                        ? "逾期"
                        : "剩余" + item.distanceRepayDay + "天"
                    }}
                  </div>
                </div>
              </div>
            </van-checkbox-group>
          </div>
        </div>
        <div style="padding-top: 100px"></div>
      </template>
      <div
        class="solid-top bg-white repayment-fixed"
        :class="{ 'iphonex-bottom': false }"
      >
        <div class="repayment-btn theme-bg" @click="toRepay">立即还款</div>
      </div>
    </div>
    <popup-tips
      ref="popupTipsRef"
      title="温馨提示"
      content="还款金额=累计逾期金额+本月待还金额"
      btnText="我知道了"
    />
  </div>
</template>

<script setup>
import { Decimal } from 'decimal.js';
import NavigationBar from "@/components/NavigationBar";
import PopupTips from "@/components/PopupTips";
import { billDetail } from "@/api/bill";
import { Toast } from "vant";
const { proxy } = getCurrentInstance();
const isIphoneX = window.isIphoneX;
const router = useRouter();
const route = useRoute();
const store = useStore();
const billId = route.query.billId;
const type = route.query.type;
const indexs = ref([]);
const popupTipsRef = ref(null);
const SETTLE = "SETTLE";
const data = reactive({
  billData: {},
});
const { billData } = toRefs(data);
onMounted(() => {
  billDetail({ billId, type  }).then((res) => {
    billData.value = res.data;
  });
});
const toRepay = () => {
  if (indexs.value.length > 0) {
    let amount = 0;
    let planIds = [];
    for (let i = 0; i < indexs.value.length; i++) {
      planIds.push(billData.value.billPlanList[indexs.value[i]].planId);
      amount = new Decimal(amount).add(billData.value.billPlanList[indexs.value[i]].repayAmount);
    }
    localStorage.setItem(
      "billPay",
      JSON.stringify({
        planIds,
        repayChnlId: billData.value.billVO.repayChnlId,
        bankCardChnlId: billData.value.billVO.bankCardChnlId,
        amount,
        billId,
      })
    );
    router.push({ path: "/my/bill/pay", query: { type,isLuckyDog:route.query.isLuckyDog} });
  } else {
    Toast("请选择还款期数");
  }
};
const clickPeriod = (event, index) => {
  // 动态修改选中
  if (billData.value.billPlanList[index].status !== SETTLE) {
    let newIndexs = [];
    if (indexs.value.includes(index)) {
      for (let i = 0; i <= index; i++) {
        if (billData.value.billPlanList[i].status !== SETTLE) newIndexs.push(i);
      }
    }
    indexs.value = newIndexs;
  }
};
const showTips = () => {
  popupTipsRef.value.show = true;
};
const onBackClick = () => {
  router.go(-1);
};
</script>

<style lang="scss" scoped>
.bill-repayment-page {
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  position: absolute;
  &-context {
    flex-grow: 1;
    overflow: hidden;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    background: #f5f5f5;
    .header {
      background: #ffffff;
      padding: 30px;
      .label {
        font-size: 22px;
        font-weight: 500;
        color: #222222;
        line-height: 30px;
        display: flex;
        justify-content: center;
        align-items: center;
        img {
          width: 16px;
          height: 16px;
          margin-left: 3px;
        }
      }
      .tips {
        width: 107px;
        height: 35px;
        background: url("@/assets/icons/my/tips-bg.png") no-repeat;
        background-size: 100% 100%;
        font-size: 13px;
        color: #a8a8a8;
        margin: 0 auto;
        line-height: 40px;
        text-align: center;
      }
    }
    .repayment-date {
      margin: 6px 22px;
      font-size: 12px;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      color: #a8a8a8;
      line-height: 17px;
    }
    .period-content {
      background: #ffffff;
      padding-bottom: 16px;
      .period-title {
        font-size: 16px;
        font-family: PingFangSC-Semibold, PingFang SC;
        font-weight: 600;
        color: #363636;
        line-height: 22px;
        padding: 15px 20px;
      }
      .period-list {
        padding-left: 16px;
        background: #f9fafb;
        border-radius: 8px;
        margin: 0 12px;
      }
      .period-item {
        height: 72px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-right: 18px;
        .period-number {
          .period-date {
            font-size: 15px;
            font-weight: 500;
            color: #363636;
            line-height: 21px;
          }
          .period-current {
            margin-top: 2px;
            font-size: 12px;
            font-weight: 500;
            color: #a8a8a8;
            line-height: 17px;
          }
        }
        .period-amount {
          .repay-amount {
            font-size: 14px;
            font-weight: 500;
            color: #363636;
            line-height: 20px;
          }
          .period-status {
            font-size: 12px;
            font-weight: 500;
            color: #a8a8a8;
            line-height: 17px;
          }
        }
      }
      // .period-item +.period-item{
      //   border-top: 1px solid #d4d4d4;
      // }
    }
  }
  .repayment-fixed {
    position: fixed;
    bottom: 0;
    width: 100%;
  }
  .repayment-btn {
    margin: 20px 15px;
    height: 45px;
    background: #FF772B;
    border-radius: 22px;
    line-height: 45px;
    text-align: center;
    font-size: 18px;
    font-weight: 500;
    color: #ffffff;
  }
}
</style>
