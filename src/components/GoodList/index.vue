<template>
  <van-list
    v-model:loading="loading"
    :finished="finished"
    finished-text="没有更多了"
    @load="onLoad"
  >
    <!-- <van-cell v-for="item in list" :key="item.spuId" :title="item.spuTitle" /> -->
    <div class="listWrap">
      <div class="left">
        <goodItem :data="item" v-for="item in leftList" :key="item.spuId" />
      </div>
      <div class="right">
        <goodItem :data="item" v-for="item in rightList" :key="item.spuId" />
      </div>
    </div>
  </van-list>
</template>

<script setup>
import goodItem from "@/components/GoodList/components/GoodItem/index.vue";
import { goodsList ,regionGoods} from "@/api/goods";
const { regionType, categoryId ,list} = defineProps(["regionType","categoryId","list"]);

const leftList = ref([]);
const rightList = ref([]);

const loading = ref(false);
const finished = ref(false);

const pageNum = ref(0);
const pageSize = ref(4);

const onLoad = async () => {
  // 异步更新数据
  let res = {};
  if(list){
    res.data = list
    res.total = list.length
  }else if(categoryId){
    res = await goodsList({
      categoryId,
      pageNum: (pageNum.value += 1),
      pageSize: pageSize.value,

    })
  }else if(regionType){
    res = await regionGoods({
      regionType,
      pageNum: (pageNum.value += 1),
      pageSize: pageSize.value,
    })
  }

  leftList.value = leftList.value.concat(
    res.data.filter((_, index) => index % 2 == 0)
  );
  rightList.value = rightList.value.concat(
    res.data.filter((_, index) => index % 2 !== 0)
  );

  // 加载状态结束
  loading.value = false;

  // 数据全部加载完成
  if (
    !res.total ||
    leftList.value.length + rightList.value.length >= res.total
  ) {
    finished.value = true;
  }
};

</script>

<style lang="scss" scoped>
.listWrap {
  columns: 2;
  column-gap: 10px;
  margin: 10px;
  >div{
    -webkit-column-break-inside: avoid;
  }
}
</style>
