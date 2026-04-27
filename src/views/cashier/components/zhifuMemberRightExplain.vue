<template>
  <van-popup v-model:show="show" closeable position="bottom" safe-area-inset-bottom round>
    <div class="member-right-explain  mx-[25px] pb-[10px]">
      <div class=" text-[18px] font-[500] text-[#333] leading-[23px] text-left my-3">推荐使用会员福利特权</div>
      <div class="privilege bg-[#FFE6BF] relative p-[10px] px-2 rounded-[16px]">
        <div class="preferredTips text-[#666666] font-normal text-[12px]">
          尊享vip通道 优先审核
        </div>
        <div
          class="preferred h-[32px] w-[102px] text-center leading-[26px] absolute text-[12px] text-[#94500C] right-0 top-0 ">
          90%用户选择
        </div>
        <div class=" bg-white mt-[10px] relative pt-[21px] px-[15px] pb-[10px] rounded-[10px]">
          <div class="ai_icon w-[46px] h-[18px] absolute left-0 top-0 ">
          </div>
          <div class=" text-[12px]  text-[#333] leading-[17px] ml-[5px]">
            新开通后付款 开通<span class="ai_text_yh text-[15px] text-[#CD761F] ml-[2px]">即享优惠</span>
          </div>
          <div class=" flex">
            <div class=" flex items-center justify-around mr-[10px] mt-[4px]">
              <img class="w-[18px] h-[18px]" src="@/assets/images/limitNew/member_icon3.png" alt="" />
              <span class="text-[12px] font-normal text-[#666666]">专享开卡礼</span>
            </div>
            <div class=" flex items-center justify-around mr-[10px] mt-[4px]">
              <img class="w-[18px] h-[18px]" src="@/assets/images/limitNew/member_icon5.png" alt="" />
              <span class="text-[12px] font-normal text-[#666666]">会员尝鲜礼</span>
            </div>
          </div>
        </div>

      </div>
      
      <template v-if="getAppVersion() === 'VERIFY'">
        <div class="checkWrap" v-for="(item, index) of CARD_TYPE_TEXTS">
          <div class="content">
            <div class="font-medium text-[12px] text-gray-800 leading-[22px]"><span class="mr-[10px]">{{
              currentCardInfo?.title || "" }}</span> <span>{{ currentCardInfo?.totalPrice || "" }}</span>
            </div>
            <div class="text-[#666666]"> 付款方式 ：一次性支付</div>
          </div>
          <van-checkbox v-if="!hideBtn" v-model="item.checked" checked-color="#333333"></van-checkbox>
        </div>
      </template>

      <div class=" mt-[12px]">
        <div class=" font-medium text-[12px] text-[#333333] leading-[22px] ">用户须知：</div>
        <div class=" font-normal text-[11px] text-[#999999] leading-[16px]">
          1.年卡是本台会员制商城会员制度,分别享有不同的商品折扣,优惠促销及生活权益，并有对应的超值会员礼品赠送，让您尊享会员服务。
          <br />
          2.会员服务一经开通不支持取消/退款。
          <br />
          3.平台有根据实际情况增加和优化权益种类，最终解释权归平台合作权益服务商所有。
        </div>
      </div>

      <agreement-popup ref="agreementPopupRef" :_key="agreementKey" />


      <div class="mt-[10px] mx-[5px] mb-[0px] flex items-center">
        <van-checkbox v-model="agreement" icon-size="15px" checked-color="#0090ff"></van-checkbox>
        <div class="text text-[12px] font-normal text-[#666666] leading-[17px] ml-[5px]">
          <span>我已阅读并同意</span>
          <span class="deepen text-[#0291ff] inline-block" @click="onAgreement('MEMBER')">《会员服务协议》</span>
        </div>
      </div>

      <div class=" mt-[10px] mx-[2px] mb-[6px]">
        <van-button v-if="!hideBtn" round block color="#0191FF" :disabled="counter > 0" @click="btnClick">我已同意并开通 {{
          counter ?
            `（${counter}S）` : "" }}</van-button>
      </div>
      <div class=" font-normal text-[14px] text-gray-400 leading-[16px] text-center mb-[20px]" @click="show = false">
        暂不开通
      </div>
    </div>
  </van-popup>
</template>

<script setup>
import { getAppVersion } from "@/utils/auth";
import agreementPopup from "@/components/agreementPopup/index.vue";
import { Toast } from "vant";
import { computed, onMounted, reactive } from "vue";
const { proxy } = getCurrentInstance();
const CARD_TYPE = proxy.$global.CARD_TYPE;
const MEMBER_CARD_PRICE = proxy.$global.MEMBER_CARD_PRICE;
const CARD_TYPE_TEXTS = reactive([
  {
    EXP_CARD: {
      title: "周卡会员",
      totalPrice: `¥${MEMBER_CARD_PRICE.EXP_CARD}`
    },
    QUARTER_CARD: {
      title: "季卡会员：",
      totalPrice: `¥${MEMBER_CARD_PRICE.QUARTER_CARD}`
    },
    YEAR_CARD: {
      title: "年卡会员：",
      totalPrice: `¥${MEMBER_CARD_PRICE.YEAR_CARD * 3}`,
    },
    checked: false,
    billFlag: "Y",
  },
]);

const counter = ref(0);

const { cb, cardType, hideBtn } = defineProps(["cb", "cardType", "hideBtn"]);
const show = ref(false);

const currentCardName = ref("");
const showFn = (cardName) => {
  currentCardName.value = cardName;
  show.value = true;
};

defineExpose({ show, showFn });

let timer;
watch(
  show,
  (newValue) => {
    if (newValue) {
      show.value = true;
      counter.value = 3;
      timer = setInterval(() => {
        counter.value--;
        if (counter.value <= 0) {
          agreement.value = true;
          if (
            (currentCardName.value == "年卡" || currentCardName.value == "季卡")
          ) {
            CARD_TYPE_TEXTS[0].checked = true;
          }
          clearInterval(timer);
          timer = null;
        }
      }, 1000);
    } else {
      // checked.value = false;
      agreement.value = false;
      CARD_TYPE_TEXTS.map((item) => (item.checked = false));
      counter.value = 0;
      clearInterval(timer);
      timer = null;
    }
  },
  { deep: true }
);

const agreement = ref(false);
const agreementPopupRef = ref(null);
const agreementKey = ref("");
const onAgreement = (keys) => {
  agreementKey.value = keys;
  agreementPopupRef.value.show = true;
};

const currentCardTypeKey = computed(() => {
  if (cardType === CARD_TYPE["年卡"]) return "YEAR_CARD";
  if (cardType === CARD_TYPE["季卡"]) return "QUARTER_CARD";
  return "EXP_CARD";
});

const currentCardInfo = computed(() => {
  return CARD_TYPE_TEXTS?.[0]?.[currentCardTypeKey.value] || CARD_TYPE_TEXTS?.[0]?.EXP_CARD;
});

const btnClick = () => {
  let checkeds = CARD_TYPE_TEXTS.filter((item) => item.checked);
  if (!agreement.value) {
    Toast("请先勾选同意权益内容");
    return;
  }
  if (checkeds.length === 0) {
    Toast("请先确认会员类型");
    return;
  }
  show.value = false;
  let billFlag = checkeds?.[0]?.billFlag;
  billFlag = "N";
  cb(billFlag);
};
</script>

<style lang="scss" scoped>
.member-right-explain {
  .privilege {
    .preferred {
      background: url("@/assets/images/limitNew/member_icon1.png") no-repeat;
      background-size: 100% 100%;
    }

    .ai_icon {
      background: url("@/assets/images/limitNew/member_icon2.png") no-repeat;
      background-size: 100% 100%;
    }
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
    margin: 13px 1px 0;
    font-size: 13px;
    color: #363636;
    align-items: center;
    padding: 10px 12px;
    background: #FFFAF4;
    border-radius: 12px 12px 12px 12px;

    >.content {
      flex: 1;
      margin-right: 5px;
    }
  }

  .tips {
    font-size: 14px;
    line-height: 18px;
    margin: 13px 25px 0;
  }
}
</style>
