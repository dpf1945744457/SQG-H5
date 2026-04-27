<template>
    <div class="text-[#932230] text-[16px] leading-[22px] bg-[#EEABFF] text-center rounded-bl-[8px] rounded-br-[8px] mb-[20px] w-[107px] h-[34px] leading-[34px] mt-[-10px]">温馨提示</div>
    <div class="text-[#932230] text-[22px] font-bold mb-[10px] font-['Roboto-Medium']">您当前的可用积分不足</div>
    <div class="flex mb-[10px] items-center">
        <div class="left"></div>
        <div class="text-[14px] leading-[22px] text-[#932230] mx-[4px] font-['Roboto-Medium'] font-[500]">可通过以下途径获取积分</div>
        <div class="right"></div>
    </div>
    <div class="text-left">
        <div class="text-[#87817E] text-[14px] leading-[22px]">1.去会员中心签到得积分</div>
        <div class="text-[#87817E] text-[14px] leading-[22px]">2.可通过购物获得积分</div>
        <div class="text-[#87817E] text-[14px] leading-[22px] mb-[35px]">3.可通过开会员获得积分</div>
    </div>
    <div class="bg-[url('@/assets/images/turntable/btnBg.png')] bg-[length:100%_100%] bg-no-repeat text-[18px] text-[#fff] w-[166px] h-[44px] text-center leading-[44px]" @click="getPoint">去获取积分</div>
</template>
<script setup>
const emit = defineEmits(['getPoint'])
const getPoint = () => {
    emit('getPoint')
}

</script>

<style scoped>
.left {
    width: 24px;
    height: 2px;
    background: linear-gradient(to left, #932230, rgba(147, 34, 48, 0));
}

.right {
    width: 24px;
    height: 2px;
    background: linear-gradient(to right, #932230, rgba(147, 34, 48, 0));
}
</style>