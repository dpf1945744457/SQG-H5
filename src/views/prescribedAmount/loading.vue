<template>
  <div class="prescribed-loading-page">
    <img class="prescribed-img" src="@/assets/images/loading.gif" />
    <div class="loading-text text-[16px] mb-[9px]">资方匹配中</div>
    <div class="down-icon flex flex-col items-center">
      <img :src="prescribedImages.down1" alt="" />
      <img :src="prescribedImages.down2" alt="" />
    </div>
    <div
      v-for="(item, index) in filteredProgressItems"
      :key="index"
      class="progress-item flex justify-between items-center pl-[20px] pr-[20px] mt-[15px] mb-[15px] ml-[30px] mr-[30px]"
      :class="{ 'fade-in': item.show }"
    >
      <div>{{ item.text }}</div>
      <van-circle
        v-if="item.show"
        v-model:current-rate="item.currentRate"
        :rate="item.targetRate"
        :speed="speed"
        size="20px"
        color="#20b372"
      >
        <van-icon v-if="item.currentRate < 100" name="clock-o" />
        <van-icon v-else name="success" color="#07c160" />
      </van-circle>
    </div>
  </div>
</template>

<script setup>
import prescribedImages from './prescribedImages.js'
import { useRouter } from 'vue-router'
import { loanInfo, quotaInfo } from '@/api/prescribed'
import { useUserStore } from '@/stores'

const userStore = useUserStore()
const router = useRouter()
const route = useRoute()

// 动画速度和持续时间
const speed = 100
const duration = 1000

// 进度项数据
const progressItems = reactive([
  {
    text: '实名信息检测',
    currentRate: 0,
    targetRate: 0,
    show: false
  },
  {
    text: '银行卡信息检测',
    currentRate: 0,
    targetRate: 0,
    show: false
  },
  {
    text: '基础信息检测',
    currentRate: 0,
    targetRate: 0,
    show: false
  },
  {
    text: '风控审批',
    currentRate: 0,
    targetRate: 0,
    show: false
  },
  {
    text: '资金匹配中',
    currentRate: 0,
    targetRate: 0,
    show: false
  }
])

const applyStatus = ref('WAIT')
let hasNavigated = false

// 获取额度状态
const getLoanInfo = async () => {
  const { data } = await loanInfo()
  applyStatus.value = data.applyStatus
  // 开始动画
  startAnimation()
  return data
}

// 获取额度状态
const getQuotaInfo = async () => {
  const res = await quotaInfo({
    customerId: userStore.info.id,
    channelId: ''
  })
  if (!res.data || JSON.stringify(res.data) === '{}') {
    getLoanInfo()
  } else {
    const stateMap = {
      0: 'AUDIT',
      1: 'AUDITPASS',
      2: 'AUDITFAIL',
      3: 'PENDINGLOAN',
      4: 'AMOUNTDUE'
    }
    const status = stateMap[res.data.state]
    if (status) {
      applyStatus.value = status
    }
    // 开始动画
    startAnimation()
  }
}

const filteredProgressItems = computed(() => {
  console.log('applyStatus.value', applyStatus.value)
  console.log('route.query.type', route.query.type)
  // 绑卡后和开完会员后的loading页只展示三个
  if (
    ['WAIT', 'AUDIT', 'AUDITPASS'].includes(applyStatus.value) &&
    route.query.type !== 'urgeMore'
  ) {
    return progressItems.slice(0, 3)
  }
  return progressItems
})

const startAnimation = () => {
  // 按顺序显示进度项
  filteredProgressItems.value.forEach((item, index) => {
    setTimeout(() => {
      item.show = true
      item.targetRate = 100
    }, index * duration)
  })
}

const handleProgressComplete = newRates => {
  // 防止重复跳转
  if (hasNavigated) return

  // 检查是否所有进度条都达到100
  const allFinished = newRates.every(rate => rate === 100)
  if (allFinished && newRates.length === filteredProgressItems.value.length) {
    hasNavigated = true
    // 延迟一小段时间确保动画完全结束再跳转
    setTimeout(() => {
      // 判断状态，跳转不同页面
      if (applyStatus.value === 'WAIT') {
        router.replace('/prescribedAmount/activate')
      } else if (applyStatus.value === 'ACTIVATION') {
        router.replace('/prescribedAmount')
      } else if (['AUDIT', 'AUDITPASS', 'AUDITFAIL', 'PENDINGLOAN'].includes(applyStatus.value)) {
        if (route.query?.type === 'urgeMore') {
          router.replace('/prescribedAmount/lending-institutions')
        } else {
          router.replace('/prescribedAmount')
        }
      }
    }, 500)
  }
}

// 监听所有进度条是否都已完成
watch(() => filteredProgressItems.value.map(item => item.currentRate), handleProgressComplete, {
  deep: true
})

onMounted(() => {
  // 先获取数据
  getQuotaInfo()
})
</script>

<style lang="scss" scoped>
.prescribed-loading-page {
  width: 100%;
  height: 100%;
  overflow-y: auto;
  background-color: #fff;
}
.prescribed-img {
  width: 200px;
  height: 200px;
  display: block;
  margin: 40px auto 24px;
}

.loading-text {
  color: #b4b4b4;
  text-align: center;
}
.down-icon {
  > img {
    width: 15px;
    height: 8px;
  }
}

.progress-item {
  border-radius: 45px;
  height: 46px;
  background: #fff;
  box-shadow: 0px 0px 8px 0px rgba(105, 131, 223, 0.25);
  border-radius: 49px;

  // 初始状态：透明度为0
  opacity: 0;

  // 添加过渡效果，时间与van-circle动画时间一致
  transition: opacity 1s ease-in-out;

  > div {
    font-size: 14px;
    font-weight: 500;
  }
  :deep(.van-circle) {
    .van-icon {
      margin-top: 3px;
    }
  }
}

// 显示时的样式：透明度为1
.progress-item.fade-in {
  opacity: 1;
}
</style>
