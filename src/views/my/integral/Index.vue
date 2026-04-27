<template>
  <div class="integral-page">
    <navigation-bar pageName="我的积分" is-back>
      <template #nav-right>
        <div class="nav-right" @click="goExchange">兑金豆</div>
      </template>
    </navigation-bar>
    <div class="main-content">
      <div class="label">
        <img src="@/assets/icons/my/integral-icon.png" /><span>当前积分</span>
      </div>
      <div class="integral-num">
        {{
          integralData.avaliableIntegral ? integralData.avaliableIntegral : 0
        }}
      </div>
      <div class="detail-btn" @click="handleDetail">积分收支明细</div>
    </div>
    <div class="body-content">
      <div class="func-group">
        <div class="group-item">
          <div class="info">
            <div class="info-title">赚积分</div>
            <div class="info-decs">积分任务天天领</div>
          </div>
          <img src="@/assets/images/my/earn-integral.png" />
        </div>
        <div class="line"></div>
        <div class="group-item">
          <div class="info">
            <div class="info-title">花积分</div>
            <div class="info-decs">积分兑换资格权益</div>
          </div>
          <img src="@/assets/images/my/use-integral.png" />
        </div>
      </div>
      <member-wrapper />
      <sign-in-wrapper @updateIntegral="integralGet" />
    </div>
  </div>
</template>

<script setup>
import NavigationBar from "@/components/NavigationBar";
import { getIntegral } from "@/api/customer";
import MemberWrapper from "./components/MemberWrapper";
import SignInWrapper from "./components/SignInWrapper";
const { proxy } = getCurrentInstance();
const isIphoneX = window.isIphoneX;
const router = useRouter();
const store = useStore();
const onBackClick = () => {
  router.go(-1);
};
const data = reactive({
  integralData: {},
});
const { integralData } = toRefs(data);
onMounted(() => {
  integralGet();
});
const integralGet = () => {
  // 个人积分
  getIntegral().then((res) => {
    integralData.value = res.data;
  });
};
// 明细
const handleDetail = () => {
  router.push("/my/integral/detail");
};

// 兑换金豆
const goExchange = () => {
  router.push("/my/integral/exchange");
};
</script>

<style lang="scss" scoped>
.integral-page {
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  position: absolute;
  background: url("@/assets/images/my/integral-bg.png") no-repeat;
  background-size: 100%;
}
.nav-bar {
  background: transparent !important;
  border-bottom: none;
}
.main-content {
  padding: 12px 22px 0 22px;
  position: relative;
  .label {
    display: flex;
    align-items: center;
    img {
      width: 16px;
      height: 17px;
      margin-right: 3px;
    }
    span {
      font-size: 13px;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      color: #a8a8a8;
    }
  }
  .integral-num {
    font-size: 30px;
    font-weight: bold;
    color: #222222;
    margin-top: 10px;
  }
  .detail-btn {
    position: absolute;
    right: 18px;
    bottom: 0;
    width: 102px;
    height: 31px;
    line-height: 31px;
    text-align: center;
    background: #fbfdff;
    border-radius: 16px;
    font-size: 12px;
    font-weight: 400;
    color: #222222;
  }
}
.body-content {
  flex: 1;
  background: #f4f4f4;
  border-radius: 12px 12px 0px 0px;
  margin-top: 15px;
  box-sizing: border-box;
  .func-group {
    height: 77px;
    background: #ffffff;
    border-radius: 8px;
    margin: 10px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    .group-item {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin: 0 12px;
      .info {
        &-title {
          font-size: 15px;
          font-family: PingFang-SC-Bold, PingFang-SC;
          font-weight: bold;
          color: #363636;
          line-height: 21px;
        }
        &-decs {
          font-size: 12px;
          font-family: PingFangSC-Regular, PingFang SC;
          font-weight: 400;
          color: #a8a8a8;
          line-height: 17px;
          margin-top: 2px;
        }
      }
      img {
        width: 44px;
        height: 44px;
      }
    }
    .line {
      width: 1px;
      height: 59px;
      background: #f0f1f2;
    }
  }
}
.nav-right {
  font-size: 14px;
  font-weight: 400;
  color: #626262;
}
</style>