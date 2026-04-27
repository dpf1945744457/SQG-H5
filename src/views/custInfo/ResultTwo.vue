<template>
  <div class="info-result-page">
    <navigation-bar
      class="top_nav"
      :onLeftClickFn="onBackClick"
      :isLine="false"></navigation-bar>
    <div
      class="info-result-page-context"
      id="show_words"
      :class="{ 'iphonex-bottom': false }">
      <div class="title" v-if="showQuotaTitle">待获取借款额度</div>
      <div class="title-decs" v-if="showQuotaTitle">资料补充完成即可提交授信</div>
      <!-- <div class="tips">
        <div class="save">
          <img src="@/assets/images/id_card/save.png" />
        </div>
        <div class="text">智能匹配额度方案,请真实填写信息</div>
      </div> -->
      <div class="relative mt-47">
        <div class="money-image">
          <img src="@/assets/icons/Group-money@2x.png" /> 
        </div>
        <div class="content">
          <div class="item">
            <div class="item-left">
              <div class="img">
                <img src="@/assets/icons/cust-info-real-name.png" />
              </div>
              <div class="text">
                <div class="p1">身份证认证</div>
                <div class="p2">保证您的账号安全</div>
              </div>
            </div>
            <div class="item-right" :class="hasIdCard ?  '':'theme-color'"  @click="hasIdCard?'':supplement(1)">
              {{ hasIdCard ? "已完成" : "去补充" }}
            </div>
          </div>
          <div class="item">
            <div class="item-left">
              <div class="img">
                <img src="@/assets/icons/cust-id-card.png" />
              </div>
              <div class="text">
                <div class="p1">绑定银行卡</div>
                <div class="p2">完善绑卡信息</div>
              </div>
            </div>
            <div class="item-right" :class="hasBindBankCard ?  '':'theme-color'" @click="hasBindBankCard?'':supplement(2)">
              {{ hasBindBankCard ? "已完成" : "去补充" }}
            </div>
          </div>
          <div class="item">
            <div class="item-left">
              <div class="img">
                <img src="@/assets/icons/cust-info.png" />
              </div>
              <div class="text">
                <div class="p1">基本信息</div>
                <div class="p2">完善资料 提高信誉</div>
              </div>
            </div>
            <div class="item-right" :class="hasInfo ?  '':'theme-color'"  @click="hasInfo?'':supplement(3)">
              {{ hasInfo ? "已完成" : "去补充" }}
            </div>
          </div>
          <div class="mt-20 font-size-12 text-center color-1">智能匹配方案，请真实填写信息！</div>
        </div>
      </div>
      
      <div class="fixed-bottom">
        <!-- <div class="agreement">
          <van-checkbox
            v-model="agreement"
            icon-size="17px"
            checked-color="#6E92FF"
          ></van-checkbox>
          <div class="text">
            <span>我已阅读并同意</span>
            <span
              class="deepen"
              @click="onAgreement('《征信授权书》', '/product-service.htm')"
              >《征信授权书》</span
            >及
            <span
              class="deepen"
              @click="
                onAgreement(
                  '《电子签章授权书》',
                  '/rlsb-signature-authorization.htm'
                )
              "
              >《电子签章授权书》</span
            >
          </div>
        </div> -->
        <!-- :class="agreement&&  hasInfo && hasBindBankCard && hasIdCard ? 'theme-color':'' " -->
        <div
          @click="action"
          class="btn theme-color"
          >
          去补充
        </div>
      </div>
    </div>
    <agreement-popup
      ref="agreementPopupRef"
      :url="agreementUrl"
      :title="agreementTitle" />
  </div>
</template>

<script setup>
import NavigationBar from "@/components/NavigationBar";
import { useUserStore } from "@/stores";
import agreementPopup from "@/components/agreementPopup";
import { onMounted } from "vue";

const userStore = useUserStore();
const { proxy } = getCurrentInstance();
const router = useRouter();
const isIphoneX = window.isIphoneX;
const onBackClick = () => {
  router.go(-1);
};
const store = useStore();
// store.dispatch("GetInfo");


const hasIdCard = ref(userStore.info.flow !== proxy.$global.USER_FLOW_IDCARD);
const hasBindBankCard = ref(userStore.info.bindCardFlag);
const hasInfo = ref(userStore.info.flow === proxy.$global.USER_FLOW_FINISH);
// 控制是否显示标题和描述
const showQuotaTitle = ref(true);
onMounted(()=>{
  userStore.GetInfo().then(res=>{
    if(userStore.info.isShowQuota === false){
      showQuotaTitle.value = false;
    } else {
      showQuotaTitle.value = true;
    }
    hasIdCard.value = userStore.info.flow !== proxy.$global.USER_FLOW_IDCARD;
    hasBindBankCard.value = userStore.info.bindCardFlag;
    hasInfo.value = userStore.info.flow === proxy.$global.USER_FLOW_FINISH;
  })

})

if (hasInfo.value) {
  // proxy.appTabBarController("/limit");
  router.replace("/limit/detail");
}

const supplement = (type) => {
  switch (type) {
    case 1:
      router.replace("/credit-facilities");
      break;
    case 2:
      router.push({
        path: "/my/bankcard/addTwo",
        query: {
          /* channelId: userStore.info.bankChannelId,
          type: userStore.info.cardBindType, */
          type:'QUICKPAY',
          skipFlag:true
        },
      });
      break;
    case 3:
      router.replace("/cust-info");
      break;
  }
}


const action = () => {
  if (!hasIdCard.value) {
    router.replace("/credit-facilities");
  } else if (!hasBindBankCard.value) {
    router.push({
      path: "/my/bankcard/addTwo",
      query: {
        /* channelId: userStore.info.bankChannelId, */
        type: userStore.info.cardBindType,
      },
    });
  } else if (!hasInfo.value) {
    router.replace("/cust-info");
  }
};

const agreement = ref(false);
const agreementPopupRef = ref(null);
const agreementTitle = ref("");
const agreementUrl = ref("");
const onAgreement = (_agreementTitle, _agreementUrl) => {
  agreementPopupRef.value.show = true;
  agreementTitle.value = _agreementTitle;
  agreementUrl.value = _agreementUrl;
};
</script>

<style lang="scss" scoped>
.top_nav {
  width: fit-content;
  width: 0;
  height: 0;
  position: fixed;
  z-index: 1;
  background: transparent !important;
}

.info-result-page {
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  position: absolute;
  background: linear-gradient(
    95deg,
    #b3cbfe 24%,
    #def0f5 47%,
    #def0f5 60%,
    #e8f5ff 78%,
    #d3ecfd 98%
  );
  box-shadow: inset 0px -38px 65px 0px #EDEDED;
  &-context {
    // flex-grow: 1;
    flex: 1;
    overflow: hidden;
    margin-top: 88px;
    position: relative;
    padding-left: 25px;
    .title {
      font-size: 18px;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: 400;
      color: #363636;
      line-height: 21px;
      margin-top: 13px;
    }
    .title-decs {
      font-size: 13px;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      color: rgba(102, 102, 102, 0.7);
      line-height: 15px;
      margin-top: 8px;
    }
    .tips {
      display: inline-flex;
      align-items: center;
      margin-top: 10px;
      margin-bottom: 24px;
      height: 20px;
      border-radius: 10px;
      background-color: #f9e6ca;
      color: #cba673;
      .save {
        width: 20px;
        height: 20px;
        background-color: #cba673;
        border-radius: 50%;
        position: relative;
        > img {
          position: absolute;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
          width: 10.11px;
        }
      }
      .text {
        border-radius: 0px 10px 10px 0px;
        margin-left: -10px;
        padding-left: 15px;
        padding-right: 9px;
        font-size: 12px;
        font-family: PingFangSC-Regular, PingFang SC;
        font-weight: 400;
        line-height: 17px;
        z-index: 9;
      }
    }
    .relative {
      position: relative;

      .money-image {
        position: absolute;
        right: 0;
        top: -79px;
        right: 21px;
        z-index: 1;
        img {
          width: 102px;
          height: 102px;
        }
      }
      .content {
        position: absolute;
        z-index: 2;
        width: 100%;
      }

      .item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        box-shadow: 0px 0px 8px 0px rgba(0, 0, 0, 0.12);
        background-color: #fff;
        border-radius: 8px;
        padding: 0 18px;
        margin-right: 25px;
        height: 81px;

        .item-left {
          display: flex;
          align-items: center;
          .img {
            img {
              width: 24px;
              height: 24px;
              margin-right: 13px;
            }
          }
          .p1 {
            font-size: 16px;
            font-family: PingFangSC-Medium, PingFang SC;
            font-weight: 500;
            color: #363636;
            line-height: 22px;
          }
          .p2 {
            font-size: 12px;
            font-family: PingFang-SC-Medium, PingFang-SC;
            font-weight: 500;
            color: #909090;
            line-height: 17px;
            margin-top: 1px;
          }
        }
        .item-right {
          width: 59px;
          height: 27px;
          background: #dddddd;
          border-radius: 18px;
          line-height: 27px;
          font-size: 13px;
          font-family: PingFang-SC-Medium, PingFang-SC;
          font-weight: 500;
          color: #ffffff;
          text-align: center;
          &.disabled {
            background: #dddddd !important;
          }
        }
      }
      .item + .item {
        margin-top: 14px;
      }
      .color-1{
        color:#666;
      }
    }
    .fixed-bottom {
      position: fixed;
      bottom: 23px;
      left: 0;
      width: 100%;
      .btn {
        width: calc(100% - 60px);
        margin: 0 auto;
        height: 49px;
        border-radius: 25px;
        line-height: 49px;
        color: #ffffff;
        font-size: 16px;
        font-family: PingFangSC-Medium, PingFang SC;
        font-weight: 500;
        text-align: center;
        background-color: #ddd;
      }
    }
  }
}

.theme-color{
  background-color: #6E92FF !important;
}
.agreement {
  display: flex;
  margin: 10px 0 10px 36px;
  align-items: center;
  .text {
    margin-left: 3px;
    font-size: 12px;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    color: #333;
    line-height: 17px;
    .deepen {
      color: #333;
      display: inline-block;
    }
  }
}
</style>
