<template>
  <div class="element-group">
    <div class="page-number">3/5</div>
    <div class="element-title">您是否有本地社保？</div>
    <div class="element-list">
      <div
        :class="`element-item even ${modelValue.social === item.value? 'active' : ''}`" 
        v-for="item in keyElements.social"
        :key="item"
        @click="onChoise('social', item)"
      >
        {{ item.text }}
      </div>
    </div>
    <div class="element-title">您是否有本地公积金？</div>
    <div class="element-list">
      <div
        :class="`element-item even ${modelValue.fund === item.value? 'active' : ''}`" 
        v-for="item in keyElements.fund"
        :key="item"
        @click="onChoise('fund', item)"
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