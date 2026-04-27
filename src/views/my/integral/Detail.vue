<template>
  <div class="integral-page">
    <navigation-bar pageName="积分明细" :onLeftClickFn="onBackClick"></navigation-bar>
    <div class="main-content">
      <div class="label">
        <img src="@/assets/icons/my/integral-icon.png" /><span>当前积分</span>
      </div>
      <div class="integral-num">
        {{ integralData.avaliableIntegral ? integralData.avaliableIntegral : 0 }}
      </div>
    </div>
    <div class="list">
      <div class="list-title">
        <span>收支明细</span>
        <div class="underline"></div>
      </div>
      <div class="item-content">
        <van-list
          v-model:loading="loading"
          :finished="finished"
          finished-text="——没有更多了——"
          @load="getList"
          :immediate-check="false"
        >
          <div class="item solid-bottom" v-for="item in list" :key="item.id">
            <img v-if="item.direct === 'ADD'" src="@/assets/images/my/integral-plus.png" />
            <img v-else src="@/assets/images/my/integral-consume.png" />
            <div class="info">
              <div class="info-left">
                <!-- <div class="p1">
                  {{ item.ruleType === 'VIP_BUY' ? 
                  '会员购买' : item.ruleType === 'SIGN' ? 
                  '签到' : item.ruleType === 'INVALID' ? '过期' : item.ruleType === 'CASH_APPLY' ? 
                  '悦享付申请' : item.ruleType === 'CASH_FAIL' ? '悦享付审核失败' : '未知' }}
                </div> -->
                <div class="p1">{{ item.ruleDesc || '未知' }}</div>
                <div class="p2">
                  {{ parseTime(item.createTime, '{y}.{m}.{d} {h}:{i}:{s}') }}
                </div>
              </div>
              <div class="info-right">
                {{ item.direct === 'ADD' ? '+' : '-' }}{{ item.integralValue }}
              </div>
            </div>
          </div>
        </van-list>
      </div>
    </div>
  </div>
</template>

<script setup>
import NavigationBar from '@/components/NavigationBar'
import { getIntegral, listIntegralDetail } from '@/api/customer'
const { proxy } = getCurrentInstance()
const isIphoneX = window.isIphoneX
const router = useRouter()
const store = useStore()
const list = ref([])
const loading = ref(false)
const finished = ref(false)
const data = reactive({
  integralData: {},
  queryParams: {
    pageNum: '1',
    pageSize: '20'
  }
})
const { queryParams, integralData } = toRefs(data)
const onBackClick = () => {
  router.go(-1)
}
onMounted(() => {
  integral()
})
const integral = () => {
  // 个人积分
  getIntegral().then(res => {
    integralData.value = res.data
  })
  getList()
}
const getList = () => {
  listIntegralDetail(queryParams.value)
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
</script>

<style lang="scss" scoped>
.integral-page {
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  position: absolute;
  background: url('@/assets/images/my/integral-detail-bg.png') no-repeat;
  background-size: 100%;
}
.nav-bar {
  background: transparent !important;
  border-bottom: none;
}
.main-content {
  padding: 12px 22px 0 22px;
  position: relative;
  .label {
    display: flex;
    align-items: center;
    img {
      width: 16px;
      height: 17px;
      margin-right: 3px;
    }
    span {
      font-size: 13px;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      color: #a8a8a8;
    }
  }
  .integral-num {
    font-size: 30px;
    font-weight: bold;
    color: #222222;
    margin-top: 10px;
  }
}
.list {
  flex: 1;
  background: #ffffff;
  border-radius: 8px 8px 0px 0px;
  margin: 0 10px;
  margin-top: 15px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  &-title {
    padding: 15px 0 15px 17px;
    font-size: 16px;
    font-family: PingFang-SC-Bold, PingFang-SC;
    font-weight: bold;
    color: #363636;
    .underline {
      width: 14px;
      height: 3px;
      background: #ff772b;
      margin-top: 3px;
      margin-left: 24px;
    }
  }
  .item-content {
    flex: 1;
    overflow-y: auto;
    .item {
      display: flex;
      align-items: center;
      padding: 18px 0;
      margin: 0 16px;
      img {
        width: 40px;
        height: 40px;
        display: block;
        margin-right: 12px;
      }
      .info {
        flex: 1;
        display: flex;
        justify-content: space-between;
        align-items: center;
        &-left {
          .p1 {
            font-size: 15px;
            font-weight: bold;
            color: #363636;
            line-height: 21px;
          }
          .p2 {
            margin-top: 1px;
            font-size: 12px;
            font-weight: 400;
            color: #a8a8a8;
            line-height: 17px;
          }
        }
        &-right {
          font-size: 16px;
          font-weight: bold;
          color: #363636;
        }
      }
    }
  }
}
</style>
