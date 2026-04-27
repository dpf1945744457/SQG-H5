<template>
  <van-popup
    v-model:show="show"
    position="bottom"
    round
    safe-area-inset-bottom
    :style="{ height: '65%' }"
  >
    <div class="rules-wrapper">
      <div class="header" v-if="memberInfo.vipHomeList">
        <swiper
          ref="swiper"
          :slidesPerView="4.5"
          :spaceBetween="10"
          :centeredSlides="true"
          :initialSlide="2"
          class="swiper"
          @slideChangeTransitionEnd="onChange"
        >
          <swiper-slide
            v-for="(item, index) in memberInfo.vipHomeList[modelValue].viewMap
              .VIP"
            :key="index"
          >
            <div class="item">
              <img :src="item.image" />
              <div class="item-title">{{ item.title }}</div>
            </div>
          </swiper-slide>
        </swiper>
      </div>
      <div class="content rich-text" v-html="content" />
      <div class="pay-btn" v-if="!memberInfo.hasVip">
        <div class="btn" @click="vipBuy">
          立即开通
          {{ memberInfo.vipHomeList[modelValue].vipPrice.discountPrice }}元/{{
            memberInfo.vipHomeList[modelValue].vipPrice.vipName
          }}
        </div>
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
            >《闪趣购钱VIP会员协议》</span
          >
        </div>
      </div>
    </div>
  </van-popup>
</template>

<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue'
import 'swiper/css'
import activeIcon from '@/assets/images/member/active.png'
import inactiveIcon from '@/assets/images/member/inactive.png'
const isIphoneX = window.isIphoneX
const checked = ref(true)
const showAgreement = ref(false)
const content = ref('')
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
const show = ref(false)
const onChange = (event) => {
  content.value =
    props.memberInfo.vipHomeList[props.modelValue].viewMap.VIP[
      event.activeIndex
    ].content
}
const emit = defineEmits(['vipBuy'])
const vipBuy = () => {
  show.value = false
  emit('vipBuy')
}
defineExpose({ show })
</script>

<style lang="scss" scoped>
.rules-wrapper {
  display: flex;
  flex-direction: column;
  height: 100%;
}
.header {
  padding: 25px 0;
  background: #fff5ea;
  .swiper {
    width: 100%;
    height: 100%;
    .swiper-slide {
      text-align: center;
      text-align: center;
      display: flex;
      justify-content: center;
      align-items: center;
      .item {
        img {
          width: 48px;
          height: 48px;
          filter: grayscale(100%);
        }
        .item-title {
          font-size: 13px;
          font-family: PingFangSC-Regular, PingFang SC;
          font-weight: 400;
          color: #604021;
          line-height: 18px;
        }
      }
    }
    .swiper-slide-active .item {
      img {
        filter: grayscale(0%);
      }
      .item-title {
        color: #363636;
        font-weight: bold;
      }
    }
  }
}
.content {
  padding: 15px;
  padding-bottom: 30px;
  flex: 1;
  overflow-y: auto;
  .title {
    font-size: 14px;
    font-family: PingFang-SC-Bold, PingFang-SC;
    font-weight: bold;
    color: #604021;
    line-height: 20px;
    background: linear-gradient(90deg, #fadbb2 0%, #fff5ee 100%) no-repeat;
    background-size: 55px 9px;
    background-position: bottom left;
    margin-top: 20px;
  }
  ul {
    margin: 15px;
    list-style-type: disc;
    li {
      display: list-item;
      font-size: 13px;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      color: #363636;
      line-height: 20px;
      margin-top: 6px;
    }
  }
}
.pay-btn {
  margin: 20px 15px;
  .btn {
    height: 44px;
    background: #282322;
    border-radius: 22px;
    font-size: 16px;
    font-weight: 500;
    color: #fdebce;
    line-height: 45px;
    text-align: center;
  }
  .agreement {
    margin-top: 10px;
    margin-left: 2px;
    display: flex;
    align-items: center;
    .img-icon {
      width: 15px;
      height: 15px;
      flex-shrink: 0;
    }
    .grey {
      margin-left: 2px;
      font-size: 12px;
      font-weight: 400;
      color: #a8a8a8;
    }
    .highlight {
      font-size: 12px;
      color: #363636;
    }
  }
}
</style>
