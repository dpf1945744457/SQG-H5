<template>
    <div class="recommend-goods my-[15px]">
      <div class="recommend-goods-title flex items-center justify-center">
        <img class="img" :src="recommendLeftIcon" alt="推荐商品" />
        <span class="text">为你推荐</span>
        <img class="img" :src="recommendRightIcon" alt="推荐商品" />
      </div>
      <div class="recommend-goods-list m-[10px]">
        <PointProduct regionType="RECOMMEND"></PointProduct>
      </div>
    </div>
</template>


<script setup>
import PointProduct from '@/components/PointProduct/index'
import recommendLeftIcon from '@/assets/images/my/user/h-recommend-l1.png'
import recommendRightIcon from '@/assets/images/my/user/h-recommend-r1.png'



</script>


<style scoped lang="scss">
.recommend-goods {

  .recommend-goods-title {
    .text {
      font-family: Source Han Sans CN, Source Han Sans CN;
      font-weight: 400;
      font-size: 17px;
      color: #000000;
      line-height: 17px;
      text-align: left;
      font-style: normal;
      text-transform: none;
      margin: 0 6px;
    }
    .img {
      width: 19px;
      height: 16px;
      object-fit: contain;
    }
  }
  .recommend-goods-list {
  }
}
</style>