<template>
  <div class="bankcard-add-page">
    <div class="bankcard-add-page-context" :class="{ 'iphonex-bottom': false }">
      <van-form v-if="form.custIdCard" ref="formSubmit" @submit="onSubmit">
        <van-field
          v-model="form.bankCard.cardNo"
          label="银行卡卡号"
          type="number"
          pattern="[0-9]*"
          placeholder="请填写银行卡卡号"
          :formatter="formatter"
          maxlength="25"
          @blur="onBankBlur"
          :rules="[{ required: true, message: '请填写银行卡卡号' }]"
        />
        <van-field
          v-model="form.bankName"
          label="银行名称"
          placeholder="请填写银行卡卡号"
          readonly
        />
        <van-field
          v-model="form.bankCard.phone"
          label="手机号码"
          placeholder="请填写银行预留手机号码"
          type="tel"
          :rules="[{ required: true, message: '请填写银行预留手机号码' }]"
        >
          <template #right-icon>
            <van-icon name="warning-o" @click="phoneShow=true" />
          </template>
        </van-field>
      </van-form>
      <div :class="`bottom-confirm ${isIphoneX ? '' : ''}`">
        <div class="agreement">
          <van-checkbox v-model="checked" icon-size="16px" checked-color="#FF772B" />
          <span class="agree">已同意阅读<span class="highlight theme-text" @click="agreementShow=true">《账户委托扣款授权书》</span></span>
        </div>
        <div class="submit-btn theme-bg" @click="handleSubmit">确定</div>
      </div>
    </div>
    <van-popup
      v-model:show="agreementShow"
      safe-area-inset-top
      safe-area-inset-bottom
      :style="{ height: '100%', width: '100%' }"
    >
      <navigation-bar :isShowBack="false" pageName="账户委托扣款授权书">
        <template #nav-left>
          <van-icon name="cross" size="22" class="text-gray" @click="agreementShow=false"/>
        </template>
      </navigation-bar>
      <iframe class="external-links" src="/agreement/account_auth.htm" scrolling="auto" frameborder="0" id="iframe"></iframe>
    </van-popup>
    <van-popup v-model:show="smsShow" round :close-on-click-overlay="false">
      <div class="sms-popup">
        <div class="phone-text">确认手机号</div>
        <div class="tips">已发送验证码短信到</div>
        <div class="phone-hide">{{ phoneFormat(form.bankCard.phone) }}</div>
        <van-field
          v-model="code"
          placeholder="请输入验证码"
          type="tel"
          @input="resetInputVal"
        >
          <template #button>
            <van-button v-if="times===0" class="sms-btn theme-text" size="small" round type="text" @click="getCode">发送验证码</van-button>
            <van-button v-else class="sms-btn text-gray" size="small" round type="text">{{times}}s</van-button>
          </template>
        </van-field>
        <div class="btn-wrapper">
          <div class="cancel-btn btn" @click="smsClose">取消</div>
          <div class="confirm-btn btn theme-bg" @click="onBindCard">确认</div>
        </div>
      </div>
    </van-popup>
    <van-popup v-model:show="phoneShow" round closeable>
      <div class="phone-popup">
        <div class="title">预留手机号</div>
        <div class="tips">该手机号码是您办理该银行卡时在银行填写的号码，如有疑问请联系该银行客服</div>
        <div class="btn theme-bg" @click="phoneShow = false">确认</div>
      </div>
    </van-popup>
  </div>
</template>

<script setup>
  import NavigationBar from '@/components/NavigationBar'
  import { saveBankCard, saveBindCard, getBankName, getBankSmsCode } from '@/api/bankcard'
  import { showFirstName, phoneFormat, plusXing } from '@/utils/common'
import { Toast } from 'vant'
  const { proxy } = getCurrentInstance()
  const isIphoneX = window.isIphoneX
  const store = useStore()
  const router = useRouter()
  const route = useRoute()
  const checked = ref(true)
  const agreementShow = ref(false)
  const formSubmit = ref(null)
  const code = ref('')
  const smsShow = ref(false)
  const phoneShow = ref(false)
  const newCardId = ref(0)
  const bankName = ref('')
  const times = ref(0)
  // 格式化银行卡
  const formatter = (value) => {
    return value.replace(/\s/,'').replace(/([0-9]{4})(?=[0-9])/g,"$1 ");
  }
  let timer = null
  const data = reactive({
    form: {}
  })
  const { form } = toRefs(data)
  const reset = () => {
    form.value = {
      bankCard: {
        type: '',
        channelId: '',
        phone: '',
        cardNo: ''
      },
      custIdCard: {
        name: '',
        idcard: ''
      },
      bankName: ''
    }
  }
  const onBackClick = () => {
    router.go(-1)
  }
  const handleSubmit = () => {
    formSubmit.value.submit()
  }
  // 提交绑定
  const onSubmit = () => {
    form.value.bankCard.cardNo = form.value.bankCard.cardNo.replace(/\s/g,"")
    saveBankCard(form.value).then(res => {
      if(res.data.status === 'VALID') {
        proxy.onToastSucc(() => {
          router.go(-1)
        }, '绑卡成功')
      } else {
        countDown()
        smsShow.value = true
        newCardId.value =res.data.id
      }
    })
  }
  const resetInputVal = () => {
    const newCode = '' + code.value
    if (newCode > 6) {
      code.value = newCode.substring(0,6)
    }
  }
  // 重新获取验证码
  const getCode = () => {
    if (times.value === 0) {
      countDown()
      getBankSmsCode({ id: newCardId.value })
    }
  }
  const countDown = () => {
    times.value = 60
    timer = setInterval(function() {
      times.value--
      if(times.value === 0) {
        clearInterval(timer)
      }
    },1000)
  }
  const smsClose = () => {
    smsShow.value = false
    clearInterval(timer)
  }
  // 验证码确认
  const onBindCard = () => {
    if(code.value) {
      saveBindCard({ verifyCode: code.value, id: newCardId.value }).then(res => {
        proxy.onToastSucc(() => {
          router.go(-1)
        }, '绑定成功')
      })
    } else {
      Toast('请填写验证码！')
    }
  }
  const onBankBlur = () => {
    const _cardNo = form.value.bankCard.cardNo
    if (_cardNo && _cardNo.length > 15) {
      getBankName({ bankCard: { cardNo: _cardNo.replace(/\s/g,"") } }).then(res => {
        form.value.bankName = res.data.bankName
      })
    } else {
      form.value.bankName = ''
    }
  }
  onMounted(() => {
    reset()
    form.value.bankCard.type = route.query.type
    form.value.bankCard.channelId = route.query.channelId
    form.value.custIdCard = JSON.parse(localStorage.getItem('custIdCard'))
  })
</script>

<style lang="scss" scoped>
  .bankcard-add-page{
    height: 100%;
    width: 100%;
    display: flex;
    flex-direction: column;
    position: absolute;
    &-context{
      flex-grow: 1;
      overflow: hidden;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      background: #F7F7F7;
      padding-top: 10px;
      position: relative;
    }
  }
  .van-cell{
    padding: 12px 15px !important;
  }
  .bottom-confirm{
    width:calc(100% - 32px);
    position: fixed;
    bottom: 0;
    background: #FFFFFF;
    padding: 0 16px;
    .agreement{
      display: flex;
      font-size: 12px;
      align-items: center;
      line-height: 22px;
      margin-top: 7px;
      .agree{
        margin-left: 3px;
      }
      .highlight{
        display: inline-block;
      }
    }
    .submit-btn{
      text-align: center;
      height: 40px;
      border-radius: 20px;
      font-size: 14px;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      color: #FFFFFF;
      line-height: 40px;
      margin-top: 5px;
      margin-bottom: 10px;
    }
  }
  .bottom-confirm.iphonex{
    padding-bottom: 34px;
  }
  .phone-popup{
    width: 300px;
    .title{
      font-size: 16px;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: 500;
      color: #363636;
      line-height: 22px;
      text-align: center;
      margin-top: 22px;
    }
    .tips{
      font-size: 13px;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      color: #A8A8A8;
      line-height: 18px;
      margin: 12px 20px 0;
    }
    .btn{
      width: 252px;
      height: 40px;
      line-height: 40px;
      border-radius: 21px;
      font-size: 14px;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: 500;
      color: #FFFFFF;
      margin: 0 auto;
      margin-top: 38px;
      margin-bottom: 38px;
      text-align: center;
    }
  }
  .tips-bank{
    background: #FFFFFF;
    padding-left: 120px;
    font-size: 13px;
    padding-top: 5px;
  }
</style>