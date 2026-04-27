<template>
  <van-popup
    v-model:show="show"
    closeable
    position="bottom"
    safe-area-inset-bottom
    round
  >
    <div class="member-right-explain">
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
      <template v-if="getAppVersion() === 'VERIFY'">
        <div class="checkWrap" v-for="(item, index) of CARD_TYPE_TEXTS">
          <div class="content">
            {{ item?.EXP_CARD?.content || "" }}
          </div>
          <!-- <van-checkbox
            v-if="!hideBtn"
            v-model="checked"
            checked-color="#FF772B"
          ></van-checkbox> -->
          <van-checkbox
            v-if="!hideBtn"
            v-model="item.checked"
            checked-color="#FF772B"
          ></van-checkbox>
        </div>
      </template>

      <div v-else>
        <!-- <div class="checkWrap" v-for="(item,index) of CARD_TYPE_TEXTS" :key="index">
          <div class="content" v-if="cardType == CARD_TYPE['体验卡']">
            已阅读并确认无异议
          </div>
          <div class="content" v-if="cardType == CARD_TYPE['季卡']">
            季卡会员：
            <br />
            支付方式：分期支付(可享免息分期)
            <br />
            分期期数：1期
            <br />
            额度费用：以分期账单生效为准
            <br />
            *购买成功后，分期订单可通过账单查询详情（会员开通一个月内无需付费）
          </div>
          <div class="content" v-if="cardType == CARD_TYPE['年卡']">
            年卡会员：
            <br />
            支付方式：分期支付(先享后付免息)
            <br />
            分期期数：3期
            <br />
            还款时期：以分期账单生效为准
            <br />
            *购买成功后，分期订单可通过账单查询详情 (会员开通一个月内无需付费)
          </div>
          <van-checkbox
            v-if="!hideBtn"
            v-model="checked"
            checked-color="#FF772B"></van-checkbox>
        </div> -->
        <div
          class="checkWrap"
          style="margin-bottom: 20px"
          v-for="(item, index) of CARD_TYPE_TEXTS"
          :key="index"
        >
          <div class="content" v-if="cardType == CARD_TYPE['体验卡']">
            {{ item?.EXP_CARD?.content || "" }}
          </div>
          <div class="content" v-if="cardType == CARD_TYPE['季卡']">
            <!-- {{ item.QUARTER_CARD.content }}￥{{ formatMoney(399) }}
            <br /> -->
            {{ item.QUARTER_CARD.content2 }}
            <br />
            {{ item.QUARTER_CARD.content3 }}
            <br />
            {{ item.QUARTER_CARD.content4 }}
            <br />
            {{ item.QUARTER_CARD.content5 }}
          </div>
          <div class="content" v-if="cardType == CARD_TYPE['年卡']">
            <!-- {{ item.YEAR_CARD.content }}￥{{ formatMoney(1197) }}
            <br /> -->
            {{ item.YEAR_CARD.content2 }}
            <br />
            {{ item.YEAR_CARD.content3 }}
            <br />
            {{ item.YEAR_CARD.content4 }}
            <br />
            {{ item.YEAR_CARD.content5 }}
          </div>
          <template v-if="cardType == CARD_TYPE['体验卡']">
            <van-checkbox
              v-if="!hideBtn && item?.EXP_CARD?.content"
              v-model="item.checked"
              checked-color="#FF772B"
              @change="checkBoxChange($event, index)"
            ></van-checkbox>
          </template>
          <template v-else>
            <van-checkbox
              v-if="!hideBtn"
              v-model="item.checked"
              checked-color="#FF772B"
              @change="checkBoxChange($event, index)"
            ></van-checkbox>
          </template>
        </div>
      </div>
      <!-- <div class="my theme-text">
        <van-icon size="16" name="warning-o" /> *会员服务一经开通不支持取消/退款
        <br />
      </div> -->
      <div v-if="!hideBtn" class="tips theme-text">
        点击按钮即表示知晓并同意上述说明的全部内容，自愿加入商城会员
      </div>
      <div class="btnWrap">
        <van-button
          v-if="!hideBtn"
          round
          block
          color="#FF772B"
          :disabled="counter > 0"
          @click="btnClick"
          >我已同意并开通 {{ counter ? `（${counter}S）` : "" }}</van-button
        >
      </div>
    </div>
  </van-popup>
</template>

<script setup>
import { getAppVersion } from "@/utils/auth";
import { Toast } from "vant";
import { onMounted, reactive } from "vue";
const { proxy } = getCurrentInstance();
const CARD_TYPE = proxy.$global.CARD_TYPE;
const MEMBER_CARD_PRICE = proxy.$global.MEMBER_CARD_PRICE;
const CARD_TYPE_TEXTS = reactive([
  {
    EXP_CARD: {
      content: "已阅读并确认无异议",
    },
    QUARTER_CARD: {
      content: "季卡会员：",
      content2: "支付方式：分期支付(可享免息分期)",
      content3: "分期期数：1期",
      content4: "额度费用：以分期账单生效为准",
      content5:
        "*购买成功后，分期订单可通过账单查询详情（会员开通28天内无需付费）",
    },
    YEAR_CARD: {
      content: "年卡会员：",
      content2: "支付方式：分期支付(先享后付免息)",
      content3: `分期期数：3期（3期 x ${MEMBER_CARD_PRICE.YEAR_CARD}元）`,
      content4: "还款时期：以分期账单生效为准",
      content5:
        "*购买成功后，分期订单可通过账单查询详情 (会员开通2天内无需付费)",
    },
    checked: false,
    billFlag: "Y",
  },
  // {
  //   EXP_CARD:{
  //     content:'',
  //   },
  //   QUARTER_CARD:{
  //     content:'季卡会员：',
  //     content2:'支付方式：现金支付',
  //   },
  //   YEAR_CARD:{
  //     content:'年卡会员：',
  //     content2:'支付方式：现金支付',
  //   },
  //   checked:false,
  //   billFlag:'N',
  // }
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
          if (
            getAppVersion() === "OFFICIAL" &&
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
      CARD_TYPE_TEXTS.map((item) => (item.checked = false));
      counter.value = 0;
      clearInterval(timer);
      timer = null;
    }
  },
  { deep: true }
);
// const checked = ref(false);
const checkBoxChange = (e, index) => {
  if (e) {
    CARD_TYPE_TEXTS.map((item, value) => {
      if (value != index) item.checked = false;
    });
  }
};

const btnClick = () => {
  let checkeds = CARD_TYPE_TEXTS.filter((item) => item.checked);
  // if (!checked.value) {
  //   Toast("请先勾选同意权益内容");
  //   return;
  // }
  if (checkeds.length === 0) {
    Toast("请先勾选同意权益内容");
    return;
  }
  show.value = false;
  // checked.value = false;
  let billFlag = checkeds?.[0]?.billFlag;
  // 审核版改为N  表示不使用分期服务
  if (getAppVersion() === "VERIFY") billFlag = "N";
  cb(billFlag);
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
    margin: 50px 15px 10px;
  }
}
</style>
