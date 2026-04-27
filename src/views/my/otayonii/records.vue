<template>
  <div class="records_page">
    <!-- 导航 开始 -->
    <navigation-bar pageName="金豆记录" is-back></navigation-bar>
    <!-- 导航 end -->

    <!-- tab栏 开始 -->
    <div class="">
      <van-tabs
        v-model:active="menuActive"
        color="#FF772B"
        line-width="14px"
        @click-tab="menuEvent"
      >
        <van-tab
          v-for="(item, index) in menuList"
          :key="`menu_${index}`"
          :title="item.name"
        ></van-tab>
      </van-tabs>
    </div>
    <!-- tab栏 end -->

    <!-- 账户明细列表 开始  v-if="list && list.length"-->
    <div class="list_box">
      <van-list
        v-model:loading="loading"
        :finished="finished"
        finished-text="没有更多了"
        @load="getList"
      >
        <template v-for="(item, index) in list">
          <div class="cell_box cell_detail" v-if="menuActive == 0" :key="`cell_${index}`">
            <div class="title">
              <span class="num">{{ item.ruleDesc }}</span>
              <span class="tips">{{ parseTime(item.createTime) }}</span>
            </div>
            <div class="status_box">
              <span class="time">{{ directList[item.direct] }}{{ item.goldBeanValue }}</span>
            </div>
          </div>
          <div class="cell_box" :key="`cell_${index}`" v-if="menuActive == 1">
            <div class="title">
              <span class="num">充值：{{ item.amount }}元</span>
              <span class="tips">{{ statusList[item.orderStatus] }}</span>
            </div>
            <div class="status_box">
              <span class="time">{{ parseTime(item.createTime) }}</span>
            </div>
          </div>
          <div class="cell_box" :key="`cell_${index}`" v-if="menuActive == 2">
            <div class="title">
              <span class="num">提现：{{ item.amount }}</span>
              <span class="tips">{{ item.statusExplain }}</span>
            </div>
            <div class="status_box">
              <span class="time">{{ parseTime(item.createTime) }}</span>
            </div>
          </div>
        </template>
      </van-list>

      <!-- <no-data v-else /> -->
    </div>
    <!-- 账户明细列表 end  -->
  </div>
</template>

<script setup>
import { GOLDEN_STATUS } from '@/utils/constants'
import { Toast } from 'vant'
import { GET_GOLDEN_RECHARGE, GET_GOLDEN_WITHDRWWAL, GET_GOLDEN_RECORDS } from '@/api/my.js'
const router = useRouter()
const route = useRoute()
const menuList = ref([
  { name: '账户明细', id: 0 },
  { name: '充值记录', id: 1 },
  { name: '提现记录', id: 2 }
])
const menuActive = ref(0)

// 分页参数
const pageSize = ref(10)
const pageNum = ref(1)

// 是否加载完成
const finished = ref(false)

// 加载loading
const loading = ref(false)

// 记录列表
const list = ref([])

// 数据总条数
const total = ref(0)

// 订单状态
const statusList = ref(GOLDEN_STATUS)

const directList = ref({
  ADD: '+',
  DEDUCT: '-'
})

// 获取充值记录
const getRecharge = () => {
  let params = {}
  params.pageSize = pageSize.value
  params.pageNum = pageNum.value
  GET_GOLDEN_RECHARGE(params).then(res => {
    let o = list.value
    let n = res.data || []
    let m = n.concat(o)
    list.value = m
    finished.value = true
    total.value = res.total
    // 判断是否有下一页
    if (m.length < res.total) {
      pageNum.value += 1
    }
  })
}

// 获取提现记录
const getWithdrawal = () => {
  let params = {}
  params.pageSize = pageSize.value
  params.pageNum = pageNum.value
  GET_GOLDEN_WITHDRWWAL(params).then(res => {
    let o = list.value
    let n = res.data || []
    let m = n.concat(o)
    list.value = m
    finished.value = true
    total.value = res.total
    // 判断是否有下一页
    if (m.length < res.total) {
      pageNum.value += 1
    }
  })
}

// 获取金豆明细
const getRecords = () => {
  let params = {}
  params.pageSize = pageSize.value
  params.pageNum = pageNum.value
  GET_GOLDEN_RECORDS(params).then(res => {
    let o = list.value
    let n = res.data || []
    let m = n.concat(o)
    list.value = m
    finished.value = true
    total.value = res.total
    // 判断是否有下一页
    if (m.length < res.total) {
      pageNum.value += 1
    }
  })
}

// 菜单点击事件
const menuEvent = e => {
  let _id = e.name
  menuActive.value = _id
  list.value = []
  pageNum.value = 1
  getList()
}

// 获取列表
const getList = () => {
  let _id = menuActive.value
  // 金豆明细
  if (_id == 0) {
    getRecords()
    return false
  }
  // 充值记录
  if (_id == 1) {
    getRecharge()
  }
  // 提现记录
  if (_id == 2) {
    getWithdrawal()
  }
}

// 生命周期-监听页面加载完成
onMounted(() => {
  if (route.query.type) {
    menuActive.value = Number(route.query.type)
  }
  getList()
})
</script>

<style lang="scss" scoped>
.records_page {
  width: 100%;
}

.list_box {
  // padding: 0 20px;

  .cell_box {
    position: relative;
    background: #fff;
    padding: 10px 20px;

    .title {
      display: flex;
      justify-content: space-between;

      .num {
        font-size: 14px;
        font-family: PingFang-SC-Bold, PingFang-SC;
        font-weight: bold;
        color: #363636;
        line-height: 20px;
      }

      .tips {
        font-size: 14px;
        font-family: PingFang-SC-Bold, PingFang-SC;
        font-weight: bold;
        color: #f9ba48;
        line-height: 20px;
      }
    }

    .status_box {
      display: flex;
      justify-content: space-between;
      margin-top: 2px;

      .time {
        font-size: 14px;
        font-family: PingFangSC-Regular, PingFang SC;
        font-weight: 400;
        color: #a8a8a8;
        line-height: 20px;
      }

      .status {
        font-size: 14px;
        font-family: PingFang-SC-Regular, PingFang-SC;
        font-weight: 400;
        color: #a8a8a8;
        line-height: 20px;
      }
    }
  }

  .cell_box:after {
    display: block;
    content: '';
    height: 1px;
    position: absolute;
    left: 20px;
    right: 20px;
    bottom: 0;
    background: #eeeeee;
  }

  .cell_detail {
    display: flex;
    justify-content: space-between;
    align-items: center;
    .title {
      display: flex;
      flex-direction: column;
      .num {
        font-size: 15px;
        font-family: PingFangSC-Regular, PingFang SC;
        font-weight: 400;
        color: #363636;
        line-height: 21px;
      }
      .tips {
        font-size: 14px;
        font-family: PingFangSC-Regular, PingFang SC;
        font-weight: 400;
        color: #a8a8a8;
        line-height: 20px;
      }
    }
    .status_box {
      .time {
        font-size: 17px;
        font-family: PingFang-SC-Bold, PingFang-SC;
        font-weight: bold;
        color: #e91500;
        line-height: 24px;
      }
    }
  }

  .cell_box:last-child:after {
    display: none;
  }
}
</style>
