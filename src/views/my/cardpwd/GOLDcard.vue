<template>
  <div class="jdcard-info-page">
    <navigation-bar pageName="权益详情" :onLeftClickFn="onBackClick"></navigation-bar>
    <div class="jdcard-info-page-context" :class="{ 'iphonex-bottom': false }">
      <div class="card-logo">
        <div class="card-name">黄金提货卡</div>
        <img class="logo" src="@/assets/images/gold-card.png" />
      </div>
      <div class="row">
        <div class="row-title">
          <img src="@/assets/images/question.png" /><span>权益说明</span>
        </div>
        <div class="content">
          <p>1、黄金提货卡-面值克重以订单克重为准;</p>
          <p>2、权益兑换：请查阅我的礼品卡页面，查看相关的礼品卡卡密以及复制相关卡券和卡密，在有效期内通过第三方平台进行兑换；</p>
          <p>3、重点提示：黄金提货卡可在线第三方机构回收，回收时间为7天，7天后如未进行在线回收，平台将按照下单地址进行发货，请注意意收；  </p>
        </div>
      </div>
      <div class="row">
        <div class="row-title">
          <img src="@/assets/images/quanyi.png" /><span>权益介绍</span>
        </div>
        <div class="content">
          <p>1、礼包订单，包括礼品卡类和实物商品类，请分别查看对应的订单，卡密一经发送，则不支持退款/取消订单；</p>
          <p>2、黄金提货卡，支持限时第三方回收，以及兑换实物黄金商品，实物商品以物流形式发货，请至我的订单中相看对应的订单详情。</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
  import NavigationBar from '@/components/NavigationBar'
  const isIphoneX = window.isIphoneX
  const router = useRouter()
  const onBackClick = () => {
    router.go(-1)
  }
</script>

<style lang="scss" scoped>
  .jdcard-info-page{
    height: 100%;
    width: 100%;
    display: flex;
    flex-direction: column;
    position: absolute;
    &-context{
      flex-grow: 1;
      overflow: hidden;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      background: #ffffff;
      .card-logo{
        height: 218px;
        background: #F8F8F8;
        .card-name{
          margin-left: 14px;
          margin-top: 10px;
          font-size: 14px;
          font-weight: 500;
          color: #363636;
        }
        .logo{
          display: block;
          width: 243px;
          height: 121px;
          margin: 0 auto;
          margin-top: 22px;
        }
      }
      .row{
        margin: 15px 13px;
        .row-title{
          display: flex;
          align-items: center;
          img{
            width: 18px;
            height: 18px;
            margin-right: 5px;
          }
          span{
            font-size: 15px;
            font-weight: 500;
            color: #363636;
          }
        }
        .content{
          margin-top: 10px;
          font-size: 13px;
          font-family: PingFangSC-Regular, PingFang SC;
          font-weight: 400;
          color: #868686;
          line-height: 21px;
          p{
            margin-top: 2px;
          }
        }
      }
    }
  }
</style>