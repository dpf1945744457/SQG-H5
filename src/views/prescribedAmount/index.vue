<template>
  <div class="prescribed-page">
    <navigation-bar
      class="top_nav"
      pageName="我的额度"
      :isLine="false"
      :is-show-back="true"
      :titleStyle="{ color: '#fff' }"
      :iconColor="'#fff'"
      :onLeftClickFn="onLeftClickFn"
    />
    <div class="prescribed-content">
      <div class="title text-[18px] leading-[22px]">微阳光借款</div>
      <div class="sub-title text-[10px] leading-[22px]">
        您身边的专业平台
        <img :src="prescribedImages.polygon" alt="" />
      </div>
      <div class="flex justify-around items-center mt-[10px]">
        <div
          class="flex flex-col items-center"
          v-for="(item, index) in advantageList"
          :key="index"
        >
          <div class="advantage-title flex items-center">
            <img :src="prescribedImages.promotionImgs[index]" alt="" />
            <span class="text-[12px] leading-[22px] ml-[2px]">{{ item.title }}</span>
          </div>
          <span class="advantage-content text-[10px] leading-[22px]">{{ item.content }}</span>
        </div>
      </div>
      <div
        :class="
          ![
            'AUDIT',
            'AUDITPASS',
            'AUDITFAIL',
            'PENDINGLOAN',
            'FAILEDLOAN',
            'AMOUNTDUE',
          ].includes(applyStatus)
            ? 'has-bg prescribed-card mt-[10px]'
            : 'prescribed-card mt-[10px]'
        "
        v-if="applyStatus !== ''"
      >
        <div class="card-top text-[12px] leading-[22px] pt-[20px] pb-[20px]">
          {{ stateCardInfo[applyStatus].top }}
        </div>
        <div
          :class="
            ![
              'AUDIT',
              'AUDITFAIL',
              'PENDINGLOAN',
              'FAILEDLOAN',
              'AMOUNTDUE',
            ].includes(applyStatus)
              ? 'card-center text-[36px] leading-[22px]'
              : 'card-center text-[36px] leading-[22px]'
          "
        >
          {{ cardCenterContent }}
        </div>
        <!-- 激活 -->
        <div v-if="applyStatus === 'WAIT'" class="flex items-center justify-center mt-[30px] mb-[16px]">
          <div class="flex items-center pr-[14px]" v-for="(item, index) in tipList" :key="index">
            <img class="w-[12px] h-[12px]" src="@/assets/images/limit/check2.png" />
            <text class="text-[10px] text-[#333333] opacity-60">{{ item }}</text>
          </div>
        </div>
        <!-- 授信 -->
        <div
          v-if="applyStatus === 'ACTIVATION'"
          class="flex items-center justify-center mt-[30px] mb-[16px]"
        >
          <span class="validity-period text-[12px] leading-[22px]">额度有效期：</span>
          <van-count-down :time="countdown" format="DD 天 HH 时 mm 分 ss 秒" />
        </div>
        <!-- 审核 -->
        <div
          v-if="
            [
              'AUDIT',
              'AUDITPASS',
              'AUDITFAIL',
              'PENDINGLOAN',
              'FAILEDLOAN',
              'AMOUNTDUE',
            ].includes(applyStatus)
          "
          class="AUDIT-tips flex flex-col items-center justify-center mt-[30px] mb-[8px]"
        >
          <span class="text-[10px] leading-[10px] mb-[8px]">借款资金由第三方提供</span>
          <span class="text-[10px] leading-[10px]">实际放款金额以持牌机构审核为准</span>
        </div>
        <van-button
          class="text-[16px] leading-[22px]"
          round
          @click="goCashLoanNext"
          >{{
            !userStore.info
              ? "去登录"
              : userStore.info.flow !== proxy.$global.USER_FLOW_FINISH
              ? "去实名认证"
              : btnText[applyStatus]
          }}</van-button
        >
      </div>
      <div
        :class="
          ![
            'AUDIT',
            'AUDITPASS',
            'AUDITFAIL',
            'PENDINGLOAN',
            'FAILEDLOAN',
            'AMOUNTDUE',
          ].includes(applyStatus)
            ? 'has-bg prescribed-card mt-[10px]'
            : 'prescribed-card mt-[10px]'
        "
        v-else
      ></div>

      <BorrowMoneyProduct
        :list="productStore.outProductList.filter(item => item.name === dictLabel)"
        :regionTypeBorrow="regionTypeBorrow"
        class="more-product mt-[10px]"
      />
      <div class="serve" v-if="funcGroup.length">
        <div class="title">我的服务</div>
        <div class="list">
          <div
            v-for="(item, index) in funcGroup"
            :key="index"
            class="item"
            @click="$funcRouter(item)"
          >
            <img :src="item.icon" alt="" />
            <span class="desc">{{ item.name }}</span>
          </div>
        </div>
      </div>
      <!-- <div class="more font-size-16 line-height-22 mt-20 mb-10">想借更多</div> -->
      <div class="more-tips flex justify-between items-center mt-[10px] mb-[20px] pl-[12px] pr-[12px]">
        <div class="flex items-center">
          <img class="tips-img" :src="prescribedImages.moreTips" alt="" />
          <div class="tips-text text-[12px] leading-[22px] ml-[6px]">您有已审核通过的订单！</div>
        </div>
        <div class="tips-btn flex items-center text-[12px]" @click="lookOrder">
          立即查看
          <img class="ml-4" :src="prescribedImages.look" alt="" />
        </div>
      </div>
      <div class="options-area flex justify-around items-center mt-[20px] mb-[10px]">
        <div
          class="option flex flex-col items-center justify-center"
          :class="active == 1 ? 'active' : ''"
          @click="onActive(1, true)"
        >
          <div class="title text-[14px] leading-[22px]">通过率高</div>
          <div class="sub-title text-[10px] leading-[22px]">通过率高 审批快</div>
        </div>
        <div
          class="option flex flex-col items-center justify-center"
          :class="active == 2 ? 'active' : ''"
          @click="onActive(2, true)"
        >
          <div class="title text-[14px] leading-[22px]">精选产品</div>
          <div class="sub-title text-[10px] leading-[22px]">持牌推荐</div>
        </div>
      </div>
      <!-- 产品导流页面 -->
      <BorrowMoneyProduct
        :list="productStore.outProductList"
        :regionTypeBorrow="regionTypeBorrow"
        class="more-product"
      />
      <div class="operation-guide mt-[20px] mb-[20px]">
        <div class="flex justify-center items-center pt-[12px]">
          <div class="t-line"></div>
          <div class="guide-title text-[14px] leading-[22px]">如何申请</div>
          <div class="t-line"></div>
        </div>
        <div class="guide-sub-title text-[10px] leading-[22px]">操作简单·易申请·信息安全</div>
        <div class="flex justify-around items-center mt-[10px]">
          <div
            class="guide-item flex flex-col items-center"
            v-for="(item, index) in guideList"
            :key="index"
          >
            <div>
              <img class="guide-img" :src="prescribedImages.guideImgs[index]" alt="" />
              <div class="content text-[12px] leading-[22px]">{{ item.content }}</div>
              <div class="info text-[10px] leading-[22px]">{{ item.info }}</div>
            </div>
            <div class="line" v-if="item.hasLine"></div>
          </div>
        </div>
        <div class="b-line"></div>
        <div class="reminder ml-[12px] mr-[12px] pb-[12px]">
          <div class="text-[16px] leading-[22px]">温馨提示：</div>
          <div class="text-[18px] leading-[22px]">
            推荐产品的最高额度以各产品历史授信额度综合测算仅供参考，具体额度请以第三方产品批准为准。
          </div>
        </div>
      </div>
    </div>

    <!-- 绑卡弹框 -->
    <van-popup
      v-model:show="showBankCard"
      position="bottom"
      closeable
      :style="{ height: '25%', borderRadius: '15px 15px 0 0' }"
    >
      <div class="content-box">
        <div class="tip">重要提示</div>
        <div class="title">您暂未绑定收款卡，请先绑卡！</div>
        <van-button @click="toBindCardBill" class="btn">去绑卡</van-button>
      </div>
    </van-popup>
    <!-- 会员开通弹框 -->
    <!-- <van-popup v-model:show="showDialog" round style="background: transparent" @close="closePop">
      <div class="dialog-content" style="width: 335px; position: relative; padding-top: 30px">
        <img
          src="@/assets/images/dialogImg/one@2x.png"
          alt=""
          style="width: 100%"
          @click="buyMember"
        />
        <img
          src="@/assets/images/dialogImg/two@2x.png"
          alt=""
          style="position: absolute; width: 30px; height: 30px; top: 3px; right: 0"
          @click="showDialog = false"
        />
      </div>
    </van-popup> -->
    <!-- 开通会员弹框 -->
    <MemberRightExplain
      ref="MemberRightExplainRef"
      :hideBtn="false"
      :isQuota="true"
    ></MemberRightExplain>
  </div>
</template>

<script setup>
import BorrowMoneyProduct from "@/components/BorrowMoneyProduct";
import MemberRightExplain from "@/views/limit/components/MemberRightExplain.vue";
import { bankCardTWOList } from "@/api/bankcard";
import {
  loanInfo,
  vipSucc,
  sunStrike,
  sunPush,
  quotaInfo,
  queryUrl,
  getDictData
} from '@/api/prescribed'
import { formatMoney } from '@/utils/common'
import prescribedImages from './prescribedImages.js'
import { useUserStore, useProductStore } from '@/stores'
import { Dialog } from 'vant'
import { sendMessageToApp } from '@/utils/appBridge'
import { getFunGroup } from '@/api/home'
const userStore = useUserStore()
const productStore = useProductStore()
const router = useRouter()
const { proxy } = getCurrentInstance()
const advantageList = reactive([
  {
    title: '额度高',
    content: '额度高,分期还款'
  },
  {
    title: '利率低',
    content: '按日计息,利率低'
  },
  {
    title: '通过率高',
    content: '通过率高,审批快'
  }
])
const stateCardInfo = reactive({
  WAIT: {
    top: '最高可借款额度(元)',
    center: '30000'
  },
  ACTIVATION: {
    top: '您可借(元)',
    center: '15000'
  },
  AUDIT: {
    top: '最高可用额度(元)',
    center: '资方审核中'
  },
  AUDITPASS: {
    top: '授信额度(元)',
    center: '审核通过'
  },
  AUDITFAIL: {
    top: '最高可用额度(元)',
    center: '审核不通过'
  },
  PENDINGLOAN: {
    top: '最高可用额度(元)',
    center: '待放款'
  },
  FAILEDLOAN: {
    top: '最高可用额度(元)',
    center: '放款失败'
  },
  AMOUNTDUE: {
    top: '最高可用额度(元)',
    center: '待还款'
  }
})
const tipList = ref(['高通过率', '即时到账', '利率低'])
const btnText = ref({
  WAIT: '激活额度',
  ACTIVATION: '立即领取',
  AUDIT: '借更多',
  AUDITPASS: '去借款',
  AUDITFAIL: '借更多',
  PENDINGLOAN: '查看详情',
  FAILEDLOAN: '查看详情',
  AMOUNTDUE: '去还款'
})
const guideList = reactive([
  {
    content: '填写信息',
    info: '填写您的基本信息',
    hasLine: true
  },
  {
    content: '官方审核',
    info: '由官方进行资质核验',
    hasLine: true
  },
  {
    content: '获取额度',
    info: '放款到您的账上',
    hasLine: false
  }
])
const applyStatus = ref('')
const countdown = ref(0)

const regionTypeBorrow = ref('')
const showDialog = ref(false)

const active = ref(1)

// 添加自动切换逻辑
let intervalId = null

const funcGroup = ref([])
const dictLabel = ref('')

// 获取字典数据中的产品名称
const handleDictData = async () => {
  try {
    const { data } = await getDictData({
      dictType: 'channel_type'
    })
    dictLabel.value = data.dictDataList[0].dictLabel
  } catch (error) {
    console.error('error', error)
  }
}
// 开始自动切换
const startAutoSwitch = () => {
  // 清除已存在的定时器
  if (intervalId) {
    clearInterval(intervalId)
  }

  // 设置新的定时器
  intervalId = setInterval(() => {
    active.value = active.value === 1 ? 2 : 1
    onActive(active.value, false)
  }, 5000)
}

// 停止自动切换
const stopAutoSwitch = () => {
  if (intervalId) {
    clearInterval(intervalId)
    intervalId = null
  }
}
// 重置定时器
const resetAutoSwitch = () => {
  stopAutoSwitch()
  startAutoSwitch()
}

const onActive = (data, bol) => {
  active.value = data
  switch (data) {
    case 1:
      getPrimaryProduct('OUT_PRODUCT')
      break
    case 2:
      getPrimaryProduct('HOT')
      break

    default:
      break
  }
  bol ? resetAutoSwitch() : false
}

const emit = defineEmits(['toRouter', 'toRouterApp'])
const loginValid = callback => {
  if (userStore.info) {
    callback()
  } else {
    toLogin()
  }
}
const toRouter = (path, login) => {
  if (login) {
    loginValid(() => {
      router.push(path)
    })
  } else {
    router.push(path)
  }
}
const lookOrder = () => {
  emit('toRouter', '/cash-loan-product-list', 1)
  toRouter('/cash-loan-product-list', 1)
}

// 获取额度状态
const getLoanInfo = async () => {
  const { data } = await loanInfo()
  applyStatus.value = data?.applyStatus || ''
  if (!userStore.info) {
    applyStatus.value = 'WAIT'
  }
  if (applyStatus.value === 'ACTIVATION') {
    countdown.value = convertToCountdownTime(data.outTime)
  }
}

// 获取额度状态
const getQuotaInfo = async () => {
  const res = await quotaInfo({
    customerId: userStore.info.id,
    channelId: ''
  })
  if (!res.data || JSON.stringify(res.data) === '{}') {
    getLoanInfo()
  } else {
    const stateMap = {
      0: 'AUDIT',
      1: 'AUDITPASS',
      2: 'AUDITFAIL',
      3: 'PENDINGLOAN',
      4: 'FAILEDLOAN',
      5: 'AMOUNTDUE'
    }
    const status = stateMap[res.data.state]
    if (status) {
      applyStatus.value = status
      if (status === 'AUDITPASS') {
        stateCardInfo.AUDITPASS.center = formatMoney(res.data.creditMoney)
      }
    }
  }
}

// 转换时间格式为倒计时所需的毫秒数
const convertToCountdownTime = timeString => {
  if (!timeString) return 0
  const targetTime = new Date(timeString.replace(/-/g, '/')).getTime()
  const currentTime = new Date().getTime()
  const diff = targetTime - currentTime // 计算差值
  return Math.max(0, diff) // 返回非负数
}

// 获取导流产品
const getPrimaryProduct = data => {
  regionTypeBorrow.value = data
  productStore.fetchProductList(
    {
      regionType: regionTypeBorrow.value
    },
    true
  )
}

//银行卡列表
const bankCardsData = ref([])
// 控制弹出绑卡弹框
const showBankCard = ref(false)
const goCashLoanNext = () => {
  let bol = false
  if (!userStore.info) {
    bol = true
    proxy.appLogin()
  } else if (userStore.info.flow !== proxy.$global.USER_FLOW_FINISH) {
    bol = true
    if (userStore.info.flow === proxy.$global.USER_FLOW_FINISH) {
      return false
    } else if (userStore.info.flow === proxy.$global.USER_FLOW_IDCARD) {
      router.push('/credit-facilities')
    } else if (userStore.info.flow === proxy.$global.USER_FLOW_INFO) {
      router.push('/cust-info-result-two')
    }
  }
  if (bol) return
  switch (applyStatus.value) {
    case 'WAIT':
      // 激活
      userStore.GetInfo().then(() => {
        bankCardTWOList({
          pageNum: 1,
          pageSize: 100,
          type: 'QUICKPAY'
        }).then(res => {
          bankCardsData.value = res.data
          if (!bankCardsData.value.length) {
            showBankCard.value = true
          } else {
            router.replace({ path: '/prescribedAmount/loading' })
          }
        })
      })
      break
    case 'ACTIVATION':
      userStore.GetInfo().then(async () => {
        // 授信
        // 判断是否开会员
        if (userStore.info.cardType !== 'QUARTER_CARD' && userStore.info.cardType !== 'YEAR_CARD') {
          // showDialog.value = true
          buyMember()
        } else {
          const res = await sunStrike({
            customerId: userStore.info.id,
            channelId: ''
          })
          if (res.rspCode === '0000') {
            const strikeData = res.data // 1通过 2不通过
            switch (strikeData) {
              case 1:
                handleSunPush()
                break
              case 2:
                Dialog.alert({
                  message: '领取失败，请重新领取'
                })
                break
              default:
                break
            }
          }
          // const res = await vipSucc()
          // if (res.rspCode === '0000') {
          //   router.replace({ path: '/prescribedAmount/loading' })
          // }
        }
      })
      break
    case 'AUDIT':
    case 'AUDITFAIL':
      // 审核中，审核失败
      router.push({ path: '/prescribedAmount/loading', query: { type: 'urgeMore' } })
      break
    case 'AUDITPASS':
    case 'PENDINGLOAN':
    case 'FAILEDLOAN':
    case 'AMOUNTDUE':
      // 审核通过
      getQueryUrl()
      break
    default:
      break
  }
}

// 进件
const handleSunPush = async () => {
  try {
    const res = await sunPush({
      customerId: userStore.info.id,
      channelId: ''
    })
    if (res.rspCode === '0000') {
      switch (res.data.result) {
        case 'success':
          getQuotaInfo()
          break
        case 'failed':
          Dialog.confirm({
            message: res.data.message,
            confirmButtonText: "我知道了",
            showCancelButton: false,
          })
            .then(() => {
              // router.push({ path: '/cust-info' })
            })
            .catch(() => {})
          break

        default:
          break
      }
    }
  } catch (error) {
    console.error(error)
  }
}

const getQueryUrl = async () => {
  const res = await queryUrl({
    customerId: userStore.info.id,
    channelId: ''
  })
  sendMessageToApp('otherWebView', {
    url: res.data
  })
}
// 去绑卡
const toBindCardBill = () => {
  router.push({
    path: '/my/bankcard/addTwo',
    query: {
      type: userStore.info.cardBindType,
      formPage: 'semiProcess'
    }
  })
}

// 功能组
getFunGroup({ funcRegion: proxy.$global.ICON_FUN_MY_QUOTA }).then(res => {
  funcGroup.value = res.data
})

// 会员开通弹框的关闭事件
const popNum = ref(0)
const closePop = () => {
  popNum.value++
  if (popNum.value >= 2) {
    router.push('/cash-loan-product-list')
  }
}
const buyMember = () => {
  showMemberRightExplain()
}

const HideMemberRightExplainBtn = ref(false)
const MemberRightExplainRef = ref(null)
const showMemberRightExplain = showBtn => {
  HideMemberRightExplainBtn.value = showBtn
  MemberRightExplainRef.value.show = true
}

const onLeftClickFn = () => {
  if (['WAIT', 'ACTIVATION', 'AUDIT', 'AUDITPASS', 'AUDITFAIL'].includes(applyStatus.value)) {
    proxy.$sendMessageToApp('tabBarController', { index: '/' })
  } else {
    router.go(-1)
  }
}

const cardCenterContent = computed(() => {
  const status = applyStatus.value
  const cardInfo = stateCardInfo[status]

  if (!cardInfo) return ''

  if (['WAIT', 'ACTIVATION'].includes(status)) {
    const centerValue = cardInfo.center || 0
    return formatMoney(centerValue, 2)
  } else if (['AUDIT', 'AUDITPASS', 'AUDITFAIL'].includes(status)) {
    return cardInfo.center || 0
  } else if (('PENDINGLOAN', 'FAILEDLOAN', 'AMOUNTDUE')) {
    return cardInfo.center
  }

  return ''
})

onMounted(() => {
  handleDictData()
  startAutoSwitch()
  getQuotaInfo()
  getPrimaryProduct('OUT_PRODUCT')
})
onUnmounted(() => {
  stopAutoSwitch()
})
</script>

<style lang="scss" scoped>
@import '@/styles/tailwind-override.scss';
.no-tailwind {
  @include override-tailwind-classes;
}


.prescribed-page {
  width: 100%;
  height: 100%;
  overflow-y: auto;
  background-color: #f3f3f3;
  .top_nav {
    width: 100%;
    height: 81px;
    box-sizing: border-box;
    position: relative;
    z-index: 1;
    background: unset;
    position: fixed;
    &::before {
      content: '';
      left: 0;
      top: 0;
      position: absolute;
      width: 375px;
      height: 81px;
      background: url('@/assets/images/prescribedAmount/bg.png') no-repeat;
      background-size: cover;
      z-index: -1;
    }
  }
  .prescribed-content {
    background: url('@/assets/images/prescribedAmount/bg.png') no-repeat;
    background-size: 100% auto;
    padding: 81px 14px 0;
    .title {
      font-family: PingFang SC, PingFang SC;
      font-weight: 500;
      color: #ffffff;
    }
    .sub-title {
      font-family: PingFang SC, PingFang SC;
      font-weight: 400;
      color: rgba(255, 255, 255, 0.6);
      > img {
        width: 9px;
        height: 9px;
      }
    }
    .advantage-title {
      > img {
        width: 12px;
        height: 12px;
      }
      > span {
        font-family: PingFang SC, PingFang SC;
        font-weight: 400;
        color: #ffffff;
      }
    }
    .advantage-content {
      font-family: PingFang SC, PingFang SC;
      font-weight: 400;
      color: rgba(255, 255, 255, 0.8);
    }
    .prescribed-card {
      width: 347px;
      height: 223px;
      background: #ffffff;
      border-radius: 8px;
      text-align: center;
      .card-top {
        font-family: PingFang SC, PingFang SC;
        font-weight: 400;
        color: rgba(51, 51, 51, 0.6);
      }
      .card-center {
        font-family: PingFang SC, PingFang SC;
        font-weight: 600;
        color: #333333;
      }
      .validity-period {
        color: rgba(133, 133, 133, 0.6);
      }
      .AUDIT-tips {
        font-family: PingFang SC, PingFang SC;
        font-weight: 400;
        color: rgba(51, 51, 51, 0.4);
      }
      :deep(.van-button) {
        width: 230px;
        height: 46px;
        font-family: PingFang SC, PingFang SC;
        font-weight: 500;
        color: #ffffff;
        text-align: center;
        background: linear-gradient(90deg, #2c58f5 0%, #1e7ff0 100%);
        box-shadow: 0px 4px 15px 0px rgba(0, 56, 253, 0.35);
        border-radius: 100px;
      }
    }
    .has-bg {
      background: url('@/assets/images/prescribedAmount/card-bg.png') no-repeat;
      background-size: cover;
    }
    .serve {
      margin: 14px 0;
      background: #ffffff;
      border-radius: 8px 8px 8px 8px;
      overflow: hidden;
      padding-bottom: 5px;
      > .title {
        margin: 10px 15px;
        height: 20px;
        font-family: Segoe UI, Segoe UI;
        // font-weight: 600;
        font-size: 15px;
        color: #000000;
        line-height: 20px;
        text-align: left;
        font-style: normal;
        text-transform: none;
      }
      > .list {
        display: flex;
        flex-wrap: wrap;
        padding: 0 28px;
        > .item {
          // width: 25%;
          display: flex;
          flex-direction: column;
          align-items: center;
          margin-right: 24px;
          > img {
            width: 24px;
            height: 24px;
            display: block;
            margin-bottom: 3px;
          }
          > .desc {
            height: 16px;
            font-family: PingFangSC-Regular, PingFangSC-Regular;
            font-weight: normal;
            font-size: 12px;
            color: #333;
            line-height: 16px;
            text-align: center;
            font-style: normal;
            text-transform: none;
            margin-bottom: 5px;
          }
        }
      }
    }
    .more {
      font-family: PingFang SC, PingFang SC;
      font-weight: 500;
      color: #333333;
    }
    .more-tips {
      height: 48px;
      background: #ffffff;
      border-radius: 8px;
      .tips-img {
        width: 28px;
        height: 28px;
      }
      .tips-text {
        height: 22px;
        font-family: PingFang SC, PingFang SC;
        font-weight: 500;
        font-size: 12px;
        color: #333333;
      }
      .tips-btn {
        height: 22px;
        font-family: PingFang SC, PingFang SC;
        font-weight: 400;
        color: #0056d6;
        > img {
          width: 12px;
          height: 12px;
        }
      }
    }
    .options-area {
      width: 100%;
      height: 67px;
      background: #ebf0fb;
      .option {
        width: 163px;
        height: 55px;
        background: transparent;
        border-radius: 8px;
        .title {
          height: 22px;
          font-family: PingFang SC, PingFang SC;
          font-weight: 500;
          color: rgba(0, 86, 214, 0.8);
        }
        .sub-title {
          height: 22px;
          font-family: PingFang SC, PingFang SC;
          font-weight: 400;
          color: rgba(0, 86, 214, 0.8);
        }
      }
      .active {
        background: #2d5bf9;
        .title {
          height: 22px;
          font-family: PingFang SC, PingFang SC;
          font-weight: 500;
          font-size: 14px;
          color: #fff;
          line-height: 22px;
        }
        .sub-title {
          height: 22px;
          font-family: PingFang SC, PingFang SC;
          font-weight: 400;
          font-size: 10px;
          color: #fff;
          line-height: 22px;
        }
      }
    }
    .operation-guide {
      background: #ffffff;
      border-radius: 8px;
      text-align: center;
      .t-line {
        width: 60px;
        border-bottom: 1px solid rgba(0, 0, 0, 0.1);
        transform: scale(0.5);
      }
      .guide-title {
        font-family: PingFang SC, PingFang SC;
        font-weight: 500;
        color: #333333;
      }
      .guide-sub-title {
        font-family: PingFang SC, PingFang SC;
        font-weight: 400;
        color: rgba(51, 51, 51, 0.4);
      }
      .guide-item {
        position: relative;
        .guide-img {
          width: 30px;
          height: 30px;
        }
        .content {
          font-family: PingFang SC, PingFang SC;
          font-weight: 500;
          color: #333333;
        }
        .info {
          font-family: PingFang SC, PingFang SC;
          font-weight: 400;
          color: rgba(51, 51, 51, 0.4);
        }
        .line {
          width: 40px;
          border-bottom: 1px solid rgba(0, 0, 0, 0.1);
          position: absolute;
          right: -40px;
          bottom: 10px;
          transform: scale(0.5);
        }
      }
      .b-line {
        width: 323px;
        border-bottom: 1px solid rgba(0, 0, 0, 0.1);
        margin: 10px auto;
        transform: scaleY(0.5);
      }
      .reminder {
        font-family: PingFang SC, PingFang SC;
        font-weight: 400;
        font-size: 10px;
        color: rgba(51, 51, 51, 0.4);
        text-align: left;
      }
    }
  }

  .content-box {
    margin-top: 10px;
    text-align: center;
    > .tip {
      font-size: 20px;
      margin-top: 20px;
    }
    > .title {
      margin-top: 16px;
      font-size: 16px;
    }
    > .btn {
      width: 300px;
      height: 50px;
      line-height: 60px;
      background: #1d2a3a;
      border-radius: 50px;
      margin-top: 30px;
      color: #ffffff;
    }
  }
}
</style>
