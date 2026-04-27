<template>
  <van-list
    v-model:loading="loading"
    :finished="finished"
    finished-text="没有更多了"
    @load="onLoad"
  >
<!--   <div class="guess pb-[10px]">猜你喜欢</div> -->
    <div class="home_product">
      <!-- 左 -->
      <div class="leftList">
        <div
          v-for="(item, index) in leftList"
          :key="index"
          @click="goToGoodsDetail(item)"
        >
          <van-image :src="item.imgUrl" class="img" lazy-load />

          <div class="info">
            <div class="title">
              {{ item.spuTitle }}
            </div>
            <div
              class="new-price text-[#FF0301] text-[11px] font-bold my-[5px]"
            >
              <div>
                <span>¥</span>
                <span class="text-[16px]">{{
                  formatMoney(
                    regionType === "HOME_TOP" || regionType === "RECOMMEND"
                      ? item.redeemPrice
                      : item.newPrice,
                    2
                  )
                }} </span>
               <!--  <span class="text-[12px]"> 券后价</span> -->
                <span v-if="regionType === 'HOME_TOP' || regionType === 'RECOMMEND'" class="text-[16px]"
                  >+{{ item.redeemPoints }}</span
                >
                <span v-if="regionType === 'HOME_TOP' || regionType === 'RECOMMEND'">积分</span>
              </div>
            </div>
          <!--   <div
              class="old-price text-[#333333] text-[11px] line-through opacity-60"
            >
              <span>¥{{ formatMoney(item.oldPrice, 2) }}</span>
            </div> -->
          </div>
        </div>
      </div>
      <!-- 右 -->
      <div class="rightList">
        <div
          v-for="(item, index) in rightList"
          :key="index"
          @click="goToGoodsDetail(item)"
        >
          <van-image :src="item.imgUrl" class="img" lazy-load />

          <div class="info">
            <div class="title">
              {{ item.spuTitle }}
            </div>
            <div
              class="new-price text-[#FF0301] text-[11px] font-bold my-[5px]"
            >
              <div>
                <span>¥</span>
                <span class="text-[16px]">{{
                  formatMoney(
                    regionType === "HOME_TOP" || regionType === "RECOMMEND"
                    ? item.redeemPrice
                    : item.newPrice,
                    2
                  )
                }}</span>
                <!--  <span class="text-[12px]"> 券后价</span> -->
                <span v-if="regionType === 'HOME_TOP' || regionType === 'RECOMMEND'" class="text-[16px]"
                  >+{{ item.redeemPoints }}</span
                >
                <span v-if="regionType === 'HOME_TOP' || regionType === 'RECOMMEND'">积分</span>
              </div>
            </div>
          <!--   <div
              class="old-price text-[#333333] text-[11px] line-through opacity-60"
            >
              <span>¥{{ formatMoney(item.oldPrice, 2) }}</span>
            </div> -->
          </div>
        </div>
      </div>
    </div>
  </van-list>
</template>
<script setup>
import { formatMoney, formatValue } from "@/utils/common";
import { goodsRouter } from "@/utils/toRouter";
import { appPointGoodsDetail } from "@/utils/appJS";
import {
  regionGoods,
  goodsList,
  preferentialGoods,
  categoryList,
  GET_PRODUCT_LIST,
} from "@/api/goods";
import { getGiftData } from "@/api/member";
import {
  homePointsGoodsListApi,
  homeCategoryGoodsListApi,
  cardGiftListApi,
} from "@/api/points/goods";
import { defineExpose } from "vue";

const { proxy } = getCurrentInstance();
const { regionType, categoryId, list, card, giftData } = defineProps([
  "regionType",
  "categoryId",
  "list",
  "card",
  "giftData",
]);
const emit = defineEmits(["loaded"]);

// 跳转商品详情-----------------------------------
const goToGoodsDetail = (item) => {
  if (item.pointProductId) {
    appPointGoodsDetail(item.pointProductId);
  } else {
    goodsRouter(item);
  }
};

// 请求接口-----------------------------------
const leftList = ref([]);
const rightList = ref([]);
const loading = ref(false);
const finished = ref(false);
const pageNum = ref(0);
const pageSize = ref(20);
const onLoad = async () => {
  let res = {};
  if (list) {
    res.data = list;
    res.total = list.length;
  } else if (categoryId) {
    res = await homeCategoryGoodsListApi({
      groupName: "GOODS_IN",
      categoryId,
      pageNum: (pageNum.value += 1),
      pageSize: pageSize.value,
    });
    // console.log(111, JSON.stringify(res, null, 2));
  } else if (regionType) {
    res = await homePointsGoodsListApi({
      groupName: "GOODS_OUT",
      pageNum: (pageNum.value += 1),
      pageSize: pageSize.value,
      minPoints: giftData?.minPoints || "",
      maxPoints: giftData?.maxPoints || "",
    });
    // console.log(222, JSON.stringify(res, null, 2));
  } else if (card) {
    res = await preferentialGoods({
      ...card,
      pageNum: (pageNum.value += 1),
      pageSize: pageSize.value,
    });
    if (res.data && res.data.length) {
      res.data = res.data.map((item) => {
        let _item = JSON.parse(JSON.stringify(item));
        _item = item.regionSpuVO;
        _item.vipBuyFlag = "Y";
        _item.cardType = card.cardType;
        return _item;
      });
    }
  } else if (giftData) {
    const data = {
      vipId: giftData.vipId,
      cardType: giftData.cardType,
      viewCode: giftData.viewCode,
      pageNum: (pageNum.value += 1),
      pageSize: pageSize.value,
    };
    res = await getGiftData(data);
    if (res.data && res.data.length) {
      res.data = res.data.map((item) => {
        let _item = JSON.parse(JSON.stringify(item));
        _item = item.regionSpuVO;
        _item.vipBuyFlag = "Y";
        return _item;
      });
    }
  }
  // console.log('页码', pageNum.value);
  if (res.data && res.data.length > 0) {
    loading.value = false;
    res.data.forEach((item) => {
      //映射化数据
      (item.imgUrl = item.image || item.icon || item.thumbPics),
        (item.newPrice = item.vipPrice || item.redeemPrice),
        (item.oldPrice = item.price);
    });
    leftList.value = [
      ...leftList.value,
      ...res.data.filter((item, index) => index % 2 === 0),
    ];
    rightList.value = [
      ...rightList.value,
      ...res.data.filter((item, index) => index % 2 !== 0),
    ];

    if (giftData && pageNum.value === 1) {
      emit("loaded", giftData.cardType);
    }
  }
  // 数据全部加载完成
  if (
    !res.total ||
    leftList.value.length + rightList.value.length >= res.total
  ) {
    finished.value = true;
  }
};

const resetList = () => {
  leftList.value = [];
  rightList.value = [];
  pageNum.value = 0;
  finished.value = false;
  loading.value = true;
  nextTick(() => {
    onLoad();
  });
};
defineExpose({ resetList });
</script>


<style lang="scss" scoped>
@import "./index.scss";
</style>
