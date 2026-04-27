<template>
  <div
    :class="`member-main ${
      modelValue + 1 === memberInfo.vipHomeList.length ? 'last' : ''
    }`"
  >
    <swiper
      :slidesPerView="'auto'"
      :spaceBetween="10"
      class="mySwiper"
      @slideChangeTransitionEnd="onChange"
    >
      <swiper-slide
        v-for="(item, index) in memberInfo.vipHomeList"
        :key="index"
      >
        <div class="member-info">
          <div class="rules" @click="showRules">权益规则</div>
          <div class="main">
            <div class="main-title">
              <img src="@/assets/images/member/vip-logo.png" /><span
                >闪趣购VIP-{{ item.vipPrice.vipName }}</span
              >
            </div>
            <div class="main-desc">
              <span class="main-desc-left">预计节省496元</span>
              <span class="main-desc-right"
                >有效期：{{
                  parseTime(item.vipCust.invalidTime, '{y}.{m}.{d}')
                }}</span
              >
            </div>
          </div>
          <div class="more" @click="showMore = !showMore">
            <span>已激活{{ item.viewMap.VIP.length }}特权</span>
            <span>
              <span class="text">{{ showMore ? '收起特权' : '展开特权' }}</span
              ><van-icon :name="showMore ? 'arrow-up' : 'arrow-down'" />
            </span>
          </div>
          <div class="equity-list" v-if="showMore">
            <div
              class="equity-item"
              v-for="(vip, index) in item.viewMap.VIP"
              :key="index"
              @click="onMemberFun(vip)"
            >
              <div class="badge">已生效</div>
              <img :src="vip.image" />
              <div class="item-title">{{ vip.title }}</div>
              <div class="item-desc">{{ vip.desc }}</div>
            </div>
          </div>
        </div>
      </swiper-slide>
    </swiper>
  </div>
</template>

<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue'
import 'swiper/css'
const props = defineProps({
  modelValue: {
    type: Number,
    default: 0,
  },
  memberInfo: {
    type: Object,
    default: () => {},
  },
})
const showMore = ref(false)
const emit = defineEmits(['update:modelValue', 'showRules', 'onMemberFun'])
const showRules = () => {
  emit('showRules')
}
const onMemberFun = (item) => {
  emit('onMemberFun', item)
}
const onChange = (event) => {
  emit('update:modelValue', event.activeIndex)
}
</script>

<style lang="scss" scoped>
.member-main {
  margin: 13px 0 0 13px;
  .swiper {
    width: 100%;
    .swiper-slide {
      text-align: center;
      width: 95%;
    }
    .swiper-slide:last-child {
      width: 100%;
    }
  }
}
.member-main.last {
  margin-right: 13px;
}
.member-info {
  background: #32344f;
  border-radius: 12px;
  position: relative;
  overflow: hidden;
  .main {
    padding: 17px 15px 10px;
    background: url('@/assets/images/member/member-main-bg.png');
    background-size: 100% 130px;
    .main-title {
      display: flex;
      align-items: center;
      img {
        width: 24px;
        height: 24px;
        margin-right: 2px;
      }
      span {
        font-size: 20px;
        font-weight: 500;
        color: #fae5cc;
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
      margin: 32px 5px 0;
      display: flex;
      justify-content: space-between;
      &-left {
        font-size: 12px;
        font-family: PingFangSC-Regular, PingFang SC;
        font-weight: 400;
        color: #fdebce;
      }
      &-right {
        font-size: 12px;
        transform: scale(0.9);
        transform-origin: right center;
        font-family: PingFangSC-Regular, PingFang SC;
        font-weight: 400;
        color: #c2b59d;
      }
    }
  }
  .more {
    height: 30px;
    display: flex;
    justify-content: space-between;
    background: #343651;
    font-size: 12px;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    color: #fae5cc;
    align-items: center;
    padding: 0 20px;
    .text {
      margin-right: 3px;
    }
  }
  .equity-list {
    background: #343651;
    display: flex;
    display: flex;
    flex-flow: wrap;
    padding: 0 10px 17px 10px;
    .equity-item {
      position: relative;
      text-align: center;
      flex-basis: 25%;
      text-align: center;
      margin-top: 12px;
      .badge {
        position: absolute;
        top: -5px;
        right: -5px;
        width: 40px;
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
        text-align: center;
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
  .rules {
    position: absolute;
    right: 0;
    top: 18px;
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
</style>
