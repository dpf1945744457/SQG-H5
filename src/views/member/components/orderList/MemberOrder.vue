<template>
  <div class="member list-item" v-for="(item, index) in list" :key="index">
    <div class="title solid-bottom">
      <div class="title-left flex items-center">{{ item.smstitle }}</div>
      <div class="title-status text-[#1c2a39]">{{ $global.ORDER_STATUS[item.orderStatus] }}</div>
    </div>
    <div class="content">
      <div>订单编号：{{ item.orderId }}</div>
      <div>下单时间：{{ parseTime(item.createTime) }}</div>
      <div>购买方式：{{ $global.ORDER_PAY_TYPE[item.payType] }}</div>
      <div>购买时间：{{ parseTime(item.paytime) }}</div>
    </div>
    <div class="service solid-top" v-if="item.orderStatus === 'PAIED' || item.orderStatus === 'FINISH' || item.orderStatus === 'VERIFY_NOPASS'">
      <div v-if="false" class="service-btn" @click="onApplyReturn(item.orderId)">申请售后</div>
    </div>
  </div>
</template>

<script setup>
  import { getEuqityOrder } from '@/api/member'
  import { Toast } from 'vant';
  const router = useRouter()
  const props = defineProps({
    list: {
      type: Array,
      default: () => []
    }
  })
  const onApplyReturn = (orderId) => {
    getEuqityOrder({ orderId }).then(res => {
      if(!res.data.vipInvalidTime || new Date().getTime() > res.data.vipInvalidTime) {
        Toast('会员已过期!')
      } else {
        sessionStorage.setItem('equityOrderDetail', JSON.stringify(res.data))
        router.push('/member/order-return?orderId=' + orderId)
      }
    })
  }
</script>

<style lang="scss" scoped>
  .list-item {
    margin-top: 12px;
    background: #ffffff;
    padding: 0 15px;
    .title{
      display: flex;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 14px;
      height: 47px;
      font-family: PingFang-SC-Bold, PingFang-SC;
      font-weight: bold;
      color: #222222;
      img{
        width: 17px;
        height: 17px;
        margin-right: 6px;
      }
      .title-status{
        font-size: 13px;
      }
    }
  }
  .member .content{
    padding: 10px 0;
    font-size: 12px;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    color: #999999;
    line-height: 18px;
  }
  .service{
    display: flex;
    justify-content: flex-end;
    padding: 10px 4px;
    &-btn{
      height: 28px;
      border-radius: 15px;
      border: 1px solid #D5D5D5;
      font-size: 12px;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      color: #999999;
      padding: 0 11px;
      line-height: 28px;
    }
  }
</style>