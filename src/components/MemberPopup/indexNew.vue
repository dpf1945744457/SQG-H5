<template>
  <div class="loginPop" v-if="show && userStore.info && !userStore.info.hasVip">
    <!-- <img class="logo" src="@/assets/logo.png" alt="" /> -->
    <div class="info">开通会员，享入会礼免费领!</div>
    <div class="btn" @click="activateNowFn">立即开通</div>
    <div class="close" @click="close"></div>
  </div>
</template>

<script setup>
import { useUserStore } from '@/stores'
import { useRouter } from 'vue-router'


const userStore = useUserStore();
const router = useRouter()
const {proxy} = getCurrentInstance()


const show = ref(true)
const close = () => {
  show.value = false
}


const activateNowFn = () => {
  proxy.$sendMessageToApp('jumpPage', { jumpUrl: '/member' })
  router.push('/member')
}
</script>

<style lang="scss" scoped>
.loginPop {
  position: fixed;
  bottom: 5px;
  width: 90%;
  height: 48px;
  border-radius: 8px;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2;
  .logo {
    width: 36px;
    height: 36px;
    border-radius: 8px 8px 8px 8px;
    margin-left: 6px;
    display: block;
  }
  .info {
    font-size: 14px;
    color: #ffffff;
    text-align: center;
    flex: 1;
  }
  .btn {
    width: 80px;
    height: 32px;
    background: linear-gradient(153deg, #f6cf44 0%, #FF772B 100%);
    border-radius: 8px;
    font-size: 14px;
    color: #ffffff;
    line-height: 32px;
    text-align: center;
    margin-right: 6px;
  }
  .close {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.6);
    margin:0 10px;
    position: relative;
    &::before {
      content: "";
      position: absolute;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%) rotate(45deg);
      width: 2px;
      height: 70%;
      background: rgba(0, 0, 0, 0.5);
    }
    &::after {
      content: "";
      position: absolute;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%) rotate(-45deg);
      width: 2px;
      height: 70%;
      background: rgba(0, 0, 0, 0.5);
    }
  }
}

</style>
