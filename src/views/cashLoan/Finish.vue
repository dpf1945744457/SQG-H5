<template>
  <div class="finish-page">
    <navigation-bar pageName="悦享付" :onLeftClickFn="onBackClick"></navigation-bar>
    <div class="finish-page-context">
      <div class="result-wrapper">
        <van-icon name="passed" color="#FF772B" size="100" />
        <div class="title">提交成功！资料审核中</div>
        <div class="tips">
          请您保持手机通畅，部分合作机构在审核中会有电话或短信联系您协助审核(如需要)，需要你继续操作APP进行放款补充操作，请您留意。
        </div>
        <div class="btn theme-bg" @click="onBackClick">返回</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import NavigationBar from '@/components/NavigationBar'
const isIphoneX = window.isIphoneX
const router = useRouter()
const { proxy } = getCurrentInstance()
const onBackClick = () => {
  router.go(-1)
}
</script>

<style lang="scss" scoped>
.finish-page {
  height: 100vh;
  overflow: hidden;
  width: 100%;
  display: flex;
  flex-direction: column;
  position: absolute;
  &-context {
    flex-grow: 1;
    overflow: hidden;
    display: flex;
    flex-direction: column;

    .result-wrapper {
      height: 100%;
      padding: 30px;
      text-align: center;
      background: #ffffff;
      img {
        width: 56px;
        height: 56px;
      }
      .title {
        font-size: 19px;
        font-weight: 500;
        color: #363636;
        margin-top: 13px;
      }
      .tips {
        font-size: 12px;
        font-weight: 400;
        color: #a8a8a8;
        line-height: 18px;
        margin-top: 5px;
      }
      .btn {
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
