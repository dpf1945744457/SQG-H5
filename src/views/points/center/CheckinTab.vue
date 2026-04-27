<template>
  <div>
    <div class="checkin-container  h-auto rounded-[8px] relative">
      <!-- 头部提示 -->
      <div class="top flex items-center justify-between relative z-10">
        <div class="vip-tip-left flex flex-col items-center text-[16px] w-[40%] mt-0.5 ml-0.5">
          <img src="@/assets/images/points/tip.png" alt="" class="w-[80%] h-full object-contain">
        </div>

        <!-- <div class="vip-tip-right absolute bg-[#fff5ea] rounded-[8px] flex 
          items-center gap-0.5 cursor-pointer whitespace-nowrap p-0.5"
          style="border-bottom-right-radius: 0px;"
          v-if="!userStore.info?.hasVip"
          @click="handleVipClick"
        >
          <img src="@/assets/images/points/vip.png" alt="" class="w-2 h-2 object-contain">
          <span class="text-[#333] text-[10px]">开通闪趣购会员 签到赚</span>
          <span class="text-[#ff9104] text-[10px] font-bold">6倍积分</span>
          <van-icon name="play" size="14" />
        </div> -->
      </div>

      <!-- 签到天数提示 -->
      <div class="checkin-day px-[10px] mt-[10px]">
        <div class="text-[#929292] text-[11px] mb-1">
          已连续签到<span class="text-[#ff8d02] font-medium mx-0.5">{{ consecutiveDays }}</span>天
        </div>

        <ul class="card-ul flex gap-1 overflow-x-auto bg-white">
          <li class="card-li flex-shrink-0 flex flex-col items-center" 
            v-for="item in checkinCardList" :key="item.id"
          >
            <div 
              class="checkin-item bg-[#fff9f4] rounded-[6px] py-1 px-0.5 flex flex-col items-center"
              :class="item.title === '今日' 
                  ? 'border border-dashed border-[#ff7a00]' 
                  : 'border border-dashed border-transparent'"
            >
              <div class="text-[#ff3b30] text-[12px] font-bold">+{{ item.points }}</div>
              <img :src="checkinImages[item.type]" alt="" class="w-[28px] h-[28px] object-contain mt-0.5">
            </div>
            <div class="text-[#6b6767] text-[10px] my-0.5"
              :class="item.title !== '今日' ? 'text-[#333333] opacity-60' : 'text-[#FF8D02] opacity-50'"
            >
              {{ item.title }}
            </div>
          </li>
        </ul>
      </div>
    </div>

    <!-- 签到按钮 -->
    <div class="mt-2">
      <div
        :class="[
          'w-full rounded-[40px] py-1 h-[30px] leading-[30px] text-center text-[14px] font-bold ',
          disabled
            ? 'bg-[#d9d9d9] text-[#999]'
            : 'bg-[linear-gradient(to_right,#ffae3d_0%,#ff762b_100%)] text-white'
        ]"
        @click="handleSignInClick"
      >
        {{ disabled? '已签到' : '签到领积分' }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import checkin1 from '@/assets/images/points/checkin_1.png'
import checkin2 from '@/assets/images/points/checkin_2.png'
import checkin3 from '@/assets/images/points/checkin_3.png'
import { useUserStore } from '@/stores'
import { Toast } from 'vant'
import { checktheWeek, getTodayWeekEn } from '@/utils/date'
import { getUserSignDayApi, getSignListApi, postUserStartSignApi, getTodayInfoApi } from '@/api/points/checkin'


const emit = defineEmits(['signin-success'])


const userStore = useUserStore()
const router = useRouter()
const checkinImages = {
  'checkin_1': checkin1,
  'checkin_2': checkin2,
  'checkin_3': checkin3
}
const WEEK_ORDER = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday'
]
// 添加计算属性
const disabled = computed(() => {
  if(checkinCardList.value.length === 0) return true
  const todayItem = checkinCardList.value.find(item => item.id === today.value)
  return todayItem?.isCheck === true
})
// console.log(111, JSON.stringify(userStore.info, null, 2));



// 签到数据---------------------------------
const isVip = ref(false)
const consecutiveDays = ref(0)
const checkinCardList = ref([])
const today = ref('')
const initCheckinData = async () => {
  try {
    const res = await getUserSignDayApi()
    const res2 = await getTodayInfoApi()
    const res3 = await getSignListApi()
    const obj = {
      consecutiveDays: res.data,   //连续几天
      today: res2.data,  //当天英文
      ...res3.data,
    }
    // console.log(111, JSON.stringify(res3.data, null, 2));
    
    
    consecutiveDays.value = obj.consecutiveDays
    today.value = obj.today
    isVip.value = obj.isVip
    checkinCardList.value = WEEK_ORDER
      .filter(key => obj[key])
      .map(key => {
        const { isCheck, value } = obj[key]
        return {
          id: key,
          title: checktheWeek(key),
          points: value,
          isCheck: isCheck,
          type: isCheck
            ? 'checkin_1'
            : key === 'Sunday'
              ? 'checkin_3'
              : 'checkin_2'
        }
      })
    // console.log('签到数据=>', JSON.stringify(checkinCardList.value, null, 2));
  } catch (error) {
    console.error('获取签到数据失败:', error)
  }
}
const handleSignInClick = async () => {   //点击签到
  if(disabled.value) return

  try {
    const res = await postUserStartSignApi({
      signDate: today.value,
      taskId: '2'
    })
    if(res.data){
      Toast.success('签到成功')
      initCheckinData()

      emit('signin-success')
    }else {
      Toast.fail('签到失败')
    }
  } catch (error) {
    console.log(error);
    
    // Toast.fail('签到失败:', error)
  }
}


// 跳转会员中心------------------------------
const handleVipClick = () => {
  // proxy.$sendMessageToApp('jumpPage', { 
  //   jumpUrl: route.query.from,
  //   query: { noTab: false }
  // })
  router.push('/member')
}


// 初始化---------------------------------
onMounted(() => {
  initCheckinData()
})
defineExpose({
  initCheckinData
})
</script>


<style scoped lang="scss">
.checkin-container {
  background: url('@/assets/images/points/checkin_bg.png') no-repeat top center;
  background-size: 100% 100%;
  position: relative;
  overflow: hidden;

  .vip-tip-right {
    top: -10px;
    right: 0;
    padding-bottom: 5px;
    padding-top: 15px;
    &::before {
      content: '';
      position: absolute;
      left: -12px;
      top: -10px;
      width: 25px;
      height: 100%;
      background-color: #fff5ea;
      z-index: -1;
      clip-path: ellipse(50px 60% at 100% 50%);
      transform: rotate(-30deg);
      border-radius: 10px;
      border-top-left-radius: 0px;
      transform-origin: center;
    }
  }
}
</style>