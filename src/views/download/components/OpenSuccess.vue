<template>
  <van-overlay :show="show" >
    <div class="open-success-box">
      <div class="img-box">
        <img class="img" :src="openSuccess" alt="">
        <div class="services-phone">如有疑问，请联系专属客服{{ SERVICES_PHONE }}</div>
      </div>
      
      <div class="btn-box" :class="{ 'disabled': countdown > 0 }" @click.stop="handleRogerFn">
        <span>{{ btnText }}</span>
      </div>
    </div>
  </van-overlay>

  <WxMask ref="wxMaskRef" />
</template>


<script setup>
import WxMask from './WxMask.vue'
import openSuccess from '@/assets/images/download/before/open-success.png';
import global from '@/constant/Global';
import onDownload from '@/utils/downloadApp'
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useUserStore } from '@/stores'


// 属性----------------------------------
const props = defineProps({
  show: {
    type: Boolean,
    default: false
  }
});
const emit = defineEmits(['update:show']);


const { proxy } = getCurrentInstance();

const userStore = useUserStore()
const route = useRoute();
const router = useRouter();
const isMiniProgram = proxy.$global.isMiniProgram
const SERVICES_PHONE = proxy.$global.SERVICES_PHONE;


// 我知道；了--------------------------
const countdown = ref(0);
let timer = null;
const handleRogerFn = () => {
  if (countdown.value > 0) return;

  // emit('update:show', false);
  const isOfficial = route.meta.isOfficial
  onDownload('', isOfficial)

  // 删除用户信息
  userStore.clearPreOpenCardInfo()
}
const btnText = computed(() => {
  return countdown.value > 0 ? `我知道了 ${countdown.value}s` : '下载APP领取专属会员额度';
})


// 关闭弹窗------------------------------------
const handleClose = () => {
  emit('update:show', false);
};


// 监听弹窗显示状态，开始倒计时
// const startCountdown = () => {
//   clearTimer(); 
//   timer = setInterval(() => {
//     if (countdown.value > 0) {
//       countdown.value--;
//     } else {
//       clearTimer();
//     }
//   }, 1000);
// };
// const clearTimer = () => {
//   if (timer) {
//     clearInterval(timer);
//     timer = null;
//   }
// };
const wxMaskRef = ref(null)
watch(() => props.show, (newVal) => {
  if(newVal && isMiniProgram) {
    wxMaskRef.value.showMask()
  }
  // if (newVal) {
  //   countdown.value = 5;
  //   startCountdown();
  // } else {
  //   clearTimer();
  // }
});
</script>


<style scoped lang="scss">
.open-success-box {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin: 50% auto;
  box-sizing: border-box;

  .img-box {
    width: 90%;
    height: 370px;
    position: relative;
    .img{
      width: 100%;
      height: 100%;
      object-fit: contain;
    }

    .services-phone {
      position: absolute;
      bottom: 90px;
      left: 50%;
      transform: translateX(-50%);
      width: 100%;
      text-align: center;
      color: #333;
      font-size: 12px;
    }
  }

  

  .btn-box {
    width: 70%;
    height: 45px;
    line-height: 45px;
    text-align: center;
    border-radius: 40px;
    color: #fff;
    font-size: 16px;
    background: #0059FF;
    margin-top: -60px;
    position: relative;
    z-index: 99;
    &.disabled {
      background: #A6B2E8;
      color: #4060B5;
      cursor: not-allowed;
    }
  }
}
</style>