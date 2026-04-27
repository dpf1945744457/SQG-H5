<template>
  <div class="withdrawal-page">
    <navigation-bar pageName="提现" :onLeftClickFn="onBackClick">
      <template #nav-right>
        <div class="nav-right" @click="withdrawalLog()">提现记录</div>
      </template>
    </navigation-bar>
    <div
      class="withdrawal-page-content"
      :class="{ 'iphonex-bottom': false }"
      v-if="wdamt && wdamt.length"
    >
      <div class="main-content">
        <div class="otayonii-num">
          {{ goldenInfo.avaliableGoldBean }}
        </div>
        <div class="otayonii-amount">
          （约{{ goldenInfo.avaliableGoldBean }}元）
        </div>
      </div>
      <div class="withdrawal-amount">
        <div class="title">选择提现金额</div>
        <div class="list">
          <div
            :class="`list-item ${index === curTab ? 'active' : ''}`"
            v-for="(item, index) in wdamt"
            :key="index"
            @click="onChange(index)"
          >
            <div class="amount">{{ item.code }}<span>元</span></div>
            <!-- <div class="times" v-if="item.number">剩余{{ item.number }}次</div> -->
          </div>
        </div>
        <div class="account-amount">
          <div class="amount-input">
            <span>￥</span>
            <div class="choose-amount">{{ wdamt[curTab].code }}</div>
          </div>
          <div class="tips">实际到账：{{ wdamt[curTab].code }}元</div>
        </div>
      </div>
      <div class="withdrawal-bank">
        <div class="title">提现到我的账户</div>
        <bank-list
          v-model="bankCode"
          :bank-list="bankList"
          :channel-id="channelId"
        />
      </div>
      <div :class="`agreement-wrapper ${isIphoneX ? '' : ''}`">
        <div class="agreement-btn" @click="handleApply">申请提现</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import BankList from "../components/BankList.vue";
import { Toast } from "vant";
import {
  GET_GOLDEN_BEAN_LIST,
  SUBMIT_GOLDEN_WITHDRWWAL,
  GET_GOLDEN_BEAN_INFO,
} from "@/api/my.js";
import { bankCardList } from "@/api/bankcard";
const isIphoneX = window.isIphoneX;
const router = useRouter();
const store = useStore();
const otayonii = ref(0);
const curTab = ref(0);
const wdamt = ref([]);

// 用户金豆信息
const goldenInfo = ref({});

// 渠道id
const channelId = ref("C000");

// 银行列表
const bankList = ref([]);

// 当前选中的银行卡
const bankCode = ref(0);

const onBackClick = () => {
  router.go(-1);
};
// const data = reactive({
//   integralData: {},
// });
//const { integralData } = toRefs(data);
const onWithdrawal = () => {
  router.push("/my/otayonii/withdrawal");
};
const onChange = (index) => {
  curTab.value = index;
};

// 查看提现记录
const withdrawalLog = () => {
  router.push("/my/otayonii/records?type=2");
};

// 获取金豆充值项
const getConfig = () => {
  let params = {};
  GET_GOLDEN_BEAN_LIST(params).then((res) => {
    if (res.rspCode == "0000") {
      wdamt.value = res.data || [];
    }
  });
};

// 获取我的金豆信息
const getInfo = () => {
  GET_GOLDEN_BEAN_INFO().then((res) => {
    goldenInfo.value = res.data || {};
  });
};

// 申请提现
const handleApply = () => {
  //Toast('系统升级中，暂未开放')
  let params = {};
  if (!bankCode.value) {
    Toast("请选择提现银行卡");
    return false;
  }
  params.id = bankCode.value;
  params.amount = wdamt.value[curTab.value].code;
  SUBMIT_GOLDEN_WITHDRWWAL(params).then((res) => {
    if (res.rspCode == "0000") {
      router.push("/my/otayonii/result");
    }
  });
};

// 获取银行卡列表
const getBank = () => {
  let params = {};
  params.pageNum = 1;
  params.pageSize = 100;
  params.channelId = channelId.value;
  params.bankCardType = "ALL";
  // 获取银行卡
  bankCardList(params).then((res) => {
    let _list = res.data || [];
    bankList.value = _list;
  });
};

onMounted(() => {
  getInfo();
  getConfig();
  getBank();
});
</script>

<style lang="scss" scoped>
.withdrawal-page {
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  position: absolute;
  :deep(.nav-bar .center .page-title) {
    color: #ffffff;
  }
  .nav-bar {
    background: #447def !important;
    border-bottom: none;
    color: #ffffff;
  }
  &-content {
    flex-grow: 1;
    overflow: hidden;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    margin-top: -1px;
    .main-content {
      background: #447def;
      padding: 0 24px;
      .otayonii-num {
        font-size: 32px;
        font-weight: bold;
        color: #ffffff;
        line-height: 45px;
        text-align: center;
        margin-top: 27px;
      }
      .otayonii-amount {
        font-size: 16px;
        color: #ffffff;
        line-height: 22px;
        text-align: center;
        margin-bottom: 36px;
      }
    }
    .withdrawal-bank {
      padding-top: 10px;
      background: #ffffff;
      margin-top: 10px;
      .title {
        padding: 0 16px;
        font-size: 16px;
        font-weight: bold;
        color: #222222;
        line-height: 22px;
      }
    }
    .withdrawal-amount {
      padding-top: 4px;
      background: #ffffff;
      margin-top: 10px;
      .title {
        padding: 16px;
        font-size: 16px;
        font-weight: bold;
        color: #222222;
        line-height: 22px;
      }
      .list {
        padding: 0 16px;
        display: flex;
        justify-content: space-between;
        flex-flow: wrap;
        &-item {
          width: 106px;
          height: 66px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          background: url("@/assets/images/my/withdraw-amt-inactive.png")
            no-repeat;
          background-size: 100% 100%;
          margin-bottom: 10px;
          .amount {
            font-size: 20px;
            font-weight: 500;
            color: #222222;
            line-height: 28px;
            span {
              font-size: 15px;
            }
          }
          .times {
            font-size: 13px;
            font-weight: 400;
            color: #666666;
            line-height: 18px;
            margin-top: 2px;
          }
        }
        &-item.active {
          position: relative;
          overflow: hidden;
          background: url("@/assets/images/my/withdraw-amt-active.png")
            no-repeat;
          background-size: 100% 100%;
          .amount,
          .times {
            color: #447def;
          }
        }
      }
      .account-amount {
        padding: 0 16px;
        .amount-input {
          display: flex;
          align-items: flex-end;
          border-bottom: 1px solid #ededed;
          padding: 10px 0;
          span {
            font-size: 22px;
            font-weight: 500;
            color: #222222;
            padding-bottom: 2px;
          }
          .choose-amount {
            font-size: 30px;
            font-weight: 500;
            color: #222222;
          }
        }
        .tips {
          margin-top: 5px;
          margin-bottom: 13px;
          font-size: 12px;
          transform: scale(0.9);
          transform-origin: left top;
          font-weight: 400;
          color: #222222;
        }
      }
    }
  }
}
.nav-right {
  font-size: 14px;
  font-weight: 500;
  position: absolute;
  width: 120px;
  left: -30px;
}
.agreement-wrapper {
  position: fixed;
  bottom: 0;
  left: 0;
  width: calc(100% - 30px);
  padding: 15px;
  .agreement-btn {
    height: 44px;
    background: #FF772B;
    border-radius: 22px;
    line-height: 44px;
    text-align: center;
    font-size: 16px;
    font-weight: 500;
    color: #ffffff;
  }
}
.agreement-wrapper.iphonex {
  padding-bottom: 44px;
}
</style>