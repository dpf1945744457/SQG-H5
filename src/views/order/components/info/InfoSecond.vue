<template>
  <div class="element-group">
    <div class="page-number">2/5</div>
    <div class="element-title">您名下是否有车产？</div>
    <div class="element-list">
      <div
        :class="`element-item even ${modelValue.car === item.value? 'active' : ''}`" 
        v-for="item in keyElements.car"
        :key="item"
        @click="onChoise('car', item)"
      >
        {{ item.text }}
      </div>
    </div>
    <div class="element-title">您名下是否有房产？</div>
    <div class="element-list">
      <div
        :class="`element-item even ${modelValue.house === item.value? 'active' : ''}`" 
        v-for="item in keyElements.house"
        :key="item"
        @click="onChoise('house', item)"
      >
        {{ item.text }}
      </div>
    </div>
    <div class="element-title">您名下是否有保单？</div>
    <div class="element-list">
      <div
        :class="`element-item even ${modelValue.insurance === item.value? 'active' : ''}`" 
        v-for="item in keyElements.insurance"
        :key="item"
        @click="onChoise('insurance', item)"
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