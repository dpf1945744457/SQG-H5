<template>
  <div class="hot_box">
    <div
      class="hot_cell"
      :class="`hot_cell_0${(index % 4) + 1}`"
      v-for="(item, index) in list"
      :key="`hot_category_${index}`"
      @click="lookCategory(item)"
    >
      <!-- <img
        :src="`/static/images/home_bg_0${(index % 4) + 1}.png`"
        class="img"
      /> -->
      <div class="inner">
        <div class="title">
          <span class="txt">{{ item.name }}</span>
          <!-- <img src="@/assets/images/home/hot.png" class="hot" /> -->
        </div>
        <div class="sub_title">
          <span class="txt">美味零食 百吃不厌</span>
        </div>
        <div class="show_product">
          <img :src="item.icon" mode="aspectFill" class="img" />
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { useRouter } from "vue-router";
const props = defineProps({
  list: {
    type: Array,
    default: () => [],
  },
});
const router = useRouter();
const { proxy } = getCurrentInstance();

// 查看分类
const lookCategory = (row) => {
  let m = row.funcValues || [];
  let n = m[0] || {};
  let arr = n.relationId ? n.relationId.split(",") : [];
  let id = arr[arr.length - 2];
  router.push({ path: "/goods-list", query: { categoryId: id } });
};
</script>
<style lang="scss" scoped>
@import "./Category.scss";
</style>
