<template>
    <div class="bg-[#070000] w-full h-full relative overflow-auto">
        <navigation-bar style="background:transparent; position: relative; z-index: 2;" :is-back="true" :iconColor="'#fff'"></navigation-bar>
        <img src="@/assets/images/turntable/bg_top.png" alt=""
            class="w-full h-[547px] object-contain absolute top-0 left-0 right-0 z-[1]">
        <img src="@/assets/images/turntable/title.png" alt="" class="w-full h-[139px] object-contain mt-[-30px] relative z-[20]">
        <div
            class="bg-[url('@/assets/images/turntable/main.png')] bg-cover bg-center w-full h-[478px] px-[36px] py-[22px] box-border relative z-[50]">
            <div class="flex items-center justify-between">
                <div
                    class="bg-[#16100D] rounded-[5px] border-[#FFD500] mr-[5px] text-center border-[1px] w-[60px] h-[34px] border-solid text-[10px] flex flex-col items-center justify-center text-gradient font-bold">
                    <p>点击按钮</p>
                    <p>切换积分</p>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-[12px]  relative z-[5]">
                    <div class="h-full rounded-full bg-gradient transition-all duration-500"
                        :style="{ width: progress + '%' }"></div>

                    <div class="absolute inset-0 flex justify-between px-[33%] pointer-events-none">
                        <div class="w-px h-full bg-white/30"></div>
                        <div class="w-px h-full bg-white/30"></div>
                    </div>

                    <div class="absolute inset-0 flex justify-between items-center pl-[20px]">
                        <div v-for="(item, index) in level" :key="item.id" @click="changeButton(index)" :class="[
                            'bg-cover bg-center w-[69px] h-[36px] leading-[24px] text-[12px] text-center transition-all duration-300 relative',
                            { 'animate-bounce-click': animatingIndex === index }
                        ]" :style="{
                                backgroundImage: `url(${activeButton === index ? activeBtnImg : normalBtnImg})`,
                                color: activeButton === index ? '#8B3C2F' : '#6F5131',
                            }">
                            {{ item.levelName }}积分
                            <span v-if="item.vipFlag === 1" class="z-[10] absolute top-[-9px] right-[-12px] bg-[#D9001B] rounded-[11px] leading-[16px] h-[16px] text-center text-[#ffffff] text-[10px] w-[32px]">会员</span>
                        </div>
                    </div>
                </div>
            </div>
            <scroll />
            <div class="flex items-center justify-center">
                <div
                    class="text-[#D9001B] text-[10px] w-[73px] h-[19px] text-center leading-[19px] bg-soft-white mt-[6px] font-[600]">
                    100%中奖</div>
            </div>
            <div class="flex flex-wrap gap-x-[3px] gap-y-[5px] w-full px-[26px] mt-[5px] relative min-h-[217px]">

                <div v-for="(item, index) in goodsList" :key="index"
                    class="h-[106px] bg-cover bg-center text-[12px] text-center leading-[36px] transition-all duration-300 turntable-card flex flex-col items-center relative z-[100]"
                    :class="[
                        index < 2 ? 'w-[90px]' : 'w-[59px]',
                        { 'selected-card': isSpinning && currentHighlightIndex === index }
                    ]">

                    <img :src="item.picture" alt="" :class="[index < 2 ? 'w-[70%] h-[70%]' : 'w-[80%] h-[80%]']"  class="w-[70%] h-[70%] object-contain">

                    <div :style="{ backgroundImage: item.grandPrize ? `url(${goodsNameBg2})` : `url(${goodsNameBg})` }"
                        :class="[item.grandPrize ? 'text-[#E51400]' : 'text-[#673E00]']"
                        class="bg-[length:100%_100%] bg-no-repeat bg-center w-full h-[25px] text-[10px] leading-[27px]  absolute bottom-0 left-0 right-0">
                        <p class="w-[85%] mx-auto whitespace-nowrap overflow-hidden text-ellipsis">{{ item.prizeName }}</p>
                    </div>

                    <img v-if="item.grandPrize" src="@/assets/images/turntable/grandPrize.png"
                        class="absolute left-0 top-0 w-[29px] h-[29px]" alt="">
                </div>
            </div>
            <div class="flex flex-row items-center justify-center mt-[20px]">
                <div class="bg-[url('@/assets/images/turntable/myPrize.png')] bg-cover bg-center w-[118px] h-[60px] mr-[13px]"
                    @click="goMyPrize"></div>
                <div class="bg-[url('@/assets/images/turntable/click.gif')] bg-cover bg-center w-[118px] h-[60px] flex flex-col items-center justify-center"
                    @click="startSpin"
                    :class="{ 'click-animation': isClicking }"
                    :style="{ backgroundImage: isClicking ? `url(${onClickGif})` : `url(${clickGif})` }"
                    >
                    <p class="text-[#1A0C10] text-[10px] text-center leading-[10px]">消耗<span class="text-[#FF0000]">{{
                            levelItem?.score }}</span>积分</p>
                </div>
            </div>
            <div class="flex flex-row justify-between mt-[25px] pl-[35px]">
                <div class="flex flex-row items-center justify-center">
                    <img src="@/assets/images/turntable/integralLogo.png" alt="" class="w-[14px] h-[14px] mr-[4px]">
                    <p class="text-[12px] text-[#ffffff]">{{ userPoint }}积分</p>
                </div>
                <div class="text-[#686C87] text-[10px] text-center leading-[10px] mr-[35px]">积分使用统计稍有延迟</div>
            </div>
        </div>
        <task :earnTaskList="earnTaskList" :showTaskList="showTaskList" :show="showTask" @close-dialog="closeDialog" />
        <activeRule />
        <van-popup v-model:show="showDialog" style="background: transparent">
            <div
                class="bg-[url('@/assets/images/turntable/dialogBg.png')] bg-[length:100%_100%] bg-no-repeat w-full min-w-[296px] pt-[70px] pb-[30px] flex flex-col items-center">
                <earnPoints v-if="showModelIndex === 0" :prizeInfo="prizeInfo" @cancel="cancelDialog" />
                <notWin v-else-if="showModelIndex === 1" @cancel="showDialog = false" />
                <notPoint v-else-if="showModelIndex === 2" @getPoint="getPoint" />
                <!-- 后端判断了VIP，前端判断不了 -->
                <vip v-else-if="showModelIndex === 3" />
            </div>
        </van-popup>
    </div>
</template>

<script setup>
import NavigationBar from '@/components/NavigationBar'
import normalBtnImg from '@/assets/images/turntable/button.png';
import activeBtnImg from '@/assets/images/turntable/active_button.gif';
import goodsNameBg from '@/assets/images/turntable/goodsNameBg.png'
import clickGif from '@/assets/images/turntable/click.gif'
import onClickGif from '@/assets/images/turntable/click_active.png'
import goodsNameBg2 from '@/assets/images/turntable/goodsNameBg2.png'
import Task1 from '@/assets/images/points/member/task1.png'
import Task2 from '@/assets/images/points/member/task2.png'
import activeRule from './components/activeRule.vue';
import { useUserStore } from '@/stores'
import { getUserPointTaskListApi,postUserPointApi } from '@/api/points/checkin'
import task from './components/task.vue';
import earnPoints from './components/earnPoints.vue';
import notPoint from './components/notPoint.vue';
import scroll from './components/scroll.vue';
import notWin from './components/notWin.vue';
import vip from './components/vip.vue';
import { getprizeList, getlevelList, startPrize } from '@/api/lottery'
const { proxy } = getCurrentInstance()
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { Toast } from 'vant';
const router = useRouter()

const progress = ref(33)
const userStore = useUserStore()
const activeButton = ref(0)
const goodsList = ref([]);
const showDialog = ref(false);
const animatingIndex = ref(null); // 记录正在执行动画的索引
const changeButton = (index) => {
    // 1. 设置选中状态和进度条
    activeButton.value = index;
    const minProgress = 33;
    if (index === 0) {
        progress.value = minProgress;
    } else {
        progress.value = minProgress + (index / (level.value.length - 1)) * (100 - minProgress);
    }
    animatingIndex.value = index;
    getPrizeList();
    setTimeout(() => {
        animatingIndex.value = null;
    }, 300);
};
const isSpinning = ref(false)
const currentHighlightIndex = ref(-1)

const levelItem = computed(() => {
    return level.value[activeButton.value];
})
// 抽奖方法

// 0:商品/积分 1:未中奖 2:积分不足 3:当前无资格
const showModelIndex = ref(0);
const isWin = ref(false); // 记录是否中奖
const isClicking = ref(false)
const prizeInfo = ref({});
const startSpin = async () => {
    if (!userStore.info){
        Toast('请先登录');
        return;
    }
    if(levelItem.value.vipFlag === 1 && !userStore.info.hasVip){
        showModelIndex.value = 3;
        showDialog.value = true;
        return;
    }
    if(userPoint.value < levelItem.value.score ){
        showModelIndex.value = 2;
        showDialog.value = true;
        return;
    }
    if (isSpinning.value) return;
    isClicking.value = true
    try {
        // 1. 调用接口获取结果
        const res = await startPrize(levelItem.value.id);
        const prizeId = res?.data?.id;
        userPoint.value = userPoint.value - levelItem.value.score;
        if (prizeId) {
            // 中奖情况：找到奖品在 goodsList 中的索引
            const targetIndex = goodsList.value.findIndex(item => item.id === prizeId);
            if (targetIndex !== -1) {
                showModelIndex.value = 0;
                prizeInfo.value = res.data;
                isWin.value = true;
                runAnimation(targetIndex); // 执行中奖动画
                proxy.$sendMessageToApp('reloadUser')
            }
        } else {
            showModelIndex.value = 1;
            isWin.value = false;
            showDialog.value = true;
        }
    } catch (err) {
        console.error("抽奖请求失败", err);
    }finally{
        setTimeout(() => {
            isClicking.value = false
        }, 100)
    }
};

const runAnimation = (targetIndex) => {
    isSpinning.value = true;
    let speed = 100;
    let times = 0;
    let cycle = 35; // 基础转动圈数

    const run = () => {
        currentHighlightIndex.value = (currentHighlightIndex.value + 1) % goodsList.value.length;
        times += 1;
        if (times > cycle && currentHighlightIndex.value === targetIndex) {
            // 动画结束
            // 延迟弹出，让用户看清停在哪
            setTimeout(() => {
                currentHighlightIndex.value = -1;
                isSpinning.value = false;
                showDialog.value = true;
            }, 300);
        } else {
            // 速度控制：前期加速，后期减速
            if (times < cycle) {
                speed = Math.max(speed - 3, 50);
            } else {
                speed += 10;
            }
            setTimeout(run, speed);
        }
    };
    run();
};

// 领取积分然后关闭弹框
const cancelDialog = () => {
    showDialog.value = false;
    initUserPoint();
}

// 任务积分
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
    if (!userStore.info) return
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

// 阶级列表
const level = ref([])
const levelList = async () => {
    const res = await getlevelList();
    if (res.data) level.value = res.data ?? [];
    if (level.value.length) {
        if(level.value.length >= 3){
            level.value.sort((a, b) => a.id - b.id)
            level.value = level.value.slice(0,3)
        }
        getPrizeList();
    }
}

// 获取转盘奖品
const getPrizeList = async () => {
    const id = levelItem.value.id;
    const res = await getprizeList(id);
    if (res.data) {
        let list = res.data ?? [];
        list.sort((a, b) => {
            return b.grandPrize - a.grandPrize;
        });
        if (list.length >= 7) {
            goodsList.value = list.slice(0, 7);
        } else {
            goodsList.value = list;
        }
    }
}

// 用户可用积分---------------------------------
const userPoint = ref(0)
const initUserPoint = async () => {
  if(userStore.info) {
    const res = await postUserPointApi()
    userPoint.value = res.data
  }
}

//获取积分弹框
const showTask = ref(false);
const getPoint = () => {
    showDialog.value = false;
    showTask.value = true;
}
// 关闭积分弹框
const closeDialog = () => {
    showTask.value = false;
}

const goMyPrize = () => {
    if (!userStore.info){
        Toast('请先登录');
        return;
    }
    router.push({ path: 'myPrize' });
}

onMounted(() => {
    Promise.all([initTaskList(), levelList(), initUserPoint()])
})

</script>

<style scoped>
div,p {
    box-sizing: border-box;
}

.text-gradient {
    background-image: linear-gradient(to right, #FFC900 0%, #FFF9E2 70%, #FBEBB5 100%);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
}

.bg-gradient {
    background: linear-gradient(to right, #FFE400, #F9A00E, #FADD00);
}

.bg-soft-white {
    background: linear-gradient(to bottom, #FCFAF3, #FDFDF0, #FDFDFC);
    border-radius: 0 0 4px 4px;
}

.turntable-card {
    position: relative;
    /* 背景渐变 */
    background: linear-gradient(to bottom, #2A150E, #161024);
    border-radius: 12px;

    /* 关键：利用 mask 或者背景裁剪实现渐变边框 */
    background-origin: border-box;
    background-clip: content-box, border-box;
    background-image:
        linear-gradient(to bottom, #2A150E, #161024),
        /* 内容区背景 */
        linear-gradient(135deg, #E0CB94, #98753C);
    /* 边框渐变 */
    border: 0.5px solid transparent;
}

.selected-card {
    position: relative;
    z-index: 10;
    animation: selectedPulse 0.3s ease-in-out;
    border: 0.8px solid #FFD700;
    box-shadow: inset 0 -17px 40px rgba(255, 201, 85, 0.83), inset 0 1px 4px #FFC955;
    transform: scale(1.02);
}

@keyframes selectedPulse {
    0% {
        transform: scale(1);
        box-shadow: inset 0 -17px 40px rgba(255, 201, 85, 0.83), inset 0 1px 4px #FFC955;
    }

    50% {
        transform: scale(1.08);
        box-shadow: inset 0 -17px 40px rgba(255, 201, 85, 0.83), inset 0 1px 4px #FFC955;
    }

    100% {
        transform: scale(1.05);
        box-shadow: inset 0 -17px 40px rgba(255, 201, 85, 0.83), inset 0 1px 4px #FFC955;
    }
}

/* 可选：其他卡片稍微变暗 */
.is-spinning .turntable-card:not(.selected-card) {
    opacity: 0.7;
}

/* 定义缩小放大的 Q 弹动画 */
@keyframes clickBounce {
    0% {
        transform: scale(1);
    }

    50% {
        transform: scale(0.9);
    }

    /* 缩小到 0.9 */
    100% {
        transform: scale(1);
    }

    /* 回到原位 */
}

.animate-bounce-click {
    animation: clickBounce 0.3s ease-out;
    /* 持续 0.3 秒 */
}
.click-animation {
    animation: scaleClick 0.3s ease-in-out;
}

@keyframes scaleClick {
    0% {
        transform: scale(1);
    }
    50% {
        transform: scale(0.9);
    }
    100% {
        transform: scale(1);
    }
}

/* 或者使用 transition 方式 */
.click-transition {
    transition: transform 0.3s ease-in-out;
}

.click-transition:active {
    transform: scale(0.9);
}
</style>