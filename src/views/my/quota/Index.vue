<template>
  <div class="my-quota-page no-tailwind">
    <navigation-bar pageName="我的额度" is-back></navigation-bar>
    <div class="my-quota-page-context">
      <div class="context-bg">
        <img class="img-text" src="@/assets/images/my/my-quota-text.png" />
        <div class="product-list">
          <div
            :class="`product-list-item ${item.productType === 'CONSUME' ? 'consume' : 'cash'}`"
            v-for="item in quotaList"
            :key="item.productId"
          >
            <div class="product-list-item-top flex justify-between items-center">
              <div class="flex items-center">
                <img class="icon-img" :src="item.productIcon" />
                <div class="text-[14px] font-bold ml-[5px]">
                  {{ item.productName }}
                </div>
              </div>
              <div v-if="item.productType === 'CONSUME'" class="text-sm co-2C6FEC">
                额度可在商城直接使用
              </div>
              <div v-else class="text-sm co-A54E21">直接提现 快速到账</div>
            </div>
            <div class="product-list-item-bottom flex justify-between items-center mt-[10px]">
              <div>
                <div class="text-sm co-A8A8A8">
                  {{ item.creditStatus === 'SUCC' ? '可用额度(元）' : '最高额度(元）' }}
                </div>
                <div class="amount mt-[2px]" v-if="item.creditStatus === 'SUCC'">
                  {{ formatMoney(item.balance, 0) }}
                </div>
                <div
                  :class="`amount mt-[2px] ${item.creditStatus === 'APPLY' ? 'text' : ''}`"
                  v-else
                >
                  {{
                    item.creditStatus === 'APPLY'
                      ? '额度申请中'
                      : item.productType === 'CONSUME'
                      ? formatMoney(10000, 0)
                      : formatMoney(20000, 0)
                  }}
                </div>
              </div>
              <img
                class="open-img"
                v-if="item.creditStatus === 'NON' || item.creditStatus === 'APPLY'"
                src="@/assets/images/my/quota-open.png"
                @click="goto(item)"
              />
              <template v-else>
                <img
                  class="open-img"
                  v-if="item.productType === 'CONSUME'"
                  src="@/assets/images/my/go-use.png"
                  @click="goto(item)"
                />
                <img
                  class="open-img"
                  v-else
                  src="@/assets/images/my/go-loan.png"
                  @click="goto(item)"
                />
              </template>
            </div>
          </div>
        </div>
      </div>
      <div class="action-group" v-if="funcGroup.length > 0">
        <div
          class="quota-item"
          v-for="(item, index) in funcGroup"
          :key="index"
          @click="$funcRouter(item)"
        >
          <img :src="item.icon" />
          <div class="text">{{ item.name }}</div>
        </div>
      </div>
      <div v-if="swiperDatas.length > 0" class="swiper-wrapper">
        <my-swiper :swiperDatas="swiperDatas" :swipeStyle="{ height: '80px' }"></my-swiper>
      </div>
      <gift-gag-goods class="items-center" />
    </div>
    <credit-loading ref="loadingRef" />
    <authorize-popup
      ref="authorizePopupRef"
      @authorizeGet="authorizeGet"
      @authorizeOut="submiCreditQuota"
    />
  </div>
</template>

<script setup>
import NavigationBar from '@/components/NavigationBar'
import GiftGagGoods from '@/components/GiftGagGoods'
import authorizePopup from '@/views/cashier/components/authorizePopup'
import { getAdList } from '@/api/base'
import { getProductQuota } from '@/api/customer'
import { getFunGroup } from '@/api/home'
import { creditQuota2, saveContacts } from '@/api/customer'
import { goodsList } from '@/api/goods'
import MySwiper from '@/components/MySwiper'
import CreditLoading from '@/components/CreditLoading'
import { Toast } from 'vant'
import { useUserStore } from '@/stores'
const userStore = useUserStore()
const { proxy } = getCurrentInstance()

const router = useRouter()
const route = useRoute()
const store = useStore()
const quotaList = ref([])
const swiperDatas = ref([])
const funcGroup = ref([])
const loadingRef = ref(null)
const productId = ref(0)
const authorizePopupRef = ref(null)
const data = reactive({
  quotaData: {}
})
const { quotaData } = toRefs(data)
const onBackClick = () => {
  // if(route.query && route.query.path) {
  //   router.push(route.query.path)
  // } else {
  //   router.go(-1)
  // }
}
const toActive = () => {
  if (userStore.info) {
    if (userStore.info.flow === proxy.$global.USER_FLOW_IDCARD) {
      router.push('/credit-facilities')
    } else if (userStore.info.flow === proxy.$global.USER_FLOW_INFO) {
      router.push('/cust-info-result')
    }
  } else {
    proxy.appLogin()
  }
}
const goto = item => {
  if (item.productType === 'CASH') {
    // 悦享付
    router.push({
      path: item.productId === proxy.$global.CASHLOAN_PRODUCT ? '/cash-loan' : '/cash-loan2',
      query: { productId: item.productId }
    })
  } else {
    if (userStore.info.flow === proxy.$global.USER_FLOW_FINISH) {
      if (item.creditStatus === 'SUCC') {
        proxy.appTabBarController('/installment')
      } else if (item.creditStatus === 'NON') {
        // 授信
        productId.value = item.productId
        if (userStore.info.contactsFlag !== 'Y') {
          // 获取通讯录
          authorizePopupRef.value.show = true
        } else {
          // 直接申请授信
          submiCreditQuota()
        }
      } else {
        Toast('申请审核中！')
      }
    } else {
      const name =
        userStore.info.flow === proxy.$global.USER_FLOW_INFO
          ? proxy.$global.USER_FLOW_INFO_NAME
          : proxy.$global.USER_FLOW_IDCARD_NAME
      localStorage.setItem(proxy.$global.LOCAL_CREDIT_PRODUCT, item.productId) // 实名授信通道
      router.push({ name, params: { backUrl: '/my/quota' } })
    }
  }
}
const submiCreditQuota = () => {
  loadingRef.value.show = true
  creditQuota2({ requestType: 'credit', id: productId.value })
    .then(res => {
      setTimeout(() => {
        loadingRef.value.show = false
        productQuota()
      }, 1500)
    })
    .catch(() => {
      loadingRef.value.show = false
    })
}
const productQuota = () => {
  getProductQuota().then(res => {
    if (res.data) {
      quotaList.value = res.data
    }
  })
}
// 通讯录回调
const getPhoneInfo = data => {
  if (data && data.length > 0) {
    saveContacts({ contacts: data }).then(res => {
      // store.dispatch("GetInfo");
      // userStore.GetInfo()
      proxy.$sendMessageToApp('reloadUser')
    })
  }
  // 发起授信
  submiCreditQuota()
}
const authorizeGet = () => {
  // uni.postMessage({
  //     data: {
  //       action: 'getPhoneInfo'
  //     }
  //   })
  proxy.$sendMessageToApp('getPhoneInfo')
}
onMounted(() => {
  // 获取通讯录
  // window.getPhoneInfo = getPhoneInfo
  proxy.$receiveMessageFromApp('getPhoneInfo', getPhoneInfo)
  getAdList({ regionType: [proxy.$global.AD_POSITION_MY_QUOTA] }).then(res => {
    if (res.data && JSON.stringify(res.data) !== '{}') {
      swiperDatas.value = res.data[proxy.$global.AD_POSITION_MY_QUOTA]
    }
  })
  // 功能组
  getFunGroup({ funcRegion: proxy.$global.ICON_FUN_MY_QUOTA }).then(res => {
    funcGroup.value = res.data
  })
  if (userStore.info) {
    productQuota()
  } else {
    proxy.appLogin()
  }
})
</script>

<style lang="scss" scoped>
@import '@/styles/tailwind-override.scss';
.no-tailwind {
  @include override-tailwind-classes;
}


.my-quota-page {
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  position: absolute;
  &-context {
    flex-grow: 1;
    overflow: hidden;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    .context-bg {
      background: url('@/assets/images/my/my-quota-bg.png') no-repeat;
      background-size: 100% 261px;
      .img-text {
        width: 88px;
        height: 21px;
        display: block;
        margin: 18px 0 19px 13px;
      }
      .product-list-item.consume {
        background: url('@/assets/images/my/quota-consume-bg.png') no-repeat;
        background-size: 100% 100%;
      }
      .product-list-item.cash {
        background: url('@/assets/images/my/quota-cash-bg.png') no-repeat;
        background-size: 100% 100%;
      }
      .product-list {
        padding: 0 16px;
        &-item {
          padding: 14px 19px 9px;
          border-radius: 8px;
          .icon-img {
            width: 24px;
            height: 24px;
            display: block;
          }
          .open-img {
            height: 35px;
            width: auto;
            display: block;
          }
          .amount {
            font-size: 30px;
            font-weight: 500;
            color: #222222;
            font-family: DINAlternate-Bold, DINAlternate;
            line-height: 35px;
          }
          .amount.text {
            font-size: 20px;
            line-height: 26px;
          }
        }
        .product-list-item + .product-list-item {
          margin-top: 12px;
        }
      }
    }

    .action-group {
      background: #ffffff;
      border-radius: 8px;
      padding: 14px 0;
      margin: 12px 10px;
      display: flex;
      .quota-item {
        flex-basis: 25%;
        text-align: center;
        img {
          display: block;
          width: 30px;
          height: 30px;
          margin: 0 auto;
        }
        .text {
          margin-top: 5px;
          font-size: 13px;
        }
      }
      .quota-title {
        margin-bottom: 10px;
      }
    }
  }
  .swiper-wrapper {
    padding: 0 10px;
  }
}
</style>
