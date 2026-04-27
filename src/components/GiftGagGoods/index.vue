<template>
  <div class="goods-list" v-if="list.length>0">
    <div class="title">精选礼包</div>
    <van-list
      v-model:loading="loading"
      :finished="finished"
      finished-text="——没有更多了——"
      @load="getList"
      :immediate-check="false"
    >
      <goods-card :goods-list="list" :round="true"></goods-card>
    </van-list>
  </div>
</template>

<script setup>
  import GoodsCard from '@/components/GoodsCard'
  import { goodsList } from '@/api/goods'
  const loading = ref(false)
  const finished = ref(false)
  const list = ref([])
  const data = reactive({
    queryParams: {
      billFlag: 'Y',
      pageNum: 1,
      pageSize: 10
    }
  })
  const { queryParams } = toRefs(data)
  const getList = () => {
    loading.value = true
    goodsList(queryParams.value).then(res => {
      loading.value = false
      list.value = [...list.value, ...res.data]
      if(list.value.length >= res.total) {
        finished.value = true
      } else {
        queryParams.value.pageNum ++
      }
    }).catch(() => {
      loading.value = false
      finished.value = true // 防止死循环
    })
  }
  onMounted(() => {
    getList()
  })
</script>

<style lang="scss" scoped>
  .goods-list{
    padding: 0 10px;
    .title{
      margin: 4px 0 13px 3px;
      font-size: 15px;
      font-family: PingFang-SC-Bold, PingFang-SC;
      font-weight: bold;
      color: #000000;
      line-height: 21px;
    }
  }
</style>