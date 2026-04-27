<template>
  <div class="points-mall-page flex h-full flex-col bg-[#f8f8f8] box-border relative">
    <div class="pointsRule absolute top-[98px] right-0 w-[23px] h-[100px]" @click="router.push('/points/rules')"></div>
    <div class=" mt-[104px] mx-[25px]">
      <div class=" text-[24px] text-[#ffffff] leading-[22px]">
        我的积分
      </div>
      <div class=" flex mt-[20px]">
        <div class=" text-[24px] text-[#ffffff] leading-[22px] mr-[4px]">{{ myPointsValue || 0 }}</div>
        <div
          class="arrowIcon w-[22px] h-[22px] rounded-full flex items-center justify-center text-[#FE6D2D] text-[16px]"
          @click="router.push('/points/detail')">
          <van-icon name="arrow" />
        </div>

      </div>
    </div>

    <!-- 专享权益和积分商城 -->
    <div class="my-tabs flex-1 " :style="{ '--tab-bg-color': '#ffb867' }">
      <van-tabs class="tabs" v-model:active="activeTab">
        <van-tab title="积分兑换" name="specialRights">
          <!-- 积分兑好物/积分兑道具 -->
          <points-product-section />
        </van-tab>

        <van-tab title="积分任务" name="integralMall">
          <div class="clockIn w-[347px] h-[206px]">
            <div class="flex items-center justify-between pt-[5px] px-[11px]">
              <div class="text-[14px] text-[#FFFFFF] leading-[22px]">已连续签到<span class=" text-[#FF4518] font-bold">{{
                signInDaysValue || 0 }}</span>天</div>
              <div class="text-[12px] text-[#999999] leading-[22px]">每连续签到7天，可获得额外积分</div>
            </div>
            <!-- 打卡区 -->
            <div class="checkin-content gap-[5px] px-[11px] mt-[30px]">
              <div v-for="item in checkinCardList" :key="item.id" class="flex flex-col items-center"
                @click="handleSignInClickFn(item)">
                <div class="flex flex-col items-center  rounded-[6px] px-[10px] py-[8px] mb-[6px]"
                  :class="item.id === 'Sunday' ? 'content-item' : (item.isCheck ? 'bg-[#FFE8E7]' : 'bg-[#F1F3F4]')">
                  <img class="w-[20px] h-[20px]" :src="item.type" alt="">
                  <span class="money text-[12px] text-[#793510] leading-[16px] font-bold">{{ item.points }}</span>
                </div>
                <div class="font-medium text-[12px] leading-[16px] whitespace-nowrap"
                  :class="item.isCheck ? 'text-[#333333]' : 'text-[#999999]'">
                  {{ item.title }}
                </div>
              </div>
            </div>

            <div
              class="signInNow mt-[20px] mx-[53px]  px-[82px] py-[10px] flex items-center justify-center font-medium text-[14px] text-white leading-[16px] rounded-[34px] cursor-pointer"
              :class="{ 'signInNow--disabled': todayCheckinItem?.isCheck }" @click="handleSignInNowFn">
              {{ todayCheckinItem?.isCheck ? '已签到' : '立即签到' }}
            </div>
          </div>
          <!-- 任务列表 -->
          <div class="flex flex-col bg-[#fff] py-[15px] px-[10px] rounded-[8px] mt-[10px]"
            v-if="earnTaskList.length > 0">
            <div class="flex items-center justify-between mb-[15px]">
              <div class="flex items-center text-[#333333]">
                <span class="inline-block w-[4px] h-[14px] bg-[linear-gradient(180deg,#FB945C_0%,#FFFFFF_100%)]"></span>
                <span class="text-[16px] font-bold ml-[5px]">做任务赚积分</span>
              </div>
              <div class="flex items-center" @click="openTaskListFn">
                <span class="text-[12px] text-[#000]">更多积分待领取</span>
                <van-icon name="arrow" size="10" color="#000" />
              </div>
            </div>
            <div class="task-list flex flex-col" v-if="showTaskList.length > 0">
              <div class="task-item flex items-center justify-between px-[5px] py-[5px]" v-for="item in showTaskList"
                :key="item.taskId">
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
                        text-[12px] font-medium py-1 px-2 flex items-center justify-center" :class="isTaskCompleted(item)
                          ? 'bg-[#d9d9d9] text-[#999] cursor-not-allowed shadow-none'
                          : 'bg-[#FDDBAD] cursor-pointer'" @click="!isTaskCompleted(item) && handleTaskClick(item)">
                  {{ isTaskCompleted(item) ? '已完成' : '做任务' }}
                </div>
              </div>
            </div>
          </div>
        </van-tab>
      </van-tabs>
    </div>
    <LoginPopup v-if="!userStore.info"></LoginPopup>
    <!-- 任务弹窗 -->
    <van-popup v-model:show="showTaskListPopup" round position="bottom" :style="{ height: '70%' }">
      <template #default>
        <div class="task-list-popup px-[10px]">
          <van-icon class="popup-close" name="clear" size="22" color="rgba(255,255,255,0.6)"
            @click="showTaskListPopup = false" />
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
    </van-popup>
  </div>
</template>


<script setup>
import { computed, onMounted, watch } from 'vue'
import { useUserStore } from '@/stores'
import { useRoute, useRouter } from 'vue-router'
import { postUserPointApi, getUserPointTaskListApi, getUserSignDayApi, getTodayInfoApi, getSignListApi, postUserStartSignApi, } from '@/api/points/checkin'
import { checktheWeek } from '@/utils/date'
import { Toast } from 'vant'
import LoginPopup from '@/components/LoginPopup'
import PointsProductSection from '@/components/PointsProductSection/index'

import Checkin1 from '@/assets/images/points/signedInIcon.png'
import Checkin11 from '@/assets/images/points/notSignedInIcon.png'
import Task1 from '@/assets/images/points/member/task1.png'
import Task2 from '@/assets/images/points/member/task2.png'

const userStore = useUserStore()
const route = useRoute()
const router = useRouter()
const { proxy } = getCurrentInstance()
const vipDict = proxy.$global.vipDict
// 判断登录
const loginValid = callback => {
  if (userStore.info) {
    callback()
  } else {
    proxy.appLogin()
  }
}

// 签到数据----------------------
/** 我的积分 */
const myPointsValue = ref('0')
/** 立即签到（已连签天数展示） */
const signInDaysValue = ref('0')
const initUserPointsFn = async () => {  //查询用户积分
  if (!userStore.info) return
  try {
    const res = await postUserPointApi()
    myPointsValue.value = res.data
  } catch (error) {
    console.error('获取用户积分失败:', error)
  }
}

const isVip = ref(false)
const consecutiveDays = ref(0)
const today = ref('')
const checkinCardList = ref([])
const initCheckinDataFn = async () => {
  if (!userStore.info) return

  try {
    initUserPointsFn()
    const res = await getUserSignDayApi()
    const res2 = await getTodayInfoApi()
    const res3 = await getSignListApi()
    const obj = {
      consecutiveDays: res.data,   //连续几天
      today: res2.data,  //当天英文
      ...res3.data,
    }


    signInDaysValue.value = obj.consecutiveDays || 0
    today.value = obj.today
    isVip.value = obj.isVip
    checkinCardList.value = proxy.$global.WEEK_ORDER
      .filter(key => obj[key])
      .map(key => {
        const { isCheck, value } = obj[key]
        return {
          id: key,
          title: isCheck ? '已签到' : checktheWeek(key),
          points: `+${value}`,
          isCheck: isCheck,
          type: key === 'Sunday'
            ? (isCheck ? Checkin1 : Checkin11)
            : (isCheck ? Checkin1 : Checkin11)
        }
      })
  } catch (error) {
    console.error('获取签到数据失败:', error)
  }
}

const todayCheckinItem = computed(() =>
  checkinCardList.value.find(item => item.id === today.value)
)
const handleSignInClickFn = async (item) => {
  if (item.id !== today.value) return
  if (item.isCheck) {
    Toast.fail('今日已签到')
    return
  }

  try {
    const res = await postUserStartSignApi({
      signDate: today.value,
      taskId: '2'
    })
    if (res.data) {
      Toast.success('签到成功')
      initCheckinDataFn()
    } else {
      Toast.fail('签到失败')
    }
  } catch (error) {
    console.log(error);
  }
}
/** 立即签到按钮：复用当日签到逻辑 */
const handleSignInNowFn = () => {
  if (!userStore.info) {
    Toast.fail('请先登录')
    return
  }
  const item = todayCheckinItem.value
  if (!item) {
    if (!today.value && !checkinCardList.value.length) {
      Toast.fail('加载中，请稍候')
    } else {
      Toast.fail('暂无签到数据')
    }
    return
  }
  handleSignInClickFn(item)
}


const activeTab = ref('specialRights')
const syncTabFromRoute = () => {
  const raw = route.query.tab
  const t = Array.isArray(raw) ? raw[0] : raw
  activeTab.value = t === 'integralMall' ? 'integralMall' : 'specialRights'
}
syncTabFromRoute()
watch(
  () => route.query.tab,
  () => {
    syncTabFromRoute()
  }
)
// 积分任务------------------------------------------
const earnTaskList = ref([])
const showTaskList = computed(() => {
  const flagArr = ['HOME_PAGE', 'VIP_PAGE']
  const map = new Map()
  earnTaskList.value.forEach(item => {
    if (flagArr.includes(item.flag)) {
      if (!map.has(item.flag)) {
        map.set(item.flag, item)
      }
    }
  })
  return Array.from(map.values()) || []
})
const initTaskList = async () => {
  /*   if(!userStore.info) return */
  try {
    const res = await getUserPointTaskListApi()
    if (res.data.length > 0) {
      earnTaskList.value = res.data.map(item => {
        return {
          ...item,
          icon: item.flag === 'HOME_PAGE' ? Task1 : Task2
        }
      })
    }
  } catch (error) {
    console.error('获取赚积分任务列表失败:', error)
  }
}
const isTaskCompleted = (task) => { return task.completeCount >= task.validCount }
const showTaskListPopup = ref(false)
const openTaskListFn = () => {
  showTaskListPopup.value = true
}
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


onMounted(() => {
  Promise.all([
    initCheckinDataFn(),
    initTaskList()
  ])
    .then(() => {
      console.log('会员积分页执行完成');
    })
    .catch((error) => {
      console.error('执行函数时出错', error);
    });
})
</script>


<style scoped lang="scss">
.points-mall-page {

  background: url('@/assets/images/points/pointsBg.png') no-repeat top center;
  background-size: 100% auto;

  .pointsRule {
    background: url('@/assets/images/points/pointsRule.png') no-repeat top center;
    background-size: 100% auto;
  }

  .arrowIcon {
    background: linear-gradient(0deg, #FDE3DD 0%, #FFFFFF 100%);
  }

  :deep(.van-popup--bottom) {
    overflow: visible !important;

    .task-list-popup {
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
  }


  .my-tabs {
    min-height: 0;
    margin-top: 50px;
    border-radius: 8px;
    display: flex; // ← 添加这一行
    flex-direction: column; // ← 添加这一行
    overflow: hidden;

    .tabs {
      flex: 1;
      min-height: 0;
      border-radius: 8px;
      display: flex;
      flex-direction: column;


      :deep(.van-tabs__wrap) {
        background: transparent;
        border-top-left-radius: 8px !important;
        border-top-right-radius: 8px !important;
        margin-bottom: -1px;
        flex-shrink: 0;
        background: var(--tab-bg-color) !important;

        .van-tabs__nav {
          background: none !important;
          padding-bottom: 0 !important;
          overflow: visible !important;

          .van-tab {
            background: var(--tab-bg-color);
            color: #fff;
            font-size: 16px;
            font-weight: 500;
            padding: 0 !important;
            position: relative;
            z-index: 1;

            &.van-tab--active {
              color: #813C2D;
              font-size: 18px;
              background: #fceddb;
              z-index: 2;

              &::before {
                content: '';
                position: absolute;
                bottom: -3px;
                left: -10px;
                width: 13px;
                height: 13px;
                background: radial-gradient(circle at top left, transparent 10px, #fceddb 10px);
              }

              &::after {
                content: '';
                position: absolute;
                bottom: -3px;
                right: -10px;
                width: 13px;
                height: 13px;
                background: radial-gradient(circle at top right, transparent 10px, #fceddb 10px);
              }

              &:nth-child(1) {
                border-top-right-radius: 8px !important;
                border-top-left-radius: 0 !important;

                &::before {
                  display: none; // 第一个tab左边不需要凹陷
                }
              }

              &:nth-child(2) {
                border-top-left-radius: 8px !important;
                border-top-right-radius: 0 !important;

                &::after {
                  display: none; // 最后一个tab右边不需要凹陷
                }
              }
            }
          }
        }

        .van-tabs__line {
          display: none;
        }
      }

      :deep(.van-tabs__content) {
        flex: 1;
        min-height: 0;
        padding: 20px 13px 0 !important;
        background: linear-gradient(180deg, #fceddb 0%, #f8f8f8 40%) !important;
        overflow-y: auto;
        -webkit-overflow-scrolling: touch;

        .van-tab__panel {
          padding-bottom: 120px;
        }

        .task-list {
          .task-item {
            border-bottom: 0.5px solid rgba(51, 51, 51, 0.1);
            margin-bottom: 10px;

            &:last-child {
              margin-bottom: 0;
              border-bottom: none !important;
            }
          }
        }

        .clockIn {

          background: url('@/assets/images/points/clockInBg.png') no-repeat top center;
          background-size: 100% 100%;


          .checkin-content {
            display: grid;
            grid-template-columns: repeat(7, 1fr); // 4 列布局

            .content-item {
              background: linear-gradient(0deg, #FFA161 0%, #FEE6D5 100%);
            }
          }

          .signInNow {
            background: linear-gradient(90deg, #FE4A03 0%, #FF9E44 100%);
            box-shadow: 0px 4px 6px 0px #FFCDB2;

            &--disabled {
              background: #d9d9d9;
              box-shadow: none;
              color: #999;
              cursor: not-allowed;
              pointer-events: none;
            }
          }

        }
      }
    }
  }

}
</style>