<template>
  <div class="credit-page">
    <navigation-bar pageName="身份认证" is-back :isLine="false"></navigation-bar>
    <div class="credit-page-context" :class="{ 'iphonex-bottom': false }">
      <id-card
        ref="idCardRef" 
        v-model="form.custIdCard"
        @updateAgreement="updateAgreement"
        v-show="setpsActive === 0"
        @on-next="onNext"
      />
      <face-recognition
        v-model="form.custFace"
        :cust-id-card="form.custIdCard"
        v-show="setpsActive === 1"
        @on-submit="onSubmit"
      />
    </div>
    <van-popup
      v-model:show="showAgreement"
      safe-area-inset-top
      safe-area-inset-bottom
      :style="{ height: '100%', width: '100%' }"
    >
      <div class="flex-popup">
        <navigation-bar :isShowBack="false" :pageName="agreementTitle">
          <template #nav-left>
            <van-icon name="cross" size="22" class="text-gray" @click="showAgreement = false" />
          </template>
        </navigation-bar>
        <iframe
          class="external-links"
          :src="agreementUrl"
          scrolling="auto"
          frameborder="0"
          id="iframe"
        ></iframe>
      </div>
    </van-popup>
  </div>
</template>

<script setup name="CreditFacilities">
import NavigationBar from '@/components/NavigationBar'
import { saveCustFace } from '@/api/customer'
import IdCard from './components/IdCard'
import FaceRecognition from './components/FaceRecognition'
import { useUserStore } from '@/stores'
import { Toast } from 'vant'
import fdAuthService from '@/utils/fdAuthService'

const userStore = useUserStore()
const { proxy } = getCurrentInstance()
const isIphoneX = window.isIphoneX
const showAgreement = ref(false)
const agreementTitle = ref('')
const agreementUrl = ref('')
const store = useStore()

const route = useRoute()
const router = useRouter()
const setpsActive = ref(0)
const title = ref('')
const data = reactive({
  form: {
    custIdCard: {},
    custFace: {}
  }
})
const { form } = toRefs(data)

const onSubmit = () => {
  saveCustFace({
    custIdCard: form.value.custIdCard,
    custFace: form.value.custFace,
    bundleId: proxy.$global.bundleId
  }).then(res => {
    userStore.GetInfo().then(res => {
      proxy.onToastSucc(() => {
        // 如果用户已经绑卡 跳到个人信息填写
        if (userStore.info.bindCardFlag == true) {
          router.replace({ name: 'CustInfo' })
        } else {
          router.replace({
            path: '/my/bankcard/addTwo',
            query: {
              /* channelId: userStore.info.bankChannelId, */
              type: userStore.info.cardBindType
            }
          })
        }
      }, '提交成功')
    })
  })
}

const onNext = async () => {
  try {
    // 启动认证
    const result = await fdAuthService.startIdentityAuth({
      userInfo: {
        idcard: form.value.custIdCard.idcard,
        name: form.value.custIdCard.name
      },
      custIdCard: form.value.custIdCard,
      returnPath: '/credit-facilities'
    })

    if (!result.success) {
      Toast.fail(result.error || '启动认证失败')
      return
    }

    // 如果不需要认证，直接提交
    if (!result.needAuth) {
      await submitForm()
    }
  } catch (error) {
    Toast.fail('启动认证失败，请重试')
  }
}

const submitForm = async () => {
  try {
    // 提交身份证信息
    const res = await saveCustFace({
      custIdCard: form.value.custIdCard,
      custFace: form.value.custFace,
      bundleId: proxy.$global.bundleId
    })
    proxy.$sendMessageToApp('reloadUser')
    userStore.GetInfo().then(res => {
      proxy.onToastSucc(() => {
        // 如果用户已经绑卡 跳到个人信息填写
        if (userStore.info.bindCardFlag == true) {
          router.replace({ name: 'CustInfo' })
        } else {
          router.replace({
            path: '/my/bankcard/addTwo', 
            query: {
              /* channelId: userStore.info.bankChannelId,
              type: userStore.info.cardBindType, */
              type: 'QUICKPAY',
              skipFlag:true
            }
          })
        }
      }, '实名认证成功')
    })
  } catch (error) {
    Toast.fail('提交失败，请重试')
  }
}

const checkAuthCallback = async () => {
  const result = await fdAuthService.checkAuthCallback()
  if (!result.cached) return
  if (result.cached?.custIdCard && result.faceData && result.success) {
    // 使用缓存数据回显表单
    form.value.custIdCard = result.cached.custIdCard
    form.value.custFace = {
      faceScore: result.faceData.faceScore,
      faceStatus: result.faceData.faceResult
    }

    // 设置协议状态为已同意
    const idCardRef = proxy.$refs.idCardRef
    if (idCardRef) {
      idCardRef.setAgreement(true)
    }

    await submitForm()
  } else {
    // 显示错误信息
    Toast.fail('认证失败，请重试')
  }
}

onMounted(() => {
  // 检查认证回调
  checkAuthCallback()
})

const onBackClick = () => {
  // 判断是否有上一页
  if (router.from) {
    router.go(-1)
  } else {
    proxy.appGoBack()
  }
  //router.go(-1)
}

const updateAgreement = (_agreementTitle, _agreementUrl) => {
  showAgreement.value = true
  agreementTitle.value = _agreementTitle
  agreementUrl.value = _agreementUrl
}
</script>

<style lang="scss" scoped>
.credit-page {
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  position: absolute;
  &-context {
    flex-grow: 1;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }
}
</style>
