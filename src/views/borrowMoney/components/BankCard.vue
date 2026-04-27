<template>
  <van-popup v-model:show="show" round position="bottom" closeable safe-area-inset-bottom>
    <div class="bank-card-content">
      <div class="title">选择收款账号</div>
      <div v-if="list.length > 0" class="card-list">
        <div
          v-for="(item, index) in list" :key="item.id"
          :class="`item ${list.length === (index+1) ? '' : 'solid-bottom'}`"
          @click="handleAccount(item)"
        >
          <div class="info">
            <div :class="`bank-logo ${ bankCode(item.bankName) }`"></div>
            <div class="content">
              {{ item.bankName }}（{{ stringBankAccount(item.cardNoShort) }}）
            </div>
          </div>
          <img v-if="modelValue.id === item.id" class="checked" src="@/assets/icons/borrow-money/icon-checked.png">
        </div>
      </div>
      <div class="add" @click="toBindCardBill">
        <img src="@/assets/icons/add.png">添加银行卡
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
    }
  })
  const { proxy } = getCurrentInstance()
  const router = useRouter()
  const show = ref(false)
  const emit = defineEmits(['update:modelValue'])
  // 绑定银行卡
  const toBindCardBill = () => {
    show.value = false
    router.push({path: '/my/bankcard/addTwo', 
    query: { 
     /*  channelId: proxy.$global.DEFAULT_CHANNEL,  */
      type: 'CREDIT' }})
  }
  const stringBankAccount = (accountNo) => {
    if(accountNo)
    return accountNo.slice(accountNo.length-4,accountNo.length)
  }
  // 更新银行
  const handleAccount = (item) => {
    show.value = false
    emit('update:modelValue', item)
  }
  defineExpose({ show })
</script>

<style lang="scss" scoped>
  .bank-card-content{
    padding-bottom: 50px;
    background: #F5F6F7;
    .title{
      font-size: 18px;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: 500;
      color: #363636;
      line-height: 23px;
      text-align: center;
      padding: 13px 0;
    }
    .card-list{
      margin: 0 12px;
      margin-top: 10px;
      padding: 0 13px;
      background: #ffffff;
      border-radius: 8px;
      .item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 10px 0;
        .info {
          display: flex;
          align-items: center;
          .bank-logo{
            width: 50px;
            height: 50px;
            margin-right: 9px;
          }
          .content {
            font-size: 15px;
            font-weight: 500;
            color: #363636;
            line-height: 21px;
            .tips{
              font-size: 13px;
              font-family: PingFangSC-Regular, PingFang SC;
              font-weight: 400;
              color: #A8A8A8;
              line-height: 18px;
              margin-top: 3px;
            }
          }
        }
        .checked{
          width: 25px;
          height: 25px;
        }
      }
    }
    .add{
      margin: 15px;
      height: 50px;
      background: #FFFFFF;
      border-radius: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 18px;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: 500;
      color: #A8A8A8;
      img{
        width: 24px;
        height: 24px;
        margin-right: 4px;
      }
    }
  }
</style>