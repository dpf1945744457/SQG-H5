<template>
  <div class="result-page">
    <div class="content" v-if="countDown > 0">
      <div class="redirecting">支付结果查询中，请稍等...</div>
      <div class="spinner">
        <div class="circle"></div>
      </div>
    </div>
    <div v-else>
      <navigation-bar
        pageName="支付结果"
        :onLeftClickFn="onBackClick"
      ></navigation-bar>
      <div  class="result-page-context">
        <goods-order
          v-if="orderSource === $global.CASHIER_GOODS_ORDER"
          :state="state"
          :order-id="orderId"
          :order-type="orderType"
          :pay-type="payType"
          @backIndex="backIndex"
          @onBackClick="onBackClick"
        ></goods-order>
        <telphone-order
          v-if="orderSource === $global.CASHIER_SPEND_RECHARGE"
          :state="state"
          @onBackClick="onBackClick"
          @backIndex="backIndex"
        >
        </telphone-order>
        <member-order
          v-if="orderSource === $global.CASHIER_VIP_BUY"
          :state="state"
          @onBackClick="onBackClick"
          @backIndex="backIndex"
        />
        <member-order
          v-if="orderSource === $global.CASHIER_MEMBER_BUY"
          :state="state"
          @onBackClick="onBackClick"
          @backIndex="backIndex"
        />
        <equity-order
          v-if="orderSource === $global.CASHIER_EQUITY"
          :state="state"
          :order-id="orderId"
          @onBackClick="onBackClick"
          @backIndex="backIndex"
        >
        </equity-order>
      </div>
    </div>
  </div>
</template>

<script setup>
import NavigationBar from "@/components/NavigationBar";
import GoodsOrder from "./components/payResult/GoodsOrder";
import TelphoneOrder from "./components/payResult/TelphoneOrder";
import MemberOrder from "./components/payResult/MemberOrder";
import EquityOrder from "./components/payResult/EquityOrder";
import { useUserStore } from '@/stores'
import { ref } from "vue";


const state = ref("");
const orderId = ref("");
const orderType = ref("")
const payType = ref("");
const orderSource = ref("");
const route = useRoute();
const { proxy } = getCurrentInstance();
const isIphoneX = window.isIphoneX;
const router = useRouter();
const userStore = useUserStore();


const countDown = ref(4);
let timer = setInterval(() => {
  countDown.value--;
  if (countDown.value === 0) {
    clearInterval(timer);
    timer = null;
  }
}, 1000);

const onBackClick = () => {
  // router.push("/my");
  proxy.appTabBarController("/my");
  // if(orderSource.value === proxy.$global.CASHIER_GOODS_ORDER) {
  //   proxy.appTabBarController('/my')
  // } else {
  //   router.go(-1)
  // }
};
// 返回首页
const backIndex = () => {
  proxy.appTabBarController("/");
};
onMounted(() => {
  state.value = route.query.state;
  orderId.value = route.query.orderId;
  orderType.value = route.query.orderType
  payType.value = route.query.type;
  orderSource.value = route.query.orderSource;
});
</script>

<style lang="scss" scoped>
.result-page {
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
    background: #ffffff;
    text-align: center;
    .fail {
      .btn {
        margin-top: 57px;
      }
    }
    .success {
      .tips {
        font-size: 14px;
        font-family: PingFang-SC-Medium, PingFang-SC;
        font-weight: 500;
        color: #363636;
        margin-top: 7px;
      }
      .bill-pay {
        margin: 0 30px;
        margin-top: 9px;
        font-size: 13px;
        font-family: PingFangSC-Regular, PingFang SC;
        font-weight: 400;
        color: #a8a8a8;
        line-height: 20px;
      }
      .detail {
        margin-top: 30px;
      }
      .index {
        width: 278px;
        height: 40px;
        line-height: 40px;
        border-radius: 26px;
        border: 1px solid #fe9a1f;
        font-size: 18px;
        font-family: PingFang-SC-Medium, PingFang-SC;
        font-weight: 500;
        color: #fe9a1f;
        margin: 0 auto;
        margin-top: 20px;
      }
    }
    img {
      width: 60px;
      height: 60px;
    }
    .pay-state {
      font-size: 18px;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: 500;
      color: #363636;
      line-height: 25px;
      margin-top: 15px;
    }
    .btn {
      width: 280px;
      height: 46px;
      background: #fe9a1f;
      border-radius: 26px;
      margin: 0 auto;
      font-size: 18px;
      font-family: PingFang-SC-Medium, PingFang-SC;
      font-weight: 500;
      color: #ffffff;
      line-height: 46px;
    }
  }
  .content {
    position: absolute;
    width: 100%;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-size: 16px;
    text-align: center;
    .congrats {
      margin-bottom: 20px;
      font-weight: bold;
      color: #FF772B;
    }

    .redirecting {
      margin-bottom: 10px;
      color: #FF772B;
    }

    .spinner {
      display: inline-block;
      position: relative;
      width: 64px;
      height: 64px;
    }

    .circle {
      box-sizing: border-box;
      display: block;
      position: absolute;
      width: 51px;
      height: 51px;
      margin: 6px;
      border: 6px solid #FF772B;
      border-radius: 50%;
      animation: spin 1.2s cubic-bezier(0.5, 0, 0.5, 1) infinite; /* Adding animation */
      border-color: #FF772B transparent transparent transparent;
    }

    @keyframes spin {
      0% {
        transform: rotate(0deg);
      }
      100% {
        transform: rotate(360deg);
      }
    }

    .countDown {
      font-size: 20px;
      font-weight: bold;
      color: #FF772B;
      margin-top: 20px;
    }
  }
}
</style>
