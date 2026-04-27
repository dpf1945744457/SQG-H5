<template>
  <div>
    <van-popup
      v-model:show="show"
      closeable
      position="bottom"
      safe-area-inset-bottom
      round
    >
      <div class="member-right-explain" v-if="vipHomeItem">
        <div class="title">特权权益说明</div>
        <div class="explain">
          1.周卡、季卡、年卡是本平台会员制商城的会员制度，分别享有不同的商品折扣、优惠促销及生活权益，并有对应的超值会员礼品赠送，让您尊享会员服务。
          <br />
          2.智能推荐等权益包含在会员权益内，均由正规持牌机构提供，并由其确定是否最终批准您所申请的服务。根据国家相关法律法规要求，本平台只对优质会员进行展示，不对最终结果做出承诺。会员与您所申请的该服务并不挂钩，请您谨慎选择。
          <br />
          3.平台有权根据实际情况增加和优化会员权益种类，最终解释权归本商城所有。
        </div>
        <div class="my theme-text">
          本人即将购买平台会员服务，确定:
          <br />
          1、完全理解上述说明内容，并接受开通的会员卡所对应会员权益及所有服务内容和说明;
          <br />
          2、开通会员服务后即刻享有会员权益，该会员服务不支持退款。
        </div>

        <div class="checkWrap" v-if="getAppVersion() === 'VERIFY'">
          <div class="content">已阅读并确认无异议</div>
          <van-checkbox
            v-if="!hideBtn"
            v-model="checked"
            checked-color="#6E92FF"
          ></van-checkbox>
        </div>
        <div class="checkWrap" v-else>
          <div
            class="content"
            v-if="vipHomeItem.vipPrice.cardType == CARD_TYPE['体验卡']"
          >
            已阅读并确认无异议
          </div>
          <div
            class="content"
            v-if="vipHomeItem.vipPrice.cardType == CARD_TYPE['季卡']"
          >
            季卡会员：
            <br />
            支付方式：分期支付(可享免息分期)
            <br />
            分期期数：1期
            <br />
            额度费用：以分期账单生效为准
            <br />
            *购买成功后，分期订单可通过账单查询详情（会员开通28天内无需付费）
          </div>
          <div
            class="content"
            v-if="vipHomeItem.vipPrice.cardType == CARD_TYPE['年卡']"
          >
          <!--   年卡会员：￥{{ formatMoney(vipHomeItem.vipPrice.price) }} -->
            <br />
            支付方式：分期支付(先享后付免息)
            <br />
            分期期数：3期（3期 x {{ MEMBER_CARD_PRICE.YEAR_CARD }}元）
            <br />
            还款时期：以分期账单生效为准
            <br />
            *购买成功后，分期订单可通过账单查询详情 (会员开通28天内无需付费)
          </div>
          <van-checkbox
            v-if="!hideBtn"
            v-model="checked"
            checked-color="#6E92FF"
          ></van-checkbox>
        </div>
        <!-- <div class="my theme-text">
        <van-icon size="16" name="warning-o" /> *会员服务一经开通不支持取消/退款
        <br />
      </div> -->
        <div v-if="!hideBtn" class="tips theme-text">
          点击按钮即表示知晓并同意上述说明的全部内容，自愿加入商城会员
        </div>
        <div class="agreement flex">
          <van-checkbox
            v-model="agreement"
            icon-size="15px"
            checked-color="#6E92FF"
          ></van-checkbox>
          <div class="text">
            <span>我已阅读并同意</span>
            <span class="deepen" @click="onAgreement('MEMBER')"
              >《会员服务协议》</span
            >
          </div>
        </div>
        <agreement-popup ref="agreementPopupRef" :_key="agreementKey" />
        <div class="btnWrap">
          <van-button
            v-if="!hideBtn"
            round
            block
            color="#6E92FF"
            :disabled="counter > 0"
            @click="btnClick"
            >我已同意并开通 {{ counter ? `（${counter}S）` : "" }}</van-button
          >
        </div>
      </div>
    </van-popup>
    <bind-card-explain ref="bindCardExplainRef" @toBindCard="toBindCardBill" />
  </div>
</template>

<script setup>
import { getAppVersion } from "@/utils/auth";
import { Dialog, Toast } from "vant";
import BindCardExplain from "@/views/cashier/components/BindCardExplain";
import { euqityOrderList } from "@/api/member";
import { getMemberInfo, createMemberTwoOrder } from "@/api/member";
import { payVipProduct } from "@/api/vipCashier";
import { submitMemberTwoOrder } from "@/api/member";
import { useUserStore } from "@/stores";
const userStore = useUserStore();

const { proxy } = getCurrentInstance();
const CARD_TYPE = proxy.$global.CARD_TYPE;
const vipDict = proxy.$global.vipDict;
const MEMBER_CARD_PRICE = proxy.$global.MEMBER_CARD_PRICE;
const router = useRouter();
const store = useStore();

const counter = ref(0);
const props = defineProps({
  hideBtn: {
    type: Boolean,
    default: false,
  },
  isQuota: {
    type: Boolean,
    default: false,
  },
});
const show = ref(false);
defineExpose({ show });
let timer;
watch(show, (newValue) => {
  if (newValue) {
    show.value = true;
    counter.value = 3;
    timer = setInterval(() => {
      counter.value--;
      if (counter.value <= 0) {
        clearInterval(timer);
        timer = null;
        if (getAppVersion() !== "VERIFY") {
          checked.value = true;
          agreement.value = true;
        }
      }
    }, 1000);
  } else {
    agreement.value = false;
    checked.value = false;
    counter.value = 0;
    clearInterval(timer);
    timer = null;
  }
});
const checked = ref(false);
const btnClick = () => {
  if (!checked.value || !agreement.value) {
    Toast("请先勾选同意权益内容");
    return;
  }
  show.value = false;
  checked.value = false;
  toBuy();
};

const bindCardExplainRef = ref(null);
const toBindCardBill = () => {
  router.push({
    path: "/my/bankcard/addTwo",
    query: {
      /* channelId: userStore.info.bankChannelId, */
      type: userStore.info.cardBindType,
    },
  });
};
const orderId = ref("");
const vipHomeList = ref([]);
const vipHomeItem = ref(null);
getMemberInfo({
  custId: userStore.info ? userStore.info.id : null,
}).then((res) => {
  const data = res.data;
  console.log(111, data);
  
  // 审核版只显示体验卡
  // if (getAppVersion() === proxy.$global.APP_VERSION_VERIFY) {
  //   data.vipHomeList = data.vipHomeList.filter(
  //     (item) => item.vipPrice.cardType === CARD_TYPE["体验卡"]
  //   );
  //   if (data.hasVip) {
  //     data.vipRecordVo = data.vipRecordVo.filter(
  //       (item) => item.cardType === CARD_TYPE["体验卡"]
  //     );
  //   }
  // }
  if (data.vipHomeList) {
    vipHomeList.value = data.vipHomeList.sort((a, b) => {
      return (
        vipDict[a.vipPrice.cardType].sort - vipDict[b.vipPrice.cardType].sort
      );
    });
    vipHomeList.value.map((item) => {
      item.dict = vipDict[item.vipPrice.cardType];
    });
    vipHomeItem.value = vipHomeList.value.reduce((max, item) => {
      return item?.vipPrice?.vipLevel > max?.vipPrice?.vipLevel ? item : max;
    }, vipHomeList.value[0]);
  }
});
import { throttle } from "@/utils/common";
const toBuy = throttle(async () => {
  let oldOrder = null;
  await euqityOrderList({
    pageNum: 1,
    pageSize: 10,
    virtualMsg: {
      productGroups: ["VIP_BUY"],
    },
  }).then((res) => {
    if (res.data && res.data.length > 0) {
      oldOrder = res.data.find(
        (item) =>
          [CARD_TYPE["年卡"], CARD_TYPE["季卡"]].includes(
            vipHomeItem.value.vipPrice.cardType
          ) &&
          vipHomeItem.value.vipPrice.cardType == item.cardType &&
          orderStatus !== "PAIED" &&
          getAppVersion() !== "VERIFY"
      );
    }
  });
  // if (vipHomeItem.value.vipPrice.cardType != CARD_TYPE["体验卡"]) {
  if (
    getAppVersion() !== "VERIFY" &&
    vipHomeItem.value.vipPrice.cardType != CARD_TYPE["体验卡"]
  ) {
    // 如果没有授信 去授信
    if (userStore.info.flow === proxy.$global.USER_FLOW_IDCARD) {
      Dialog.confirm({
        title: "提示",
        message: "请先完成授信",
      }).then(() => {
        router.replace("/credit-facilities");
      });
      return false;
    } else if (userStore.info.flow === proxy.$global.USER_FLOW_INFO) {
      Dialog.confirm({
        title: "提示",
        message: "请先完成授信",
      }).then(() => {
        router.replace("/cust-info-result");
      });
      return false;
    }
    // 如果没有绑定银行卡 去绑定银行卡
    if (!userStore.info.bindCardFlag) {
      // Toast({
      //   message: "请先完成授信",
      //   icon: "none",
      //   onClose() {
      //     bindCardExplainRef.value.show = true;
      //   },
      // });
      bindCardExplainRef.value.show = true;
      return false;
    }
  }
  // 如果没有收货地址
  // if (!address) {
  //   Dialog.confirm({
  //     title: "提示",
  //     message: "您还没有收货地址，请添加",
  //   }).then(() => {
  //     appGoPage("/pages/address/list");
  //   });
  //   return;
  // }

  // if (oldOrder && vipHomeItem.value.vipPrice.cardType != CARD_TYPE["体验卡"]) {
  //   submitOrder(oldOrder.orderId,???);
  // } else {
  // 无感开通不考虑旧订单查询
  if (false) {
  } else {
    createMemberTwoOrder({
      // addressId: address.id,
      productId: vipHomeItem.value.vipPrice.id,
    }).then((res) => {
      payVipProduct({ orderId: res.data.orderId }).then(async (res) => {
        // 外部会员购买，但是是自家收银台
        if (res.data.payWay === "ALIPAY") {
          // 方式3
          orderId.value = res.data.orderId;
          alipay();
          // 方式2
          // proxy.appOtherWebView(
          //   location.origin +
          //     "/pay.html?myForm=" +
          //     encodeURIComponent(res.data.paymentLink)
          // );
          // 方式1
          // paymentLink.value = res.data.paymentLink;
          // await nextTick();
          // document.forms[0].submit();
        } else {
          let existBill = res.data.cashiers[0].existBill;
          if (existBill) {
            Dialog.confirm({
              title: "提示",
              message: "您有消费分期订单未结清，请还款后再申请!",
            }).then(() => {
              router.push("/my/bill");
            });
            return;
          }
          let orderId = res.data.orderId;
          let productId =
            res.data.cashiers[0].trials[0].productResponse.productId;
          let subProductId =
            res.data.cashiers[0].trials[0].productResponse.subProductId;
          submitOrder(orderId, productId, subProductId);
        }
      });
    });
  }
});
const alipay = () => {
  proxy.$sendMessageToApp("alipayClient", {
    orderStr: orderId.value,
    type: "member",
  });
};
const submitOrder = (orderId, productId, subProductId) => {
  // 直接确认订单 无感开通
  submitMemberTwoOrder({
    productId,
    subProductId,
    orderId,
    payType: proxy.$global.PAY_TYPE_MEMBERPAY,
  }).then((res) => {
    // submitPayRoute(proxy.$global.PAY_TYPE_MEMBERPAY);
    router.replace({
      path: "/paySuccess",
      query: {
        url: "/limit",
        isQuota: props.isQuota,
      },
    });
  });
  // 去收银台
  // router.replace(
  //   "/cashier?orderId=" +
  //     orderId +
  //     "&orderSource=" +
  //     proxy.$global.CASHIER_VIP_BUY
  // );
};
import agreementPopup from "@/components/agreementPopup/index.vue";
const agreement = ref(false);
const agreementPopupRef = ref(null);
const agreementKey = ref("");
const onAgreement = (keys) => {
  agreementKey.value = keys;
  agreementPopupRef.value.show = true;
};
</script>

<style lang="scss" scoped>
.member-right-explain {
  .title {
    font-size: 18px;
    font-family: PingFangSC-Medium, PingFang SC;
    font-weight: 500;
    color: #363636;
    line-height: 23px;
    text-align: center;
    margin: 20px 0;
  }
  .explain {
    font-size: 13px;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    color: #363636;
    line-height: 20px;
    margin: 0 25px;
  }
  .my {
    font-size: 13px;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    line-height: 20px;
    margin: 13px 25px 0;
  }
  .checkWrap {
    display: flex;
    line-height: 16px;
    margin: 13px 25px 0;
    font-size: 13px;
    color: #363636;
    align-items: center;
    > .content {
      flex: 1;
      margin-right: 5px;
    }
  }
  .tips {
    font-size: 14px;
    line-height: 18px;
    margin: 13px 25px 0;
  }
  .btnWrap {
    margin: 10px 15px 10px;
  }
}
.agreement {
  margin: 20px 15px 0;
  .text {
    font-size: 12px;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    color: #a8a8a8;
    line-height: 17px;
    margin-left: 5px;
    .deepen {
      color: #6e92ff;
      display: inline-block;
    }
  }
}
</style>
