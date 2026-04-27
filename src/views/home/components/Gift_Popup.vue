<template>
  <div v-if="show" class="custom-overlay" @click="handleOverlayClick">
    <div class="gift-popup-content">
        <img v-if="showCloseBtn" :src="GiftPopupxImg" alt="" class="gift-popup-close-img" @click="handleCloseFn" />
        <span class="gift-popup-more-btn" @click="handleMoreFn">查看更多</span>

        <Swiper
          class="gift-swipe"
          :slides-per-view="'auto'"
          :loop="false"
          :centered-slides="true"
          :space-between="10"
          :modules="modules"
        >
          <SwiperSlide v-for="item in swiperList" :key="item.id">
            <div class="card-inner">
              <img :src="item?.regionSpuVO?.image" alt="" class="gift-swipe-img">
              <span class="gift-swipe-title">{{ item?.regionSpuVO?.spuTitle }}</span>

              <div class="gift-popup-claim-btn" @click="handleClaimFn(item.id)"></div>
            </div>
          </SwiperSlide>
        </Swiper>
    </div>
  </div>


  <!-- 兑换开卡礼地址弹框 -->
  <SubmitAddress
    v-model:show="showSubmitAddress"
    :listDataCard="listDataCard"
    v-model:hasClose="hasClose"
    @confirmClick="confirmClick" 
    @editAddress="editAddress"
  />
</template>


<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { Swiper, SwiperSlide } from 'swiper/vue'
import 'swiper/css'
import 'swiper/css/pagination'
import { Pagination } from 'swiper/modules'
import GiftPopupImg from '@/assets/images/home/new_home/gift_Popup.png'
import GiftPopupxImg from '@/assets/images/home/new_home/gift_Popup_x.png'
import GiftPopupLeftImg from '@/assets/images/home/new_home/gift_Popup_l.png'
import GiftPopupRightImg from '@/assets/images/home/new_home/gift_Popup_r.png'
import SubmitAddress from "./SubmitAddress.vue"
import { submitMember, submitCard } from "@/api/member"
import { Toast } from 'vant'


const props = defineProps({
  visible: {
    type: Boolean,
    default: true
  },
  zIndex: {
    type: Number,
    default: 2000
  },
  showCloseBtn: {
    type: Boolean,
    default: false
  },
  closeOnClickOverlay: {
    type: Boolean,
    default: false
  },
  imageSrc: {
    type: String,
    default: ''
  },
  vipId: {
    type: Number,
    default: 0
  },
  giftListData: {
    type: Object,
    default: () => {}
  }
})
const emit = defineEmits(['update:show', 'close', 'memberClick'])


const { proxy } = getCurrentInstance()
const router = useRouter()
const route = useRoute()
const modules = [Pagination]


// 开卡礼商品-----------------------------------------
const swiperList = ref([])
const swiperIndex = ref(0)
const changeGiftFn = (index) => {
  swiperIndex.value = index
}
const handleClaimFn = async (id) => {  //立即领取
    try {
        const item = swiperList.value.find(item => item.id === id)
        // console.log(item);
        // return
        const res = await submitMember({ vipId: props.vipId, id: item.id });
        if (res.rspCode == "0000") {
          listDataCard.value = {
            id: res.data,
            goodImg: item.regionSpuVO.image,
            type: "myType"
          };
          show.value = false
          showSubmitAddress.value = true;
        }
    }catch(error) {
        console.log('立即领取失败', error);
    }
}
// 开卡礼地址弹窗------------------------------------
const showSubmitAddress = ref(false)  
const listDataCard = ref()
const hasClose = ref(false)
const confirmClick = async ({ addressId, id }) => {  // 确认收货地址
  if (!addressId) {
    Toast("请选择收货地址");
    return;
  }

  try {
    const res = await submitCard({ addressId: addressId, id: id });
    if (res.rspCode === "0000") {
      showSubmitAddress.value = false;
      hasClose.value = false
      proxy.$sendMessageToApp("runJS", {  // 刷新我的页面
        effect: "/my",
        func: "runJS_reloadPage()",
      });
      router.push({
        path: "/block/success",
        query: { orderId: res.data, type: route.path },
      });
    }
  }catch(error) {
    console.log('兑换开卡礼失败', error);
    hasClose.value = true
  }
};
const editAddress = (isdefault) => {  // 编辑地址
  if (isdefault) {
    proxy.$toSelectAddress();
  } else {
    proxy.$toAddressAdd();
  }
}


// 查看更多------------------------------
const handleMoreFn = () => {
  show.value = false
  window.__skipNextJumpPage = true
  router.push({ path: "/block/newCard" });
}



// 点击事件-------------------------------------------
const handleOverlayClick = () => {   //点击遮罩
  if (props.closeOnClickOverlay) {
    handleCloseFn()
  }
}
const handleBtnareaClick = () => {  //按钮立即领取
  emit('memberClick')
}
const handleCloseFn = () => {  //关闭
  show.value = false
}


// 初始化---------------------------------------------------
const show = ref(true)
onMounted(() => {
  show.value = props.visible
  swiperList.value = props.giftListData?.viewMap?.CARD_OPEN_GIFT?.slice(0, 4)
  return
  // swiperList.value = [
  //   {
  //       "id": 40,
  //       "vipId": 3,
  //       "viewCode": "CARD_OPEN_GIFT",
  //       "status": "VALID",
  //       "image": "https://xyh-prods.oss-cn-shenzhen.aliyuncs.com/utd-oss/8934e03f7c2345f4883939be7a2847f21768378736550.jpg",
  //       "title": "【原箱原礼盒礼袋】格拉洛精选珍藏干红葡萄酒 法国原瓶进口 荣获国际大奖 送礼佳品 限量编号750ml*6瓶一箱装 ",
  //       "desc": "",
  //       "sortNum": 1,
  //       "funcType": "IN",
  //       "linkType": "GOODS",
  //       "linkTypeValue": "2458",
  //       "createBy": "admin",
  //       "createTime": "2026-01-27 13:59:32",
  //       "updateBy": "admin",
  //       "updateTime": "2026-02-04 19:31:36",
  //       "remark": null,
  //       "content": null,
  //       "regionSpuVO": {
  //           "regionType": null,
  //           "regionTypeName": null,
  //           "isSelf": "N",
  //           "spuId": 2458,
  //           "sortNum": null,
  //           "goodsLabel": "",
  //           "spuTitle": "【原箱原礼盒礼袋】格拉洛精选珍藏干红葡萄酒 法国原瓶进口 荣获国际大奖 送礼佳品 限量编号750ml*6瓶一箱装 ",
  //           "price": 1088,
  //           "priceUp": 888,
  //           "priceDown": 888,
  //           "sale": 129,
  //           "image": "https://xyh-prods.oss-cn-shenzhen.aliyuncs.com/utd-oss/8934e03f7c2345f4883939be7a2847f21768378736550.jpg",
  //           "albumPics": "https://xyh-prods.oss-cn-shenzhen.aliyuncs.com/utd-oss/8934e03f7c2345f4883939be7a2847f21768378736550.jpg,https://xyh-prods.oss-cn-shenzhen.aliyuncs.com/utd-oss/dfb099116b5342feb14cf2ccc5b50bd21768378747241.jpg,https://xyh-prods.oss-cn-shenzhen.aliyuncs.com/utd-oss/5d3148afb8e943799c28cf1c8b917ffa1768378754493.jpg,https://xyh-prods.oss-cn-shenzhen.aliyuncs.com/utd-oss/4c32d9fd277045c7a6b2c83bce7209861768378761797.jpg,https://xyh-prods.oss-cn-shenzhen.aliyuncs.com/utd-oss/74b92ab0331143c2b2b96063227c76271768378767110.jpg",
  //           "detailTitle": "",
  //           "billFlag": "N",
  //           "vipBuyFlag": "N",
  //           "categoryId1": 128,
  //           "vipPrice": 0,
  //           "goodsLabels": null,
  //           "preferentialType": "CARD_OPEN_GIFT",
  //           "cardType": "YEAR_CARD",
  //           "spuCode": ""
  //       },
  //       "pointProductId": 40
  //   },
  //   {
  //       "id": 36,
  //       "vipId": 3,
  //       "viewCode": "CARD_OPEN_GIFT",
  //       "status": "VALID",
  //       "image": "https://cdn.zhongminzaixian.com/goods/2026011016065147531.jpg!w600",
  //       "title": "格卡诺（GKN）果蔬清洗机多功能食材肉类清洗机家用洗菜机 高配 GKN-JDJ-D",
  //       "desc": null,
  //       "sortNum": 1,
  //       "funcType": "IN",
  //       "linkType": "GOODS",
  //       "linkTypeValue": "2425",
  //       "createBy": "zhengziyi@szxyhtech",
  //       "createTime": "2026-01-15 11:50:07",
  //       "updateBy": "admin",
  //       "updateTime": "2026-02-03 11:14:23",
  //       "remark": null,
  //       "content": null,
  //       "regionSpuVO": {
  //           "regionType": null,
  //           "regionTypeName": null,
  //           "isSelf": "N",
  //           "spuId": 2425,
  //           "sortNum": null,
  //           "goodsLabel": "",
  //           "spuTitle": "格卡诺（GKN）果蔬清洗机多功能食材肉类清洗机家用洗菜机 高配 GKN-JDJ-D",
  //           "price": 899,
  //           "priceUp": 899,
  //           "priceDown": 899,
  //           "sale": 578,
  //           "image": "https://cdn.zhongminzaixian.com/goods/2026011016065147531.jpg!w600",
  //           "albumPics": "https://cdn.zhongminzaixian.com/goods/2026011016065147531.jpg!w600,https://cdn.zhongminzaixian.com/goods/2026011016065118388.jpg!w600,https://cdn.zhongminzaixian.com/goods/2026011016065152219.jpg!w600,https://cdn.zhongminzaixian.com/goods/2026011016065153848.jpg!w600,https://cdn.zhongminzaixian.com/goods/2026011016065179166.png!w600",
  //           "detailTitle": "",
  //           "billFlag": "N",
  //           "vipBuyFlag": "Y",
  //           "categoryId1": 57,
  //           "vipPrice": 0,
  //           "goodsLabels": null,
  //           "preferentialType": "CARD_OPEN_GIFT",
  //           "cardType": "YEAR_CARD",
  //           "spuCode": "10084000"
  //       },
  //       "pointProductId": 36
  //   },
  //   {
  //       "id": 35,
  //       "vipId": 3,
  //       "viewCode": "CARD_OPEN_GIFT",
  //       "status": "VALID",
  //       "image": "https://cdn.zhongminzaixian.com/goods/2025110614573898561.jpg!w600",
  //       "title": "先锋CQ-V6折叠干衣机",
  //       "desc": null,
  //       "sortNum": 2,
  //       "funcType": "IN",
  //       "linkType": "GOODS",
  //       "linkTypeValue": "1885",
  //       "createBy": "zhengziyi@szxyhtech",
  //       "createTime": "2026-01-10 17:12:04",
  //       "updateBy": "admin",
  //       "updateTime": "2026-02-03 14:01:05",
  //       "remark": null,
  //       "content": null,
  //       "regionSpuVO": {
  //           "regionType": null,
  //           "regionTypeName": null,
  //           "isSelf": "N",
  //           "spuId": 1885,
  //           "sortNum": null,
  //           "goodsLabel": "",
  //           "spuTitle": "先锋CQ-V6折叠干衣机",
  //           "price": 499,
  //           "priceUp": 499,
  //           "priceDown": 499,
  //           "sale": 308,
  //           "image": "https://cdn.zhongminzaixian.com/goods/2025110614573898561.jpg!w600",
  //           "albumPics": "https://cdn.zhongminzaixian.com/goods/2025110614573898561.jpg!w600,https://cdn.zhongminzaixian.com/goods/2025110614573878460.jpg!w600,https://cdn.zhongminzaixian.com/goods/2025110614573845047.jpg!w600,https://cdn.zhongminzaixian.com/goods/2025110614573814788.jpg!w600,https://cdn.zhongminzaixian.com/goods/2025110614573843321.jpg!w600",
  //           "detailTitle": "免打孔插电即用 ，便携式收纳随取随用  |  600W大功率，即开即热，配360°立体环风设计，让衣服快速风干  |  12小时定时模式，睡前烘干，早上醒来就能穿上干爽衣物  |  护理+速干双档位设计，适用不同衣物面料  |  杀菌除螨高达99%，呵护您家人的健康。",
  //           "billFlag": "N",
  //           "vipBuyFlag": "Y",
  //           "categoryId1": 34,
  //           "vipPrice": 0,
  //           "goodsLabels": null,
  //           "preferentialType": "CARD_OPEN_GIFT",
  //           "cardType": "YEAR_CARD",
  //           "spuCode": "10081929"
  //       },
  //       "pointProductId": 35
  //   },
  //   {
  //       "id": 32,
  //       "vipId": 3,
  //       "viewCode": "CARD_OPEN_GIFT",
  //       "status": "VALID",
  //       "image": "https://supplychain-yks-test.oss-cn-shenzhen.aliyuncs.com/2025/10/31/aff59a9f794a425e94c47445fac0cd64.jpg",
  //       "title": "德国巴赫/bach johann智能手表H13",
  //       "desc": null,
  //       "sortNum": 3,
  //       "funcType": "IN",
  //       "linkType": "GOODS",
  //       "linkTypeValue": "2324",
  //       "createBy": "zhengziyi@szxyhtech",
  //       "createTime": "2026-01-10 15:15:20",
  //       "updateBy": "admin",
  //       "updateTime": "2026-02-03 14:01:09",
  //       "remark": null,
  //       "content": null,
  //       "regionSpuVO": {
  //           "regionType": null,
  //           "regionTypeName": null,
  //           "isSelf": "N",
  //           "spuId": 2324,
  //           "sortNum": null,
  //           "goodsLabel": "",
  //           "spuTitle": "德国巴赫/bach johann智能手表H13",
  //           "price": 899,
  //           "priceUp": 899,
  //           "priceDown": 899,
  //           "sale": 390,
  //           "image": "https://supplychain-yks-test.oss-cn-shenzhen.aliyuncs.com/2025/10/31/aff59a9f794a425e94c47445fac0cd64.jpg",
  //           "albumPics": "https://m.360buyimg.com/mobilecms/s1350x1350_jfs/t1/231787/19/18423/27483/664c3d71Ff3c49fc3/6b3ff1d197ffbea6.jpg!q70.dpg.webp,https://m.360buyimg.com/mobilecms/s1350x1350_jfs/t1/123542/9/42315/27197/664c3d72F1fb91284/d444a974b08ddcc9.jpg!q70.dpg.webp,https://m.360buyimg.com/mobilecms/s1350x1350_jfs/t1/160904/1/45843/18031/664c3d71Faaed79aa/2acd7601dbc15b09.jpg!q70.dpg.webp",
  //           "detailTitle": "",
  //           "billFlag": "N",
  //           "vipBuyFlag": "Y",
  //           "categoryId1": 57,
  //           "vipPrice": 0,
  //           "goodsLabels": null,
  //           "preferentialType": "CARD_OPEN_GIFT",
  //           "cardType": "YEAR_CARD",
  //           "spuCode": "1984161866385063938"
  //       },
  //       "pointProductId": 32
  //   }
  // ]
  // show.value = false
  // listDataCard.value = {
  //   id: 40,
  //   goodImg: "https://xyh-prods.oss-cn-shenzhen.aliyuncs.com/utd-oss/8934e03f7c2345f4883939be7a2847f21768378736550.jpg",
  //   type: "myType"
  // }
  // showSubmitAddress.value = true
})
</script>


<style scoped lang="scss">
.custom-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
}
.gift-popup-content {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 500px;
  z-index: 3000;

  .gift-popup-close-img {
    width: 30px;
    height: 30px;
    object-fit: contain;
    position: absolute;
    top: 5%;
    right: 5%;
    z-index: 3001;
  }
  .gift-popup-more-btn {
    position: absolute;
    left: 50%;
    bottom: -40px;
    transform: translateX(-50%);
    z-index: 3000;
    color: #fff;
    font-size: 24px;
    z-index: 3001;
  }


  .gift-swipe {
    width: 100%;
    height: 100%;
    z-index: 3000;

    :deep(.swiper-wrapper) {
      .swiper-slide {
        width: 85%;
        height: 100%;
        background: url('@/assets/images/home/new_home/gift_Popup.png') no-repeat;
        background-size: 100%;
        display: flex;
        align-items: center;
        justify-content: center;

        .card-inner {
          position: relative;
          width: 70%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding-top: 50px;
          box-sizing: border-box;

          .gift-swipe-img {
              width: 100%;
              height: 210px;
              border-radius: 15px;
              // object-fit: cover;
              vertical-align: middle;
          }
          .gift-swipe-title {
              display: inline-block;
              width: 100%;
              color: #333333;
              font-size: 12px;
              white-space: nowrap;           /* Prevents the text from wrapping to the next line */
              overflow: hidden;              /* Hides the text that overflows */
              text-overflow: ellipsis;    
          }
          .gift-popup-claim-btn {
            position: absolute;
            bottom: 5%;
            left: 50%;
            transform: translateX(-50%);
            width: 85%;
            height: 10%;
            // background: #FF0000;
            border-radius: 40px;
            z-index: 3001;
          }
          // 左右箭头
          .arrow-img {
            width: 15px;
            height: 12px;
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            &.gift-swipe-left-img {
              left: 10%;
            }
            &.gift-swipe-right-img {
              right: 10%;
            }
            &.arrow-breathe {
              animation: arrow-breathe 1.8s ease-in-out infinite;
            }
          }
          @keyframes arrow-breathe {
            0%, 100% {
              opacity: 0.55;
              transform: translateY(-50%) scale(0.92);
            }
            50% {
              opacity: 1;
              transform: translateY(-50%) scale(1.08);
            }
          }
        }
      }
    }
  }
}

</style>