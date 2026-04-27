<template>
  <div class="element-group">
    <div class="page-number">1/5</div>
    <div class="element-title">您的芝麻分数是多少？</div>
    <div class="element-list">
      <div
        :class="`element-item even ${modelValue.zhimaScore === item.value? 'active' : ''}`" 
        v-for="item in keyElements.zhimaScore"
        :key="item"
        @click="onChoise('zhimaScore', item)"
      >
        {{ item.text }}
      </div>
    </div>
    <div class="element-title">您的信用卡额度是多少？</div>
    <div class="element-list">
      <div
        :class="`element-item even ${modelValue.creditCardLimit === item.value? 'active' : ''}`" 
        v-for="item in keyElements.quota"
        :key="item"
        @click="onChoise('creditCardLimit', item)"
      >
        {{ item.text }}
      </div>
      <div class="element-item odd white">占位</div>
    </div>
  </div>
</template>

<script setup>
  const props = defineProps({
    modelValue: {
      type: Object,
      default: () => {}
    },
    keyElements: {
      type: Object,
      default: () => {}
    }
  })
  const emit = defineEmits(['on-choise'])
  const onChoise = (key, item) => {
    emit('on-choise', key, item)
  }
</script>

<style lang="scss" scoped>
  @import '@/styles/element-ui.scss';
</style>