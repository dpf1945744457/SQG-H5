<template>
  <div class="jdcard-info-page">
    <navigation-bar pageName="权益详情" :onLeftClickFn="onBackClick"></navigation-bar>
    <div class="jdcard-info-page-context" :class="{ 'iphonex-bottom': false }">
      <div class="card-logo">
        <div class="card-name">京东E卡</div>
        <img class="logo" src="@/assets/images/jg-card.png" />
      </div>
      <div class="row">
        <div class="row-title">
          <img src="@/assets/images/question.png" /><span>权益说明</span>
        </div>
        <div class="content">
          <p>1、京东E卡-面值以订单金额为准;</p>
          <p>2、权益兑换：请查阅我的礼品卡页面，查看相关的礼品卡卡密以及复制相关的卡券和卡密，在有效期内可通过第三方平台进行兑换;</p>
          <p>3、重用提示：若您的京东E卡需要赠送，转让等，请匆在京东APP上进行绑定，绑定后即为您已使用京东E卡，则无法进行赠送、转让、兑换等。</p>
        </div>
      </div>
      <div class="row">
        <div class="row-title">
          <img src="@/assets/images/quanyi.png" /><span>权益介绍</span>
        </div>
        <div class="content">
          <p>1、礼包订单，包括礼品卡类和实物商品类，请分别查看对应的订单，一但消费成功无法退款；</p>
          <p>2、京东E卡的使用范围：仅限购京东大部分自营商品使用，具体以京东官方为准。；</p>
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
          height: 154px;
          margin: 0 auto;
          margin-top: 6px;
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