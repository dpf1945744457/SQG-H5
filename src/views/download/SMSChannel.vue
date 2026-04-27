<template>
    <div class="sms-channel-page">
        <div class="sms-top-bg"></div>

        <div class="content-box">
            <template v-if="pageType === 'registerPage'">
                <div class="register-form flex flex-col items-center justify-center">
                    <div class="text-[#7B3A20] text-[12px]">最高可借款额度(元)</div>
                    <img :src="smsLimit" alt="" class="h-[38px] object-contain">
                    <div class="limit-list w-full flex items-center justify-between px-[60px] box-border mb-[20px]">
                        <div class="limit-item flex items-center" v-for="item in limitList" :key="item.id">
                            <img :src="item.img" alt="" class="w-[14px] h-[14px] object-contain">
                            <span class="text-[#5C240C] text-[10px]">{{ item.title }}</span>
                        </div>
                    </div>

                    <van-field v-model="formData.phone" type="tel" maxlength="11" placeholder="请输入您的手机号码"
                        class="form-field">
                        <template #left-icon>
                            <img :src="registerPhone" alt="" class="w-[16px] h-[16px] object-contain mr-[5px]">
                        </template>
                    </van-field>
                    <van-field v-model="formData.code" type="digit" maxlength="6" placeholder="请输入验证码"
                        class="form-field">
                        <template #left-icon>
                            <img :src="registerCode" alt="" class="w-[16px] h-[16px] object-contain mr-[5px]">
                        </template>
                        <template #button>
                            <span class="code-btn text-[14px]" :class="{ 'disabled': countdown > 0 }"
                                @click="onSendCode">
                                {{ countdown > 0 ? `${countdown}s后重新获取` : '获取验证码' }}
                            </span>
                        </template>
                    </van-field>

                    <div class="flex items-center justify-center gap-[5px]">
                        <van-checkbox v-model="formData.checked" icon-size="12px" />
                        <div class="text-[10px] text-[#AAAAAA]">
                            我已阅读并同意
                            <span class="text-[#0059FF]" @click="onAgreement('REGISTER')">
                                注册协议
                            </span>
                            和
                            <span class="text-[#0059FF]" @click="onAgreement('PRIVACY')">
                                隐私政策
                            </span>
                        </div>
                    </div>

                    <!-- 提交按钮 -->
                    <div class="submit-btn flex items-center justify-center" @click="onRegister">
                        <span>立即领取额度</span>
                    </div>

                    <div class="text-[12px] text-[#333333] opacity-40">*实际下款金额及利率请以最终审批结果为准</div>
                </div>
            </template>
            <template v-else>
                <div class="sms-form">
                    <div class="down flex flex-col items-center justify-center">
                        <div class="text-[#7B3A20] text-[12px]">最高可借款额度(元)</div>
                        <img :src="smsLimit" alt="" class="h-[38px] object-contain">
                        <div class="limit-list w-full flex items-center justify-between px-[60px] box-border mb-[20px]">
                            <div class="limit-item flex items-center" v-for="item in limitList" :key="item.id">
                                <img :src="item.img" alt="" class="w-[14px] h-[14px] object-contain">
                                <span class="text-[#5C240C] text-[10px]">{{ item.title }}</span>
                            </div>
                        </div>

                        <div class="down-btn flex flex-col items-center justify-center gap-[10px] mt-[10px]">
                            <div class="btn flex items-center justify-center gap-[8px]" @click="onDownloadHandle">
                                <img :src="downloadIcon" alt="" class="w-[20px] h-[20px] object-contain">
                                <span>下载闪趣购商城APP去提现</span>
                            </div>
                            <span class="text-[12px] text-[#333333] opacity-40 ">*实际下款金额及利率请以最终审批结果为准</span>
                        </div>
                    </div>
                    <div class="advantages flex flex-col items-center justify-center py-[15px] px-[15px] gap-[15px]">
                        <div class="advantages-title"></div>
                        <div class="advantages-ul w-full flex items-center justify-between">
                            <div class="advantages-item flex flex-col items-center justify-between gap-[8px]"
                                v-for="item in advantagesList" :key="item.id" :class="item.id === 2 && 'mr-[15px]'">
                                <img :src="item.img" alt="" class="w-[44px] h-[44px] object-contain">
                                <div class="title text-[14px] text-[#333333] font-bold">{{ item.title }}</div>
                                <div class="desc text-[12px] text-[#333333] opacity-60">{{ item.desc }}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </template>
        </div>

        <!-- <div class="filing-info">
            <span>粤ICP备2026004889号-2A</span>
            <span>贷款有风险，借款需谨慎;放款时间以实际审批结果为准</span>
            <span>任何以官方或者个人名义要求收手续费或转账等行为皆为诈骗</span>
            <span>如有任何疑问请联系官方客服</span>
        </div> -->


        <AgreementPopup ref="agreementPopupRef" :_key="agreementKey" />
        <ActivateMembership v-model:show="ActivateMembershipShow" :token="ActivateMembershipToken" />
    </div>

    <WxMask ref="wxMaskRef" />
</template>


<script setup>
import { onMounted, reactive } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { channelLogs, smsCode } from '@/api/base'
import { login } from '@/api/login'
import WxMask from './components/WxMask'
import ActivateMembership from './components/ActivateMembership.vue'
import AgreementPopup from '@/components/agreementPopup/index.vue'
import registerPhone from '@/assets/images/download/register-phone.png'
import registerCode from '@/assets/images/download/register-code.png'
import smsLimit from '@/assets/images/download/sms-limit.png'
import limit1 from '@/assets/images/download/limit1.png'
import limit2 from '@/assets/images/download/limit2.png'
import limit3 from '@/assets/images/download/limit3.png'
import advantages1 from '@/assets/images/download/advantages1.png'
import advantages2 from '@/assets/images/download/advantages2.png'
import advantages3 from '@/assets/images/download/advantages3.png'
import downloadIcon from '@/assets/images/download/download-img.png'
import onDownload from '@/utils/downloadApp'
import { useUserStore } from '@/stores'
import { copyTextFn } from '@/utils/utils'
import { Toast } from 'vant'


const { proxy } = getCurrentInstance()
const userStore = useUserStore()
const route = useRoute()
const router = useRouter()
const isMiniProgram = proxy.$global.isMiniProgram
const isiOS = proxy.$global.isiOS


//埋点--------------------------------------
const channelLogsFn = async () => {
    if (route.query.channel) {
        const channel = route.query.channel
        pageType.value = 'registerPage'
        formData.partnerCode = channel
        const data = {
            objectType: 'PARTNER',
            objectId: channel
        }

        // 提前清0前置开卡用户信息
        userStore.clearPreOpenCardInfo()

        // 埋点
        route.query.logs !== 'false' && channelLogs(data)
    } else {
        pageType.value = 'downloadPage'
    }
}

// 邀请开通会员----------------------------------
const ActivateMembershipShow = ref(false);
const ActivateMembershipToken = ref('')
const activateMemberFn = (token) => {
    ActivateMembershipToken.value = token
    ActivateMembershipShow.value = true;
}



// 显示类型------------ ------------------------
const pageType = ref('registerPage')


// 导流表单数据--------------------------------
const formData = reactive({
    phone: '',
    code: '',
    checked: false,
    partnerCode: '',
    requestType: 'H5',
})
// 验证码倒计时
let timer = null
const countdown = ref(0)
const onSendCode = async () => {
    if (countdown.value > 0) return
    // 验证手机号
    if (!formData.phone || !proxy.validPhone(formData.phone)) {
        Toast('请填写正确手机号码')
        return
    }


    await smsCode({ phone: formData.phone })
    startCountdown()
    Toast('验证码已发送')
}
const startCountdown = () => {
    countdown.value = 60
    timer = setInterval(() => {
        countdown.value--
        if (countdown.value <= 0) {
            clearInterval(timer)
        }
    }, 1000)
}
const onRegister = async () => {   //立即领取额度
    // if (isMiniProgram) {
    //     wxMaskRef.value.showMask()
    //     return
    // }
    if (!formData.phone || !proxy.validPhone(formData.phone)) {
        Toast('请填写正确手机号码')
        return
    }
    if (!formData.code) {
        Toast('请填写验证码')
        return
    }
    if (!formData.checked) {
        Toast('请阅读并同意注册协议和隐私政策')
        return
    }

    // 邀请开通会员
    // await login(formData).then(async res => {
    //     const token = res.data.appToken
    //     activateMemberFn(token)
    // })
    // return


    const channel = route.query.channel
    if(userStore.preOpenCardPartner.includes(channel)) {
        // 邀请开通会员
        await login(formData).then(async res => {
            const token = res.data.appToken
            activateMemberFn(token)
        })
    }else {
        // 注册登录
        await login(formData).then(res => {
            Toast('领取额度成功')
            pageType.value = 'downloadPage'
            onDownloadHandle()
        })
    }
}


// 隐私------------------------------
const agreementPopupRef = ref(null)
const agreementKey = ref('')
const onAgreement = keys => {
    agreementKey.value = keys
    agreementPopupRef.value.show = true
}


const limitList = ref([
    {
        id: 1,
        img: limit1,
        title: '高通过率',
    },
    {
        id: 2,
        img: limit2,
        title: '及时到账',
    },
    {
        id: 3,
        img: limit3,
        title: '利率低',
    },
])


// 下载页显示---------------------------------
const advantagesList = ref([  // 产品优势
    {
        id: 1,
        img: advantages1,
        title: '高通过率',
        desc: '最快当天下款'
    },
    {
        id: 2,
        img: advantages2,
        title: '及时到账',
        desc: '合作持牌机构放款'
    },
    {
        id: 3,
        img: advantages3,
        title: '利率低',
        desc: '循环额度'
    },
])
// 下载---------------------------------------------------
const wxMaskRef = ref(null)
const onDownloadHandle = () => {
    if (isMiniProgram) {
        wxMaskRef.value.showMask()
        return
    }
    const isOfficial = route.meta.isOfficial
    onDownload('', isOfficial)
}


// 初始化-------------------------------------
onMounted(() => {
    // if (isMiniProgram) {
    //     wxMaskRef.value.showMask()
    //     return
    // }
    channelLogsFn()
})
onUnmounted(() => {
    if (timer) {
        clearInterval(timer)
    }
})
</script>


<style scoped lang="scss">
.sms-channel-page {
    width: 100%;
    height: 100%;
    // background: #fdfefe;
    background:linear-gradient( 306deg, #8DD4FF 0%, #CFEDFF 52.67%, #BCD2FF 100%), rgba(255,255,255,0.4);
    // background: linear-gradient(to right, #FFA480 100%, #FFCFA6 100%, #FFA480 100%);
    position: relative;
    overflow-y: auto;

    .sms-top-bg {
        width: 100%;
        height: 250px;
        background: url("@/assets/images/download/sms.png") no-repeat;
        background-size: 100% 100%;
    }

    .content-box {
        border-radius: 14px;
        width: 92%;
        margin: 0 auto;
        margin-top: -60px;
        // box-shadow: 0 4px 12px 0 rgba(209, 221, 230, 0.6);

        .register-form {
            padding: 20px 15px;
            gap: 15px;
            background: rgba(255, 255, 255, 0.8);
            -webkit-backdrop-filter: blur(10px);
            /* Safari 前缀 */
            backdrop-filter: blur(2px);
            border-radius: 16px;

            :deep(.van-cell) {
                background: #F9F8FE !important;
                border-radius: 24px !important;
                padding: 12px 20px !important;

                .van-field__control {
                    font-size: 14px !important;
                    color: #333333 !important;
                }

                .code-btn {
                    color: #0059FF;

                    &.disabled {
                        color: #999999 !important;
                        cursor: not-allowed;
                    }
                }
            }

            .submit-btn {
                width: 100%;
                height: 50px;
                background: #0059FF;
                color: #fff;
                font-size: 16px;
                border-radius: 40px;
                // box-shadow: 0 4px 12px 0 #B7C2EF;
            }
        }


        .sms-form {
            .down {
                padding: 20px 15px;
                gap: 15px;
                background: rgba(255, 255, 255, 0.8);
                -webkit-backdrop-filter: blur(10px);
                /* Safari 前缀 */
                backdrop-filter: blur(2px);
                border-radius: 16px;


                .down-btn {
                    width: 100%;

                    .btn {
                        width: 100%;
                        height: 50px;
                        margin: 0 auto;
                        background: #0059FF;
                        border-radius: 40px;
                        color: #fff;
                        font-size: 16px;
                    }

                    // :deep(.unable) {
                    //     padding-bottom: 0 !important;
                    //     position: absolute;
                    //     left: 9999;
                    //     top: 9999;
                    //     z-index: -9999;
                    // }
                }
            }

            .advantages {
                margin-top: 20px;
                background: #FFFFFF;
                border-radius: 16px;

                .advantages-title {
                    width: 148px;
                    height: 22px;
                    background: url("@/assets/images/download/advantages-title.png") no-repeat;
                    background-size: 100% 100%;
                    background-position: center;
                    // margin-left: 10px;
                }
            }
        }




    }

    .filing-info {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 5px;
        font-size: 10px;
        color: #333333;
        opacity: 0.4;
        margin-top: 20px;
        padding-bottom: max(80px, env(safe-area-inset-bottom));
    }
}
</style>