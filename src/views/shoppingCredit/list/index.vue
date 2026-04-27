<template>
  <div class="shoppingCredit-list-page">
    <NavigationBar pageName="购物金" is-back></NavigationBar>

    <div class="shoppingCredit">
      <div class="card-list">
        <template v-if="courtesyCardList.length > 0">
          <div 
            class="card-item" 
            v-for="item in courtesyCardList" 
            :key="item.recordId"
            :style="{ backgroundImage: `url(${CardBg})` }"
            :class="{ 'card-item-grey': item.customType !== '00' && item.customType !== '06' }"
            @click.stop="isChoose && handleSelectFn(item)"
          >
            <div class="item-l">
              <div class="item-l-top">
                <span>{{ item.price }}</span>
                <span class="yuan">{{ item.unit }}</span>
              </div>
              <div class="item-l-bom">无门槛</div>
            </div>
            <div class="item-r">
              <div class="item-r-desc">
                <span class="desc-title">{{ item.couponName }}</span>
                <span class="desc-time">{{ item.validStartTime }}至{{ item.validEndTime }}</span>
                <span class="desc-span">{{ item.availableProductText }}可用</span>
              </div>
              <!-- 正常 -->
              <div class="item-r-tag" v-if="!isChoose">
                <span class="tag-00" v-if="item.customType === '00'" @click.stop="!isChoose && handleUseFn(item)">去使用</span>
                <img class="tag-01" :src="CardType1" alt="" v-if="item.customType === '01'">
                <img class="tag-01" :src="CardType5" alt="" v-if="item.customType === '05'">
              </div>
              <!-- 选择 -->
              <div class="select-box" v-else>
                <img
                  v-if="item.customType === '00'"
                  class="select-img"
                  :src="item.customSelect ? Select : Unselect" 
                  alt=""
                >
                <img v-if="item.customType === '01'" class="tag-01" :src="CardType1" alt="" >
                <img v-if="item.customType === '05'" class="tag-01" :src="CardType5" alt="" >
              </div>
            </div>
          </div>
        </template>
        <template v-else>
          <van-empty image-size="100" description="暂无购物金" />
        </template>
      </div>
      
      <template v-if="isChoose">
        <van-button class="choose-btn" block color="#FD4C24" @click="handleChooseCreditFn">
          确定
        </van-button>
      </template>
    </div>
  </div>
</template>


<script setup>
import NavigationBar from '@/components/NavigationBar'
import { computed, onMounted, ref } from 'vue'
import { couponRecordListByUserApi } from '@/api/shoppingCredit'
import { useUserStore } from '@/stores'
import { useRoute, useRouter } from 'vue-router'
import { Toast } from 'vant'
// 图标
import CardBg from '@/assets/images/shoppingCredit/card_bg.png'
import CardType1 from '@/assets/images/shoppingCredit/card_type1.png'
import CardType5 from '@/assets/images/shoppingCredit/card_type5.png'
import Select from "@/assets/images/shoppingCredit/select.png"
import Unselect from "@/assets/images/shoppingCredit/unselect.png"


const { proxy } = getCurrentInstance()
const userStore = useUserStore()
const router = useRouter()
const route = useRoute()


// 优惠券列表-------------------------------
const availableProductMap = {
  '1': '全场通用',
  '2': '指定商品',
  '3': '指定分类',
}
const courtesyCardList = ref([])
const returnType = (item) => {
  // 00 可使用， 01已使用， 05已过期， 06未到期
  if(item.shopLimit <= 0) return '01'

  const currentDateString = new Date().toISOString().split('T')[0];
  const validStartDateString = new Date(item.validStartTime).toISOString().split('T')[0];
  const validEndDateString = new Date(item.validEndTime).toISOString().split('T')[0];
  if(validStartDateString > currentDateString) return '06'
  if(validEndDateString < currentDateString) return '05'

  return '00'
}
const getCourtesyCardListFn = async () => {  // 获取购物金列表
  try {
    const res = await couponRecordListByUserApi({ customerId: userStore.info?.id, couponType:'6' })
    if(res.rspCode === '0000'){
      const arr = res.data || []
      // const multipliedArr = arr.flatMap((item, index) => Array.from({ length: 6 }, (_, subIndex) => ({ ...item, recordId: `${item.recordId}_${index}_${subIndex}` })));

      const currentDateString = new Date().toISOString().split('T')[0];
      courtesyCardList.value = arr.map(item=>{
        const validEndDateString = new Date(item.validEndTime).toISOString().split('T')[0];
        return {
          ...item,
          price: item.couponType === '6'? item.shopLimit : !item.cashDeduction ? `${item.productDiscount * 100}` : item.cashDeduction,
          unit: item.couponType === '6'? '元' : !item.cashDeduction ? '折' : '元',
          availableProductText: availableProductMap[item.availableProduct],
          customSelect: Number(item.recordId) === Number(isRecordId.value) ? true : false,
          customType: returnType(item)
          // customType: '05'
        }
      })
      // console.log(666, JSON.stringify(arr, null, 2));
    }
  } catch (error) {
    console.log('优惠券列表查询失败', error);
  }
}
const handleSelectFn = (item) => {  //切换选择状态
  if(!isChoose.value) return
  if(item.customType !== '00') return

  courtesyCardList.value.forEach(i => {
    if (i.recordId !== item.recordId) {
      i.customSelect = false;
    }
  });
  item.customSelect = !item.customSelect
}
const handleChooseCreditFn = () => {  //选择购物金
  if(!isChoose.value) return

  // ✅ 发送数据给 uni-app
  const item = courtesyCardList.value.find(i => i.customSelect)
  proxy.$sendMessageToApp('pushShoppingGold', item);
}


  //去使用-------------------------------------
const handleUseFn = (item) => {
  if(isChoose.value) return
  router.push({
    path: '/shoppingCredit',
    query: { showBack: 'true' }
  })
}


// 是否为选择模式----------------------------------
const isChoose = ref(false)
const isRecordId = ref(null)
onMounted(()=>{
  // isChoose.value = !(route.query.choose === 'true')
  isChoose.value = route.query.choose === 'true'
  isRecordId.value = Number(route.query.recordId)
  getCourtesyCardListFn()
})
</script>


<style scoped lang="scss">
.shoppingCredit-list-page {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;

  .shoppingCredit {
    flex: 1;
    min-height: 0;
    position: relative;

    .card-list {
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      padding: 10px;
      box-sizing: border-box;
      overflow-y: auto;
      padding-bottom: 60px;

      .card-item {
        flex-shrink: 0; 
        width: 100%;
        height: 90px;
        background-size: 100%;
        background-repeat: no-repeat;
        margin-bottom: 10px;
        display: flex;
        align-items: center;
        position: relative;
        .item-l {
          height: 80%;
          width: 25%;
          color: #CD5D32;
          font-size: 12px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 10px;
          border-right: 0.5px dashed #FF9164;
          .item-l-top {
            color: #FD4C24;
            font-size: 18px;
            font-weight: 600;
            .yuan {
              color: #CD5D32;
              font-size: 12px;
            }
          }
          .item-l-bom {
          }
        }
        .item-r {
          flex: 1;
          margin-left: 10px;
          font-size: 12px;
          color: #999999;
          display: flex;
          align-items: center;
          justify-content: space-between;
          .item-r-desc {
            display: flex;
            flex-direction: column;
            gap: 8px;
            .desc-title {
              font-size: 14px;
              color: #333333;
              font-weight: 500;
            }
          }
          .item-r-tag {
            margin-right: 15px;
            
            .tag-00 {
              background: #FE4F1A;
              color: #FFFFFF;
              font-size: 14px;
              padding: 8px;
              display: flex;
              align-items: center;
              justify-content: center;
              border-radius: 20px;
            }
            .tag-01, .tag-02 {
              width: 43px;
              height: 38px;
              object-fit: contain;
              position: absolute;
              top: -5px;
              right: -3px;
            }
          }
          .select-box {
            flex: 1;
            display: flex;
            align-items: center;
            justify-content: flex-end;
            padding-right: 20px;
            .select-img {
              width: 16px;
              height: 16px;
              object-fit: contain;
            }
            .tag-01 {
              width: 43px;
              height: 38px;
              object-fit: contain;
              position: absolute;
              top: -5px;
              right: -3px;
            }
          }
        }
        
        &.card-item-grey {
          .item-l {
            color: #666666 !important;
            .item-l-top {
              color: #666666 !important;
              .yuan {
                color: #666666 !important;
              }
            }
            .item-l-bom {
              color: #666666 !important;
            }
          }
        }
      }
    }


    .choose-btn {
      width: calc(100% - 20px);
      margin: 0 auto;
      border-radius: 40px;
      position: fixed;
      left: 0;
      right: 0;
      bottom: 10px;
    }

  }
}
</style>