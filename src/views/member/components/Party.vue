<template>
  <div>
    <block-title class="title-top" title="吃喝玩乐特权"></block-title>
    <div class="content">
      <div class="title">吃喝玩乐 越用越省</div>
      <div class="vip-wrap">
        <div class="item" v-for="(item, index) in list" :key="index" @click="onMemberFun(item)">
          <img :src="item.image">
          <div class="name">{{ item.title }}</div>
          <div class="desc">{{ item.desc }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
  import BlockTitle from '@/components/BlockTitle'
  const props = defineProps({
    isVip: {
      type: Boolean,
      default: false
    },
    list: {
      type: Array,
      default: () => []
    }
  })
  const emit = defineEmits(['onMemberFun'])
  const onMemberFun = (item) => {
    emit('onMemberFun', item)
  }
</script>

<style lang="scss" scoped>
  .title-top{
    margin-top: 16px;
  }
  .content{
    margin: 10px;
    margin-bottom: 0;
    background: #FFFFFF;
    border-radius: 8px;
    .title{
      font-size: 16px;
      font-weight: 500;
      color: #363636;
      line-height: 22px;
      padding: 18px 15px 0 15px;
    }
  }
  .vip-wrap {
    display: flex;
    flex-flow: wrap;
    padding: 2px 0 20px 12px;
    .item {
      flex-basis: 33.33%;
      text-align: center;
      margin-top: 14px;
      padding-right: 12px;
      box-sizing: border-box;
      img {
        width: 100%;
        height: auto;
        display: block;
        margin: 0 auto;
      }
      .name {
        font-size: 15px;
        font-family: PingFangSC-Regular, PingFang SC;
        font-weight: 500;
        color: #000000;
        line-height: 21px;
        text-align: center;
        margin-top: 9px;
      }
      .desc {
        font-size: 12px;
        font-family: PingFangSC-Regular, PingFang SC;
        font-weight: 400;
        color: #7F4035;
        line-height: 18px;
        text-align: center;
        margin-top: 3px;
      }
    }
  }
</style>