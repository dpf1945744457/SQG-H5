<template>
  <div class="retrieve-log-page">
    <navigation-bar pageName="回收订单" :onLeftClickFn="onBackClick"></navigation-bar>
    <div class="retrieve-log-page-context" :class="{ 'iphonex-bottom': false }">
      <div v-if="list.length > 0" class="list">
        <van-list
          v-model:loading="loading"
          :finished="finished"
          finished-text="——没有更多了——"
          @load="getList"
          :immediate-check="false"
        >
          <div class="list-item" v-for="item in list" :key="item.orderId">
            <div class="list-item-title solid-bottom">
              <div class="name">{{ item.spuTitle }}</div>
              <div :class="`status ${item.status === 'LOAN_SUCCESS' ? 'success' : ''}`">
                {{
                  item.status === 'APPLY'
                    ? '申请中'
                    : item.status === 'APPLY_FAILED'
                    ? '申请失败'
                    : item.status === 'LOAN_APPLY'
                    ? '放款申请中'
                    : item.status === 'LOAN_SUCCESS'
                    ? '放款成功'
                    : item.status === 'LOAN_FAILED'
                    ? '放款失败'
                    : '--'
                }}
              </div>
            </div>
            <div class="list-item-content">
              <div class="label">回收订单：{{ item.orderId }}</div>
              <div class="label">回收金额：￥{{ item.recoveryPrice }}</div>
              <div class="label" v-if="item.bankInfo">
                提现账户：{{ plusXing(parseJson(item.bankInfo), 6, 4) }}
              </div>
              <div class="label">交易时间：{{ item.createTime }}</div>
            </div>
          </div>
        </van-list>
      </div>
      <div v-else>
        <van-empty description="暂无数据" />
      </div>
    </div>
  </div>
</template>

<script setup>
import NavigationBar from '@/components/NavigationBar'
import { plusXing } from '@/utils/common'
import { LogRetrieve } from '@/api/goods'
import { useUserStore } from '@/stores'
const userStore = useUserStore()

const { proxy } = getCurrentInstance()
const isIphoneX = window.isIphoneX
const store = useStore()
const route = useRoute()
const list = ref([])
const loading = ref(false)
const finished = ref(false)
const router = useRouter()
const data = reactive({
  queryParams: {
    pageNum: '1',
    pageSize: '10'
  }
})
const { queryParams } = toRefs(data)
const getList = () => {
  LogRetrieve(queryParams.value)
    .then(res => {
      loading.value = false
      list.value = [...list.value, ...res.data]
      if (list.value.length >= res.total) {
        finished.value = true
      } else {
        queryParams.value.pageNum++
      }
    })
    .catch(() => {
      loading.value = false
      finished.value = true // 防止死循环
    })
}
const onBackClick = () => {
  router.go(-1)
}
const parseJson = str => {
  return JSON.parse(str)[0].bankAccount.acctNo
}
onMounted(() => {
  getList()
})
</script>

<style lang="scss" scoped>
.retrieve-log-page {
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
    background: #f9f9f9;
    .list-item {
      margin-top: 11px;
      background: #ffffff;
      padding: 0 16px;
      &-title {
        display: flex;
        justify-content: space-between;
        padding: 14px 0;
        .name {
          font-size: 16px;
          color: #222222;
        }
        .status {
          font-size: 13px;
          color: #d5d5d5;
        }
        .status.success {
          color: #a9803d;
        }
      }
      &-content {
        margin-top: 9px;
        padding-bottom: 12px;
        font-size: 12px;
        color: #999999;
        line-height: 18px;
      }
    }
  }
}
</style>
