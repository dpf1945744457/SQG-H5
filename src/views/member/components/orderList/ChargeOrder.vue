<template>
  <div class="list-item" v-for="(item, index) in list" :key="index">
    <div class="title">
      <div class="title-left flex items-center">
        <img v-if="item.productGroup === 'TELE'" :src="telephone" class="tele-icon">
        <img v-else :src="item.productTypeImg">
        {{ item.productGroup === 'TELE' ? '话费充值': item.productTypeName }}
      </div>
      <div class="title-status text-[#1c2a39]">{{ $global.ORDER_STATUS[item.orderStatus] }}</div>
    </div>
    <div class="content">
      <img class="left" :src="item.itemImg">
      <div class="right">
        <div class="top">
          <div class="goods-info">
            <div class="goods-name">{{ item.smstitle }}</div>
            <div class="goods-order">
              <div>订单号：{{ item.orderId }}</div>
              <div>下单时间：{{ parseTime(item.createTime, '{y}-{m}-{d} {h}:{i}') }}</div>
              <div>支付方式：{{ $global.ORDER_PAY_TYPE[item.payType] }}</div>
              <div>支付时间：{{ item.paytime ? parseTime(item.paytime, '{y}-{m}-{d} {h}:{i}') : '--' }}</div>
            </div>
          </div>
          <div class="goods-price">
            <div class="goods-single">￥{{ formatMoney(item.amount/item.orderNum) }}</div>
            <div class="goods-number">x{{ item.orderNum }}</div>
          </div>
        </div>
        <div class="bottom solid-top">
          <div>充值状态：{{ $global.ORDER_CHL_STATUS[item.chnlOrderStatus] }}</div>
          <div>充值账号：{{ item.chargeAcctid }}</div> 
        </div>
      </div>
    </div>
    <div class="pay-amount">
      支付金额<span class="price">￥{{ formatMoney(item.realAmount) }}</span>
    </div>
  </div>
</template>

<script setup>
  import telephone from '@/assets/images/phone/telephne-icon.png'
  import { euqityOrder } from '@/api/member'
  import { Toast } from 'vant';
  const copyLink = ref('')
  const props = defineProps({
    list: {
      type: Array,
      default: () => []
    }
  })
  const onCopy = (text) => {
    let oInput = document.createElement('input')
    oInput.value = text
    document.body.appendChild(oInput)
    oInput.select()
    document.execCommand('Copy')
    Toast('复制成功')
    oInput.remove()
  }
  const viewEcardPwd = (item, index) => {
    euqityOrder({ orderId: item.orderId }).then(res => {
      props.list[index] = res.data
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
        margin-right: 6px;
      }
      .tele-icon{
        width: 20px;
      }
      .title-status{
        font-size: 13px;
      }
    }
  }
  .content{
    display: flex;
    justify-content: space-between;
    .left{
      width: 80px;
      height: 80px;
      margin-right: 13px;
    }
    .center{
      width: 180px;
      .goods-info{
        font-size: 14px;
        font-family: PingFangSC-Regular, PingFang SC;
        font-weight: 400;
        color: #363636;
        line-height: 20px;
      }
    }
    .right{
      .top {
        flex: 1;
        display: flex;
        justify-content: space-between;
        .goods-info{
          .goods-name{
            font-size: 14px;
            font-family: PingFangSC-Regular, PingFang SC;
            font-weight: 400;
            color: #363636;
            line-height: 20px;
          }
          .goods-order{
            margin-top: 5px;
            font-size: 12px;
            font-family: PingFangSC-Regular, PingFang SC;
            font-weight: 400;
            color: #999999;
            line-height: 17px;
          }
        }
        .goods-price{
          margin-left: 15px;
          .goods-single{
            text-align: right;
            font-size: 12px;
            font-family: SFPro-Bold, SFPro;
            font-weight: bold;
            color: #222222;
            line-height: 14px;
          }
          .goods-number{
            text-align: right;
            font-size: 12px;
            transform: scale(0.9);
            transform-origin: right top;
            color: #222222;
            font-family: PingFangSC-Regular, PingFang SC;
            line-height: 16px;
            margin-top: 4px;
          }
        }
      }
      .bottom{
        margin-top:8px;
        padding-top: 5px;
        font-size: 12px;
        font-family: PingFangSC-Regular, PingFang SC;
        font-weight: 400;
        color: #999999;
        line-height: 17px;
      }
    }
  }
  .pay-amount{
    font-size: 15px;
    font-family: PingFangSC-Regular, PingFang SC;
    color: #333333;
    line-height: 21px;
    text-align: right;
    margin-top: 20px;
    padding-bottom: 11px;
    .price{
      font-weight: bold;
      margin-left: 5px;
    }
  }
</style>