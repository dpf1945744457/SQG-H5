<template>
  <van-popup v-model:show="show" round position="bottom" closeable safe-area-inset-bottom>
    <div class="bank-card-content">
      <div class="title">收/还款账户</div>
      <div class="decs">请选择实际资金用途，请勿用于购房、投资及各种非消费场景.</div>
      <div v-if="list.length > 0" class="card-list">
        <div
          v-for="(item, index) in list"
          :key="item.id"
          :class="`item ${modelValue.id === item.id ? 'change-item' : ''}`"
          @click="handleAccount(item)"
        >
          <div class="info">
            <div :class="`bank-logo ${bankCode(item.bankName)}`"></div>
            <div class="content">
              {{ item.bankName }}（{{ stringBankAccount(item.cardNoShort) }}）
            </div>
          </div>
          <!-- <img
            v-if="modelValue.id === item.id"
            class="checked"
            src="@/assets/icons/borrow-money/icon-checked.png"
          /> -->
        </div>
      </div>
      <div :class="list.length > 0 ? 'add' : 'add no-card'" @click="toBindCardBill">
        <img src="@/assets/icons/add@2x.png" />添加其他银行卡
      </div>
    </div>
  </van-popup>
</template>

<script setup>
import { bankCode } from '@/constant/bank'
const props = defineProps({
  list: {
    type: Array,
    default: () => []
  },
  modelValue: {
    type: Object,
    default: () => {}
  },
  channelId: {
    type: String,
    default: ''
  },
  productId: {
    type: String,
    default: ''
  },
  bankCardStorage: {
    type: Object,
    default: () => {}
  }
})
const { proxy } = getCurrentInstance()
const router = useRouter()
const show = ref(false)
const emit = defineEmits(['update:modelValue'])
// 绑定银行卡
const toBindCardBill = () => {
  sessionStorage.setItem('bankCardStorage', JSON.stringify(props.bankCardStorage))
  show.value = false
  router.push({
    path: '/my/bankcard/add',
    query: { 
      channelId: props.channelId, 
      type: 'QUICKPAY', 
      productId: props.productId 
    }
  })
}
const stringBankAccount = accountNo => {
  if (accountNo) return accountNo.slice(accountNo.length - 4, accountNo.length)
}
// 更新银行
const handleAccount = item => {
  show.value = false
  emit('update:modelValue', item)
}
defineExpose({ show })
</script>

<style lang="scss" scoped>
.bank-card-content {
  padding: 0 8px 50px;
  background: #ffffff;
  .title {
    font-size: 18px;
    font-family: Inter, Inter;
    font-weight: 500;
    color: #333333;
    line-height: 23px;
    text-align: left;
    padding: 18px 0 10px 10px;
  }
  .decs {
    font-size: 12px;
    font-weight: 400;
    font-family: Arial, Arial;
    color: rgba(102, 102, 102, 0.74);
    text-align: left;
    padding-left: 10px;
  }
  .card-list {
    margin: 10px 8px 0;
    background: #ffffff;
    max-height: calc(100vh - 400px);
    overflow-y: auto;
    .item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 10px 20px;
      border-radius: 4px;
      .info {
        display: flex;
        align-items: center;
        .bank-logo {
          width: 27px;
          height: 27px;
          margin-right: 8px;
        }
        .content {
          font-size: 16px;
          font-weight: 500;
          font-family: Inter, Inter;
          color: #333333;
          .tips {
            font-size: 13px;
            font-family: PingFangSC-Regular, PingFang SC;
            font-weight: 400;
            color: #a8a8a8;
            line-height: 18px;
            margin-top: 3px;
          }
        }
      }
      .checked {
        width: 25px;
        height: 25px;
      }
    }
    .change-item {
      background: #f6f7f9;
    }
  }

  .add {
    margin: 0 8px 15px;
    padding: 0 20px;
    height: 50px;
    background: #ffffff;
    border-radius: 6px;
    display: flex;
    align-items: center;
    font-size: 16px;
    font-family: Inter, Inter;
    font-weight: 500;
    color: #333333;
    img {
      width: 27px;
      height: 27px;
      margin-right: 8px;
    }
  }

  .no-card {
    margin-top: 15px;
  }
}
</style>
