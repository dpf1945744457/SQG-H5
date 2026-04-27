<template>
  <div class="page-content" v-if="showActivity">
    <div class="content-main" @click="toDetail">
      <!-- <div>{{countDownLuckyKio}}</div> -->
      <img src="@/assets/images/activity/Frame277@2x.png" alt="" class="img-box" />
      <div class="hour-box">{{ countDownHour }}</div>
      <div class="minite-box">{{ countDownMinutes }}</div>
      <div class="second-box">{{ countDownSeconds }}</div>
      <div
        class="btn-box"
        v-if="homeDialogDetail.status === 'OVER' || homeDialogDetail.status === 'FINISH'"
      >
        查看结果
      </div>
      <div class="btn-box" v-else>查看详情</div>
    </div>
  </div>
</template>
<script setup>
import { onMounted, onUnmounted } from 'vue'
import { getConfing } from '@/api/base'
import { getLuckcyKioDetail } from '@/api/activity.js'
import { useUserStore } from '@/stores'
const userStore = useUserStore()

const router = useRouter()
const countDownHour = ref()
const countDownMinutes = ref()
const countDownSeconds = ref()
const { proxy } = getCurrentInstance()
const homeDialogDetail = ref({})
const showActivity = ref(false)
let countdownInterval = null
let waitInterval = null
onMounted(async () => {
  await getAcitivityInfo()
  document.addEventListener('visibilitychange', async () => {
    if (document.visibilityState === 'hidden') {
      clearInterval(countdownInterval)
      clearInterval(waitInterval)
      countdownInterval = null
      waitInterval = null
    } else {
      try {
        clearInterval(countdownInterval)
        clearInterval(waitInterval)
        countdownInterval = null
        if (userStore.info) {
          const startTime = Date.now()
          const endTime = homeDialogDetail.value.joinEndTime
          startCountdown(startTime, endTime)
          await getAcitivityInfo()
          const endTimestamp = homeDialogDetail.value.acEndTime
          if (homeDialogDetail.value.status !== 'NON' && startTime < endTimestamp) {
            if (homeDialogDetail.value.status !== 'END') {
              showActivity.value = true
              return
            }
          }
        }
      } catch (error) {}
    }
  })
  const startTime = Date.now()
  const endTime = homeDialogDetail.value.joinEndTime
  const endTimestamp = homeDialogDetail.value.acEndTime
  startCountdown(startTime, endTime)
  if (homeDialogDetail.value.status !== 'NON' && startTime < endTimestamp) {
    if (homeDialogDetail.value.status !== 'END') {
      showActivity.value = true
      return
    }
  }
})
//幸运锦鲤活动查询
const getAcitivityInfo = async () => {
  const res = await getLuckcyKioDetail({ flag: 'query' })
  homeDialogDetail.value = res.data
}
const toDetail = () => {
  router.push('/super/lucky')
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
    showActivity.value = false
  }
}
const formatTimestamp = timestamp => {
  // 创建一个新的 Date 对象
  const date = new Date(timestamp)

  // 获取日期组件
  const year = date.getUTCFullYear()
  const month = String(date.getUTCMonth() + 1).padStart(2, '0') // 月份是从0开始的
  const day = String(date.getUTCDate()).padStart(2, '0')

  // 获取时间组件
  const hours = String(date.getUTCHours()).padStart(2, '0')
  const minutes = String(date.getUTCMinutes()).padStart(2, '0')
  const seconds = String(date.getUTCSeconds()).padStart(2, '0')

  // 返回格式化字符串
  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`
}
onUnmounted(() => {
  clearInterval(countdownInterval)
  clearInterval(waitInterval)
  countdownInterval = null
  waitInterval = null
})
</script>
<style lang="scss" scoped>
.page-content {
  .content-main {
    position: relative;
    text-align: center;
    width: 100%;
    .img-box {
      width: 352px;
    }
    .hour-box {
      position: absolute;
      top: 44%;
      transform: translateY(-50%);
      left: 118px;
      font-size: 25px;
      font-weight: 500;
      color: #290404;
    }
    .minite-box {
      position: absolute;
      top: 44%;
      transform: translateY(-50%);
      left: 180px;
      font-size: 25px;
      font-weight: 500;
      color: #290404;
    }
    .second-box {
      position: absolute;
      top: 44%;
      transform: translateY(-50%);
      left: 244px;
      font-size: 25px;
      font-weight: 500;
      color: #290404;
    }
    .btn-box {
      position: absolute;
      top: 44%;
      transform: translateY(-50%);
      left: 294px;
      font-size: 16px;
      line-height: 20px;
      width: 47px;
      color: #fff;
    }
  }
}
</style>
