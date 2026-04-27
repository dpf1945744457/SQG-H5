<template>
  <div>
    <div class="content">
      <div class="title">专属金融特权</div>
      <div class="jingrong">
        <div class="item" v-for="(item, index) in list" :key="index" @click="onMemberFun(item)">
          <div class="item-info">
            <div class="item-title"><img :src="item.image">{{ item.title }}</div>
            <div class="item-desc">{{ item.desc }}</div>
          </div>
          <div class="item-btn">立即查看</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
  const props = defineProps({
    list: {
      type: Array,
      default: () => {}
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
  .jingrong {
    padding: 12px 15px;
    .item +.item{
      margin-top: 12px;
    }
    .item{
      height: 60px;
      border-radius: 6px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 15px 0 11px;
      background: url('@/assets/images/member/jingrong-bg.png') no-repeat;
      background-size: 100% 100%;
      .item-info{
        .item-title {
          font-size: 14px;
          font-weight: 500;
          color: #604021;
          line-height: 20px;
          display: flex;
          align-items: center;
          img {
            width: 20px;
            height: 20px;
            margin-right: 3px;
          }
        }
        .item-desc {
          font-size: 12px;
          transform: scale(0.9);
          transform-origin: left top;
          font-family: PingFangSC-Regular, PingFang SC;
          font-weight: 400;
          color: #987842;
          line-height: 16px;
        }
      }
      .item-btn{
        width: 62px;
        height: 22px;
        background: #AC9165;
        border-radius: 3px;
        font-size: 12px;
        transform: scale(0.9);
        font-family: PingFangSC-Regular, PingFang SC;
        font-weight: 400;
        color: #FEF9F4;
        line-height: 22px;
        text-align: center;
      }
    }
  }
</style>