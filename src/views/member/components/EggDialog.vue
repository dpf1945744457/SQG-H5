<template>
    <div v-if="show" class="bg-[rgba(0,0,0,0.65)] fixed left-[0px] right-[0px] top-[0px] bottom-[0px] z-[999] flex flex-col justify-center items-center">
        <div class="relative w-[375px] h-[411px] mb-[16px] pt-[125px] bg-[url('@/assets/images/member/egg-dialog.png')] bg-[length:100%_100%] bg-no-repeat">
            <swiper
                :modules="modules"
                :navigation="true"
                :slidesPerView="1.8"
                :space-between="12"
                :loop="false"
                :centered-slides="true"
                @slideChange="onSlideChange"
            >
                <SwiperSlide @click="handleBuyFn(item)" v-for="(item, index) in eggGoods" :key="item.id" :class="{ 'card-active': activeIndex === index }" class="swiper-item bg-[url('@/assets/images/member/egg-item-bg.png')] bg-[length:100%_100%] bg-no-repeat w-[197px] h-[274px]">
                    <div class="flex flex-col relative p-[10px]">
                        <div class="relative pt-[40px]">
                            <img :src="item.thumbPics" class="w-[170px] h-[170px]" alt="">
                        </div>
                        <img src="@/assets/images/member/egg-tips.png" class="w-[67px] h-[34px] absolute left-[-10px] top-[190px]" alt="">
                        <div class="flex flex-row justify-between items-center">
                            <div class="flex flex-col">
                                <div class="flex flex-row items-center mb-[2px]">
                                    <p class="text-[#ffffff] text-[12px] mr-[4px]">
                                        <span>￥</span>
                                        <span class="text-[20px]">{{ formatMoney2(item.priceUp, 2) }}</span>
                                    </p>
                                    <p class="text-[12px] text-[rgba(255,255,255,0.6)] line-through">￥{{ item.price }}</p>
                                </div>
                                <div class="text-[12px] text-[rgba(255,255,255,0.6)] line-clamp-2">{{ item.spuTitle }}</div>
                            </div>
                            <img src="@/assets/images/member/egg-buy.png" class="w-[52px] h-[41px]" alt="">
                        </div>
                    </div>
                </SwiperSlide>
            </swiper>
            <div 
                class="bg-[url('@/assets/images/member/egg-timer-bg.png')] bg-[length:100%_100%] bg-no-repeat absolute left-[13px] top-[111px] w-[130px] h-[28px] text-[#F46010] text-[10px] flex flex-row items-center pl-2"
            >
                <div class="w-[16px] h-[16px] rounded-[2px] text-center leading-[16px] bg-[#F46010] text-[#ffffff]">{{ timeDisplay.hh }}</div>
                <div class="mx-[1px]">:</div>
                <div class="w-[16px] h-[16px] rounded-[2px] text-center leading-[16px] bg-[#F46010] text-[#ffffff]">{{ timeDisplay.mm }}</div>
                <div class="mx-[1px]">:</div>
                <div class="w-[16px] h-[16px] rounded-[2px] text-center leading-[16px] bg-[#F46010] text-[#ffffff]">{{ timeDisplay.ss }}</div>
                <div class="ml-1">后结束</div>
            </div>
        </div>
        <img src="@/assets/images/home/new_home/gift_Popup_x.png" class="w-[30px] h-[30px]" @click="handleCloseFn" alt="">
    </div>
</template>


<script setup>
import { Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/vue';
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { appPointGoodsDetail } from '@/utils/appJS'
import { formatMoney2 } from '@/utils/common'
import 'swiper/css'
import 'swiper/css/pagination'
defineProps({
    show: {
        type: Boolean,
        default: false
    },
    eggGoods: {
        type: Array,
        default: () => []
    }
})

const emit = defineEmits(["closeEgg"])
const modules = [Pagination]
const activeIndex = ref(0)
const onSlideChange = (swiper) => {
    activeIndex.value = swiper.activeIndex;
};


const handleBuyFn = (item) => {
    appPointGoodsDetail(item.pointProductId)
}

// 倒计时
const remainingSeconds = ref(7200);
let timer = null;
const timeDisplay = computed(() => {
  const h = Math.floor(remainingSeconds.value / 3600);
  const m = Math.floor((remainingSeconds.value % 3600) / 60);
  const s = remainingSeconds.value % 60;

  // 补零处理
  return {
    hh: String(h).padStart(2, '0'),
    mm: String(m).padStart(2, '0'),
    ss: String(s).padStart(2, '0')
  };
});
const startTimer = () => {
  if (timer) clearInterval(timer);
  
  timer = setInterval(() => {
    if (remainingSeconds.value > 0) {
      remainingSeconds.value--;
    } else {
      remainingSeconds.value = 7200;
    }
  }, 1000);
};

onMounted(() => {
  startTimer();
});
onUnmounted(() => {
    clearInterval(timer);
})
const handleCloseFn = () => {
    emit("closeEgg");
}
</script>

<style scoped>
div{
    box-sizing: border-box;
}
:deep(.swiper-slide) {
  width: 197px !important;  /* 设置固定宽度 */
  height: 274px !important;
}
.swiper-item{
    transform: scale(0.8);
}
.swiper-item.card-active{
    transform: scale(1);
    transition: transform 0.3s ease-in-out;
}
</style>