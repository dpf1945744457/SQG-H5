<template>
  <div class="my-bill-page">
    <navigation-bar pageName="我的账单" :onLeftClickFn="onBackClick"></navigation-bar>
    
    <div class="my-bill-page-context" :class="{ 'iphonex-bottom': false }">
      <div class="banner" v-if="equityData && equityData.equityFlag != 'N'">
        <img
          class="left"
          src="@/assets/images/bill/benefit.png"
        />
        <div class="center ml-[8px] flex-sub">
          <div class="text-[16px] font-bold mb-[4px]">可用权益</div>
          <div class="text-[12px]">点击查看您的专属权益</div>
        </div>
        <div class="right text-[12px]"  @click="toLook(equityData.equities[0].equityUrl)">点击查看 ></div>
      </div>
      <div v-for="item in billData" :key="item.billId">
        <div class="product-type" v-if="!item.isServiceFee">
          <div class="line"></div>
          <div class="product-name">{{ item.productName }}</div>
        </div>
        <div class="product-bill mt-[10px]" >
          <div :class="['product-bill-item',merberClass(item)]">
            <div :class="item.type == 'MEMBER' ? 'item-info' : ''">
              <div class="item-label" v-if="!item.isServiceFee">
                {{ paymentCoupon(item) }}
              </div>
              <div class="service-label" v-if="item.isServiceFee">
                <span class="font-bold">服务费</span>
                <div class="look" @click="toLook(equityData.equities[0].equityPreviewUrl)">查看权益</div>
              </div>
              <div :class="['item-amount',item.isServiceFee?'blue':'']">
                ￥{{ item.currentMonth ? item.repayAmount : item.recentBillMoney }}
              </div>
              <div class="item-date" :style="{ color: item.isServiceFee ? '#656565' : '#343230' }">
                {{ item.type == 'MEMBER' ? '最近支付日期：' : '最近还款日期：' }}
                {{ item.repayDay }}
              </div>
            </div>
            <div
              :class="['item-btn', btnClass(item)]"
              @click="goRepayment(item)"
            >
              {{ item.type == 'MEMBER' ? '立即支付' : '立即还款' }}
            </div>
          </div>
        </div>
      </div>
      <div v-if="!billData.length">
        <van-empty image-size="2rem" description="暂无需还款账单" />
      </div>
    </div>
    <benefit-iframe ref="benefitIframeRef" :equityUrl="productIcon"></benefit-iframe>
  </div>
</template>

<script setup>
import NavigationBar from '@/components/NavigationBar'
import { billList, billDetail,getChnlEquity } from '@/api/bill'
import BenefitIframe from '@/components/BenefitIframe'
import { Toast } from 'vant'
import { useUserStore } from '@/stores'
const { proxy } = getCurrentInstance()
const isIphoneX = window.isIphoneX
const router = useRouter()
const route = useRoute()
const store = useStore()
const data = reactive({
  billData: {}
})

const userStore = useUserStore()

const { billData } = toRefs(data)

const benefitIframeRef = ref(null)

const productIcon = ref('')

const equityData = ref(null)

onMounted(async() => {
  await getList()
  // 分转平台
  if(billData.value[0]?.repayChnlId == "C080")getChnlEquityList() 
})

// equityFlag 权益标识：N默认，U不申请开通，A申请开通，Y已开通，R已退款
const getChnlEquityList = () => {
  getChnlEquity({custId:userStore.info.id}).then(res => {
    equityData.value= res.data
  })
}

const getList = async () => {
  await billList().then(res => {
    // 数据处理
    let arr = []
    for (let i in res.data) {
      res.data[i].map(item => (item.type = i))
      arr = [...arr, ...res.data[i]]
    }
    billData.value = arr
    billData.value.forEach(item => {
      getBillDetail(item.billId, item.type).then(res => {
        item.recentBillMoney = res
      })
    })
  })
  
}
const getBillDetail = (billId, type) => {
  return new Promise((resolve, reject) => {
    billDetail({ billId, type }).then(res => {
      const recentBillMoney = res.data.billPlanList.find(
        item => item.status != 'SETTLE'
      ).repayAmount
      resolve(recentBillMoney)
    })
  })
}

const toLook = (url) => {
  productIcon.value = url
  benefitIframeRef.value.show = true
}

const goRepayment = item => {
  router.push({
    path: '/my/bill/repayment',
    query: {
      billId: item.billId,
      type: item.type,
      isLuckyDog: route.query.isLuckyDog
    }
  })
}
const onBackClick = () => {
  // proxy.appGoBack()
  router.go(-1)
}
const paymentCoupon = item => {
  if (item.currentMonth) {
    return `${item.currentMonth}月${item.type == 'MEMBER' ? '待支付' : '待还'}`
  } else {
    return `近期${item.type == 'MEMBER' ? '待支付' : '待还'}`
  }
}

// 背景图
const merberClass = item => {
  console.log('item', item.isServiceFee)
  if(item.isServiceFee){
    return 'service-bill'
  } else if(item.type == 'MEMBER') {
    return 'member-bill'
  } else {
    return 'repayment-bill'
  }
}

// 按钮样式
const btnClass = item => {
  if(item.isServiceFee){
    return 'service-btn'
  } else if(item.type == 'MEMBER') {
    return ''
  } else {
    return 'repayment-btn'
  }
}
</script>

<style lang="scss" scoped>
.blue{
  color: #187CC9 !important;
}
.my-bill-page {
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
    background: #f5f5f5;
    .banner{
      margin: 12px;
      height: 70px;
      padding-left: 9px;
      box-sizing: border-box;
      background-image: url('@/assets/images/bill/banner.png');
      background-size: 100% 100%;
      display: flex;
      align-items: center;
      .left{
        width: 43px;
        height: 48px;
      }
      .right{
        padding:3px 11px;
        border-radius: 11px;
        border: 1px solid #343230;
        margin-right: 22px;
      }
    }
    .product-type {
      display: flex;
      align-items: flex-end;
      height: 28px;
      padding-left: 19px;
      .line {
        width: 4px;
        height: 16px;
        background: #171717;
        margin-right: 4px;
      }
      .product-name {
        font-size: 16px;
        font-weight: 500;
        color: #363636;
      }
    }
    .product-bill-item {
      height: 130px;
      background: #ffffff;
      display: flex;
      padding: 0 19px 0 12px;
      justify-content: space-between;
      align-items: center;
      margin: 0 17px;
      margin-top: 6px;
      border-radius: 8px;
      .item-info {
        margin-top: 25px;
      }

      .item-label {
        font-size: 15px;
        font-weight: 500;
        color: #343230;
      }
      .service-label{
        font-size:15px;
        color:#187CC9;
        font-weight: blod;
        display: flex;
        align-items: center;
        .look {
          width: 70px;
          height: 19px;
          line-height: 19px;
          text-align: center;
          font-size: 12px;
          background: url('@/assets/images/bill/look.png');
          background-size: 100% 100%;
        }
      }
      .item-amount {
        font-size: 25px;
        font-weight: bold;
        color: #343230;
        margin: 7px 0 9px;
      }
      .item-amount::first-letter {
        font-size: 15px;
      }
      .item-date {
        font-weight: 400;
        font-size: 12px;
        color: #343230;
        margin-left: 3px;
      }
      .item-btn {
        width: 100px;
        height: 36px;
        background: #343230;
        border-radius: 19px;
        font-size: 14px;
        font-weight: 500;
        color: #cda87b;
        line-height: 36px;
        text-align: center;
      }
      .repayment-btn {
        background: #4e577a;
        color: #ffffff;
      }
      .service-btn{
        background: #fff;
        color: #187CC9;
        border: 1px solid #187CC9;
      }
    }
    .member-bill {
      background-image: url('@/assets/images/bill/member-bill.png');
      background-size: 100% 100%;
    }
    .repayment-bill {
      background-image: url('@/assets/images/bill/repayment-bill.png');
      background-size: 100% 100%;
    }
    .service-bill {
      background-image: url('@/assets/images/bill/service.png');
      background-size: 100% 100%;
    }
  }
}
</style>
