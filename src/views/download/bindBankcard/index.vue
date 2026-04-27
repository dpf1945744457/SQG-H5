<template>
  <div class="bind-bankcard-page" :style="{backgroundImage: `url(${BindBankcardTop})`}">
    <!-- <NavigationBar 
        pageName="绑定银行卡" 
        :navBarStyle="{ 
            backgroundColor: 'transparent',
            borderBottom: 'none',
        }"
        :isBack="true"
    >
    </NavigationBar> -->

    
    <!-- 内容区域 -->
    <div class="content">
        <div class="card-block" :style="{backgroundImage: `url(${BindBacncardBlock})`}">
            <span class="span1">完成绑卡</span>
            <span class="span2">预计最高可得</span>
            <span class="span3">15,000</span>
            <span class="span4">用于银行卡验证及借款评估 全程保证隐私安全</span>
        </div>

        <van-form ref="formSubmit" @submit="handleBindCardFn">
            <van-field
                name="custIdCard_name"
                v-model="displayForm.name"
                label="持卡人"
                placeholder="请填写您本人姓名"
                readonly
            />
            <van-field
                name="custIdCard_idcard"
                v-model="displayForm.idcard"
                label="持卡人身份证"
                placeholder="请填写持卡人身份证"
                readonly
            />
            <van-field
                name="bankCard_cardNo"
                v-model="form.cardNo"
                label="银行卡卡号"
                type="tel"
                pattern="[0-9]*"
                maxlength="25"
                placeholder="请填写银行卡卡号"
                :formatter="formatterBankCard"
                format-trigger="onBlur"
                @blur="onBankBlur"
            />
            <van-field 
                v-model="form.bankName" 
                label="银行名称" 
                placeholder="请填写银行名称" 
                readonly
            >
                <template #right-icon>
                    <van-icon name="question-o" color="rgba(51, 51, 51, 0.5)" @click="bankShow = true" />
                </template>
            </van-field>
            <van-field
                name="bankCard_phone"
                v-model="form.phone"
                label="手机号码"
                maxlength="11"
                placeholder="请填写银行预留手机号码"
                type="tel"
            >
                <template #right-icon>
                    <van-icon name="question-o" color="rgba(51, 51, 51, 0.5)" @click="phoneShow = true" />
                </template>
            </van-field>
            <van-field
                name="bankCard_code"
                v-model="form.code"
                label="验证码"
                center
                placeholder="请输入验证码"
                type="number"
                maxlength="6"
            >
                <template #button>
                    <span v-if="countdown == 0" class="code get-code-btn" @click="handleGetCode">获取验证码</span>
                    <span v-else class="code countdown">{{ countdown }}s</span>
                </template>
            </van-field>
        </van-form>

        <div class="tips-box">
            <div class="title">温馨提示</div>
            <div class="tips">
                <div class="tip-item" v-for="item in tipsList" :key="item.id">
                    <span class="tip-item-text">·{{ item.desc }}</span>
                </div>
            </div>
        </div>

        <div class="submit-box">
            <div class="submit-item">
                <img :src="SecureIcon" alt="" class="secure-icon">
                <span>银行级加密，实时为您账户安全保驾护航</span>
            </div>
            <van-button round block color="#0059FF" class="submit-btn" @click="handleConfirm">
                确定
            </van-button>
            <van-checkbox v-model="agreement" direction="horizontal" checked-color="#0059FF">
                <span class="color-1">我已阅读并同意</span>
                <span class="agreement" @click.stop="onAgreement('MEMBER')">《会员服务协议》</span>
                <span>、</span>
                <span class="agreement" @click.stop="onAgreement('ACCOUNT_AUTH')">《账户委托扣款授权书》</span>
            </van-checkbox>
        </div>
    </div>


    <!-- 弹窗---------------------------------- -->
    <van-popup v-model:show="bankShow" round closeable >
      <div class="bank-popup">
        <img class="support-bank" src="@/assets/images/my/support-bank.png" />
      </div>
    </van-popup>
    <van-popup v-model:show="phoneShow" round closeable >
        <div class="phone-popup">
            <div class="title">预留手机号</div>
            <div class="tips">该手机号码是您办理该银行卡时在银行填写的号码，如有疑问请联系该银行客服</div>
            <div class="btn theme-bg" @click="phoneShow = false">确认</div>
        </div>
    </van-popup>
    <van-overlay :show="agreementShow" @click="show = false" >
        <div class="agreement-confirm-popup" :style="{backgroundImage: `url(${AgreementOverlay})`}">
            <div class="title">已阅读并同意全部协议</div>
            <div class="desc">
                <span>为了保障您的合法权益，请您阅读并同意</span>
                <span class="agreement-link" @click.stop="onAgreement('MEMBER')">《会员服务协议》</span>
                <span>、</span>
                <span class="agreement-link" @click.stop="onAgreement('ACCOUNT_AUTH')">《账户委托扣款授权书》</span>
            </div>
            <div class="btn">
                <van-button round color="#F8F8F8" class="disagree-btn" @click="agreementShow = false">
                    不同意
                </van-button>
                <van-button round color="#0059FF" class="confirm-btn" @click="confirmAgreementFn">
                    同意
                </van-button>
            </div>
        </div>
    </van-overlay>
    <AgreementPopup ref="agreementPopupRef" :_key="agreementKey" />
  </div>
</template>


<script setup>
import NavigationBar from '@/components/NavigationBar'
import AgreementPopup from '@/components/agreementPopup'
import { ref } from "vue"
import { useRoute, useRouter } from 'vue-router'
import { validPhone, showFirstName, plusXing } from '@/utils/common'
import { formatterBankCard, isValidBankCard } from '@/utils/utils'
import { getBankName, saveBankTWOCard, saveBindTWOCard, bankCardTWOList } from '@/api/bankcard'
import { createMemberTwoOrder, submitMemberTwoOrder } from '@/api/member'
import { payVipProduct } from '@/api/vipCashier'
import { getDecryptldCardApi } from '@/api/download'
import { Toast } from 'vant'
import { useUserStore } from '@/stores'
// 图标
import BindBankcardTop from '@/assets/images/download/before/bind-bankcard-top.png'
import BindBacncardBlock from '@/assets/images/download/before/bind-bankcard-block.png'
import SecureIcon from '@/assets/images/download/before/secure-icon.png'
import AgreementOverlay from '@/assets/images/download/before/agreement-overlay.png'


const { proxy } = getCurrentInstance()
const userStore = useUserStore()
const route = useRoute()
const router = useRouter()


// 表单---------------------------------------
const formSubmit = ref(null)
const form = ref({  
    name: '',
    idcard: '',
    cardNo: '',
    bankName: '',
    phone: '',
    code: '',
})
const displayForm = ref({  // 2. 创建用于脱敏的变量
  name: '',
  idcard: '',
})
const onBankBlur = async () => {  // 获取银行名
  const _cardNo = form.value.cardNo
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
const checkForm = () => {   // 验证表单
    if(!form.value.name) {
        Toast('请填写您本人姓名')
        return false
    }
    if(!form.value.idcard) {
        Toast('请填写您本人的身份证')
        return false
    }
    if(!form.value.cardNo) {
        Toast('请填写银行卡卡号')
        return false
    }
    if(!form.value.bankName) {
        Toast('请填写银行名称')
        return false
    }
    if(!form.value.phone) {
        Toast('请填写银行预留手机号码')
        return false
    }
    if(!validPhone(form.value.phone)) {
        Toast('请输入正确的手机号码')
        return false
    }
    if(!form.value.code) {
        Toast('请填写验证码')
        return false
    }
    if (!agreement.value) {
        agreementShow.value = true
        return
    }

    return true
}
const handleGetCode = async () => {  // 获取验证码
    if (!form.value.phone) {
        Toast('请填写银行预留手机号码及其他信息')
        return
    }

    // 发送验证码--------------------------------
    getCodeFn()
}
const handleConfirm = () => {  //点击确认
    if(!checkForm()) return
    formSubmit.value.submit()
}
const handleBindCardFn = async () => {  // 提交表单
    try{
        const res = await saveBindTWOCard({
            verifyCode: form.value.code,
            ...bindCodeParams.value,
        })
        console.log('绑卡=>', res);
        if(res.rspCode === '0000') {
            createMemberTwoOrder({ productId: 3 }).then(res1 => {
                payVipProduct({ 
                    orderId: res1.data.orderId, 
                    billFlag: 'Y' 
                }).then(res2 => {
                    const params = {
                        orderId: res2.data?.orderId,
                        productId: 2,
                        subProductId: 2,
                        payType: proxy.$global.PAY_TYPE_MEMBERPAY
                    }
                    bankPay(params)
                })
            })
        }else {
            Toast.fail(res.rspMsg || '绑定失败')
        }
    }catch(err) {
        console.log('绑卡失败=>', err);
    }
}

// 买会员------------------------------
const bankPay = async (params = {}) => {
    if(!params.orderId) {
        Toast.fail('开通失败')
        return
    }

    try {
        await submitMemberTwoOrder(params)

        Toast('绑定成功')
        setTimeout(() => {
            router.replace('/download/matchVerify')
        }, 1500)
    }catch(error) {
        Toast.fail('开通失败')
    }
}


// 验证码------------------------------------
const codeTimer = ref(null)
const countdown = ref(0)
const bindCodeParams = ref({})
const startCountdownFn = () => {  // 开始倒计时
    countdown.value = 60
    codeTimer.value = setInterval(() => {
        countdown.value--
        if (countdown.value <= 0) {
            clearInterval(codeTimer.value)
        }
    }, 1000)
}
const getCodeFn = async () => {  // 提交绑定并发送验证码
    const params = {
        type: 'QUICKPAY',
        name: form.value.name,
        idcard: form.value.idcard,
        cardNo: form.value.cardNo.replace(/\s/g, ''),
        bankName: form.value.bankName,
        phone: form.value.phone,
        shieldName: showFirstName(form.value.name),
        shieldId: plusXing(form.value.idcard, 14, 0),
    }
    const res = await saveBankTWOCard(params)
    if(res.rspCode === '0000') {
        const { channelId, bindOrderId, bankCardId } = res.data
        if(!channelId || !bindOrderId || !bankCardId) {
            Toast.fail('暂不支持绑定此银行卡！')
            return
        }

        bindCodeParams.value = {
            channelId,
            bindOrderId,
            bankCardId,
        }
        startCountdownFn()
        Toast('验证码已发送')
    }else {
        Toast.fail(res.rspMsg || '操作失败')
    }
    return
    // if (result.data.signMode === 'API') {
    //     Toast('验证码已发送')
    // }else if (result.data.signMode === 'PAGE') {
    //     // 需要去通道绑卡 => app => webview
    //     proxy.appOtherWebView(res.data.submitUrl)
    // }
}



// 问号，弹窗，协议预览----------------------------------
const bankShow = ref(false)  // 银行支持
const phoneShow = ref(false)  // 预留手机号
const agreementShow = ref(false)  // 确认已阅读并同意协议
const confirmAgreementFn = () => {
    agreementShow.value = false
    agreement.value = true
    formSubmit.value.submit()
}
const agreementPopupRef = ref(null)  // 协议
const agreement = ref(false)
const agreementKey = ref('')
const onAgreement = keys => {
  agreementKey.value = keys
  agreementPopupRef.value.show = true
}


// 提示---------------------------------------
const tipsList = ref([
    {
        id: 1,
        desc: '暂不支持招商银行卡',
    },
    {
        id: 2,
        desc: '绑定银行卡将作为支付欠数的银行卡',
    },
    {
        id: 3,
        desc: '云因上认证中会对手机号进行认证，请确保该手机号正常使用',
    },
])


// 初始化--------------------------------------
onMounted(async () => {
    try {
        const info = userStore.preOpenCardInfo;
        const res = await getDecryptldCardApi({ encryptedIdcard: info.idcard })
        form.value.name = info.name
        form.value.idcard = res.data

        displayForm.value.name = showFirstName(info.name)  // 张*爱
        displayForm.value.idcard = plusXing(res.data, 3, 4)  // 显示前4位和后4位

        // console.log(displayForm.value);
    }catch(err) {
        console.log('前置用户信息获取失败=>', err);
    }
})
onUnmounted(() => {
    clearInterval(codeTimer.value)
    countdown.value = 0
})
</script>


<style scoped lang="scss">
.bind-bankcard-page {
    width: 100%;
    height: 100%;
    min-height: 100vh;
    background: #fff;
    display: flex;
    flex-direction: column;
    background-size: 100% auto;
    background-repeat: no-repeat;
    overflow-y: auto;

    .content {
        flex: 1;
        width: 100%;
        padding-top: 50px;

        .card-block {
            width: 100%;
            height: 162px;
            margin: 0 auto;
            background-size: 100% auto;
            background-repeat: no-repeat;
            display: flex;
            flex-direction: column;
            gap: 10px;
            color: #fff;
            font-size: 18px;
            font-family: PingFangSC-Medium, PingFang SC;
            padding: 20px 30px;
            box-sizing: border-box;
            .span1{}
            .span2{
                font-size: 12px;
                opacity: 0.8;
            }
            .span3{
                font-size: 30px;
            }
            .span4{
                font-size: 10px;
                opacity: 0.8;
            }
        }

        :deep(.van-form) {
            background: #fff;
            padding-top: 10px;
            .van-cell {
                height: 45px;
                display: flex;
                align-items: center;
                padding-top: 0 !important;
                padding-bottom: 0 !important;
                &::after {
                    border: none !important;
                }
                .van-field__label {
                    height: 100%;
                    display: flex;
                    align-items: center;
                    font-size: 12px;
                    color: #333;
                    font-weight: 500;
                }
                .van-field__value {
                    flex: 1;
                    height: 100%;
                    display: flex;
                    align-items: center;
                    border-bottom: 2px solid #F5F5F5;
                    padding-left: 5px;
                    .van-field__body {
                        width: 100%;
                        input {
                            &::placeholder {
                                font-size: 12px;
                                color: #333;
                                opacity: 0.5;
                            }
                        }
                    }
                    .van-field__button {
                        min-width: 70px;
                        .code {
                            display: inline-block;
                            width: 100%;
                            color: #0059FF;
                            font-size: 12px;
                            font-family: PingFangSC-Medium, PingFang SC;
                            font-weight: 500;
                            text-align: center;
                            &.countdown {
                                color: #999999;
                            }
                        }
                    }
                }
            }
        }

        .tips-box {
            font-size: 10px;
            font-family: PingFangSC-Medium, PingFang SC;
            color: #333;
            opacity: 0.5;
            padding: 20px 15px;
            .title {
                margin-bottom: 5px;
            }
            .tips {
                display: flex;
                flex-direction: column;
                gap: 5px;
                .tip-item {
                    .tip-item-text {
                    }
                }
            }
        }

        .submit-box {
            padding: 0 20px 100px;
            font-size: 12px;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 8px;
            margin-top: 10px;
            .submit-item {
                display: flex;
                align-items: center;
                gap: 5px;
                font-size: 12px;
                color: #0059FF;
                .secure-icon {
                    width: 18px;
                    height: 18px;
                }
            }
            :deep(.van-checkbox) {
                font-size: 10px;
                .van-checkbox__icon {
                    font-size: 12px;
                }
                .agreement {
                    color: #0059FF;
                }
            }
        }
    }


    // 问号----------------------------------
    .bank-popup {
        .support-bank {
            width: 300px;
            height: 300px;
        }
    }
    .phone-popup {
        width: 300px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 20px;
        padding: 20px;
        box-sizing: border-box;
        .title {
            font-size: 16px;
            font-family: PingFangSC-Medium, PingFang SC;
            font-weight: 500;
            color: #363636;
            line-height: 22px;
            text-align: center;
        }
        .tips {
            font-size: 13px;
            font-family: PingFangSC-Regular, PingFang SC;
            font-weight: 400;
            color: #a8a8a8;
            line-height: 18px;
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
            text-align: center;
        }
    }
    .agreement-confirm-popup {
        background-size: 100% auto;
        background-repeat: no-repeat;
        width: 90%;
        height: 260px;
        margin: 50% auto 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 15px;
        padding-top: 25%;
        padding: 25% 25px 25px; 
        box-sizing: border-box;
        .title{
            color: #333333;
            font-size: 16px;
            font-weight: 600;
        }
        .desc{
            font-size: 14px;
            color: #333333;
            line-height: 1.5;
            .agreement-link{
                color: #0059FF;
            }
        }
        .btn{
            width: 100%;
            display: flex;
            align-items: center;
            gap: 20px;
            :deep(.van-button) {
                flex: 1;
                font-size: 14px;
                &.disagree-btn {
                    .van-button__text {
                        color: #333333;
                        opacity: 0.6;
                    }
                }
            }
        }
    }
    
}
</style>