<template>
  <div class="goods-list-style">
    <div
      :class="`goods-list-style-item ${round ? 'round' : ''}`"
      v-for="item in goodsList"
      :key="item.spuId"
      @click="goToGoodsDetail(item)"
    >
      <img class="goods-img" :src="item.thumbPics" />
      <div class="goods-info">
        <div class="goods-info-top">
          <div class="goods-title overflow-2">
            {{ item.spuTitle }}
          </div>
          <!-- <div class="goods-spec overflow-1">
            {{ item.detailTitle }}
          </div> -->
        </div>

        <div>
          <div class="goods-tags">
            <div v-if="item.billFlag === 'Y'" class="tag-item">
              <div class="text">先享后付</div>
            </div>
            <div v-if="item.vipBuyFlag === 'Y'" class="tag-item">
              <div class="text">会员专享</div>
            </div>
            <div class="tag-item" v-for="tag in item.goodsLabels" :key="tag">
              <div class="text">{{ tag }}</div>
            </div>
          </div>
          <div class="goods-info-bottom">
            <div class="price">
              <div class="vip">
                <img src="@/assets/images/vip-price.png" />
                <div>￥{{ formatMoney(item.vipPrice, 2) }}</div>
              </div>
              <div class="origin">￥{{ formatMoney(item.price, 2) }}</div>
            </div>
            <!-- <div class="goods-price">
            <div class="goods-sales-price">
              ￥<span class="big-number">{{ formatValue(item.priceDown, 'split')[0] }}</span>.{{ formatValue(item.priceDown, 'split')[1] }}
            </div>
            <div v-if="item.vipBuyFlag === 'N'" class="goods-market-price">
              ￥{{ formatMoney(item.price) }}
            </div>
            <div v-else class="goods-member-price">
              <img src="@/assets/images/vip-price.png">
              <span>￥{{ formatMoney(item.vipPrice) }}</span>
            </div> 
          </div>-->
            <!-- <img class="cart-img" src="@/assets/icons/cart.png"> -->
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { goodsRouter } from '@/utils/toRouter'
import { appPointGoodsDetail } from '@/utils/appJS'
const props = defineProps({
  goodsList: {
    type: Array,
    default: () => []
  },
  round: {
    type: Boolean,
    default: false
  }
})


// 跳转商品详情-----------------------------------
const goToGoodsDetail = (item) => {
  if(item.pointProductId) {
    appPointGoodsDetail(item.pointProductId)
  }else {
    goodsRouter(item)
  }
}
</script>

<style lang="scss" scoped>
.price {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  .vip {
    height: 18px;
    background: #ff772b;
    border-radius: 5px;
    overflow: hidden;
    display: flex;
    justify-content: space-between;
    align-items: center;
    > img {
      width: 32px;
      height: 18px;
    }
    > div {
      flex: 1;
      text-align: center;
      font-size: 12px;
      color: #ffffff;
      padding-right: 5px;
    }
  }
  .origin {
    color: #999999;
    font-size: 12px;
    text-decoration: line-through;
  }
}
</style>
