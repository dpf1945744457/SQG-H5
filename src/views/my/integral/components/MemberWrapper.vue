<template>
  <div class="member-wrapper">
    <div class="member-wrapper-title">会员领积分</div>
    <div class="member-wrapper-content">
      <div class="member-wrapper-content-left">
        <img class="member-img" src="@/assets/icons/my/member-icon.png" />
        <div class="info">
          <div class="info-title">
            <span class="span1">开通闪趣购特权卡会员</span>
            <img src="@/assets/icons/my/integral-icon.png" />
            <span class="span2">1000</span>
          </div>
          <div class="info-desc">积分加油站，开通获增双倍积分，专享悦享付</div>
        </div>
      </div>
      <div class="member-wrapper-content-right" @click="toMember">去领取</div>
    </div>
  </div>
</template>

<script setup>
const router = useRouter()
const toMember = () => {
  router.push('/member')
}
</script>

<style lang="scss" scoped>
.member-wrapper {
  margin: 10px;
  padding: 10px;
  background: #ffffff;
  border-radius: 12px;
  &-title {
    font-size: 15px;
    font-family: PingFang-SC-Bold, PingFang-SC;
    font-weight: bold;
    color: #363636;
    line-height: 21px;
  }
  &-content {
    margin-top: 16px;
    margin-bottom: 9px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    &-left {
      display: flex;
      .member-img {
        width: 35px;
        height: 35px;
      }
      .info {
        margin-left: 3px;
        &-title {
          font-size: 15px;
          font-family: PingFang-SC-Bold, PingFang-SC;
          font-weight: bold;
          display: flex;
          align-items: center;
          .span1 {
            color: #363636;
          }
          img {
            width: 16px;
            height: 17px;
            margin: 0 3px;
          }
          .span2 {
            color: #ec872c;
          }
        }
        &-desc {
          font-size: 12px;
          font-family: PingFangSC-Regular, PingFang SC;
          font-weight: 400;
          color: #363636;
          line-height: 17px;
          margin-top: 2px;
        }
      }
    }
    &-right {
      width: 66px;
      height: 32px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(180deg, #5a8aff 0%, #ff772b 100%);
      border-radius: 16px;
      font-size: 14px;
      font-family: PingFang-SC-Bold, PingFang-SC;
      font-weight: bold;
      color: #ffffff;
    }
  }
}
</style>
