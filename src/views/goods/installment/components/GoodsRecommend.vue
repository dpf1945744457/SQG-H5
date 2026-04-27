<template>
  <div class="goods-list-style">
    <div class="goods-list-style-item" v-for="item in goodsList" :key="item.spuId" @click="$goodsRouter(item)">
      <img class="goods-img" :src="item.image">
      <div class="goods-info">
        <div class="goods-info-top">
          <div class="goods-title overflow-1">
            {{ item.spuTitle }}
          </div>
          <div class="goods-spec overflow-1">
            {{ item.detailTitle }}
          </div>
          <div class="goods-tags">
            <div class="tag-item" v-for="tag in item.goodsLabels" :key="tag">
              <div class="text">{{ tag }}</div>
            </div>
          </div>
        </div>
        <div class="goods-info-bottom">
          <div class="goods-price">
            <div class="goods-sales-price">
              ￥<span class="big-number">{{ formatValue(item.priceDown, 'split')[0] }}</span>.{{ formatValue(item.priceDown, 'split')[1] }}
            </div>
            <div class="goods-market-price">
              ￥{{ formatMoney(item.price) }}
            </div>
          </div>
          <img class="cart-img" src="@/assets/icons/cart.png">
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
  .goods-list-style-item{
    margin-bottom: 0;
  }
  .goods-img{
    width: 105px;
    height: 105px;
  }
  .goods-price{
    margin-top: 6px;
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