<template>
  <div class="loginPop" v-if="show && !userStore.info">
    <div class="close" @click="close"></div>
    <img class="logo" src="@/assets/logo.png" alt="" />
    <div class="info">登录商城开启美好生活</div>
    <div class="btn" @click="proxy.appLogin">立即登录</div>
  </div>
</template>

<script setup>
import { useUserStore } from '@/stores'


const userStore = useUserStore();
const { proxy } = getCurrentInstance()


const show = ref(true)
const close = () => {
  show.value = false
}
</script>

<style lang="scss" scoped>
.loginPop {
  position: fixed;
  bottom: 20px;
  width: 90%;
  height: 60px;
  border-radius: 5px 29px 29px 5px;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  left: 50%;
  transform: translateX(-50%);
  z-index: 999;
  .close {
    width: 15px;
    height: 15px;
    border-radius: 50%;
    background: rgba(0, 0, 0, 0.8);
    position: absolute;
    left: 0px;
    top: -10px;
    &::before {
      content: '';
      position: absolute;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%) rotate(45deg);
      width: 2px;
      height: 70%;
      background: rgba(255, 255, 255);
    }
    &::after {
      content: '';
      position: absolute;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%) rotate(-45deg);
      width: 2px;
      height: 70%;
      background: rgba(255, 255, 255);
    }
  }
  .logo {
    width: 48px;
    height: 48px;
    border-radius: 8px;
    margin-left: 6px;
    display: block;
  }
  .info {
    font-size: 16px;
    color: #ffffff;
    text-align: center;
    flex: 1;
  }
  .btn {
    width: 90px;
    height: 36px;
    background: linear-gradient(to right, #FF5612 0%, #FE7A28 100%);
    border-radius: 21px 21px 21px 21px;
    font-size: 16px;
    color: #ffffff;
    line-height: 36px;
    text-align: center;
    margin-right: 6px;
  }
}
</style>
