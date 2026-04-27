<template>
  <div class="matching-page">
    <!-- 圆形进度 -->
    <div class="progress-bar">
      <van-circle
        v-model:current-rate="currentRate"
        :rate="targetRate"
        :speed="100"
        size="160px"
        color="#0059ff"
        layer-color="#ffffff"
        stroke-linecap="butt"
      >
        <template #default>
          <div class="progress-bar-in">
            <div class="ware-box">
              <img class="ware-img" src="@/assets/images/download/before/circular-wave.gif" alt="">
              <span class="ware-text">{{ targetRate }}%</span>
            </div>
            <span class="span-1">基础信息检验</span>
            <span class="span-2">积分等级检验</span>
            <span class="span-3">分控评审</span>
            <span class="span-4">资金匹配中</span>
          </div>
        </template>
      </van-circle>

      <div class="tips-box">
        <div class="tip-item" v-for="(item, index) in tips" :key="index">
          <img :src="item.icon" alt="">
          <span>{{ item.title }}</span>
        </div>
      </div>
    </div>

    <!-- 流程进度 -->
    <div class="process-box">
      <div class="ul">
        <div class="li" v-for="(item, index) in processArr" :key="index">
          <div class="li-l">
            <img class="li-l-img" :src="item.icon" alt="">
            <span class="li-l-text">{{ item.title }}</span>
          </div>
          <div class="li-r">
            <img class="li-r-img success" v-if="item.value === targetRate || item.value < targetRate" :src="processSuccess" alt="">
            <img class="li-r-img loading" v-else :src="processLoading" alt="">
          </div>
        </div>
      </div>
    </div>


    <!-- 开通成功 -->
    <OpenSuccess v-model:show="openSuccessShow" />
  </div>
</template>


<script setup>
import OpenSuccess from '../components/OpenSuccess.vue'
import verifyIcon from '@/assets/images/download/before/verify-icon.png';
import Process1 from '@/assets/images/download/before/process1.png';
import Process2 from '@/assets/images/download/before/process2.png';
import Process3 from '@/assets/images/download/before/process3.png';
import Process4 from '@/assets/images/download/before/process4.png';
import processSuccess from '@/assets/images/download/before/process-success.png';
import processLoading from '@/assets/images/download/before/process-loading.png';
import { ref } from 'vue';



// 提示---------------------------------
const tips = ref([
  {
    title: '正规持牌',
    icon: verifyIcon,
  },
  {
    title: '借的放心',
    icon: verifyIcon,
  },
  {
    title: '安全加密',
    icon: verifyIcon,
  },
])


// 匹配中---------------------------
const processArr = ref([
  {
    title: '基础信息检验',
    icon: Process1,
    value: 25
  },
  {
    title: '积分等级检验',
    icon: Process2,
    value: 50
  },
  {
    title: '分控评审',
    icon: Process3,
    value: 75
  },
  {
    title: '资金匹配中',
    icon: Process4,
    value: 100
  },
])


// 匹配成功----------------------------------
const openSuccessShow = ref(false);
const matchSuccessFn = () => {
  openSuccessShow.value = true;
  clearInterval(timer.value);
}



// 圆形进度---------------------------
const currentRate = ref(0);
const targetRate = ref(0);
const timer = ref(null);
onMounted(() => {
  timer.value = setInterval(() => {
    if (targetRate.value < 100) {
      const nextValue = targetRate.value + 25;
      if (nextValue >= 100) {
        targetRate.value = 100;       // 立即达到100
        matchSuccessFn();             // 立即执行
      } else {
        targetRate.value = nextValue;
      }
    }
  }, 250);
});
// 组件卸载时清除定时器
onUnmounted(() => {
  clearInterval(timer.value);
});
</script>


<style scoped lang="scss">
.matching-page {
    width: 100%;
    height: 100%;
    min-height: 100vh;
    background: #E1F7FB;
    display: flex;
    flex-direction: column;
    align-items: center;
    overflow-y: auto;

    .progress-bar {
      width: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      :deep(.van-circle) { 
        position: relative;
        display: flex;
        justify-content: center;
        align-items: center;
        margin-top: 100px;
        margin-bottom: 40px;
        .progress-bar-in {
          width: 80%;
          height: 80%;
          border-radius: 50%;
          border: 3px solid #c2defa;
          display: flex;
          justify-content: center;
          align-items: center;
          .ware-box {
            width: 80%;
            height: 80%;
            border-radius: 50%;
            background: #c2defa;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            .ware-img {
              width: 100%;
              height: 100%;
              object-fit: contain;
            }
            .ware-text {
              font-size: 18px;
              color: #fff;
              font-weight: 500;
              
            }
          }
          span {
            font-size: 12px;
            color: #333333;
            position: absolute;
            white-space: nowrap;
            font-weight: 500;
            &.span-1 { // 上
              top: -20%;
              left: 50%;
              transform: translateX(-50%);
            }
            &.span-2 { // 右
              right: -60%;
              top: 50%;
              transform: translateY(-50%);
            }
            &.span-3 { // 下
              bottom: -20%;
              left: 50%;
              transform: translateX(-50%);
            }
            &.span-4 { // 左
              left: -50%;
              top: 50%;
              transform: translateY(-50%);
            }
          }
        }
      }

      .tips-box {
        width: 100%;
        display: flex;
        justify-content: space-evenly;
        align-items: center;
        margin: 20px 0;
        .tip-item {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
          img {
            width: 12px;
            height: 12px;
            object-fit: contain;
          }
          span {
            color: #333333;
            font-size: 10px;
          }
        }
      }
    }


    .process-box {
      width: 100%;
      flex: 1;
      display: flex;
      flex-direction: column;
      // align-items: center;
      // justify-content: center;
      border-radius: 12px 12px 0 0;
      background: #fff;
      padding: 10px 20px;
      box-sizing: border-box;

      .ul {
        display: flex;
        flex-direction: column;
        // justify-content: center;
        gap: 10px;
        .li{
          display: flex;
          align-items: center;
          justify-content: space-between;
          .li-l {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 5px;
            .li-l-img {
              width: 20px;
              height: 20px;
              object-fit: contain;
            }
            .li-l-text {
              font-size: 12px;
              color: #333333;
            }
          }
          .li-r {
            .li-r-img {
              width: 20px;
              height: 20px;
              object-fit: contain;
              &.loading {
                animation: spin 1s linear infinite;
              }
            }
          }
          @keyframes spin {
            from {
              transform: rotate(0deg);
            }
            to {
              transform: rotate(180deg);
            }
          }
        }
      }
    }
    
}
</style>