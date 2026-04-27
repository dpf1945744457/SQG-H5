<template>
  <div class="finish-page">
    <navigation-bar pageName="借钱" :onLeftClickFn="onBackClick"></navigation-bar>
    <div class="finish-page-context" :class="{ 'iphonex-bottom': false }">
      <div class="result-wrapper">
        <img src="@/assets/icons/success.png">
        <div class="title">提交成功！资料审核中</div>
        <div class="tips">
          请您保持手机通畅，部分合作机构在审核中会有电话或短信联系您协助审核(如需要)，需要你继续操作APP进行放款补充操作，请您留意。
        </div>
        <div class="btn theme-bg" @click="onProduct">
          更多产品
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
  const onProduct = () => {
    router.replace({name: 'RecommendArea'})
  }
</script>

<style lang="scss" scoped>
  .finish-page{
    height: 100%;
    width: 100%;
    display: flex;
    flex-direction: column;
    position: absolute;
    &-context{
      flex-grow: 1;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      
      .result-wrapper{
        padding: 30px;
        text-align: center;
        background: #ffffff;
        img{
          width: 56px;
          height: 56px;
        }
        .title{
          font-size: 19px;
          font-weight: 500;
          color: #363636;
          margin-top: 13px;
        }
        .tips{
          font-size: 12px;
          font-weight: 400;
          color: #A8A8A8;
          line-height: 18px;
          margin-top: 5px;
        }
        .btn{
          height: 49px;
          border-radius: 25px;
          text-align: center;
          line-height: 49px;
          color: #ffffff;
          font-size: 16px;
          margin-top: 13px;
        }
      }
    }
  }
</style>