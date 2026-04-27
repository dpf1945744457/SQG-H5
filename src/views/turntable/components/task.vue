<template>
    <div class="w-full p-[14px]">
        <div class="bg-[url('@/assets/images/turntable/taskBg.png')] bg-[length:100%_200px] bg-no-repeat w-full flex flex-col items-center px-[12px] py-[16px] border-[0.8px] border-solid border-[#876E6F] rounded-[18px]">
            <div class="text-gradient-warm font-['BiaoTiHei-Regular'] text-[22px] mb-[12px]">做任务 领积分</div>
            <div v-for="item in showTaskList" :key="item.name" class="flex flex-row items-center bg-[#151111] rounded-[10px] w-full px-[10px] py-[16px] justify-between mb-[10px]">
                <div class="flex flex-row items-center">
                    <img :src="item.icon" alt="" class="w-[34px] h-[34px] mr-[6px]">
                    <div class="flex flex-col">
                        <p class="text-[14px] text-[#FEBE96] leading-[22px] mb-[2px]">{{ item.taskTitle }}({{ item.completeCount }}/{{ item.validCount }})</p>
                        <p class="text-[12px] text-[#735646] leading-[22px]">+{{ item.rewardValue }}积分</p>
                    </div>
                </div>
                <div class="text-[12px] text-[#8B3C2F] w-[80px] h-[30px] leading-[30px] text-center btn rounded-[16px]" @click="!isTaskCompleted(item) && handleTaskClick(item)">{{ isTaskCompleted(item) ? '已完成' : '做任务' }}</div>
            </div>
            <div class="text-[#FEBE96] text-[12px]" @click="showModel=true">更多积分待领取></div>
        </div>
    </div>
    <van-popup
        v-model:show="showModel"
        round
        @close="cancelTask"
        position="bottom"
        :style="{ height: '70%', overflow: 'visible' }"
    >
        <taskDialog :earnTaskList="earnTaskList" @cancelTask="cancelTask" />
    </van-popup>
</template>
<script setup>
import { ref, watch } from 'vue';
import { useRouter } from 'vue-router'
import taskDialog from './taskDialog.vue';
const router = useRouter()
const emit = defineEmits(['closeDialog'])
const { proxy } = getCurrentInstance()
const props = defineProps({
    earnTaskList: Array,
    showTaskList: Array,
    show: Boolean
})
const isTaskCompleted = (task) => {return task.completeCount >= task.validCount}
const showModel = ref(false)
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

const cancelTask = () => {
    showModel.value = false;
    emit('closeDialog');
}

watch(() => props.show, (newVal) => {
    if(newVal){
        showModel.value = true;
    }
})
</script>
<style scoped>
div{
    box-sizing: border-box;
}
.text-gradient-warm {
  background: linear-gradient(to bottom, #F3B69A, #F7EADB);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  filter: drop-shadow(0 1px 1px rgba(0, 0, 0, 0.3));
}
.btn{
    background-image: linear-gradient(to right, #FFE8CC 0%, #FFC68B 100%);
    font-weight: bold;
}
</style>