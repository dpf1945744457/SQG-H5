<template>
  <div>
    <div class="member-info">
      <div class="rules" @click="showRules">权益规则</div>
      <div class="main">
        <div class="main-title">
          <span>闪趣购VIP</span>
          <div
            class="vip-equity"
            v-if="
              memberInfo.vipHomeList &&
              memberInfo.vipHomeList[modelValue] &&
              memberInfo.vipHomeList[modelValue].viewMap &&
              memberInfo.vipHomeList[modelValue].viewMap.VIP
            "
          >
            享{{ memberInfo.vipHomeList[modelValue].viewMap.VIP.length }}大特权
          </div>
        </div>
        <div class="main-desc">更快审核、更高额度、更低利息</div>
        <div
          class="equity-list"
          v-if="
            memberInfo.vipHomeList &&
            memberInfo.vipHomeList[modelValue] &&
            memberInfo.vipHomeList[modelValue].viewMap &&
            memberInfo.vipHomeList[modelValue].viewMap.VIP
          "
        >
          <template
            v-for="(item, index) in memberInfo.vipHomeList[modelValue].viewMap
              .VIP"
            :key="index"
          >
            <div
              v-if="(showMore && index < 8) || (!showMore && index < 4)"
              class="equity-item"
              @click="onMemberFun(item)"
            >
              <img :src="item.image" />
              <div class="item-title">{{ item.title }}</div>
              <div class="item-desc">{{ item.desc }}</div>
            </div>
          </template>
        </div>
      </div>
      <div
        v-if="
          memberInfo.vipHomeList &&
          memberInfo.vipHomeList &&
          memberInfo.vipHomeList[modelValue] &&
          memberInfo.vipHomeList[modelValue].viewMap &&
          memberInfo.vipHomeList[modelValue].viewMap.VIP &&
          memberInfo.vipHomeList[modelValue].viewMap.VIP.length > 4
        "
        class="more"
        @click="showMore = !showMore"
      >
        查看更多&nbsp;<van-icon :name="showMore ? 'arrow-up' : 'arrow-down'" />
      </div>
    </div>
    <div class="footer" @click="onReceiveShow">
      <div class="text">预计省<span>496</span>元,开通赚回<span>5</span>倍</div>
      <img src="@/assets/images/member/non-member-arrow.png" />
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  memberInfo: {
    type: Object,
    default: () => {},
  },
  modelValue: {
    type: Number,
    default: 0,
  },
})
const showMore = ref(false)
const ReceivePopupRef = ref(null)
const emit = defineEmits(['showRules', 'vipBuy', 'onMemberFun', 'showRecive'])
const vipBuy = () => {
  emit('vipBuy')
}
const showRules = () => {
  emit('showRules')
}
const onMemberFun = (item) => {
  emit('onMemberFun', item)
}
const onReceiveShow = () => {
  emit('showRecive')
}
</script>

<style lang="scss" scoped>
.member-info {
  background: #32344f;
  border-radius: 12px 12px 0px 0px;
  position: relative;
  margin: 13px;
  margin-bottom: 0;
  .main {
    border-radius: 12px 12px 0px 0px;
    padding: 13px 15px;
    background: url('@/assets/images/member/non-member-main-bg.png') no-repeat;
    background-size: 100% 175px;
    .main-title {
      display: flex;
      align-items: center;
      span {
        font-size: 20px;
        font-weight: 500;
        color: #fae5cc;
        line-height: 28px;
      }
      .vip-equity {
        padding: 1px 5px;
        height: 16px;
        background: #e9362e;
        border-radius: 8px 8px 8px 0px;
        font-size: 12px;
        transform: scale(0.85);
        font-family: PingFangSC-Regular, PingFang SC;
        font-weight: 400;
        color: #ffffff;
        margin-left: 7px;
        line-height: 14px;
      }
    }
    .main-desc {
      font-size: 13px;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      color: #c2b59d;
      line-height: 18px;
    }
    .equity-list {
      display: flex;
      flex-flow: wrap;
      .equity-item {
        position: relative;
        flex-basis: 25%;
        text-align: center;
        margin-top: 18px;
        .badge {
          position: absolute;
          top: 0;
          right: -10px;
          width: 36px;
          height: 16px;
          padding: 1px 2px;
          background: #e9362e;
          border-radius: 8px;
          font-size: 12px;
          transform: scale(0.85);
          transform-origin: left top;
          font-family: PingFangSC-Regular, PingFang SC;
          font-weight: 400;
          color: #ffffff;
          line-height: 14px;
        }
        img {
          width: 40px;
          height: 40px;
          border-radius: 5000px;
        }
        .item-title {
          margin-top: 8px;
          font-size: 14px;
          font-weight: 500;
          color: #fdebce;
          line-height: 20px;
        }
        .item-desc {
          font-size: 12px;
          transform: scale(0.85);
          font-family: PingFangSC-Regular, PingFang SC;
          font-weight: 400;
          color: #c2b59d;
          line-height: 14px;
          margin-top: 2px;
        }
      }
    }
  }
  .more {
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 12px;
    font-weight: 500;
    color: #fae5cc;
    padding-bottom: 14px;
  }
  .rules {
    position: absolute;
    right: 0;
    top: 26px;
    width: 70px;
    height: 22px;
    line-height: 22px;
    background: #4f537e;
    border-radius: 100px 0px 0px 100px;
    font-size: 12px;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    color: #c2b59d;
    text-align: center;
  }
}
.footer {
  height: 60px;
  background: linear-gradient(
    138deg,
    #ffffff 0%,
    #f0f6ff 16%,
    #e5f0fe 74%,
    #d0e1f8 100%
  );
  border-radius: 0px 0px 12px 12px;
  margin: 0 13px;
  display: flex;
  justify-content: center;
  font-size: 16px;
  font-weight: 500;
  color: #000000;
  .text {
    margin-top: 16px;
  }
  img {
    width: 16px;
    height: 11px;
    margin-left: 4px;
    margin-top: 24px;
  }
  span {
    color: #e9362e;
    font-size: 22px;
  }
}
</style>
