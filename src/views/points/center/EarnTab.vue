<template>
  <div class="earn-container  bg-white rounded-[8px]">
    <div 
      v-for="task in earnTaskList" 
      :key="task.taskId"
      class="earn-item flex items-center justify-between p-1 border-b border-[#f0f0f0] last:border-0"
    >
      <div class="flex flex-col gap-1">
        <div class="text-[#333] text-[14px] font-medium flex items-center gap-0.5">
          <span>{{ task.taskTitle }}</span>
          <span>({{ task.completeCount }}/{{ task.validCount }})</span>
        </div>
        <div class="bg-[#fff5ea] rounded-[12px] p-0.5 flex items-center gap-0.5 w-fit">
          <img src="@/assets/images/points/gold.png" alt="" class="w-2 h-2 object-contain">
          <span class="text-[#ff9a0c] text-[13px] font-bold">+{{ task.rewardValue }}积分</span>
        </div>
      </div>
      <div 
        class="rounded-[12px] text-white mt-0.5
           text-[12px] font-medium shadow-md py-0.5 px-1.5 flex items-center justify-center"
        :class="isTaskCompleted(task)
          ? 'bg-[#d9d9d9] text-[#999] cursor-not-allowed shadow-none'
          : 'bg-[linear-gradient(to_right,#ffae3d_0%,#ff762b_100%)] cursor-pointer active:opacity-90'"
        @click="!isTaskCompleted(task) && handleTaskClick(task)"
      >
        {{ isTaskCompleted(task) ? '已完成' : '做任务' }}
      </div>
    </div>
  </div>
</template>


<script setup>
import { onMounted, ref } from 'vue'
import { sendMessageToApp } from '@/utils/appBridge'
import { getUserPointTaskListApi } from '@/api/points/checkin'
import { useRouter } from 'vue-router'


const router = useRouter()
const { proxy } = getCurrentInstance()

// 赚积分任务列表
const earnTaskList = ref([])
const initTaskList = async () => {
  try {
    const res = await getUserPointTaskListApi()
    earnTaskList.value = res.data
    // console.log(222, JSON.stringify(earnTaskList.value, null, 2));
  } catch (error) {
    console.error('获取赚积分任务列表失败:', error)
  }
}
const isTaskCompleted = (task) => {    // 判断是否已完成
  return task.completeCount >= task.validCount
}


// 处理任务点击
const handleTaskClick = (task) => {
  // console.log(111, JSON.stringify(task, null, 2));
  // return
  const type = task.flag
  if(type === 'HOME_PAGE'){
    proxy.$sendMessageToApp('jumpPage', { jumpUrl: '/' })
    router.replace('/')
  }else if(type === 'VIP_PAGE'){
    proxy.$sendMessageToApp('jumpPage', { jumpUrl: '/member' })
    router.replace('/member')
  }else {
    console.log('其他。。。');
  }
  return
  const params = new URLSearchParams(task.url.split('?')[1])
  const categoryId = Number(params.get('categoryId')) || 1
  // 1. 先设置 localStorage（作为备用）
  localStorage.setItem('activeCategory', `${categoryId}`)
  // 2. 使用 runJS 跨窗体直接在首页执行代码
  proxy.$sendMessageToApp('runJS', {
    effect: '/',  // 指定在首页 webview 执行
    func: `runJS_switchHomeCategory(${categoryId})`
  })
  proxy.$sendMessageToApp('jumpPage', { jumpUrl: '/' })
  router.replace('/')
}



onMounted(()=> {
  initTaskList()
})
defineExpose({
  initTaskList
})
</script>


<style scoped lang="scss">
</style>