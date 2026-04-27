<template>
    <div class="text-[#932230] text-[22px] font-bold mb-[10px] mt-[20px] font-['Roboto-Medium']">当前暂无开奖资格</div>
    <div class="flex mb-[10px] items-center">
        <div class="left"></div>
        <div class="text-[14px] leading-[22px] text-[#932230] mx-[4px] font-['Roboto-Medium'] font-[500]">无开奖资格可能存在的原因</div>
        <div class="right"></div>
    </div>
    <div class="text-[#87817E] text-[14px] leading-[22px] mb-[35px]">不符合本次活动用户参与资格</div>
    <div class="bg-[url('@/assets/images/turntable/btnBg.png')] bg-[length:100%_100%] bg-no-repeat text-[18px] text-[#fff] w-[166px] h-[44px] text-center leading-[44px]" @click="openVip">去开通会员</div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter();
const openVip = () => {
    router.push('member/buy');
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