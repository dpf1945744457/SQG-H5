<template>
  <div class="bankcard-add-page">
    <navigation-bar pageName="绑定银行卡" :onLeftClickFn="onBackClick"></navigation-bar>
    <van-notice-bar
      left-icon="volume"
      color="#FF7A00"
      background="rgba(255,158,13,0.1)"
      text="请填写您常用的银行卡信息，避免限额或银行卡状态异常导致的失败。"
    />
    <div class="bankcard-add-page-context" :class="{ 'iphonex-bottom': false }">
      <van-form v-if="form.custIdCard" ref="formSubmit" @submit="handleBindCard">
        <van-field
          v-if="userStore.info.flow !== $global.USER_FLOW_IDCARD"
          name="custIdCard_shieldName"
          v-model="form.custIdCard.shieldName"
          label="持卡人"
          readonly
        />
        <van-field
          v-else
          name="custIdCard_name"
          v-model="form.custIdCard.name"
          label="持卡人"
          placeholder="请填写您本人姓名"
          :rules="[{ required: true, message: '请填写您本人姓名' }]"
        />
        <van-field
          v-if="userStore.info.flow === $global.USER_FLOW_IDCARD"
          name="custIdCard_idcard"
          v-model="form.custIdCard.idcard"
          label="持卡人身份证"
          placeholder="请填写您本人的身份证"
          :rules="[{ required: true, message: '请填写您本人的身份证' }]"
        />
        <van-field v-if="isMul" v-model="cardNoShort" label="银行卡卡号" maxlength="25" readonly />
        <van-field
          v-else
          name="bankCard_cardNo"
          v-model="form.bankCard.cardNo"
          label="银行卡卡号"
          type="tel"
          pattern="[0-9]*"
          placeholder="请填写银行卡卡号"
          :formatter="formatter"
          maxlength="25"
          format-trigger="onBlur"
          @blur="onBankBlur"
          :rules="[{ required: true, message: '请填写银行卡卡号' }]"
        />
        <van-field v-model="form.bankName" label="银行名称" placeholder="请填写银行名称" readonly>
          <template #right-icon>
            <van-icon name="warning-o" @click="bankShow = true" />
          </template>
        </van-field>
        <van-field v-if="isMul" v-model="phoneShort" label="手机号码" readonly />
        <van-field
          v-else
          name="bankCard_phone"
          v-model="form.bankCard.phone"
          label="手机号码"
          maxlength="11"
          placeholder="请填写银行预留手机号码"
          type="tel"
          :rules="[
            { required: true, message: '请填写银行预留手机号码' },
            { validator: validPhone, message: '请输入正确的手机号码' }
          ]"
        >
          <template #right-icon>
            <van-icon name="warning-o" @click="phoneShow = true" />
          </template>
        </van-field>
        <van-field
          v-if="!isMul"
          name="bankCard_code"
          v-model="code"
          label="验证码"
          center
          placeholder="请输入验证码"
          type="number"
          @input="resetInputVal"
          :rules="[{ required: true, message: '请填写验证码' }]"
        >
          <template #button>
            <van-button
              v-if="times === 0"
              color="#6E92FF"
              size="small"
              type="primary"
              @click="handleGetCode"
            >
              发送验证码
            </van-button>
            <van-button v-else disabled size="small" round>{{ times }}s</van-button>
          </template>
        </van-field>
      </van-form>
      <div :class="`bottom-confirm ${isIphoneX ? '' : ''}`">
        <div class="checkbtn">
          <van-checkbox v-model="agreement" direction="horizontal" checked-color="#6E92FF">
            <span class="color-1">已同意阅读</span
            ><span class="agreement" @click.stop="onAgreement('ACCOUNT_AUTH')"
              >《账户委托扣款授权书》</span
            >
          </van-checkbox>
        </div>
        <van-button
          round
          block
          color="#6E92FF"
          class="submit-btn"
          :disabled="!agreement"
          @click="handleSubmit"
        >
          确定
        </van-button>
      </div>
    </div>
    <agreement-popup ref="agreementPopupRef" :_key="agreementKey" />
    <van-popup v-model:show="smsShow" round :close-on-click-overlay="false">
      <div class="sms-popup">
        <div class="phone-text">确认手机号</div>
        <div class="tips">已发送验证码短信到</div>
        <div class="phone-hide">{{ phoneFormat(form.bankCard.phone) }}</div>
        <!-- <div class="tipsMul" v-for="item in currentSignNum" :key="item">
          <van-icon name="checked" size="22" class="theme-text2" />
          <div class="desc">第{{ item }}次验证码</div>
          <div class="theme-text2">已验证</div>
        </div> -->
        <van-field
          v-model="codeMul"
          center
          placeholder="请输入验证码"
          type="number"
          @input="resetInputVal({ isMul: true })"
        >
          <template #button>
            <van-button
              v-if="times === 0"
              color="#6E92FF"
              size="small"
              type="primary"
              @click="handleGetCode"
            >
              发送验证码
            </van-button>
            <van-button v-else disabled size="small" round>{{ times }}s</van-button>
          </template>
        </van-field>
        <div class="btn-wrapper">
          <div class="cancel-btn btn" @click="smsClose">取消</div>
          <div class="confirm-btn btn theme-bg" @click="bindCard">确认</div>
        </div>
      </div>
    </van-popup>
    <van-popup v-model:show="phoneShow" round closeable>
      <div class="phone-popup">
        <div class="title">预留手机号</div>
        <div class="tips">
          该手机号码是您办理该银行卡时在银行填写的号码，如有疑问请联系该银行客服
        </div>
        <div class="btn theme-bg" @click="phoneShow = false">确认</div>
      </div>
    </van-popup>
    <van-popup v-model:show="bankShow" :style="{ width: '90%' }" closeable>
      <img class="support-bank-img" src="@/assets/images/my/support-bank.png" />
    </van-popup>
  </div>
</template>

<script setup>
import NavigationBar from '@/components/NavigationBar'
import { saveBankCard, saveBankCardMul, saveBindCard, getBankName } from '@/api/bankcard'
import { getPreviousRoute } from '@/permission'
import { showFirstName, phoneFormat, plusXing, validPhone } from '@/utils/common'
import { Toast } from 'vant'
import { useUserStore } from '@/stores'
import fdAuthService from '@/utils/fdAuthService' // 引入法大大认证服务
const previousRoute = ref(getPreviousRoute()?.path)

const userStore = useUserStore()
const { proxy } = getCurrentInstance()
const isIphoneX = window.isIphoneX
const store = useStore()
const router = useRouter()
const route = useRoute()

const formSubmit = ref(null)
const code = ref('')
const codeMul = ref('')
const smsShow = ref(false)
const bankShow = ref(false)
const phoneShow = ref(false)
const newCardId = ref(0)
const bankName = ref('')
const times = ref(0)
// 格式化银行卡
// const formatter = value => {
//   return value.replace(/\s/, '').replace(/([0-9]{4})(?=[0-9])/g, '$1 ')
// }
const formatter = value => {
  // 只保留数字
  const digits = value.replace(/\D/g, '')

  // 每 4 位插入空格
  let formatted = ''
  for (let i = 0; i < digits.length; i++) {
    if (i > 0 && i % 4 === 0) {
      formatted += ' '
    }
    formatted += digits[i]
  }

  return formatted
}
let timer = null
const data = reactive({
  form: {}
})
const { form } = toRefs(data)
// 多绑逻辑
const product = ref({})
const currentBankCard = ref({})
const shouldSign = computed(() => {
  return product.value.shouldSign || [route.query.channelId]
})
const signed = ref([])
// // 计算需要绑卡总次数 以产品为准
// const totalSignNum = computed(() => {
//   return product.value.totalSignNum || 1;
// });
// // 计算当前已绑卡次数 以卡为准 没卡则为0
// const currentSignNum = computed(() => {
//   return currentBankCard.value.currentSignNum || 0;
// });
// // 计算当前是第几绑卡
// const currentSignStep = computed(() => {
//   return currentSignNum.value + 1;
// });
// 下一次绑卡
const nextBind = newCard => {
  cardNoShort.value = newCard.cardNoShort
  phoneShort.value = phoneFormat(newCard.phone)
  code.value = ''
  codeMul.value = ''
  if (!getNextChannelId()) {
    proxy.onToastSucc(() => {
      // store.dispatch("GetInfo");
      userStore.GetInfo()
      if (
        previousRoute.value == '/credit-facilities' ||
        previousRoute.value == '/cust-info-result'
      ) {
        // 无论失败成功都跳转去继续授信
        router.replace({ name: 'CustInfo' })
      } else {
        // 全绑完就跳转
        Toast('绑定成功')
        setTimeout(() => {
          router.go(-1)
        }, 1000)
      }
    }, '绑定成功')
  } else {
    // 不是全绑完就重置验证码倒计时，并继续下一次绑卡
    // currentBankCard.value = newCard;
    resetCountDown()
    handleGetCode()
  }
}
import { productContent } from '@/api/product'
const cardNoShort = ref('')
const phoneShort = ref('')
const isMul = ref(false)   //编辑状态
const reset = async () => {
  form.value = {
    // 获取业务类型 账单需要传billType
    billType: route.query.billType,
    bankCard: {
      type: route.query.type,
      channelId: route.query.channelId,
      phone: '',
      cardNo: ''
    },
    custIdCard: {
      name: '',
      idcard: ''
    },
    bankName: ''
  }
  // 获取产品信息
  // product.value = JSON.parse(route.query.product || "{}");
  product.value = route.query.productId
    ? (await productContent({ id: route.query.productId })).data
    : {}
  // 获取卡信息
  currentBankCard.value = JSON.parse(route.query.bankCard || '{}')

  if (currentBankCard.value.id) {
    isMul.value = true
    newCardId.value = currentBankCard.value.id
    form.value.bankCard.cardNo = currentBankCard.value.cardNo
    form.value.bankCard.phone = currentBankCard.value.phone
    cardNoShort.value = currentBankCard.value.cardNoShort
    phoneShort.value = phoneFormat(currentBankCard.value.phone)
    signed.value = currentBankCard.value.signed
    await onBankBlur()
    agreement.value = true
    nextTick(() => {
      handleSubmit()
    })
  }
}
const onBackClick = () => {
  router.go(-1)
}
const handleSubmit = () => {
  if (!agreement.value) {
    Toast('请先勾选同意协议')
    return
  } else if (newCardId.value === 0) {
    Toast('请先获取验证码')
    return
  }
  formSubmit.value.submit()
}
// 简化测试缓存加载方法
const useCachedData = () => {
  const cachedForm = localStorage.getItem('testCache_bankCardForm')
  if (cachedForm) {
    form.value = JSON.parse(cachedForm)
    agreement.value = true
  }
}

// 检查认证回调
const checkAuthCallback = async () => {
  const result = await fdAuthService.checkAuthCallback()
  if (!result.cached) return

  // 回显表单数据
  if (result.cached.bizData) {
    form.value = {
      ...form.value,
      ...result.cached.bizData.form
    }

    // 回显其他状态
    agreement.value = result.cached.bizData.agreement
    previousRoute.value = result.cached.bizData.previousRoute
  }

  if (result.success) {
    // 认证成功，继续操作
    handleFaceNext()
  } else {
    Toast.fail('人脸识别失败，请重试')
  }
}

const agreementDict = proxy.$global.agreementDict
import agreementPopup from '@/components/agreementPopup'
const agreement = ref(false)
const agreementPopupRef = ref(null)
const agreementKey = ref('')
const onAgreement = keys => {
  agreementKey.value = keys
  agreementPopupRef.value.show = true
}

// 获取验证码判断
const handleGetCode = async () => {
  // 缓存数据
  // localStorage.setItem('testCache_bankCardForm', JSON.stringify(form.value));

  if (!agreement.value) {
    Toast('请先勾选同意协议')
    return
  }
  await formSubmit.value.validate([
    'custIdCard_shieldName',
    'custIdCard_name',
    'custIdCard_idcard',
    'bankCard_cardNo',
    'bankCard_phone'
  ])
  try {
    // 保存当前状态
    const currentState = {
      form: form.value,
      agreement: agreement.value,
      previousRoute: previousRoute.value
    }

    // 调用人脸识别服务，传入用户信息
    const result = await fdAuthService.startIdentityAuth({
      keys: ['CREDIT_AUTHORIZATION', 'SIGNATURE_AUTHORIZATION', 'ACCOUNT_AUTH'],
      bizData: currentState, // 保存当前状态，用于回显
      userInfo: {
        // 添加用户信息
        name: form.value.custIdCard.name,
        idcard: form.value.custIdCard.idcard
      }
    })
    if (!result.success) {
      Toast.fail(result.error || '启动认证失败')
      return
    }
    if (!result.needAuth) {
      handleFaceNext()
    }
  } catch (error) {
    Toast('启动认证失败，请重试')
  }
}
// 获取下一次绑卡的ChannelId
const getNextChannelId = () => {
  let unSignChannelId = shouldSign.value.find(item => !signed.value.includes(item))
  return unSignChannelId
}
// 提交绑定并发送验证码
const getCode = async ({ isMul = false } = {}) => {
  form.value.bankCard.cardNo = form.value.bankCard.cardNo.replace(/\s/g, '')
  form.value.keys = [
    agreementDict['CREDIT_AUTHORIZATION'],
    agreementDict['SIGNATURE_AUTHORIZATION'],
    agreementDict['ACCOUNT_AUTH']
  ].join(',')
  form.value.bankCard.channelId = getNextChannelId()

  saveBankCard(form.value).then(res => {
    if (res.data.signMode === 'API') {
      newCardId.value = res.data.id
      // currentBankCard.value = res.data;
      Toast('验证码已发送')
    } else if (res.data.signMode === 'PAGE') {
      // 需要去通道绑卡
      proxy.appOtherWebView(res.data.submitUrl)
    }
  })
}
const handleFaceNext = () => {
  // 认证成功，继续操作
  if (!isMul.value) {
    // 一绑 调用MS043(getCode) 绑卡并发送验证码
    if (times.value === 0) {
      countDown()
      getCode()
    }
  } else {
    // 不是一绑 验证码弹框绑卡并发送验证码
    smsShow.value = true
    if (times.value === 0) {
      countDown()
      getCode({ isMul: true })
    }
  }
}
const resetInputVal = ({ isMul = false } = {}) => {
  if (isMul) {
    const newCode = '' + codeMul.value
    if (newCode > 6) {
      codeMul.value = newCode.substring(0, 6)
    }
  } else {
    const newCode = '' + code.value
    if (newCode > 6) {
      code.value = newCode.substring(0, 6)
    }
  }
}
const resetCountDown = () => {
  // 计时器重新处理
  times.value = 0
  clearInterval(timer)
}
const countDown = () => {
  times.value = 60
  timer = setInterval(function () {
    if (times.value === 0) {
      clearInterval(timer)
    } else {
      times.value--
    }
  }, 1000)
}
const smsClose = () => {
  codeMul.value = ''
  smsShow.value = false
}
onUnmounted(() => {
  clearInterval(timer)
})
// 点击确认时的操作 如果已经一绑过 不做任何操作直接进入二绑流程
const handleBindCard = () => {
  if (!isMul.value) {
    bindCard()
  } else {
    handleGetCode()
  }
}
// 验证码确认
const bindCard = () => {
  // const _code = isMul ? codeMul.value : code.value;
  const _code = !isMul.value ? code.value : codeMul.value
  if (_code) {
    saveBindCard({ verifyCode: _code, id: newCardId.value })
      .then(res => {
        console.log('绑定结果', res)
        isMul.value = true
        // 自平台不会返回res.data.currentSignNum 分转需要绑卡两次
        if(!res.data?.currentSignNum ||(res.data.currentSignNum == res.data.totalSignNum)) signed.value.push(getNextChannelId())
        nextBind(res.data)
      })
      .catch(() => {})
  } else {
    Toast('请填写验证码！')
  }
}
const onBankBlur = async () => {
  const _cardNo = form.value.bankCard.cardNo
  if (!isValidBankCard(_cardNo)) {
    return Toast('请输入正确的银行卡号！')
  }
  if (_cardNo && _cardNo.length > 15) {
    await getBankName({ bankCard: { cardNo: _cardNo.replace(/\s/g, '') } }).then(res => {
      form.value.bankName = res.data.bankName
    })
  } else {
    form.value.bankName = ''
  }
}

const isValidBankCard = cardNumber => {
  // 移除非数字字符
  const cleanNumber = cardNumber.replace(/\D/g, '')

  // 银行卡号长度通常在16-19位之间
  if (cleanNumber.length < 16 || cleanNumber.length > 19) {
    return false
  } else {
    return true
    // if (import.meta.env.VITE_APP_ENV == 'production') {
    //   // 使用Luhn算法验证银行卡号
    //   let sum = 0
    //   let isEven = false

    //   // 从右向左遍历
    //   for (let i = cleanNumber.length - 1; i >= 0; i--) {
    //     let digit = parseInt(cleanNumber[i])

    //     if (isEven) {
    //       digit *= 2
    //       if (digit > 9) {
    //         digit -= 9
    //       }
    //     }

    //     sum += digit
    //     isEven = !isEven
    //   }

    //   return sum % 10 === 0
    // } else {
    //   return true
    // }
  }
}

document.addEventListener('visibilitychange', () => {
  if (!document.hidden) {
    let startTime = new Date().getTime()
    let timeValue = Math.floor((startTime - localStorage.getItem('leaveTime')) / 1000)
    times.value =
      localStorage.getItem('countDown') - timeValue < 0
        ? 0
        : localStorage.getItem('countDown') - timeValue
    localStorage.removeItem('leaveTime')
    localStorage.removeItem('countDown')
  } else {
    localStorage.setItem('leaveTime', new Date().getTime())
    localStorage.setItem('countDown', times.value)
  }
})
onMounted(async () => {
  await reset()
  if (userStore.info && userStore.info.flow !== proxy.$global.USER_FLOW_IDCARD) {
    form.value.custIdCard.name = userStore.info.custIdCard.name
    form.value.custIdCard.shieldName = showFirstName(userStore.info.custIdCard.name)
    form.value.custIdCard.idcard = userStore.info.custIdCard.idcard
    form.value.custIdCard.shieldId = plusXing(userStore.info.custIdCard.idcard, 14, 0)
  }
  // 使用缓存数据
  // useCachedData();
  // 检查认证回调
  checkAuthCallback()
})
</script>

<style lang="scss" scoped>
.bankcard-add-page {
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
    background: #f7f7f7;
    padding-top: 10px;
    position: relative;
  }
}
.van-cell {
  padding: 12px 15px !important;
}
.bottom-confirm {
  width: calc(100% - 32px);
  position: fixed;
  bottom: 0;
  background: #ffffff;
  padding: 0 16px;

  .checkbtn {
    width: 345px;
    margin: 10px auto;
    padding-bottom: 10px;
    font-size: 12px;
    .color-1 {
      color: #666;
    }
    .agreement {
      color: #333333;
    }
  }
  // .agreement {
  //   display: flex;
  //   font-size: 12px;
  //   align-items: center;
  //   line-height: 22px;
  //   margin-top: 7px;
  //   .agree {
  //     margin-left: 3px;
  //   }
  //   .highlight {
  //     display: inline-block;
  //   }
  // }
  .submit-btn {
    margin-top: 5px;
    margin-bottom: 10px;
  }
}
.bottom-confirm.iphonex {
  padding-bottom: 34px;
}
.phone-popup {
  width: 300px;
  .title {
    font-size: 16px;
    font-family: PingFangSC-Medium, PingFang SC;
    font-weight: 500;
    color: #363636;
    line-height: 22px;
    text-align: center;
    margin-top: 22px;
  }
  .tips {
    font-size: 13px;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    color: #a8a8a8;
    line-height: 18px;
    margin: 12px 20px 0;
  }
  .btn {
    width: 252px;
    height: 40px;
    line-height: 40px;
    border-radius: 21px;
    font-size: 14px;
    font-family: PingFangSC-Medium, PingFang SC;
    font-weight: 500;
    color: #ffffff;
    margin: 0 auto;
    margin-top: 38px;
    margin-bottom: 38px;
    text-align: center;
  }
}
.tips-bank {
  background: #ffffff;
  padding-left: 120px;
  font-size: 13px;
  padding-top: 5px;
}
.support-bank-img {
  width: 100%;
  height: 100%;
}
</style>
