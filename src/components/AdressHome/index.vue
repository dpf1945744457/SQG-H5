<template>
  <div class="loginPop" v-if="show">
    <div class="close" @click="close">
      <img class="close_icon" src="@/assets/images/home/close.png" alt="" />
    </div>
    <div class="info">
      您有一份礼品待填写收货地址 , 及时正确填写地址方便我们送达 , 赶快去填写吧!
    </div>
    <div class="btn" @click="handleClick">
      <img class="logo_icon" src="@/assets/images/home/right.png" alt="" />
    </div>
  </div>
</template>

<script setup>
import { getDefaultAddr } from '@/api/customer.js'
import { getAddressGift } from '@/api/member'
import { useUserStore } from '@/stores'


const userStore = useUserStore();
const { proxy } = getCurrentInstance()


const show = ref(false)
const getAddressGiftFn = async () => {
  try {
    const res = await getAddressGift()
    show.value = res.data
  } catch (error) {
    console.log('error', error)
  }
}
const close = () => {
  show.value = false
}


// 点击前往------------------------------
const handleClick = () => {
  proxy.$toAddressAdd()
  close()
}


onMounted(() => {
  // getDefaultAddress();
  if(userStore.info && userStore.info?.hasVip) {
    getAddressGiftFn()
  }
})
// const addressInfo = ref({})
// const getDefaultAddress = async () => {
//   try {
//     const res = await getDefaultAddr()
//     addressInfo.value = res.data
//     if (addressInfo.value.length) {
//       show.value = false
//     } else {
//       show.value = true
//     }
//   } catch (error) {
//     console.log('error', error)
//   }
// }
</script>

<style lang="scss" scoped>
.loginPop {
  position: fixed;
  bottom: 5px;
  width: 94%;
  height: 55px;
  border-radius: 10px 10px 10px 10px;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2;
  animation-duration: 0.5s;
  animation-fill-mode: forwards;
}

.loginPop.slide-in {
  animation-name: slideInFromRight;
}

.loginPop.slide-out {
  animation-name: slideOutToRight;
}

.close {
  .close_icon {
    width: 24px;
    height: 24px;
    border-radius: 0px 0px 0px 0px;
  }
  position: absolute;
  left: 0px;
  top: -6px;
}

.info {
  font-size: 13px;
  color: #ffffff;
  text-align: left;
  padding: 0px 0px 0 25px;
  flex: 1;
  line-height: 1.2;
}

.btn {
  height: 60px;
  font-size: 16px;
  color: #ffffff;
  line-height: 70px;
  text-align: center;
  margin-right: 16px;
  position: relative;
  animation: moveRight 1s infinite alternate;
  .logo_icon {
    width: 22px;
    height: 22px;
  }
}

@keyframes moveRight {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(7px);
  }
}
</style>
