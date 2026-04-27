<template>
  <div :class="`agreement-wrapper solid-top ${isIphoneX ? '' : ''}`">
    <div class="agreement-btn" @click="onSubmit">
      立即开通 {{ vipPrice.discountPrice }}元/{{ vipPrice.vipName }}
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
        >《闪趣购VIP会员协议》</span
      >
    </div>
  </div>
</template>

<script setup>
import activeIcon from '@/assets/images/member/active.png'
import inactiveIcon from '@/assets/images/member/inactive.png'
const isIphoneX = window.isIphoneX
const checked = ref(true)
const showAgreement = ref(false)
const props = defineProps({
  vipPrice: {
    type: Object,
    default: () => {},
  },
})
const emit = defineEmits(['vipBuy'])
const onSubmit = () => {
  emit('vipBuy')
}
</script>

<style lang="scss" scoped>
.agreement-wrapper {
  position: fixed;
  bottom: 0;
  left: 0;
  width: calc(100% - 30px);
  padding: 15px;
  background: #ffffff;
  z-index: 1001;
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
  .agreement-btn {
    height: 44px;
    line-height: 44px;
    text-align: center;
    background: #282322;
    border-radius: 22px;
    font-size: 16px;
    font-weight: 500;
    color: #fdebce;
  }
}
.agreement-wrapper.iphonex {
  padding-bottom: 34px;
}
</style>
