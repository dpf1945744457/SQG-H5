<template>
  <div class="goods_cell" v-if="good" @click="toGoodDetail(good)">
    <div class="avatar">
      <van-image :src="good.image || good.icon" class="img" lazy-load />
    </div>
    <div class="info_box">
      <span class="goods_name van-ellipsis">{{ good.spuTitle }}</span>
      <div class="goods_desc">
        <span class="flag" v-if="good.billFlag === 'Y'">先享后付</span>
        <span class="flag" v-if="good.vipBuyFlag === 'Y'">会员专享</span>
        <span class="flag" v-if="isIntegral">积分专享</span>
        <div class="" v-if="good.goodsLabels && good.goodsLabels.length">
          <span v-for="tag in good.goodsLabels" :key="tag">{{ tag }}</span>
        </div>
        <span v-if="good.adWords">{{ good.adWords }}</span>
      </div>
      <div class="price_box">
        <template v-if="isIntegral">
          <span class="integral">{{ good.integral }} <span>积分</span></span>
        </template>
        <template v-else>
          <span class="unit">￥</span>
          <span class="price">{{ formatMoney(good.priceDown, 0) }}</span>
          <span class="price_last"
            >.{{ formatValue(good.priceDown, "split")[1] }}</span
          >
        </template>
        <span class="old">￥{{ formatMoney(good.price, 2) }}</span>
      </div>
    </div>
  </div>
  <!-- <IntegralMemberDialog
    ref="IntegralMemberDialogRef"
    actionType="click"
    @cancel="$goodsRouter(good)"
  ></IntegralMemberDialog> -->
</template>

<script setup>
const { data } = defineProps(["data"]);
const { proxy } = getCurrentInstance();
const good = computed(() => data.regionSpuVO || data);
const isIntegral = computed(
  () => good.value.regionType && good.value.regionType.includes(proxy.$global.GOODS_REGION_INTEGRAL_ZONE)
);

// 积分先享后付弹出
// import IntegralMemberDialog from "@/components/Dialog/IntegralMemberDialog.vue";
// const IntegralMemberDialogRef = ref(null);
// const toGoodDetail = (good) => {
//   IntegralMemberDialogRef.value.trigger(good.regionType);
// };
</script>

<style lang="scss" scoped>
@import "./index.scss";
</style>
