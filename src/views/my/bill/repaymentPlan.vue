<template>
  <div class="prescribed-page">
    <navigation-bar
      class="top_nav"
      pageName="账单"
      :isLine="false"
      :is-show-back="true"
      :onLeftClickFn="onLeftClickFn"
    />


    <div class="prescribed-page-context">
      <div
        class="repayment-period pt-[12px] pl-[12px] pr-[12px]"
        v-for="(item, index) in repayPlanList"
        :key="index"
      >
        <div class="repayment-title flex items-center mt-[5px] mb-[5px]">
          <div class="line mr-[4px]"></div>
          <div class="period-date text-[14px] leading-[20px]">
            {{ formatDate(item.endTime) }}
          </div>
        </div>
        <div class="repayment-item mb-[10px]" v-for="(iitem, iidex) in item.repayJson" :key="iidex">
          <div class="status text-[15px] leading-[31px] pt-[7px] flex justify-between items-center">
            <span>还款状态:</span>{{ statusMap[iitem.status] }}
          </div>
          <div class="amount text-[25px] leading-[2px] mt-[2px] flex justify-between items-center">
            <span class="text-[15px]">还款金额:</span>
            <div>
              <span class="text-[14px]">￥</span>
              {{ iitem.amount || iitem.amount == 0 ? formatMoney(iitem.amount / 100) : '-' }}
            </div>
          </div>
          <div
            class="repayment-date text-[12px] leading-[23px] mt-[2px] flex justify-between items-center"
          >
            <span class="text-[15px]">还款日期:</span>
            {{ iitem.successTime ? formatDate(iitem.successTime) : '-' }}
          </div>
          <div class="due-date text-[12px] leading-[23px] mt-[5px] flex justify-between items-center">
            <span class="text-[15px]">账单到期日期:</span>
            {{ iitem.dueTime ? formatDate(iitem.dueTime) : '-' }}
          </div>

          <div class="due-date text-[12px] leading-[23px] mt-[5px] flex justify-between items-center">
            <span class="text-[15px]">还款明细:</span>
            <span class="text-[10px]">{{ iitem.remark ? iitem.remark : '-' }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useUserStore } from '@/stores'
import { repayPlan } from '@/api/prescribed'
import { formatMoney } from '@/utils/common'
const router = useRouter()
const userStore = useUserStore()
const repayPlanList = ref([])
const statusMap = ref({
  1: '待还款',
  2: '已还款',
  3: '逾期',
  4: '还款中',
  5: '还款失败',
  6: '部分还款成功'
})

const getRepayPlan = async () => {
  const res = await repayPlan({
    customerId: userStore.info.id,
    channelId: ''
  })
  repayPlanList.value = res.data.reverse()
}
const formatDate = timestamp => {
  if (!timestamp) return ''

  // 如果是秒级时间戳，转换为毫秒级
  if (timestamp.toString().length === 10) {
    timestamp = timestamp * 1000
  }

  const date = new Date(timestamp)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}
const onLeftClickFn = () => {
  router.go(-1)
}
onMounted(() => {
  getRepayPlan()
})
</script>

<style lang="scss" scoped>
.prescribed-page-context {
  overflow-y: auto;
  height: calc(100vh - 100px);
  .repayment-title {
    .line {
      width: 4px;
      height: 16px;
      background: #171717;
    }
    .period-date {
      height: 20px;
      font-weight: 500;
      font-family: Source Han Sans CN, Source Han Sans CN;
      color: #171717;
    }
  }
  .repayment-item {
    height: 130px;
    padding: 0 19px 0 12px;
    border-radius: 5px;
    background-image: url('@/assets/images/bill/service.png');
    background-size: 100% 100%;
    .status {
      height: 21px;
      font-family: Source Han Sans CN, Source Han Sans CN;
      font-weight: 500;
      color: #343230;
    }
    .amount {
      height: 30px;
      font-family: Source Han Sans CN, Source Han Sans CN;
      font-weight: bold;
      color: #343230;
      > span {
        font-weight: 400;
      }
    }
    .repayment-date {
      height: 17px;
      font-family: Source Han Sans CN, Source Han Sans CN;
      font-weight: 400;
      color: #343230;
    }
    .due-date {
      height: 17px;
      font-family: Source Han Sans CN, Source Han Sans CN;
      font-weight: 400;
      color: #343230;
    }
  }
}
</style>
