<template>
  <div class="content">
    <navigation-bar pageName="申请记录" :isBack="true" class="nav-box"></navigation-bar>
    <div class="list-box">
      <van-list v-model="loading" :finished="finished" finished-text="没有更多了" @load="onLoad">
        <div v-if="recodeList.length">
          <div class="main-box" v-for="item in recodeList" :key="item">
            <div class="main-top-box">
              <div
                class="main-top-box-left"
                :class="{
                  redActive: item?.orderStatus === 'FAIL' || item?.orderStatus === 'LOAN_FAIL',
                  yellowActive: item?.orderStatus === 'SETTLE',
                  greenActive: item?.orderStatus === 'SUCC' || item?.orderStatus === 'LOAN_SUCC',
                  blueActive: item?.orderStatus === 'APPLY',
                  orangeActive: item?.orderStatus === 'LOAN'
                }"
              >
                {{
                  item?.orderStatus === 'FAIL'
                    ? '审核未通过'
                    : item?.orderStatus === 'APPLY'
                    ? '申请中'
                    : item?.orderStatus === 'SUCC'
                    ? '审核成功'
                    : item?.orderStatus === 'LOAN'
                    ? '待放款'
                    : item?.orderStatus === 'LOAN_FAIL'
                    ? '放款失败'
                    : item?.orderStatus === 'SETTLE'
                    ? '已结清'
                    : item?.orderStatus === 'LOAN_SUCC'
                    ? '放款成功'
                    : ''
                }}
              </div>
              <div class="main-top-box-right">{{ item?.name }}</div>
            </div>
            <div class="main-middle-box" v-if="item?.orderStatus === 'FAIL'">
              {{ item?.orderStatus === 'FAIL' ? '审核未通过' : '' }}
            </div>
            <div class="main-price-box" v-else><span>￥</span>{{ formatMoney(item?.quota) }}</div>
            <div></div>
            <div
              class="main-bottom-box"
              v-if="
                item?.orderStatus === 'APPLY' ||
                item?.orderStatus === 'SUCC' ||
                item?.orderStatus === 'LOAN' ||
                item?.orderStatus === 'SETTLE' ||
                item?.orderStatus === 'LOAN_SUCC'
              "
            >
              可用额度（元）
            </div>
            <div class="main-bottom-box-two">
              {{
                item?.orderStatus === 'FAIL'
                  ? '审核失败'
                  : item?.orderStatus === 'APPLY'
                  ? '申请'
                  : item?.orderStatus === 'SUCC'
                  ? '审核成功'
                  : item?.orderStatus === 'LOAN'
                  ? '待放款'
                  : item?.orderStatus === 'LOAN_FAIL'
                  ? '放款失败'
                  : item?.orderStatus === 'SETTLE'
                  ? '已结清'
                  : item?.orderStatus === 'LOAN_SUCC'
                  ? '放款成功'
                  : ''
              }}日期：{{ parseTime(item?.applyTime) }}
            </div>
          </div>
        </div>
      </van-list>
    </div>
    <div class="no-empty" v-if="!recodeList.length">
      <img src="@/assets/images/empty/Group2439@2x.png" alt="" />
      <div class="empty-text">暂无数据</div>
    </div>
  </div>
</template>

<script setup>
import { getRecordList } from '@/api/product.js'
import { onMounted } from 'vue'

/**申请记录list */
const recodeList = ref([])
const pageNum = ref(0)
const pageSize = ref(10)
const loading = ref(false)
const finished = ref(false)
// onMounted(() => {
//   toApplyRecord();
// });
/**申请记录列表查询接口 */
const onLoad = async () => {
  const res = await getRecordList({
    pageNum: (pageNum.value += 1),
    pageSize: pageSize.value
  })
  if (!res.data || !res.data?.list) {
    loading.value = false
    return
  }
  recodeList.value = recodeList.value.concat(res.data.list)
  loading.value = false
  if (recodeList.value.length >= res.data.total) {
    finished.value = true
  }
}
</script>

<style lang="scss" scoped>
.content {
  width: 100%;
  height: 100%;
  overflow-y: auto;
  position: absolute;
  .nav-box {
    position: fixed;
    top: 0;
    width: 100%;
  }
  .list-box {
    margin-top: 90px;
    .main-box {
      margin: 10px;
      background-color: #fff;
      padding: 10px;
      border-radius: 8px 8px 8px 8px;
      .main-top-box {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 10px;

        .main-top-box-left {
          padding: 0px 6px;
          height: 16px;

          border-radius: 3px 3px 3px 3px;
          color: #ffffff;
          font-size: 11px;
          line-height: 16px;
        }
        .main-top-box-right {
          font-size: 13px;
          color: #303030;
          font-weight: 600;
        }
      }
      .main-middle-box {
        font-size: 13px;
        color: #333333;
      }
      .main-price-box {
        font-size: 20px;
        color: #333333;
        span {
          font-size: 12px;
        }
      }
      .main-bottom-box {
        font-size: 13px;
        color: #999999;
        margin-top: 10px;
      }
      .main-bottom-box-two {
        font-size: 13px;
        color: #999999;
        margin-top: 10px;
      }
    }
  }
  .no-empty {
    width: 185px;
    margin: 0 auto;
    margin-top: 230px;
    color: rgba(102, 102, 102, 0.7);
    font-size: 16px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 20px;
    > img {
      width: 100%;
      height: 100%;
    }
  }
  .yellowActive {
    background-color: #8b84fd;
  }
  .redActive {
    background: #e5484f;
  }
  .greenActive {
    background-color: #37ba5d;
  }
  .orangeActive {
    background: #ff8445;
  }
  .blueActive {
    background: #45a2ff;
  }
}
</style>
