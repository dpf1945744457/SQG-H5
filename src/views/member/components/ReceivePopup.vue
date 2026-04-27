<template>
  <van-popup
    class="receive-popup"
    v-model:show="show"
    round
    get-container="body"
  >
    <div class="receive-wrap" v-if="memberInfo">
      <div class="header">
        <div class="vip-name">{{ memberInfo.vipPrice.vipName }}</div>
        <div class="vip-desc">权益月均预计可省<span>800</span>元</div>
      </div>
      <div class="popup-list" v-if="memberInfo">
        <div
          class="item"
          v-for="(item, index) in memberInfo.viewMap.WINDOWS"
          :key="index"
        >
          <img class="item-img" :src="item.image" />
          <div class="content solid-bottom">
            <div class="left">
              <div class="title">{{ item.title }}</div>
            </div>
            <div class="right">{{ item.desc }}</div>
          </div>
        </div>
      </div>
      <div class="btn" @click="vipBuy">立即领取</div>
      <div class="agreement">
        <van-checkbox v-model="checked">
          <template #icon="props">
            <img
              class="img-icon"
              :src="props.checked ? activeIcon : inactiveIcon"
            />
          </template>
        </van-checkbox>
        <span class="grey">开通即同意</span
        ><span class="highlight" @click="showAgreement = true"
          >《闪趣购VIP会员协议》</span
        >
      </div>
    </div>
    <van-icon class="receive-popup-close" name="close" @click="show = false" />
  </van-popup>
</template>

<script setup>
import activeIcon from '@/assets/images/member/active-black.png'
import inactiveIcon from '@/assets/images/member/inactive-black.png'
const checked = ref(true)
const showAgreement = ref(false)
const props = defineProps({
  memberInfo: {
    type: Object,
    default: () => {},
  },
})
const emit = defineEmits(['vipBuy'])
const show = ref(false)
const vipBuy = () => {
  show.value = false
  emit('vipBuy')
}
defineExpose({ show })
</script>

<style lang="scss" scoped>
.receive-wrap {
  width: 315px;
  padding-bottom: 20px;
  .header {
    height: 110px;
    background: url('@/assets/images/member/receive-bg.png') no-repeat;
    background-size: 100% 100%;
    padding-left: 20px;
    .vip-name {
      padding-top: 28px;
      font-size: 22px;
      font-family: PingFang SC;
      font-weight: bold;
      color: #f5d5b0;
    }
    .vip-desc {
      margin-top: 8px;
      font-size: 15px;
      font-family: PingFang SC;
      font-weight: 400;
      color: #f5d5b0;
      span {
        font-size: 21px;
        font-weight: bold;
      }
    }
  }
  .popup-list {
    padding: 0 20px;
    max-height: 245px;
    overflow-y: auto;
    .item {
      display: flex;
      align-items: center;
      height: 70px;
      &-img {
        width: 22px;
        height: 22px;
      }
      .content {
        display: flex;
        flex: 1;
        justify-content: space-between;
        align-items: center;
        margin-left: 10px;
        height: 70px;
        .left {
          .title {
            font-size: 16px;
            font-family: PingFang SC;
            font-weight: bold;
            color: #1c2631;
          }
          .desc {
            font-size: 12px;
            transform: scale(0.9);
            transform-origin: left top;
            font-family: PingFang SC;
            font-weight: 400;
            color: #666666;
            margin-top: 10px;
          }
        }
        .right {
          font-size: 15px;
          font-family: PingFang SC;
          font-weight: bold;
          color: #c6ab79;
          margin-right: 10px;
        }
      }
    }
  }
  .btn {
    width: 215px;
    margin: 0 auto;
    margin-top: 10px;
    height: 49px;
    background: #37394d;
    box-shadow: 0px 2px 3px 0px rgba(176, 176, 176, 0.7);
    border-radius: 24px;
    line-height: 49px;
    text-align: center;
    font-size: 15px;
    font-family: PingFang SC;
    font-weight: bold;
    color: #f5d5b0;
  }
  .agreement {
    padding-top: 12px;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 12px;
    color: #9b9b9b;
    .img-icon {
      width: 15px;
      height: 15px;
      flex-shrink: 0;
      margin-right: 2px;
    }
  }
}
.receive-popup-close {
  position: absolute;
  bottom: -50px;
  left: 50%;
  transform: translateX(-50%);
  color: #ffffff;
  font-size: 26px;
}
</style>
