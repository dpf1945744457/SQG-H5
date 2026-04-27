<template>
  <van-popup round v-model:show="show">
    <div class="invalid-popup">
      <div class="title">提示</div>
      <div class="content">
        <div>尊敬的用户，抱歉的通知您，您的额度
          {{ modelValue.creditStatus === 'INVALID' ? '已失效/暂不满足办理条件' : '未能审核通过' }}
          。请于</div>
        <div class="mt-[5px] text-center"><span class="time">{{ parseTime(modelValue.allowTime)}}</span></div>
        <div class="mt-[5px] text-center">后，再重新申请</div>
      </div>
      <div class="btn" @click="show=false">确定</div>
      <!-- <div class="btn" @click="onMoreProduct">匹配更多产品</div> -->
    </div>
  </van-popup>
</template>

<script setup>
  const props = defineProps({
    modelValue: {
      type: Object,
      default: () => {}
    }
  })
  const show = ref(false)
  const emit = defineEmits(['moreProduct'])
  const onMoreProduct = () => {
    show.value = false
    emit('moreProduct')
  }
  defineExpose({ show })
</script>

<style lang="scss" scoped>
  .invalid-popup{
    width: 226px;
    padding: 19px;
    .title{
      font-size: 17px;
      font-weight: bold;
      color: #363636;
      text-align: center;
      margin-top: 3px;
    }
    .content{
      margin-top: 21px;
      font-size: 13px;
      font-family: PingFangSC-Regular, PingFang SC;
      color: #666666;
      line-height: 18px;
      .time{
        font-size: 16px;
        font-weight: bold;
      }
    }
    .btn{
      margin-top: 36px;
      height: 41px;
      background: #6E92FF;
      border-radius: 21px;
      font-size: 16px;
      font-family: PingFang SC;
      font-weight: 500;
      color: #FFFFFF;
      text-align: center;
      line-height: 41px;
    }
  }
</style>