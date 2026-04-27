<template>
  <div class="pay-reslut-page">
    <div v-if="state === 'Y'" class="success">
      <div class="pay-success"></div>
      <!-- <img src="@/assets/icons/cashier/pay-success.png"> -->
      <div class="pay-state">{{ payType === $global.PAY_TYPE_BILLPAY ? '提交成功' : '支付成功' }}</div>
      <div class="tips">请前往订单中心查看订单状态</div>
      <div class="bill-pay" v-if="payType===$global.PAY_TYPE_BILLPAY">您的订单已提交资方正在加速审核请耐心等待
       最终审核结果以资方为准</div>
      <div class="detail btn theme-bg" @click="toDetail">查看订单详情</div>
      <div class="index theme-border theme-text" @click="backIndex">返回首页</div>
    </div>
    <div v-else class="fail">
      <img src="@/assets/icons/cashier/pay-fail.png">
      <div class="pay-state">支付失败</div>
      <div class="btn theme-bg" @click="onBackClick">重新支付</div>
    </div>
  </div>
</template>

<script setup>
  const props = defineProps({
    state: {
      type: String,
      default: ''
    },
    payType: {
      type: String,
      default: ''
    },
    orderId: {
      type: String,
      default: ''
    },
    orderType: {
      type: String,
      default: ''
    }
  })
  const { proxy } = getCurrentInstance() 
  const emit = defineEmits(['onBackClick', 'backIndex'])

  // 刷新用户额度
  // proxy.$sendMessageToApp("reloadUrl", { url: '/limit' });
  proxy.$sendMessageToApp('runJS', { 
    effect: '/limit',
    func: 'runJS_reloadPage()'
  });  
  // 进入详情页
  const toDetail = () => {
    proxy.appOrderDetail(props.orderId, props.orderType)
  }
  const onBackClick = () => {
    emit('onBackClick')
  }
  const backIndex = () => {
    emit('backIndex')
  }
</script>

<style lang="scss" scoped>
  .pay-reslut-page{
    padding-top: 70px;
  }
  .fail{
    .btn{
      margin-top: 57px;
    }
  }
  .success{
    .tips{
      font-size: 14px;
      font-family: PingFang-SC-Medium, PingFang-SC;
      font-weight: 500;
      color: #363636;
      margin-top: 7px;
    }
    .bill-pay{
      margin: 0 30px;
      margin-top: 9px;
      font-size: 13px;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      color: #A8A8A8;
      line-height: 20px;
    }
    .detail{
      margin-top: 30px;
    }
    .index{
      width: 278px;
      height: 40px;
      line-height: 40px;
      border-radius: 26px;
      font-size: 18px;
      font-family: PingFang-SC-Medium, PingFang-SC;
      font-weight: 500;
      margin: 0 auto;
      margin-top: 20px;
    }
  }
  .pay-success{
    display: inline-block;
    width: 60px;
    height: 60px;    
    background-color: #FF772B;
    -webkit-mask: url(@/assets/icons/cashier/pay-success.png) no-repeat;
    mask: url(@/assets/icons/cashier/pay-success.png) no-repeat;
    -webkit-mask-size: 100% 100%;
    mask-size: 100% 100%;
  }
  .pay-state{
    font-size: 18px;
    font-family: PingFangSC-Medium, PingFang SC;
    font-weight: 500;
    color: #363636;
    line-height: 25px;
    margin-top: 15px;
  }
  .fail{
    .btn{
        margin-top: 57px;
      }
  }
  .btn{
    width: 280px;
    height: 46px;
    border-radius: 26px;
    margin: 0 auto;
    font-size: 18px;
    font-family: PingFang-SC-Medium, PingFang-SC;
    font-weight: 500;
    color: #FFFFFF;
    line-height: 46px;
  }
</style>