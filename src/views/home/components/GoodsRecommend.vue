<template>
  <div class="goods-list-style">
    <div class="goods-list-style-item" v-for="item in goodsList" :key="item.spuId" @click="handleGoods(item)">
      <img class="goods-img" :src="item.image">
      <div class="goods-info">
        <div class="goods-info-top">
          <div class="goods-title overflow-2">
            <span class="member-price">会员价</span>{{ item.spuTitle }}
          </div>
          <div class="goods-spec overflow-1">
            {{ item.detailTitle }}
          </div>
          <div class="goods-label">
            <div class="scale">分期专享</div>
          </div>
        </div>
        <div class="goods-info-bottom">
          <div class="goods-price">
            <div class="goods-sales-price">
              ￥<span class="big-number">{{ formatValue(item.priceDown, 'split')[0] }}</span>.{{ formatValue(item.priceDown, 'split')[1] }}
            </div>
            <div class="goods-market-price">
              ￥{{ formatMoney(item.price) }}
            </div>
          </div>
        </div>
      </div>
    </div>
    <member-popup ref="memberPopupRef" v-model="memberUrl" @onClose="onClose" />
  </div>
</template>

<script setup>
  import MemberPopup from '@/components/MemberPopup'
  import { getMemberInfo } from '@/api/member'
  import { useUserStore } from '@/stores'
const userStore = useUserStore();
  const { proxy } = getCurrentInstance()
  const router = useRouter()
  const memberUrl = ref('')
  const store = useStore()
  
  const props = defineProps({
    goodsList: {
      type: Array,
      default: () => []
    }
  })
  const memberPopupRef = ref(null)
  const data = reactive({
    memnerInfo: {},
    curGoods: {}
  })
  const { memnerInfo, curGoods } = toRefs(data)
   // 点击商品
   const handleGoods = (item) => {
    curGoods.value = {}
    if(item.vipBuyFlag === 'Y') { // 会员商品
      loginValid(() => {
        if (memnerInfo.value.cardType === 'NON') { // 待开通会员
          curGoods.value = item
          memberPopupRef.value.show = true
        } else {
          proxy.$goodsRouter(item)
        }
      })
    } else {
      proxy.$goodsRouter(item)
    }
  }
  // 放弃开通会员
  const onClose = () => {
    proxy.$goodsRouter(curGoods.value)
  }
  // 判断登录
  const loginValid = (callback) => {
    if(userStore.info) {
      callback()
    } else {
      toLogin()
    }
  }
  const toLogin = () => {
    proxy.appLogin()
  }
  onMounted(() => {
    if(userStore.info) {
    }
  })
</script>

<style lang="scss" scoped>
  .goods-list-style-item{
    margin: 10px;
  }
  .goods-price{
    margin-top: 6px;
    .sale-price{
      font-size: 12px;
      font-family: PingFang-SC-Bold, PingFang-SC;
      font-weight: bold;
      color: #E9362E;
      .big-number{
        font-size: 18px;
      }
    }
    .market-price{
      margin-left: 5px;
      font-size: 12px;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      color: #999999;
      text-decoration: line-through;
    }
  }
  .goods-info{
    margin-left: 14px;
  }
  .goods-info-top .goods-label{
    display: flex;
    .scale{
      border-radius: 2px;
      border: 1px solid #E9362E;
      font-size: 12px;
      transform: scale(0.8);
      transform-origin: left top;
      padding: 1px 3px;
      color: #E9362E;
      margin-top: 4px;
    }
  }
  .goods-sales-price{
    .big-number{
      font-size: 18px !important;
    }
  }
  .goods-title{
    .member-price{
      display: inline-block;
      font-size: 12px;
      transform: scale(0.8);
      transform-origin: left center;
      font-weight: 400;
      color: #FFFFFF;
      background: #E9362E;
      border-radius: 2px;
      padding: 1px 3px;
    }
  }
</style>