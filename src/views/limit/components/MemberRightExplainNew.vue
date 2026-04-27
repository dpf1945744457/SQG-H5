<template>
    <div>
      <van-popup
        v-model:show="show"
        closeable
        position="bottom"
        safe-area-inset-bottom
        round
      >
        <div class="member-right-explain mx-[25px] pb-[10px]" v-if="vipHomeItem">
          <div class=" text-[18px] font-[500] text-[#333] leading-[23px] text-left my-3">推荐使用会员福利特权</div>
          <div class="privilege bg-[#FFE6BF] relative p-[10px] px-2 rounded-[16px]">
            <div class="preferredTips text-[#666666] font-normal text-[12px]">
                尊享vip通道 优先审核
            </div>
            <div class="preferred h-[32px] w-[102px] text-center leading-[26px] absolute text-[12px] text-[#94500C] right-0 top-0 ">
                90%用户选择
            </div>
            <div class=" bg-white mt-[10px] relative pt-[21px] px-[15px] pb-[10px] rounded-[10px]">
                <div class="ai_icon w-[46px] h-[18px] absolute left-0 top-0 " >
                </div>
                <div class=" text-[12px]  text-[#333] leading-[17px] ml-[5px]">
                    新开通后付款 开通<span class="ai_text_yh text-[15px] text-[#CD761F] ml-[2px]">即享优惠</span>
                </div>
                <div class=" flex">
                  <div class=" flex items-center justify-around mr-[10px] mt-[4px]">
                    <img class="w-[18px] h-[18px]" src="@/assets/images/limitNew/member_icon3.png" alt=""/>
                    <span class="text-[12px] font-normal text-[#666666]">专享开卡礼</span>
                  </div>
                  <div class=" flex items-center justify-around mr-[10px] mt-[4px]">
                    <img class="w-[18px] h-[18px]" src="@/assets/images/limitNew/member_icon4.png" alt=""/>
                    <span class="text-[12px] font-normal text-[#666666]">分期购物</span>
                  </div>
                  <div class=" flex items-center justify-around mr-[10px] mt-[4px]">
                    <img class="w-[18px] h-[18px]" src="@/assets/images/limitNew/member_icon5.png" alt=""/>
                    <span class="text-[12px] font-normal text-[#666666]">会员尝鲜礼</span>
                  </div>
                </div>
            </div>

          </div>
          <div class=" bg-[#FFFAF4] py-[10px] px-[12px] pr-[26px]">
              <div class=" text-[14px] font-medium text-[#333333]"><span class="mr-[12px]">年卡会员</span> <span>¥{{ MEMBER_CARD_PRICE.YEAR_CARD }}*3期</span></div>
              <div class=" flex text-[11px] font-normal text-[#666666] leading-[14px] mt-[10px] flex-1 justify-between">
               <div>先享后付：专属额度通道，优先审核权益  <br />
                付款方式：分3期支付
               </div>
               <van-checkbox
              v-if="!hideBtn"
              v-model="checked"
              checked-color="#6E92FF"
               icon-size="15px"
               style="margin-top: -20px;"
            ></van-checkbox>
             </div>
         </div>
         <div class=" mt-[12px]">
          <div class=" font-medium text-[12px] text-[#333333] leading-[22px]">用户须知：</div>
          <div class=" font-normal text-[11px] text-[#999999] leading-[16px]">
            1.年卡是本台会员制商城会员制度,分别享有不同的商品折扣,优惠促销及生活权益，并有对应的超值会员礼品赠送，让您尊享会员服务。
            <br />
            2.会员服务一经开通不支持取消/退款。
            <br />
            3.平台有根据实际情况增加和优化权益种类，最终解释权归平台合作权益服务商所有。
          </div>
         </div>
       
          <div class="mt-[20px] mx-[15px] mb-[0px] flex items-center">
            <van-checkbox
              v-model="agreement"
              icon-size="15px"
              checked-color="#6E92FF"
            ></van-checkbox>
            <div class="text text-[12px] font-normal text-[#A8A8A8] leading-[17px] ml-[5px]">
              <span>我已阅读并同意</span>
              <span class="deepen text-[#6E92FF] inline-block" @click="onAgreement('MEMBER')"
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
              color="#2177f1"
              style="font-size: 15px;"
              :disabled="counter > 0"
              @click="btnClick"
              >我已同意并开通 {{ counter ? `（${counter}S）` : "" }}</van-button
            >
          </div>
          <div class="reject_activation" @click="show = false">
            暂不开通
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
      getMemberInfoFn()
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

  const getMemberInfoFn = async () => {
    getMemberInfo({
      custId: userStore.info ? userStore.info.id : null,
    }).then((res) => {
      const data = res.data;
      console.log(333);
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
  }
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
      localStorage.setItem('noReload', '/limit')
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
    
    .privilege{
      .preferred{
        background: url("@/assets/images/limitNew/member_icon1.png") no-repeat;
        background-size: 100% 100%;
      }
        .ai_icon{
          background: url("@/assets/images/limitNew/member_icon2.png") no-repeat;
          background-size: 100% 100%;
        }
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
    .reject_activation{
      font-family: PingFang SC, PingFang SC;
      font-weight: 400;
      font-size: 14px !important;
      color: #999999;
      line-height: 16px;
      text-align: center;
    }
  }
  
  </style>
  
  