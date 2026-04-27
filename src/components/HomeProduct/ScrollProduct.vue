<template>
  <div class="bs_scroll_product">
    <div class="inner">
      <div
        class="pro_box"
        v-for="(item, index) in list"
        :key="`region_${index}`"
        @click.stop="lookDetail(item)"
      >
        <div class="avatar">
          <img :src="item.image" mode="aspectFill" class="img" />
        </div>
        <div class="pro_title van-ellipsis">{{ item.spuTitle }}</div>
        <div class="old_price">{{ formatMoney(item.price,2) }}</div>
        <div class="price_box">
          <div class="unit">￥</div>
          <div class="num">{{ formatMoney(item.priceDown,0) }}</div>
          <div class="last">.{{ formatValue(item.priceDown, 'split')[1] }}</div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
// import BScroll from "@better-scroll/core";
import { formatMoney, formatValue } from "@/utils/common";
import { onMounted } from "vue";
const { proxy } = getCurrentInstance();
const props = defineProps({
  list: {
    type: Array,
    default: () => [],
  },
});

// 初始化滚动
const initScroll = () => {
  // let _bs = new BScroll(".bs_scroll_product", {
  //   scrollX: true,
  //   scrollY: false,
  // });
};

// 查看详情
const lookDetail = (row) => {
  // proxy.$productRouter(row);
  proxy.appGoodsDetail(row.spuId);
}

// 生命周期-监听组件加载完成
onMounted(() => {
  initScroll();
});
</script>
<style lang="scss" scoped>
@import "./scrollProduct.scss";
</style>