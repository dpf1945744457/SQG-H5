<template> 
  <div class="non-credit-wrapper">
    <div class="title">您的生活助力金</div>
    <div class="desc">审批快 额度高 合规放心</div>
    <div class="content">
      <div class="title">
        <div class="left">悦享付</div>
        <div class="right">最高可借额度</div>
      </div>
      <div class="card">
        <div class="value">{{ formatMoney(5000, 0) }}</div>
        <div class="desc">最终以资方额度为准</div>
      </div>
      <div class="list">
        <div class="item">
          <img src="@/assets/images/cash-loan2/蒙版组1385@2x.png" alt="" />
          <div class="desc">智能推荐</div>
        </div>
        <div class="item">
          <img src="@/assets/images/cash-loan2/蒙版组1386@2x.png" alt="" />
          <div class="desc">循环使用</div>
        </div>
        <div class="item">
          <img src="@/assets/images/cash-loan2/蒙版组1387@2x.png" alt="" />
          <div class="desc">最快30s</div>
        </div>
      </div>
      <div class="btn">
        <van-button
          block
          round
          color="linear-gradient( 180deg, #FFEDD9 0%, #FEAE6C 100%)"
          @click="onCashLoan"
          >{{
            modelValue.creditStatus === 'APPLY' || modelValue.creditStatus === 'VERIFY'
              ? '审核中'
              : '立即申请领用'
          }}</van-button
        >
      </div>
      <!-- <div class="quota">{{ formatMoney(5000,0) }}</div>
      <div class="tips">
        <span v-if="modelValue.creditStatus === 'APPLY' || modelValue.creditStatus === 'VERIFY'" class="verify">审核结果将在24小时内确认,请耐心等待</span>
        <span v-else>最终以资方额度为准</span>
      </div>
      <div class="apply-btn" @click="onCashLoan">
        {{ (modelValue.creditStatus === 'APPLY' || modelValue.creditStatus === 'VERIFY') ? '审核中' : '立即申请领用' }}
      </div> -->
    </div>
    <div class="borrow-btn">
      <!-- <div class="borrow-quota" @click="toQuotaRouter">
        <div class="p1">额度管理</div>
        <div class="p2">总额度{{ formatMoney(200000, 0) }}</div>
      </div> -->
      <div class="borrow-btn-divider"></div>
      <div class="borrow-quota">
        <div class="p1" @click="toRepayment">查账还款</div>
        <div class="p2">保持良好信用</div>
      </div>
    </div>
    <div class="step">
      <div class="title">2步完成申请</div>
      <div class="list">
        <div class="item">
          <div class="step">01</div>
          <div class="desc">授权信息查询</div>
        </div>
        <div class="item">
          <div class="step">02</div>
          <div class="desc">提交额度申请</div>
        </div>
      </div>
    </div>
    <div class="icons">
      <div class="list">
        <div class="item">
          <img src="@/assets/images/cash-loan2/组1406@2x.png" alt="" />
          <div class="desc">会员福利</div>
        </div>
        <div class="item">
          <img src="@/assets/images/cash-loan2/组1408@2x.png" alt="" />
          <div class="desc">安心应急</div>
        </div>
        <div class="item">
          <img src="@/assets/images/cash-loan2/组1404@2x.png" alt="" />
          <div class="desc">灵活周转</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  modelValue: {
    type: Object,
    default: () => {}
  }
})
const { proxy } = getCurrentInstance()
const router = useRouter()
const emit = defineEmits(['onCashLoan'])
const toQuotaRouter = () => {
  // router.push('/my/quota')
  router.push('/cust-info-result')
}
const toRepayment = () => {
  router.push('/my/bill')
}
const onCashLoan = () => {
  emit('onCashLoan')
}
</script>

<style lang="scss" scoped>
.non-credit-wrapper {
  position: relative;
  overflow: hidden;
  // .shzl-img{
  //   display: block;
  //   margin: 0 auto;
  //   margin-top: 38px;
  //   width: 240px;
  //   height: 32px;
  // }
  > .title {
    margin-top: 25px;
    margin-left: 20px;
    height: 31px;
    font-family: SimHei, SimHei;
    font-weight: 400;
    font-size: 31px;
    color: #4f1a0d;
    line-height: 31px;
    text-align: left;
    font-style: normal;
    text-transform: none;
  }
  > .desc {
    margin-top: 10px;
    margin-left: 20px;
    height: 13px;
    font-family: SimHei, SimHei;
    font-weight: 400;
    font-size: 13px;
    color: #5c240f;
    line-height: 13px;
    text-align: left;
    font-style: normal;
    text-transform: none;
  }
  > .content {
    margin: 20px 10px 0;
    position: relative;
    background: #ffffff;
    border-radius: 10px 10px 10px 10px;
    z-index: 1;
    overflow: hidden;
    box-sizing: border-box;
    padding: 0 15px 10px;
    &::before {
      width: calc(100% - 4px);
      height: calc(100% - 4px);
      content: '';
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: linear-gradient(180deg, rgba(249, 234, 220, 1) 0%, rgba(249, 234, 220, 0) 100%);
      z-index: -1;
      border-radius: 10px 10px 10px 10px;
    }

    > .title {
      display: flex;
      margin-top: 22px;
      align-items: center;
      .left {
        width: 43px;
        height: 18px;
        background: #e14540;
        border-radius: 3px 3px 3px 3px;

        font-family: SimHei, SimHei;
        font-weight: 400;
        font-size: 12px;
        color: #ffffff;
        line-height: 18px;
        text-align: center;
        font-style: normal;
        text-transform: none;
      }
      .right {
        height: 20px;
        font-family: Microsoft YaHei, Microsoft YaHei;
        font-weight: bold;
        font-size: 15px;
        color: #303231;
        line-height: 20px;
        text-align: left;
        font-style: normal;
        text-transform: none;
        margin-left: 10px;
      }
    }
    > .card {
      width: 325px;
      height: 85px;
      margin: 15px auto 0px;
      background: url('@/assets/images/cash-loan2/蒙版组1384@2x.png');
      background-size: 100% 100%;
      overflow: hidden;
      box-sizing: border-box;
      padding-left: 18px;
      > .value {
        height: 51px;
        font-family: Segoe UI, Segoe UI;
        font-weight: 600;
        font-size: 38px;
        color: #4e0905;
        line-height: 51px;
        text-align: left;
        font-style: normal;
        text-transform: none;
        margin-top: 7px;
      }
      .desc {
        height: 14px;
        font-family: SimHei, SimHei;
        font-weight: 400;
        font-size: 14px;
        color: #95664a;
        line-height: 14px;
        text-align: left;
        font-style: normal;
        text-transform: none;
      }
    }
    > .list {
      display: flex;
      justify-content: space-around;
      align-items: center;
      margin-top: 12px;
      > .item {
        display: flex;
        flex-direction: column;
        align-items: center;
        > img {
          width: 22px;
          height: 22px;
          display: block;
        }
        > .desc {
          height: 16px;
          font-family: Microsoft YaHei, Microsoft YaHei;
          font-weight: 300;
          font-size: 13px;
          color: #b18f6c;
          line-height: 16px;
          text-align: center;
          font-style: normal;
          text-transform: none;
          margin-top: 1px;
        }
      }
    }
    > .btn {
      margin: 10px 80px 0px;
      :deep(.van-button__text) {
        color: #95664a !important;
      }
    }
  }
  .borrow-btn {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 12px;
    background: #ffffff;
    border-radius: 8px;
    &-divider {
      width: 1px;
      height: 38px;
      background: #f4f4f4;
      border-radius: 4px;
      margin: 13px 0;
    }
    .borrow-quota {
      text-align: center;
      flex: 1;
      .p1 {
        font-size: 15px;
        font-family: PingFangSC-Medium, PingFang SC;
        font-weight: 500;
        color: #363636;
        line-height: 21px;
      }
      .p2 {
        margin-top: 3px;
        font-size: 12px;
        font-family: PingFang-SC-Medium, PingFang-SC;
        font-weight: 500;
        color: #a8a8a8;
        line-height: 17px;
      }
    }
  }
  > .step {
    margin: 10px;
    width: 350px;
    height: 96px;
    background: #ffffff;
    border-radius: 8px 8px 8px 8px;
    overflow: hidden;
    > .title {
      height: 19px;
      font-family: Microsoft YaHei, Microsoft YaHei;
      font-weight: 400;
      font-size: 14px;
      color: #363636;
      line-height: 19px;
      text-align: center;
      font-style: normal;
      text-transform: none;
      margin-top: 20px;
    }
    > .list {
      display: flex;
      justify-content: center;
      align-items: center;
      position: relative;
      &::before {
        content: '';
        background: url('@/assets/images/cash-loan2/组1400@2x.png');
        background-size: 100% 100%;
        width: 66px;
        height: 6px;
        position: absolute;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
      }
      > .item {
        position: relative;
        z-index: 1;
        &:not(:first-child) {
          margin-left: 120px;
        }
        > .step {
          position: absolute;
          font-size: 35px;
          opacity: 0.1;
          font-style: oblique;
          font-weight: bold;
          left: -20px;
        }
        > .desc {
          height: 16px;
          font-family: Microsoft YaHei, Microsoft YaHei;
          font-weight: 400;
          font-size: 12px;
          color: #666666;
          line-height: 16px;
          text-align: center;
          font-style: normal;
          text-transform: none;
          margin-top: 20px;
        }
      }
    }
  }
  > .icons {
    margin: 10px;
    width: 350px;
    height: 96px;
    background: #ffffff;
    border-radius: 8px 8px 8px 8px;
    overflow: hidden;
    > .list {
      display: flex;
      justify-content: space-around;
      align-items: center;
      position: relative;
      margin-top: 28px;
      > .item {
        display: flex;
        flex-direction: column;
        align-items: center;
        position: relative;
        z-index: 1;
        &:not(:first-child) {
          &::before {
            content: '';
            position: absolute;
            height: 60%;
            width: 1px;
            background: #f4f4f4;
            left: -34px;
          }
        }
        > img {
          display: block;
          width: 24px;
          height: 24px;
        }
        > .desc {
          height: 16px;
          font-family: Microsoft YaHei, Microsoft YaHei;
          font-weight: 400;
          font-size: 12px;
          color: #666666;
          line-height: 16px;
          text-align: center;
          font-style: normal;
          text-transform: none;
          margin-top: 10px;
        }
      }
    }
  }
}
</style>
