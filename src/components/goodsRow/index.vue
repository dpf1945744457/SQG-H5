<template>
  <div class="goods-row-style">
    <div
      class="goods-row-style-item"
      v-for="item in goodsList"
      :key="item.spuId"
      @click="$goodsRouter(item)"
    >
      <img class="goods-img" :src="item.image" />
      <div class="goods-info">
        <div class="goods-data">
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
          <div class="goods-buy">
            <div class="goods-price">
              <div v-if="item.vipBuyFlag === 'Y'" class="goods-member-price">
                <img src="@/assets/images/vip-price.png" />
                <span>￥{{ formatMoney(item.vipPrice) }}</span>
              </div>
              <div
                class="goods-sales-price"
                v-if="item.vipBuyFlag === 'N'"
                style="color: #fa1414; font-size: 14px"
              >
                ￥<span class="big-number">{{ formatValue(item.priceDown, 'split')[0] }}</span
                >.{{ formatValue(item.priceDown, 'split')[1] }}
              </div>
              <div
                class="goods-sales-price"
                style="text-decoration: line-through"
                v-if="item.vipBuyFlag === 'Y'"
              >
                ￥<span class="big-number">{{ formatValue(item.price, 'split')[0] }}</span
                >.{{ formatValue(item.price, 'split')[1] }}
              </div>
              <div class="goods-market-price" v-if="item.vipBuyFlag === 'N'">
                ￥{{ formatMoney(item.price) }}
              </div>
            </div>
            <img class="cart-img" src="@/assets/icons/cart.png" />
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

<style lang="scss" scoped></style>
