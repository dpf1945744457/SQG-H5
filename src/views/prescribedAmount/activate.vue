<template>
  <div class="activate-page">
    <div class="success-btn text-[14px] leading-[22px] mt-[30px] mr-[22px]" @click="finish">完成</div>
    <img class="success-img mt-[29px] mb-[10px]" :src="prescribedImages.success" alt="" />
    <div class="activate-success text-[18px] leading-[22px]">激活成功</div>
    <div class="credit-line text-[14px] leading-[22px] mt-[37px] mb-[10px]">授信额度(元)</div>
    <div class="credit-num">{{ formatMoney(15000) }}</div>
    <div class="credit-tips text-[12px] leading-[20px] mt-[15px] mb-[30px] ml-[14px] mr-[14px]">
      该额度仅为平台智能评估额度，本平台仅提供信息展示，不参与任何放款行为，最终审核放款以资方机构为准
    </div>
    <van-button class="back-btn text-[16px] leading-[50px]" round @click="finish">返回</van-button>
  </div>
</template>

<script setup>
import prescribedImages from './prescribedImages.js'
import { bindCardSucc } from '@/api/prescribed'
const router = useRouter()
const finish = async () => {
  // router.replace('/prescribedAmount')
  router.replace('/limit')
}

onMounted(() => {
  bindCardSucc()
})
</script>

<style lang="scss" scoped>
.activate-page {
  text-align: center;
  .success-btn {
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    color: #686868;
    text-align: right;
  }
  .success-img {
    width: 36px;
    height: 36px;
  }
  .activate-success {
    font-family: PingFang SC, PingFang SC;
    font-weight: 500;
    color: #333333;
  }
  .credit-line {
    font-family: PingFang SC, PingFang SC;
    font-weight: 500;
    color: #333333;
  }
  .credit-num {
    height: 56px;
    font-family: MiSans, MiSans;
    font-weight: 600;
    font-size: 50px;
    color: #333333;
    line-height: 66px;
    background: url('@/assets/images/prescribedAmount/num-bg.png');
    background-size: 100% 100%;
  }
  .credit-tips {
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    color: rgba(51, 51, 51, 0.4);
    text-align: left;
  }
  .back-btn {
    width: 230px;
    height: 50px;
    background: #2c58f5;
    border-radius: 100px;
    font-family: PingFang SC, PingFang SC;
    font-weight: 500;
    color: #ffffff;
    text-align: center;
  }
}
</style>
