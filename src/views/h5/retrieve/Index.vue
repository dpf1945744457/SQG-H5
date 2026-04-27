<template>
  <div class="retrieve-container">
    <div v-if="!result" class="retrieve-content">
      <van-notice-bar
        left-icon="volume-o"
        wrapable
        :scrollable="false"
        text="礼包回收由第三方平台提供服务、为保证您的权益安全性，收款账户须与购买商品的本人信息一致"
      />
      <div class="order-info">
        <div class="order-info-title">订单编号/卡密码</div>
        <div class="order-input">
          <input
            v-model="retrieveData.ecardPwd"
            placeholder="请输入订单号或卡密号"
            @input="listenEcardPwd"
          />
        </div>
        <template v-if="retrieveData.cardName">
          <div class="group">
            <div class="group-label">商品名称</div>
            <div class="group-text">{{ retrieveData.cardName }}</div>
          </div>
          <div class="group">
            <div class="group-label">高价回收</div>
            <div class="group-text"><span class="last">{{ retrieveData.recoveryPrice }}</span>元</div>
          </div>
          <div class="tips">* 94折 当前回收金价¥400/g</div>
        </template>
      </div>
      <div class="bank-content">
        <div class="title">收款账户</div>
        <bank-list-components
          ref="bankListRef"
          :bank-list="bankList"
          :channel-id="bankData.bankCardChnlId"
          v-model="currentBank"
          :is-h5="true"
        />
      </div>
      <div :class="`agreement-wrapper solid-top ${isIphoneX ? '' : ''}`">
        <div class="agreement">
          <van-checkbox v-model="checked">
            <template #icon="props">
              <img class="img-icon" :src="props.checked ? activeIcon : inactiveIcon" />
            </template>
          </van-checkbox>
          <span class="grey">我已阅读并同意</span>
          <span class="highlight theme-text">
            <span class="display-inline" @click="openAgreement('retrieve-statement')">《黄金回收委托书》</span>
            <span class="display-inline" @click="openAgreement('retrieve-service')">《黄金回收服务协议》</span>
          </span>
        </div>
        <div class="agreement-btn theme-bg" @click="onSubmit">立即回收</div>
      </div>
    </div>
    <div v-else class="retrieve-result">
      <div class="pay-success"></div>
      <div class="title">提交成功</div>
      <div class="tips">恭喜您！您的信息已提交成功</div>
      <div class="submit-btn" @click="backOutside">返回</div>
    </div>
    <bill-sms-valid ref="billSmsValidRef" v-model="retrieveData.orderId" @billValidSucc="billValidSucc" />
    <agreement-component ref="agreementRef" />
  </div>
</template>

<script setup>
  import { getRetrieve, getEcardInfo } from '@/api/h5/retrieve'
  import AgreementComponent from '@/views/my/cardpwd/components/AgreementComponent'
  import BillSmsValid from '@/views/my/cardpwd/components/BillSMSValid'
  import BankListComponents from '@/views/my/components/BankList'
  import activeIcon from '@/assets/icons/cashier/active.png'
  import inactiveIcon from '@/assets/icons/inactive-circle.png'
  import { bankCardList } from '@/api/bankcard'
  import { Toast } from 'vant'
  import { setToken } from "@/utils/auth"
  import { useUserStore } from '@/stores'
const userStore = useUserStore();;

  const route = useRoute()
  const store = useStore()
  const { proxy } = getCurrentInstance()
  const isIphoneX = window.isIphoneX
  const billSmsValidRef = ref(null)
  const appId = route.query.appId
  const outOrderId = route.query.outOrderId
  const bankList = ref([])
  const currentBank = ref(0)
  const checked = ref(true)
  const returlUrl = ref('')
  const agreementRef = ref(null)
  const data = reactive({
    retrieveData: {
      ecardPwd: ''
    },
    bankData: {}
  })
  const { retrieveData, bankData }  = toRefs(data)
  const result = ref(true)
  const onSubmit = () => {
    if (!retrieveData.value.cardName) {
      Toast('请输入卡密号获取回收信息')
      return
    }
    if (currentBank.value) {
      Toast('请选择银行')
      return
    }
    billSmsValidRef.value.show = true
    billSmsValidRef.value.getCode()
  }
  const billValidSucc = (code) => {
    submitRetrieve({
      appId,
      outOrderId,
      ecardPwd: retrieveData.value.ecardPwd,
      bankCardId: currentBank.value,
      verifyCode: code
    }).then(res => {
      result.value = true
      returlUrl.value = res.data.returnUrl
    })
  }
  // 卡密监听
  const listenEcardPwd = () => {
    if(retrieveData.value.ecardPwd.length === 19) {
      getEcardInfo({ outOrderId, ecardPwd: retrieveData.value.ecardPwd }).then(res => {
        retrieveData.value = { ...retrieveData.value, ...res.data }
      })
    }
  }
  // 获取银行卡信息
  const getBankCardList = () => {
    bankCardList({pageNum:1, pageSize:100, 
      channelId: bankData.value.bankCardChnlId, 
      bankCardType: proxy.$global.PAY_TYPE_QUICKPAY}).then(res=> {
      if(res.data.length>0) {
        if(!currentBank.value) {
          currentBank.value = res.data[0].id
        }
        bankList.value = res.data
      }
    })
  }
  // 返回触发
  onActivated(() => {
    if (bankData.value.bankCardChnlId) {
      getBankCardList()
    }
  })
  // 返回地址
  const backOutside = () => {
    location.href = returlUrl.value
  }
  onMounted(() => {
    document.title = '回收'
    result.value = false
    const access_token = route.query.access_token
    setToken(access_token)
    userStore.SET_TOKEN(access_token);
    getRetrieve().then(res => {
      bankData.value = res.data
      if (res.data.bankCardList.length > 0) { // 存在绑定卡
        bankList.value = res.data.bankCardList
        currentBank.value = res.data.bankCardList[0].id
      }
      localStorage.setItem('custIdCard', JSON.stringify(res.data.custIdCard))
    }).catch(() => {
      Toast('回收失效，请重新进行回收')
    })
  })
</script>

<style lang="scss" scoped>
  .retrieve-container{
    background: #F2F6FF;
    width: 100%;
    height: 100%;
    overflow-y: auto;
    .retrieve-content{
      .order-info{
        margin-top: 10px;
        padding: 11px 20px;
        background: #ffffff;
        &-title{
          font-size: 14px;
          font-family: PingFang-SC-Bold, PingFang-SC;
          font-weight: bold;
          color: #222222;
          line-height: 20px;
        }
        .order-input{
          margin-top: 11px;
          font-size: 15px;
          input{
            width: calc(100% - 22px);
            background: #F6F7F8;
            padding: 9px 11px;
            border-radius: 4px;
          }
        }
      }
      .order-id{
        margin-top: 11px;
        height: 39px;
        background: #F6F7F8;
        border-radius: 4px;
        line-height: 39px;
        padding-left: 11px;
        font-size: 15px;
        font-family: PingFangSC-Regular, PingFang SC;
        font-weight: 400;
        color: #222222;
      }
      .group{
        display: flex;
        justify-content: space-between;
        font-size: 13px;
        margin-top: 20px;
        .group-text .last {
          font-size: 16px;
          font-weight: 500;
          color: #666666;
        }
      }
      .tips{
        font-size: 12px;
        transform: scale(0.9);
        transform-origin: left top;
        color: #D89E41;
        margin-top: 2px;
      }
    }
    .retrieve-result {
      padding: 30px;
      text-align: center;
      background: #ffffff;
      border-radius: 12px;
      margin: 10px;
      .pay-success{
        display: inline-block;
        width: 75px;
        height: 75px; 
        background-color: #FF772B;
        -webkit-mask: url(@/assets/icons/cashier/pay-success.png) no-repeat;
        mask: url(@/assets/icons/cashier/pay-success.png) no-repeat;
        -webkit-mask-size: 100% 100%;
        mask-size: 100% 100%;
      }
      .title{
        font-size: 19px;
        font-weight: 500;
        color: #363636;
        margin-top: 13px;
      }
      .tips{
        font-size: 12px;
        font-weight: 400;
        color: #A8A8A8;
        line-height: 18px;
        margin-top: 5px;
      }
      .submit-btn {
        width: 160px;
        height: 44px;
        background: #FF772B;
        border-radius: 26px;
        margin: 0 auto;
        margin-top: 23px;
        line-height: 44px;
        font-size: 18px;
        font-family: PingFang-SC-Medium, PingFang-SC;
        font-weight: 500;
        color: #FFFFFF;
      }
    }
  }
  .bank-content{
    margin-top: 10px;
    background: #ffffff;
    .title{
      font-size: 14px;
      font-family: PingFang-SC-Bold, PingFang-SC;
      font-weight: bold;
      color: #222222;
      line-height: 20px;
      padding-top: 11px;
      padding-left: 20px;
    }
  }
  .agreement-wrapper {
    position: fixed;
    bottom: 0;
    left: 0;
    width: calc(100% - 24px);
    background: #FFFFFF;
    padding: 12px;
    .tips {
      font-family: PingFangSC-Regular, PingFang SC;
      font-size: 12px;
      transform: scale(0.9);
      transform-origin: left top;
      color: #CD3330;
      line-height: 16px;
      margin-left: 2px;
    }
    .agreement {
      margin-top: 2px;
      margin-left: 2px;
      display: flex;
      align-items: center;
      .img-icon{
        width: 15px;
        height: 15px;
        flex-shrink: 0;
      }
      .grey{
        margin-left: 2px;
        font-size: 12px;
        font-weight: 400;
        color: #A8A8A8;
      }
      .highlight{
        font-size: 12px;
      }
    }
    .agreement-btn{
      margin-top: 11px;
      height: 45px;
      line-height: 45px;
      text-align: center;
      border-radius: 22px;
      font-size: 18px;
      font-weight: 500;
      color: #FFFFFF;
    }
    .agreement-btn.disabled{
      background: #D1D1D1 !important;
      color: #FFFFFF;
    }
  }
  .agreement-wrapper.iphonex{
    padding-bottom: 44px;
  }
</style>