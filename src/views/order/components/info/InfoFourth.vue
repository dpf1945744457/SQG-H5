<template>
  <div class="element-group">
    <div class="page-number">4/5</div>
    <div class="element-title">您在当前单位的工龄多长？</div>
    <div class="element-list">
      <div
        :class="`element-item even ${modelValue.workingLen === item.value? 'active' : ''}`" 
        v-for="item in keyElements.workingLen"
        :key="item"
        @click="onChoise('workingLen', item)"
      >
        {{ item.text }}
      </div>
    </div>
    <div class="element-title">您的月均收入多少？</div>
    <div class="element-list">
      <div
        :class="`element-item even ${modelValue.monthlyIncome === item.value? 'active' : ''}`" 
        v-for="item in keyElements.monthlyIncome"
        :key="item"
        @click="onChoise('monthlyIncome', item)"
      >
        {{ item.text }}
      </div>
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