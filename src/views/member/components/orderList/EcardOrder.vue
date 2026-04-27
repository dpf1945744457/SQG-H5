<template>
  <div class="ecard list-item" v-for="(item, index) in list" :key="index">
    <div class="title">
      <div class="title-left flex items-center"><img :src="item.productTypeImg">{{ item.productTypeName }}</div>
      <div class="title-status text-[#1c2a39]">{{ $global.ORDER_STATUS[item.orderStatus] }}</div>
    </div>
    <div class="content">
      <img class="left" :src="item.itemImg">
      <div class="right">
        <div class="goods-info">
          <div class="goods-name">{{ item.smstitle }}</div>
          <div class="goods-order">
            <div>订单号：{{ item.orderId }}</div>
            <div>下单时间：{{ parseTime(item.createTime) }}</div>
            <div>支付方式：{{ $global.ORDER_PAY_TYPE[item.payType] }}</div>
            <div>支付时间：{{ item.paytime ? item.paytime : '--' }}</div>
          </div>
        </div>
        <div class="goods-price">
          <div class="goods-single">￥{{ formatMoney(item.unitPrice) }}</div>
          <div class="goods-number">x{{ item.orderNum }}</div>
        </div>
      </div>
    </div>
    <div class="pay-amount">
      支付金额<span class="price">￥{{ formatMoney(item.realAmount) }}</span>
    </div>
    <div 
      v-if="(item.orderStatus === 'PAIED' || item.orderStatus === 'FINISH') && !item.ecardList"
      class="ecard-pwd solid-top">
      <span>卡券已成功下发，请点击查询查看</span>
      <div class="btn theme-border text-[#1c2a39]" @click="viewEcardPwd(item, index)">查询</div>
    </div>
    <div 
      v-if="(item.orderStatus === 'PAIED' || item.orderStatus === 'FINISH') && item.ecardList"
      class="pwd-info solid-top"
    >
      <div class="ecard-item dashed-bottom" v-for="(ecard, index) in item.ecardList" :key="index">
        <div class="group">
          <div class="left">卡券码：</div>
          <div class="center">{{ecard.cardNo}}</div>
          <div class="right" @click="onCopy(ecard.cardNo)">复制</div>
        </div>
        <div class="group">
          <div class="left">卡密码：</div>
          <div class="center">{{ecard.cardPassword}}</div>
          <div class="right" @click="onCopy(ecard.cardPassword)">复制</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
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
        height: 17px;
        margin-right: 6px;
      }
      .title-status{
        font-size: 13px;
      }
    }
  }
  .ecard .content{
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
  .ecard-pwd{
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 12px;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    color: #333333;
    padding: 15px 0;
    .btn{
      width: 54px;
      height: 27px;
      line-height: 27px;
      border-radius: 13px;
      font-size: 14px;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      text-align: center;
    }
  }
  .ecard-item{
    padding: 5px 0;
    .group{
      font-size: 12px;
      color: #333333;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 5px 0;
      .left{
        margin-left: 17px;
      }
      .center{
        margin-left: 22px;
        text-align: left;
        flex: 1;
      }
      .right{
        width: 50px;
        height: 25px;
        border-radius: 13px;
        border: 1px solid #D5D5D5;
        line-height: 25px;
        text-align: center;
        font-size: 12px;
        color: #999999;;
        margin-right: 16px;
      }
    }
  }
</style>