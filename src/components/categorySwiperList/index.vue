<template>
  <div v-if="dataList.length" class="wrap">
    <van-tabs
      v-model:active="active"
      :color="lineColor"
      :sticky="offsetTop ? true : false"
      :offset-top="offsetTop ? offsetTop : 0"
    >
      <van-tab
        :title="category.categoryName"
        v-for="category in dataList"
        :key="category.categoryId"
      >
        <!-- <GoodList :categoryId="category.categoryId"/> -->
        <div class="content">
          <home-product
            :ref="el => setHomeProductRef(el, category.categoryId)"
            :categoryId="category.categoryId"
          ></home-product>
        </div>
      </van-tab>
    </van-tabs>
  </div>
</template>

<script setup>
const active = ref(0)
import { categoryList } from '@/api/goods'
import { onMounted, toRefs } from 'vue'

/* defineProps(['offsetTop']) */
const props = defineProps({
  offsetTop: {
    default: 0
  },
  lineColor: {
    type: String,
    default: '#1C2A39'
  }
})

const { offsetTop, lineColor } = toRefs(props)

// import GoodList from "@/components/GoodList";
import HomeProduct from '@/components/HomeProduct/index'
const dataList = ref([])
onMounted(() => {
  categoryList({
    navStatus: 'Y',
    parentId: 57
  }).then(res => {
    dataList.value = res.data
  })
})
const homeProductRefs = ref({})
const setHomeProductRef = (el, categoryId) => {
  if (el) {
    homeProductRefs.value[categoryId] = el
    handleTabChange(categoryId)
  }
}

const handleTabChange = name => {
  const componentInstance = homeProductRefs.value[name]
  if (componentInstance) {
    componentInstance.resetList()
  } else {
    console.warn(`Tab ${name} 下的组件尚未挂载`)
  }
}
</script>

<style lang="scss" scoped>
// $custom_height: 90px;
// .wrap {
//   min-height: calc(100vh - #{$custom_height});
// }
.content {
  margin: 10px;
}
</style>
