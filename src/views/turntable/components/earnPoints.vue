<template>
    <img src="@/assets/images/turntable/congratulations.png" class="w-[182px] h-[28px] pt-[50px]" alt="">
    <p class="text-[#87817E] text-[10px] leading-[22px] mt-[10px] mb-[6px]">{{ goodsTitle }}</p>
    <div class="w-[150px] pt-[30px] pb-[20px] relative bg-[#fff] rounded-[14px] flex flex-col items-center justify-center mb-[25px]">
        <img src="@/assets/images/turntable/number.png" class="w-[46px] h-[24px] absolute left-0 top-0 object-cover" alt="">
        <img :src="icon" class="w-[70%] h-[70%]" alt="">
        <p class="text-[#333333] text-[14px] leading-[16px] mt-[10px] text-center font-[500] font-['Roboto-Medium']">{{ goodsName }}</p>
    </div>
    <div class="bg-[url('@/assets/images/turntable/btnBg.png')] bg-[length:100%_100%] bg-no-repeat text-[18px] text-[#fff] w-[166px] h-[44px] text-center leading-[44px]" @click="claim">{{ btnText }}</div>
</template>

<script setup>
import { Toast } from "vant";
import { computed } from "vue";
import { useRouter } from 'vue-router'
import integrals from '@/assets/images/turntable/integrals.png'

const router = useRouter();
const emit = defineEmits(['cancel'])
const props = defineProps({
  prizeInfo: {
    type: Object,
    default: () => ({})
  }
})

const isPoints = computed(() => props.prizeInfo.prizeType === 1);

const goodsTitle = computed(() => {
    return isPoints.value ? '您抽中的平台积分已下发成功，积分账户可查看积分到账情况' : props.prizeInfo.skuName
})

const goodsName = computed(() => {
    return isPoints.value ? `${props.prizeInfo.score}积分` : props.prizeInfo.spuTitle
})

const icon = computed(() => {
    return isPoints.value ? integrals : props.prizeInfo.picture
})

const btnText = computed(() => {
    return isPoints.value ? '立即领取' : '查看详情'
})

const claim = () => {
    if(isPoints.value){
        Toast("领取成功");
        emit('cancel')
    } else {
        emit('cancel')
        router.push({path: 'myPrize'})
    }
}
</script>

