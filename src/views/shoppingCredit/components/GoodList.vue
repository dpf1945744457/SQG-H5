<template>
  <div class="good-list">
    <div class="good-item" v-for="item in list" :key="item.spuId" @click="goToGoodsDetail(item)">
      <img class="item-thumbPics" :src="item.thumbPics" alt="">
      <div class="item-spu-title">{{ item.spuTitle }}</div>
      <div class="item-price">
          <div class="new">
              <img class="vip-price-img" :src="VipPrice" alt="">
              <span class="vip-price-text">￥{{ item.vipPrice }}</span>
          </div>
          <div class="old">¥{{ item.price }}</div>
      </div>
    </div>

    <div class="mask" v-if="mark" @click="clickMask"></div>
  </div>
</template>


<script setup>
import { defineProps } from 'vue'
// import { goodsRouter } from '@/utils/toRouter'
import { appPointGoodsDetail } from '@/utils/appJS'
import VipPrice from '@/assets/images/vip-price.png'


const props = defineProps({
  list: {
    type: Array,
    default: () => [],
    required: true
  },
  mark: {
    type: Boolean,
    default: false,  // 是否显示遮罩
  }
})

const emit = defineEmits(['clickMask'])

const clickMask = () => {
  emit('clickMask')
}
// 跳转商品详情-----------------------------------
const goToGoodsDetail = (item) => {
  // console.log(111, item);
  appPointGoodsDetail(item.pointProductId)
  
  // if(item.pointProductId) {
  //   appPointGoodsDetail(item.pointProductId)
  // }else {
  //   goodsRouter(item)
  // }
}
</script>


<style scoped lang="scss">
.good-list {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  width: 100%;
  height: 100%;
  position: relative;
  
  .good-item {
    width: calc(50% - 5px);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background: #ffffff;
    gap: 10px;
    border-radius: 8px;
    padding-bottom: 10px;
    box-sizing: border-box;
    overflow: hidden;
    font-family: PingFangSC-Regular, PingFang SC;
    .item-thumbPics {
      width: 100%;
      height: 100%;  
      object-fit: contain;
    }
    .item-spu-title {
      font-size: 14px;
      font-weight: 400;
      color: #363636;
      width: 100%;
      padding: 0 5px;
      box-sizing: border-box;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      overflow: hidden;
      -webkit-line-clamp: 2; /* 限制显示两行 */
      text-overflow: ellipsis; /* 使用省略号 */
    }
    .item-price {
      width: 100%;
      display: flex;
      align-items: center;
      padding: 0 5px;
      box-sizing: border-box;
      .new {
        width: 100%;
        display: flex;
        align-items: center;
        font-size: 12px;
        font-weight: 400;
        color: #ffffff;
        .vip-price-img {
          width: 26px;
          height: 15px;
          object-fit: contain;
          position: relative;
          z-index: 2;
        }
        .vip-price-text {
          position: relative;
          display: inline-block;
          height: 15px;
          padding: 2.5px 6px;
          box-sizing: border-box;
          background: #ff772b;
          border-radius: 0 4px 4px 0;
          margin-left: -1px;
          z-index: 1;
        }
      }
      .old {
        font-size: 12px;
        font-weight: 400;
        color: #999999;
        text-decoration: line-through;
      }
    }
  }

  .mask {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    z-index: 1000;
  }
}

</style>