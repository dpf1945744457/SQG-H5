<template>
  <div class="goods-row-style">
    <div class="goods-row-style-item" v-for="item in goodsList" :key="item.spuId" @click="$goodsRouter(item)">
      <img class="goods-img" :src="item.image">
      <div class="goods-info">
        <div class="goods-title overflow-2">
          {{ item.spuTitle }}
        </div>
        <div class="goods-spec overflow-1">
          {{ item.detailTitle }}
        </div>
        <div class="goods-price">
          <span class="sale-price">
            <span class="small-number">￥</span>
            <span class="big-number">{{ formatValue(item.priceDown, 'split')[0] }}</span>
            <span class="small-number">.{{ formatValue(item.priceDown, 'split')[1] }}</span>
          </span>
          <span class="market-price">￥{{ formatMoney(item.price) }}</span>
        </div>
        <div class="goods-tags">
          <div class="tag-item" v-for="tag in item.goodsLabels" :key="tag">
            <div class="text">{{ tag }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
  const props = defineProps({
    goodsList: {
      type: Array,
      default: () => []
    }
  })
</script>

<style lang="scss" scoped>
  .goods-price{
    margin-top: 6px;
    display: flex;
    align-items: flex-end;
    .sale-price{
      font-size: 12px;
      font-family: PingFang-SC-Bold, PingFang-SC;
      font-weight: bold;
      color: #E9362E;
      .big-number{
        font-size: 18px;
      }
    }
    .market-price{
      margin-left: 5px;
      font-size: 12px;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      color: #999999;
      text-decoration: line-through;
    }
  }
</style>