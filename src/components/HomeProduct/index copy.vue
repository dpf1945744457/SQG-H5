<template>
  <van-list
    v-model:loading="loading"
    :finished="finished"
    finished-text="没有更多了"
    @load="onLoad"
  >
    <div class="home_product">
      <!-- 左 -->
      <div class="leftList">
        <div v-for="(item, index) in leftList" :key="index" @click="$goodsRouter(item)">
          <van-image :src="item.imgUrl" class="img" lazy-load />

          <div class="info">
            <div class="title">
              <!-- <img src="@/assets/images/new1.png" style="width: 41px; height: 12px; margin-right: 4px" /> -->
              {{ item.spuTitle }}
            </div>
            <div class="tag">
              <img src="@/assets/images/v-price.png" />
            </div>
            <!-- <div class="tag">
              <div class="vip-tag" v-if="item.vipBuyFlag === 'Y'">
                <img src="@/assets/images/vip1.png" />
                会员专享
              </div>
            </div> -->
            <!-- <span v-if="item.billFlag === 'Y'">先享后付</span> -->
            <!-- <span v-if="item.vipBuyFlag === 'Y'"> 会员专享 </span> -->

            <!-- <template v-if="item.goodsLabels && item.goodsLabels.length">
                <span v-for="tag in item.goodsLabels" :key="tag">{{
                  tag
                }}</span>
              </template> -->
            <div class="price">
              <div class="vip">
                <div><span>￥</span>{{ formatMoney(item.vipPrice, 2) }}</div>
              </div>
              <div :class="giftData?.pageName == 'newCard' ? 'price' : 'origin'">
                ￥{{ formatMoney(item.price, 2) }}
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- 右 -->
      <div class="rightList">
        <div v-for="(item, index) in rightList" :key="index" @click="$goodsRouter(item)">
          <van-image :src="item.imgUrl" class="img" lazy-load />
          <div class="info">
            <div class="title">
              <!-- <img
                src="@/assets/images/new1.png"
                style="width: 41px; height: 12px; margin-right: 4px"
              /> -->
              {{ item.spuTitle }}
            </div>
            <div class="tag">
              <img src="@/assets/images/v-price.png" />
            </div>
            <!-- <div class="tag">
              <div class="vip-tag" v-if="item.vipBuyFlag === 'Y'">
                <img src="@/assets/images/vip1.png" />
                会员专享
              </div>
            </div> -->
            <!-- <span v-if="item.billFlag === 'Y'">先享后付</span> -->
            <!-- <span v-if="item.vipBuyFlag === 'Y'"> 会员专享 </span>
              <template v-if="item.goodsLabels && item.goodsLabels.length">
                <span v-for="tag in item.goodsLabels" :key="tag">{{
                  tag
                }}</span>
              </template> -->
            <div class="price">
              <div class="vip">
                <div><span>￥</span>{{ formatMoney(item.vipPrice, 2) }}</div>
              </div>
              <div :class="giftData?.pageName == 'newCard' ? 'price' : 'origin'">
                ￥{{ formatMoney(item.price, 2) }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </van-list>
</template>
<script setup>
import { formatMoney, formatValue } from '@/utils/common'
import { goodsRouter } from '@/utils/toRouter'
import {
  regionGoods,
  goodsList,
  preferentialGoods,
  categoryList,
  GET_PRODUCT_LIST
} from '@/api/goods'
import { getGiftData } from '@/api/member'
import { homePointsGoodsListApi } from '@/api/points/goods'
import { defineExpose } from 'vue'
const leftList = ref([])
const rightList = ref([])
const loading = ref(false)
const finished = ref(false)
const pageNum = ref(0)
const { proxy } = getCurrentInstance()
const { regionType, categoryId, list, card, giftData } = defineProps([
  'regionType',
  'categoryId',
  'list',
  'card',
  'giftData'
])


const emit = defineEmits(['loaded'])
const onLoad = async () => {
  let res = {}
  if (list) {
    res.data = list
    res.total = list.length
  } else if (categoryId) {
    res = await goodsList({
      categoryId,
      pageNum: (pageNum.value += 1),
      pageSize: 20
    })
  } else if (regionType) {
    res = await regionGoods({
      regionType,
      pageNum: (pageNum.value += 1),
      pageSize: 20
    })
  } else if (card) {
    res = await preferentialGoods({
      ...card,
      pageNum: (pageNum.value += 1),
      pageSize: 20
    })
    if (res.data && res.data.length) {
      res.data = res.data.map(item => {
        let _item = JSON.parse(JSON.stringify(item))
        _item = item.regionSpuVO
        _item.vipBuyFlag = 'Y'
        _item.cardType = card.cardType
        return _item
      })
    }
  } else if (giftData) {
    const data = {
      vipId: giftData.vipId,
      cardType: giftData.cardType,
      viewCode: giftData.viewCode,
      pageNum: (pageNum.value += 1),
      pageSize: 20
    }
    res = await getGiftData(data)
    if (res.data && res.data.length) {
      res.data = res.data.map(item => {
        let _item = JSON.parse(JSON.stringify(item))
        _item = item.regionSpuVO
        _item.vipBuyFlag = 'Y'
        return _item
      })
    }
  }


  if (res.data && res.data.length > 0) {
    res.data.forEach(item => {
      item.imgUrl = item.image || item.icon || item.thumbPics
    })
    leftList.value = [...leftList.value, ...res.data.filter((item, index) => index % 2 === 0)]
    rightList.value = [...rightList.value, ...res.data.filter((item, index) => index % 2 !== 0)]

    // 加载状态结束
    loading.value = false
    if (giftData) {
      if (pageNum.value == 1) {
        emit('loaded', giftData.cardType)
      }
    }
  }
  // 数据全部加载完成
  if (!res.total || leftList.value.length + rightList.value.length >= res.total) {
    finished.value = true
  }
}

// 查看产品详情
// const productRouter = row => {
//   // if (props.isCheckMember) {
//   //   emit("memberCheck", row);
//   // } else {
//   //   proxy.$productRouter(row);
//   // }
//   if (row.spuId) {
//     goodsRouter({ spuId: row.spuId })
//     return false
//   }

//   if (row.regionSpuVO && Object.keys(row.regionSpuVO)) {
//     goodsRouter({ spuId: row.regionSpuVO.spuId })
//     return false
//   }

//   proxy.$productRouter(row)
// }


// 在组件挂载时立即加载数据
// onMounted(() => {
//   // 移除  会导致调用两次
//   if ((categoryId || regionType || card || giftData) && !list) {
//     onLoad()
//   }
// })



const resetList = () => {
  leftList.value = []
  rightList.value = []
  pageNum.value = 0
  finished.value = false
  loading.value = false
}
defineExpose({ resetList })
</script>
<style lang="scss" scoped>
@import './index.scss';
</style>
