<template>
  <div class="element-group">
    <div class="page-number">5/5</div>
    <div class="element-title">您的微粒贷额度是多少？</div>
    <div class="element-list">
      <div
        :class="`element-item even ${modelValue.wld === item.value? 'active' : ''}`" 
        v-for="item in keyElements.quota"
        :key="item"
        @click="onChoise('wld', item)"
      >
        {{ item.text }}
      </div>
    </div>
    <div class="element-title">您的花呗额度是多少？</div>
    <div class="element-list">
      <div
        :class="`element-item even ${modelValue.huabei === item.value? 'active' : ''}`" 
        v-for="item in keyElements.quota"
        :key="item"
        @click="onChoise('huabei', item)"
      >
        {{ item.text }}
      </div>
    </div>
    <div class="element-title">您的京东白条额度是多少？</div>
    <div class="element-list">
      <div
        :class="`element-item even ${modelValue.baitiao === item.value? 'active' : ''}`" 
        v-for="item in keyElements.quota"
        :key="item"
        @click="onChoise('baitiao', item)"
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