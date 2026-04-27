<template>
    <p class="text-[#932230] text-[16px] leading-[22px] mb-[4px] font-['Roboto-Medium'] font-[500]">很遗憾，您尚未中奖</p>
    <p class="text-[#932230] text-[16px] leading-[22px] mb-[35px] font-['Roboto-Medium'] font-[500]">祝您下次好运！</p>
    <div class="bg-[url('@/assets/images/turntable/btnBg.png')] bg-[length:100%_100%] bg-no-repeat text-[18px] text-[#fff] w-[166px] h-[44px] text-center leading-[44px]" @click="handleCancel">好的</div>
</template>

<script setup>
const cancel = defineEmits(['cancel'])
const handleCancel = () => {
    cancel('cancel');
}
</script>