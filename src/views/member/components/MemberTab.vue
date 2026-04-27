<template>
  <div class="card-tab">
    <div v-for="(item, index) in tabs"
      :key="index"
      :class="`tab-item ${modelValue === index ? 'active' : '' }`"
      @click="onClick(index)"
    >
      {{ item.vipPrice.discountPrice }}元/{{ item.vipPrice.vipName }}
    </div>
  </div>
</template>

<script setup>
  const props = defineProps({
    modelValue: {
      type: Number,
      default: 0
    },
    tabs: {
      type: Array,
      default: () => []
    }
  })
  const emit = defineEmits(['update:modelValue'])
  const onClick = (index) => {
    emit('update:modelValue', index)
  }
</script>

<style lang="scss" scoped>
  .card-tab{
    display: flex;
    justify-content: space-between;
    padding: 20px;
    padding-bottom: 0;
    .tab-item{
      flex: 1;
      font-size: 15px;
      font-weight: 500;
      color: #8B8575;
      line-height: 21px;
      text-align: center;
    }
    .tab-item.active{
      color: #000000;
    }
    .tab-item.active::after{
      content: '';
      width: 27px;
      height: 3px;
      display: block;
      margin: 0 auto;
      margin-top: 13px;
      background: #000000;
      border-radius: 2px;
    }
  }
</style>