<template>
  <div class="audit_page">
    <navigation-bar pageName="提额" is-back></navigation-bar>

    <!-- 顶部信息 开始 -->
    <div class="top_info">
      <span class="num">{{ formatMoney(quotaData.consumAmount, 0) }}</span>
      <van-button class="btn" round @click="toQuotaRouter">去提现</van-button>
    </div>
    <!-- 顶部信息 end -->

    <!-- 用户信息 开始 -->
    <div class="user_limit">
      <div class="cell">
        <div class="title">可用额度(元)</div>
        <div class="txt">{{ formatMoney(quotaData.ultimaConsum, 0) }}</div>
      </div>
      <div class="cell">
        <div class="title blue">已用额度(元)</div>
        <div class="txt">{{ showUsed(quotaData) }}</div>
      </div>
      <!-- <div class="cell">
                <div class="title red">有效期(天)</div>
                <div class="txt">30</div>
            </div> -->
    </div>
    <!-- 用户信息 end -->

    <!-- 提额列表 开始 -->
    <div class="list_box">
      <!-- 个税信息 开始 -->
      <div class="row_box" v-for="(item, index) in list" :key="`row_${index}`">
        <div class="left_box">
          <img :src="iconList[item.site]" class="img" alt="" />
          <div class="info">
            <h3 class="name">{{ item.siteName }}</h3>
            <div class="txt" v-if="item.status == 'NON'">
              <span>预估可提升</span>
              <span class="num">{{ item.quota || 10000 }}元</span>
            </div>
          </div>
        </div>
        <van-button
          class="btn"
          :class="item.status != 'NON' ? 'btn_disabled' : ''"
          round
          :disabled="item.status != 'NON'"
          @click="goAmount(item)"
          >{{ btnText[item.status] }}</van-button
        >
      </div>
      <!-- 个税信息 end -->
    </div>
    <!-- 提额列表 end -->

    <!-- 提额弹框 开始 -->
    <amount-popup v-model="showPopup" :flag="liftFlag" />
    <!-- 提额弹框 end -->
  </div>
</template>
<script setup>
import { Button } from 'vant'
import { formatMoney } from '@/utils/common'
import { GET_PROJECT_LIST, GET_PRODUCT_QUOTA } from '@/api/audit'
import { creditQuota2 } from '@/api/customer'
import { onMounted } from 'vue'
import AmountPopup from '@/components/AmountPopup/index'
const { proxy } = getCurrentInstance()
const showPopup = ref(false)

// 提额列表
const list = ref([])

// 是否可以提额
const stillFlag = ref(false)

// 图标字典
const iconList = ref({
  'app-alipay-any': new URL('../../assets/icons/audit/icon_05.png', import.meta.url).href,
  chsi: new URL('../../assets/icons/audit/icon_04.png', import.meta.url).href,
  'app-gjzwfw-dzsb': new URL('../../assets/icons/audit/icon_03.png', import.meta.url).href,
  'app-gjzwfw-gjj': new URL('../../assets/icons/audit/icon_02.png', import.meta.url).href,
  'app-tax-income': new URL('../../assets/icons/audit/icon_01.png', import.meta.url).href
})

// 按钮文案
const btnText = ref({
  NON: '去提额',
  WAIT: '审核中',
  PASS: '已完成'
})

// 当前提额的项目
const liftFlag = ref('')

// 额度信息
const quotaData = ref({})

// 获取项目列表
const getList = () => {
  GET_PROJECT_LIST().then(res => {
    let _obj = res.data || {}
    list.value = _obj.list || []
    stillFlag.value = _obj.stillFlag
  })
}

// 去提额
const goAmount = row => {
  liftFlag.value = row.site
  if (stillFlag.value) {
    showPopup.value = true
  }
}

// 获取额度
const getQuota = (requestType, useDevice, loadingFlag) => {
  let _params = {}
  _params.requestType = requestType
  _params.id = proxy.$global.CONSUME_INSTALMENT_PRODUCT
  _params.useDevice = useDevice
  creditQuota2(_params).then(res => {
    if (res.data) {
      let time = 0
      if (requestType === 'query') {
        //   if(res.data.creditStatus === 'PASS') { // 倒计时时间
        //     time = new Date(Date.parse(res.data.invalidDay.replace(/-/g, "/"))).getTime() - new Date().getTime()
        //   }
        if (loadingFlag) {
          // 下拉刷新
          loading.value = false
        }
      }
      quotaData.value = res.data
      if (useDevice) {
        Toast.success('授信提交成功')
      }
    }
  })
}

// 去借钱
const toQuotaRouter = () => {
  router.push('/my/quota')
}

// 展示已用额度
const showUsed = row => {
  let m = Number(row.quotaData) // 总额度
  let n = Number(row.ultimaConsum) // 可用额度
  let b = Number(m - n)
  let usedLimit = formatMoney(b, 0)
  return usedLimit
}

// 生命周期-页面加载完成
onMounted(() => {
  getList()
  getQuota('query')
})
</script>
<style lang="scss" scoped>
@import '@/styles/audit.scss';
</style>
