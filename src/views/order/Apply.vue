<template>
  <div class="apply-page">
    <navigation-bar
      pageName="闪趣购"
      :onLeftClickFn="onBackClick"
    ></navigation-bar>
    <div class="apply-page-context" :class="{ 'iphonex-bottom': false }">
      <div class="apply-page-context-title">
        智能匹配低息资金方，超3000万人已放款
      </div>
      <div class="apply-page-context-amount">
        <div class="apply-page-amount-title">借多少</div>
        <div class="input-wrapper solid-bottom padding-bottom-sm">
          <span class="amount-icon">¥</span>
          <input
            class="input"
            maxlength="8"
            v-model="form.amount"
            placeholder="最高可借200000"
            type="number"
          />
        </div>
        <div class="tips">单笔可借1000-200000元，请输入1000的整数倍</div>
        <div class="desc">
          <div class="p-1 theme-text">
            <span>日利率：</span>
            <span class="rate">0.03%</span>
            <span class="rate">0.06%</span>
            <span class="tag theme-bg">专享降息</span>
          </div>
          <div class="p-1 theme-text">年化利率低至12%，借10000元可省662元</div>
        </div>
      </div>
      <div class="choice-wrapper">
        <van-cell-group>
          <van-cell
            title="借多久"
            is-link
            :value="form.periodName"
            @click="showPeriod = true"
          />
          <van-cell
            title="借款用途"
            is-link
            :value="form.loanUsageName"
            @click="showLoanUsage = true"
          />
        </van-cell-group>
      </div>
      <div class="apply-btn theme-bg" @click="onSubmit">马上领取</div>
    </div>
    <van-popup v-model:show="showPeriod" position="bottom">
      <van-picker
        :columns="periodOptions"
        @confirm="onConfirmPersion"
        @cancel="showPeriod = false"
      />
    </van-popup>
    <van-popup v-model:show="showLoanUsage" position="bottom">
      <van-picker
        :columns="loanUsageOptions"
        @confirm="onConfirmLoanUsage"
        @cancel="showLoanUsage = false"
      />
    </van-popup>
  </div>
</template>

<script setup>
import NavigationBar from '@/components/NavigationBar'
import { savePreOrder } from '@/api/order'
import { Toast } from 'vant'
const { proxy } = getCurrentInstance()
const isIphoneX = window.isIphoneX
const data = reactive({
  form: {
    amount: undefined,
    period: '12',
    periodName: '12个月',
    loanUsage: '个人消费',
    loanUsageName: '个人消费',
  },
})
const { form } = toRefs(data)
const showPeriod = ref(false)
const periodOptions = proxy.$global.PERIOS_OPTIONS
const onConfirmPersion = (val) => {
  form.value.period = val.value
  form.value.periodName = val.text
  showPeriod.value = false
}

const showLoanUsage = ref(false)
const loanUsageOptions = proxy.$global.LOANUSAGE_OPTIONS
const onConfirmLoanUsage = (val) => {
  form.value.loanUsage = val.value
  form.value.loanUsageName = val.text
  showLoanUsage.value = false
}

const router = useRouter()
const onBackClick = () => {
  router.go(-1)
}
const onSubmit = () => {
  if (form.value.amount) {
    if (form.value.amount % 1000 === 0) {
      savePreOrder({ orderPreInfo: form.value }).then((res) => {
        router.push({
          name: 'OrderInfo',
          params: {
            routerType: 'push',
            orderId: res.data,
          },
        })
      })
    } else {
      Toast.fail('请填写1000的整倍数')
    }
  } else {
    Toast.fail('请填写借款金额')
  }
}
</script>

<style lang="scss" scoped>
.apply-page {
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
    padding: 15px;
    &-title {
      color: #a8a8a8;
      font-size: 13px;
    }
    &-amount {
      background: #ffffff;
      border-radius: 8px;
      padding: 15px;
      margin-top: 15px;
      &-title {
        font-size: 17px;
        font-weight: 500;
        color: #363636;
      }
      .input-wrapper {
        margin-top: 8px;
        display: flex;
        align-items: flex-end;
        position: relative;
        .amount-icon {
          font-weight: 600;
          color: #363636;
          font-size: 22px;
          position: absolute;
          top: 9px;
        }
        input {
          width: 100%;
          font-size: 28px;
          padding: 0;
          padding-left: 20px;
        }
      }
      .tips {
        margin-top: 5px;
        font-size: 12px;
        font-weight: 500;
        color: #909090;
      }
      .desc {
        padding: 10px 15px;
        margin-top: 12px;
        background: rgba(32, 97, 255, 0.12);
        border-radius: 8px;
        border: 1px solid rgba(32, 97, 255, 0.63);
        .p-1 {
          line-height: 17px;
          font-size: 12px;
          display: flex;
          align-items: center;
          .rate {
            font-size: 15px;
            font-weight: bold;
            margin-right: 6px;
          }
          .rate + .rate {
            margin-right: 0;
            text-decoration: line-through;
          }
          .tag {
            height: 20px;
            line-height: 20px;
            background: #fe9a1f;
            border-radius: 10px;
            color: #ffffff;
            transform: scale(0.8);
            padding: 2px 10px;
          }
        }
      }
    }
  }
  .choice-wrapper {
    margin-top: 15px;
    border-radius: 8px;
    overflow: hidden;
  }
  .apply-btn {
    margin: 30px;
    border-radius: 25px;
    font-size: 16px;
    height: 49px;
    line-height: 49px;
    text-align: center;
    color: #ffffff;
  }
}
input::-webkit-input-placeholder {
  color: #eeeeee;
}
input::-moz-placeholder {
  /* Mozilla Firefox 19+ */
  color: #eeeeee;
}
input:-moz-placeholder {
  /* Mozilla Firefox 4 to 18 */
  color: #eeeeee;
}
input:-ms-input-placeholder {
  /* Internet Explorer 10-11 */
  color: #eeeeee;
}
</style>
