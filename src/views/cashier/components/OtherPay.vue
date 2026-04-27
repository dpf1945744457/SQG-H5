<template>
  <div class="other-pay-centext">
    <div class="pay-product-header" @click="checkedPay">
      <div class="pay-info"><img class="logo" :src="payInfo.channelIcon"><span class="name">{{ payInfo.payName }}</span></div>
      <van-radio class="radio" checked-color="#FF772B" :checked="payInfo.id === modelValue"></van-radio>
    </div>
  </div>
</template>

<script setup>
  const props = defineProps({
    payInfo: {
      type: Object,
      default: () => {}
    },
    modelValue: {
      type: Number,
      default: null
    }
  })
  const emit = defineEmits(['update:modelValue','updatePayProduct'])
  const checkedPay = () => {
    emit('update:modelValue', props.payInfo.id)
    emit('updatePayProduct')
  }
</script>

<style lang="scss" scoped>
  .other-pay-centext{
    height: 60px;
    background: #FFFFFF;
    border-radius: 4px;
  }
</style>