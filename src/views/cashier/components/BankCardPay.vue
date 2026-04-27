<template>
  <div class="bank-card-pay-centext">
    <div class="title" @click="checkedPay">
      <div class="pay-info">
        <img class="logo" :src="payInfo.channelIcon" /><span class="name">{{
          payInfo.payName
        }}</span>
      </div>
      <van-radio
        class="radio"
        checked-color="#FF772B"
        :checked="payInfo.id === modelValue"
      ></van-radio>
    </div>
    <div class="bank-list" v-if="payInfo.id === modelValue">
      <template v-if="bankList.length > 0">
        <div
          v-for="(item, index) in bankList"
          :key="index"
          class="bank-item"
          @click="checkBank(item)"
        >
          <div :class="`bank-logo ${bankCode(item.bankName)}`"></div>
          <div class="bank-info solid-top">
            <div class="bank-name">
              {{ item.bankName }}（{{ stringBankAccount(item.cardNoShort) }}）
            </div>
            <van-radio
              class="radio"
              checked-color="#FF772B"
              :checked="item.id === currentBank"
            ></van-radio>
          </div>
        </div>
      </template>
      <div class="add" @click="toBindCardBill">
        <img class="add-icon" src="@/assets/icons/cashier/add.png" />
        <div class="text solid-top">
          添加银行卡
          <van-icon size="12" color="#cccccc" name="arrow" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { bankCardTWOList } from '@/api/bankcard'
import { bankCode } from '@/constant/bank'
import { useCardStore } from '@/store/modules/card'
import { storeToRefs } from 'pinia'
const cardStore = useCardStore()
const { defaultCheckCardFlag } = storeToRefs(cardStore)

const router = useRouter()
const props = defineProps({
  payInfo: {
    type: Object,
    default: () => {}
  },
  modelValue: {
    type: Number,
    default: null
  },
  orderId: {
    type: String,
    default: ''
  }
})
const bankList = ref([])
const currentBank = ref(0)
const emit = defineEmits(['update:modelValue', 'updateCheckBank', 'updatePayProduct'])
onMounted(() => {})
const getBankList = () => {
  bankCardTWOList({
    pageNum: 1,
    pageSize: 100,
    type: 'QUICKPAY'
  }).then(res => {
    if (res.data.length > 0) {
      if (!currentBank.value) {
        currentBank.value = res.data[0].id
        emit('updateCheckBank', res.data[0].id)
      }
      bankList.value = res.data
    }
  })
}
// 绑卡
const toBindCardBill = () => {
  defaultCheckCardFlag.value = true
  router.push({
    path: '/my/bankcard/addTwo',
    query: {
     /*  channelId: props.payInfo.bankChannelId, */
      type: props.payInfo.cardBindType,
      returnUrl: '/cashier?orderId=' + props.orderId
    }
  })
}

const checkBank = item => {
  currentBank.value = item.id
  emit('updateCheckBank', item.id)
}
const checkedPay = () => {
  if (props.payInfo.id !== props.modelValue) {
    emit('update:modelValue', props.payInfo.id)
    emit('updatePayProduct')
    // 查询银行卡
    if (bankList.value.length === 0) {
      getBankList()
    }
  }
}
const stringBankAccount = accountNo => {
  if (accountNo) return accountNo.slice(accountNo.length - 4, accountNo.length)
}

defineExpose({checkedPay})
</script>

<style lang="scss" scoped>
.bank-card-pay-centext {
  background: #ffffff;
  border-radius: 4px;
  .title {
    height: 60px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-left: 15px;
    padding-right: 10px;
    .pay-info {
      display: flex;
      align-items: center;
      img {
        width: 24px;
        height: 24px;
      }
      .name {
        font-size: 14px;
        font-family: PingFangSC-Regular, PingFang SC;
        font-weight: 400;
        color: #222222;
        margin-left: 10px;
      }
    }
    img.radio {
      width: 16px;
      height: 16px;
    }
  }
  .bank-list {
    padding-left: 15px;
    margin-bottom: 70px;
    overflow-y:auto;
    max-height:330px;

    .bank-item {
      display: flex;
      align-items: center;
      
      .bank-logo {
        width: 24px;
        height: 24px;
        display: block;
        margin-right: 12px;
      }
      .bank-info {
        flex: 1;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 17px 0;
        padding-right: 10px;
        .bank-name {
          font-size: 14px;
          font-family: PingFangSC-Regular, PingFang SC;
          font-weight: 400;
          color: #222222;
          line-height: 22px;
        }
      }
    }
    .add {
      display: flex;
      align-items: center;
      color: #999999;
      .add-icon {
        width: 20px;
        height: 20px;
        margin-right: 12px;
      }
      .text {
        flex: 1;
        padding: 20px 0;
        font-size: 13px;
        font-family: PingFang-SC-Medium, PingFang-SC;
        font-weight: 500;
        color: #363636;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding-right: 10px;
      }
    }
  }
}
</style>
