<template>
  <div
    class="wrap"
    ref="floatButtonRef"
    :style="{
      width: itemWidth + 'px',
      height: itemHeight + 'px',
      left: left + 'px',
      top: top + 'px'
    }"
  >
    <div v-if="showFloat">
      <div @click="toDetail">
        <div class="content-box">
          <img src="@/assets/images/activity/Group4451@2x.png" alt="" class="img-box" />
          <div class="hour-box">{{ countDownHour }}</div>
          <div class="minite-box">{{ countDownMinutes }}</div>
          <div class="second-box">{{ countDownSeconds }}</div>
        </div>
      </div>
      <van-icon name="close" class="close-box" size="18" @click="closeFloat" />
    </div>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue'
import { getConfing } from '@/api/base'
import { getLuckcyKioDetail } from '@/api/activity.js'
const router = useRouter()
const countDownHour = ref()
const countDownMinutes = ref()
const countDownSeconds = ref()
const showFloat = ref(false)
const { proxy } = getCurrentInstance()
const funcGroup = []
const clientWidth = ref(0)
const clientHeight = ref(0)
const timer = ref(null)
const currentTop = ref(0)
const store = useStore()
import { useUserStore } from '@/stores'
const userStore = useUserStore()

const floatButtonRef = ref(null)
const left = ref(0)
const top = ref(0)
const homeDialogDetail = ref({})
let countdownInterval = null
let waitInterval = null
const props = defineProps({
  itemWidth: {
    // 悬浮按钮宽度
    type: Number,
    default: 40
  },
  itemHeight: {
    // 悬浮按钮高度
    type: Number,
    default: 50
  },
  gapWidth: {
    // 距离左右两边距离
    type: Number
    // default:315,
    //   (ios和安卓的距离不适配,暂不设置左右,按照窗口位置来)
  },
  coefficientHeight: {
    // 从上到下距离比例
    type: Number
    //   default: 0.6,
  }
})
onMounted(async () => {
  clientWidth.value = document.documentElement.clientWidth
  clientHeight.value = document.documentElement.clientHeight
  // 适配ios和安卓的距离
  top.value = clientHeight.value * props.coefficientHeight
  await getAcitivityInfo()
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      // clearInterval(countdownInterval);
      // clearInterval(waitInterval);
      // countdownInterval = null
      // waitInterval = null
    } else {
      try {
        clearInterval(countdownInterval)
        clearInterval(waitInterval)
        countdownInterval = null
        const startTime = Date.now()
        const endTime = homeDialogDetail.value.joinEndTime
        startCountdown(startTime, endTime)
      } catch (error) {
        console.log('error', error)
      }
    }
  })
  const startTime = Date.now()
  const endTime = homeDialogDetail.value.joinEndTime
  startCountdown(startTime, endTime)
  if (homeDialogDetail.value.status !== 'NON' && endTime > startTime) {
    if (homeDialogDetail.value.status !== 'END') {
      showFloat.value = true
    }
    return
  }
})

nextTick(() => {
  floatButtonRef.value?.addEventListener('touchstart', e => {
    e.stopPropagation()
    floatButtonRef.value.style.transition = 'none'
  })
  // 在拖拽过程中，组件应该跟随手指的移动而移动
  floatButtonRef.value?.addEventListener('touchmove', e => {
    e.stopPropagation()
    if (e.targetTouches.length === 1) {
      // 一根手指
      let touch = e.targetTouches[0]
      left.value = touch.clientX - 20
      top.value = touch.clientY - 25
    }
  })
  // 拖拽结束后，重新调整组件的位置并重新设置过渡动画
  floatButtonRef.value?.addEventListener('touchend', e => {
    e.stopPropagation()
    floatButtonRef.value.style.transition = 'all 0.3s'
    if (left.value > document.documentElement.clientWidth / 2) {
      left.value = document.documentElement.clientWidth - 190
    } else {
      left.value = 0
    }
  })
})

//幸运锦鲤活动查询
const getAcitivityInfo = async () => {
  const res = await getLuckcyKioDetail({ flag: 'query' })
  homeDialogDetail.value = res.data
}

const toDetail = () => {
  if (!userStore.info) {
    proxy.appLogin()
    return
  }
  if (userStore.info) {
    router.push('/super/lucky')
    return
  }
}
const handleScrollEnd = () => {
  let scrollTop = document.documentElement.scrollTop || document.body.scrollTop
  if (scrollTop === currentTop.value) {
    if (left.value > clientWidth.value / 2) {
      left.value = clientWidth.value - props.itemWidth - gapWidth.value
    } else {
      left.value = gapWidth.value
    }
  }
  clearTimeout(timer.value)
}
const startCountdown = (startTime, endTime) => {
  // 将传入的时间字符串转换为时间戳（毫秒）
  const startDate = startTime
  const endDate = endTime
  if (startDate < endDate) {
    // 开始倒计时
    countdownInterval = setInterval(() => {
      const now = new Date().getTime()
      const remainingTime = endDate - now
      if (remainingTime <= 0) {
        clearInterval(countdownInterval)
        showFloat.value = false
      } else {
        const hours = Math.floor((remainingTime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
        countDownHour.value = String(hours).padStart(2, '0')
        const minutes = Math.floor((remainingTime % (1000 * 60 * 60)) / (1000 * 60))
        countDownMinutes.value = String(minutes).padStart(2, '0')
        const seconds = Math.floor((remainingTime % (1000 * 60)) / 1000)
        countDownSeconds.value = String(seconds).padStart(2, '0')
      }
    }, 1000)
  } else {
    // 倒计时结束
    countDownHour.value = '00'
    countDownMinutes.value = '00'
    countDownSeconds.value = '00'
    showFloat.value = false
  }
}

function formatTimestamp(timestamp) {
  const date = new Date(timestamp)

  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0') // 月份从0开始
  const day = String(date.getDate()).padStart(2, '0')
  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')
  const seconds = String(date.getSeconds()).padStart(2, '0')

  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`
}

const closeFloat = () => {
  showFloat.value = false
}
onUnmounted(() => {
  window.removeEventListener('scroll', handleScrollEnd)
  clearInterval(countdownInterval)
  // clearInterval(waitInterval);
  countdownInterval = null
  // waitInterval = null
})
</script>

<style lang="scss" scoped>
.wrap {
  position: fixed;
  top: 235px;
  left: 0px;
  z-index: 99;
  .content-box {
    position: relative;
  }
  .close-box {
    position: relative;
    left: 156px;
    bottom: 135px;
    color: #333333;
  }
  > div {
    margin-bottom: 20px;
    position: relative;
    img {
      width: 184px;
    }
    .hour-box {
      position: absolute;
      top: 62%;
      transform: translateY(-50%);
      font-size: 22px;
      font-weight: 700;
      color: #ce1717;
      left: 34px;
    }
    .minite-box {
      position: absolute;
      top: 62%;
      transform: translateY(-50%);
      font-size: 22px;
      font-weight: 700;
      color: #ce1717;
      left: 77px;
    }
    .second-box {
      position: absolute;
      top: 62%;
      transform: translateY(-50%);
      font-size: 22px;
      font-weight: 700;
      color: #ce1717;
      left: 122px;
    }
    // .wheel-bac5 {
    //   width: 63px;
    //   height: 63px;
    //   display: block;
    // }

    // .wheel-bac5-text {
    //   width: 63px;
    //   height: 22px;
    //   font-size: 12px;
    //   color: #ffffff;
    //   line-height: 14px;
    //   z-index: 1;
    //   border-radius: 22px;
    //   line-height: 22px;
    //   text-align: center;
    //   margin-top: -15px;
    //   position: relative;
    //   z-index: 1;
    // }

    // > .close {
    //   position: absolute;
    //   top: -2px;
    //   right: -20px;
    //   font-size: 14px;
    //   color: #ffffff;
    //   background: rgba($color: #000, $alpha: 0.4);
    //   border-radius: 50%;
    //   padding: 3px;
    // }
  }
}
</style>
