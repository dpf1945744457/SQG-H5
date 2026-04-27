<template>
  <van-popup v-model:show="showPopup" closeable position="bottom" safe-area-inset-bottom round>
    <div class="agreementPopup pt-[20px] pb-[10px] px-[25px] bg-[#F5F5F5] rounded-[12px]">
      <div class="agreementText flex justify-center items-center font-medium text-[18px] text-[#333333] mb-[16px]">查看协议
      </div>
      <div class="agreementTab bg-[#F5F5F5]">
        <div class="agreement-buttons-container flex flex-col gap-[8px]" ref="containerRef">
          <!-- 第一行 -->
          <div class="agreement-buttons-row flex flex-wrap gap-[8px] items-center" ref="firstRowRef">
            <div v-for="(item, index) in firstRowAgreements" :key="item.key" ref="buttonRefs"
              class="agreement-button bg-[#FFFFFF] rounded-[20px] px-[16px] py-[8px] font-normal text-[14px] text-[#999999] whitespace-nowrap cursor-pointer transition-all duration-300 border border-transparent"
              :class="{ 'active': selectedAgreement === item.key }" @click="selectAgreement(item.key)">
              {{ item.label }}
            </div>
            <!-- 展开按钮（仅在未展开且有剩余协议时显示） -->
            <div v-if="!isExpanded && hasMoreAgreements"
              class="agreement-toggle-button bg-[#FFFFFF] rounded-[50%] w-[32px] h-[32px] flex items-center justify-center cursor-pointer transition-all duration-300"
              @click="toggleExpand">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M3 4.5L6 7.5L9 4.5" stroke="#999999" stroke-width="1.5" stroke-linecap="round"
                  stroke-linejoin="round" />
              </svg>
            </div>
          </div>
          <!-- 第二行（仅在展开时显示） -->
          <div v-if="isExpanded && secondRowAgreements.length > 0"
            class="agreement-buttons-row flex flex-wrap gap-[8px] items-center">
            <div v-for="(item, index) in secondRowAgreements" :key="item.key"
              class="agreement-button bg-[#FFFFFF] rounded-[20px] px-[16px] py-[8px] font-normal text-[14px] text-[#999999] whitespace-nowrap cursor-pointer transition-all duration-300 border border-transparent"
              :class="{ 'active': selectedAgreement === item.key }" @click="selectAgreement(item.key)">
              {{ item.label }}
            </div>
            <!-- 收起按钮 -->
            <div
              class="agreement-toggle-button bg-[#FFFFFF] rounded-[50%] w-[32px] h-[32px] flex items-center justify-center cursor-pointer transition-all duration-300"
              @click="toggleExpand">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M3 7.5L6 4.5L9 7.5" stroke="#999999" stroke-width="1.5" stroke-linecap="round"
                  stroke-linejoin="round" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div class="mt-[20px] mb-[10px]">
        <van-button round block color="#fc3438" style="font-size: 15px;" @click="handleConfirm">
          我已知晓并同意
        </van-button>
      </div>
      <!-- <div class="text-[18px] text-center text-[#666]" @click="handleCancel">
        暂不同意
      </div> -->
    </div>
  </van-popup>
</template>

<script setup>
import { ref, computed, watch, nextTick, onMounted, onUnmounted } from 'vue'
import { sendMessageToApp } from '@/utils/appBridge'

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  },
  protocolList: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['update:modelValue', 'confirm', 'cancel'])

// 弹窗显示状态 - 使用计算属性同步 v-model
const showPopup = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})

// DOM 引用
const containerRef = ref(null)
const firstRowRef = ref(null)
const buttonRefs = ref([])

// 协议按钮相关
const isExpanded = ref(false)
const selectedAgreement = ref(null)
const firstRowCount = ref(0) // 第一行能显示的按钮数量

// 协议列表 - 从 protocolList 中动态获取
const agreementList = computed(() => {
  return props.protocolList.map((item, index) => ({
    key: index,
    label: item.name,
    url: item.url
  }))
})

// 计算第一行能显示的协议数量
const calculateFirstRowCount = async () => {
  if (!firstRowRef.value || agreementList.value.length === 0) {
    firstRowCount.value = 0
    return
  }

  await nextTick()

  const container = containerRef.value
  if (!container) {
    firstRowCount.value = 0
    return
  }

  const containerWidth = container.offsetWidth
  const toggleButtonWidth = 40 // 展开按钮宽度（32px + gap 8px）
  const gap = 8 // 按钮之间的间距
  // 未展开时需要为展开按钮预留空间，展开时不需要
  const availableWidth = isExpanded.value
    ? containerWidth
    : containerWidth - toggleButtonWidth - gap

  let count = 0
  let totalWidth = 0

  // 临时创建按钮来测量宽度
  const tempButton = document.createElement('div')
  tempButton.className = 'agreement-button'
  tempButton.style.position = 'absolute'
  tempButton.style.visibility = 'hidden'
  tempButton.style.whiteSpace = 'nowrap'
  tempButton.style.padding = '8px 16px'
  tempButton.style.fontSize = '14px'
  document.body.appendChild(tempButton)

  for (let i = 0; i < agreementList.value.length; i++) {
    tempButton.textContent = agreementList.value[i].label
    const buttonWidth = tempButton.offsetWidth + gap

    if (totalWidth + buttonWidth <= availableWidth) {
      totalWidth += buttonWidth
      count++
    } else {
      break
    }
  }

  document.body.removeChild(tempButton)
  firstRowCount.value = Math.max(1, count)
}

const firstRowAgreements = computed(() => {
  if (isExpanded.value) {
    return agreementList.value.slice(0, firstRowCount.value)
  }
  return agreementList.value.slice(0, firstRowCount.value)
})

const secondRowAgreements = computed(() => {
  if (!isExpanded.value) {
    return []
  }
  return agreementList.value.slice(firstRowCount.value)
})

const hasMoreAgreements = computed(() => {
  return agreementList.value.length > firstRowCount.value
})

// 选择协议并打开新页面
const selectAgreement = (key) => {
  selectedAgreement.value = key
  // 找到对应的协议
  const agreement = agreementList.value.find(item => item.key === key)
  if (agreement && agreement.url) {
    // 使用 sendMessageToApp 打开新页面
    sendMessageToApp('otherWebView', {
      url: agreement.url
    })
  }
}

// 切换展开/收起
const toggleExpand = () => {
  isExpanded.value = !isExpanded.value
  nextTick(() => {
    calculateFirstRowCount()
  })
}

watch(isExpanded, () => {
  nextTick(() => {
    calculateFirstRowCount()
  })
})

const handleConfirm = () => {
  emit('confirm')
}

const handleCancel = () => {
  emit('cancel')
  emit('update:modelValue', false)
}

watch(() => props.protocolList, (newList) => {
  if (newList && newList.length > 0) {
    // 默认不选中任何协议
    // 如果之前选中的协议不在新列表中，清除选中状态
    if (selectedAgreement.value !== null && !agreementList.value.find(item => item.key === selectedAgreement.value)) {
      selectedAgreement.value = null
    }
    nextTick(() => {
      calculateFirstRowCount()
    })
  } else {
    selectedAgreement.value = null
    firstRowCount.value = 0
  }
}, { immediate: true })

watch(() => props.modelValue, (newValue) => {
  if (newValue) {
    nextTick(() => {
      calculateFirstRowCount()
    })
  }
})

let resizeObserver = null

onMounted(() => {
  nextTick(() => {
    calculateFirstRowCount()
  })

  if (containerRef.value && window.ResizeObserver) {
    resizeObserver = new ResizeObserver(() => {
      calculateFirstRowCount()
    })
    resizeObserver.observe(containerRef.value)
  }
})

onUnmounted(() => {
  if (resizeObserver) {
    resizeObserver.disconnect()
  }
})
</script>

<style lang="scss" scoped>
.agreementPopup {
  .agreement-button {
    &.active {
      color: #FF393B;
    }

    &:active {
      opacity: 0.8;
    }
  }

  .agreement-toggle-button {
    &:active {
      opacity: 0.8;
    }
  }
}
</style>
