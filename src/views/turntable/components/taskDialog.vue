<template>
    <div class="task-list-popup px-[10px]">
        <van-icon class="popup-close" name="clear" size="22" color="rgba(255,255,255,0.6)"
            @click="cancel" />
        <img class="popup-img" :src="Task_Top" alt="">
        <div class="popup-title">日常任务</div>
        <div class="popup-content" v-if="earnTaskList.length > 0">
            <div class="task-item flex items-center justify-between px-[5px] py-[15px] " v-for="item in earnTaskList"
                :key="item.taskId" @click="handleTaskClick(item)">
                <div class="task-left flex items-center">
                    <img :src="item.icon" class="w-[34px] h-[34px] object-contain mr-[8px]" alt="">
                    <div class="flex flex-col gap-[8px]">
                        <div class="text-[14px] text-[#333333]">
                            <span>{{ item.taskTitle }}</span>
                            <span>({{ item.completeCount }}/{{ item.validCount }})</span>
                        </div>
                        <div class="text-[12px] text-[#FFA85C]">
                            <span>+{{ item.rewardValue }}积分</span>
                        </div>
                    </div>
                </div>
                <div class="task-right rounded-[4px] text-[#8B3C2F] mt-0.5
                  text-[12px] font-medium  py-1 px-2 flex items-center justify-center" :class="isTaskCompleted(item)
                    ? 'bg-[#d9d9d9] text-[#999] cursor-not-allowed shadow-none'
                    : 'bg-[#FDDBAD] cursor-pointer'" @click="!isTaskCompleted(item) && handleTaskClick(item)">
                    {{ isTaskCompleted(item) ? '已完成' : '做任务' }}
                </div>
            </div>
        </div>
    </div>
</template>


<script setup>
import { useRouter } from 'vue-router'
import Task_Top from '@/assets/images/points/member/task_top.png'
const { proxy } = getCurrentInstance()
const router = useRouter()
defineProps({
    earnTaskList: Array
})

const emit = defineEmits(['cancelTask'])

const cancel = () => {
    emit('cancelTask')
}

const isTaskCompleted = (task) => { return task.completeCount >= task.validCount }
const handleTaskClick = (task) => {  // 处理任务点击
    const type = task.flag
    if (type === 'HOME_PAGE') {
        proxy.$sendMessageToApp('jumpPage', { jumpUrl: '/' })
        router.replace('/')
    } else if (type === 'VIP_PAGE') {
        proxy.$sendMessageToApp('jumpPage', { jumpUrl: '/member' })
        router.replace('/member')
    } else {
        console.log('其他。。。');
    }
}
</script>


<style scoped lang="scss">
  :deep(.van-overlay) {
    background: rgba(0,0,0,0.6) !important;
  }
    .task-list-popup{
      height: 100%;
      padding: 20px 15px 20px;
      box-sizing: border-box;
      background: linear-gradient(to bottom, #FEE3C2 0%, #FFF6EB 100%);
      display: flex;
      flex-direction: column;
      position: relative;
      border-top-left-radius: 20px;
      border-top-right-radius: 20px;
      
      .popup-close {
        position: absolute;
        top: -30px;
        right: 10px;
      }
      .popup-img {
        position: absolute;
        top: -100px;
        left: 50%;
        transform: translateX(-50%);
        width: 60%;
        height: auto;
        object-fit: contain;
      }
      .popup-title {
        text-align: left;
        font-size: 16px;
        color: #333;
      }
      .popup-content {
        background: #fff;
        border-radius: 8px;
        padding: 10px;
        flex: 1;
        overflow-y: auto;
        .task-item {
          border-bottom: 0.5px solid rgba(51, 51, 51, 0.1);
          &:last-child {
            border-bottom: none !important;
          }
        }
      }
    }


</style>