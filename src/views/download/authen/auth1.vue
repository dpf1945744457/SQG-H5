<template>
  <div class="auth1-page">
    <NavigationBar pageName="身份认证" is-back :isLine="false"/>


    <div class="content" :class="{ 'iphonex-bottom': false }">
      <IdCard
        ref="idCardRef" 
        v-model="form.custIdCard"
        @updateAgreement="updateAgreement"
        v-show="setpsActive === 0"
        @on-next="onNext"
      />
      <FaceRecognition
        v-model="form.custFace"
        :cust-id-card="form.custIdCard"
        v-show="setpsActive === 1"
        @on-submit="submitForm"
      />
    </div>


    <van-popup
      v-model:show="showAgreement"
      safe-area-inset-top
      safe-area-inset-bottom
      :style="{ height: '100%', width: '100%' }"
    >
      <div class="flex-popup">
        <NavigationBar :isShowBack="false" :pageName="agreementTitle">
          <template #nav-left>
            <van-icon name="cross" size="22" class="text-gray" @click="showAgreement = false" />
          </template>
        </NavigationBar>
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


<script setup>
import NavigationBar from '@/components/NavigationBar'
import IdCard from '../components/IdCard'
import FaceRecognition from '../components/FaceRecognition'
import fdAuthService from '@/utils/fdAuthService'   // 法大大认证服务
import { saveCustFace } from '@/api/customer'
import { getUserDownloadIsAuthApi } from '@/api/download'
import { useRoute, useRouter } from 'vue-router'
import { useUserStore } from '@/stores'
import { Toast } from 'vant'




const { proxy } = getCurrentInstance()
const route = useRoute()
const router = useRouter()
const userStore = useUserStore()


// 身份证表单------------------------------------
const idCardRef = ref(null)
const setpsActive = ref(0)
const form = ref({
    custIdCard: {},
    custFace: {}
})


// 实名认证弹窗----------------------------------
const showAgreement = ref(false)
const agreementTitle = ref('')
const agreementUrl = ref('')
const updateAgreement = (_agreementTitle, _agreementUrl) => {
  showAgreement.value = true
  agreementTitle.value = _agreementTitle
  agreementUrl.value = _agreementUrl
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
      returnPath: '/download/auth1'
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


// 认证和提交回调---------------------------------------
const checkAuthCallback = async () => {
  const result = await fdAuthService.checkAuthCallback()
  console.log('认证回调=>', result);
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
    Toast.fail('认证失败，请重试')
  }
}
const submitForm = async () => {
  try {
    // 提交身份证信息
    await saveCustFace({
      custIdCard: form.value.custIdCard,
      custFace: form.value.custFace,
      bundleId: proxy.$global.bundleId
    })
    // console.log('提交身份证信息=>', res);
    
    // 更新用户信息-------------------------------
    Toast.success('实名认证成功')
    const res = await getUserDownloadIsAuthApi()
    userStore.SET_PRE_OPEN_CARD_INFO(res.data)

    // 跳转绑卡
    setTimeout(() => {
      // router.replace('download/auth2')
      router.replace('/download/bindBankcard')
    }, 2000);
  } catch (error) {
    Toast.fail('提交失败，请重试')
  }
}
onMounted(() => {
  checkAuthCallback()  // 检查认证回调
})
</script>


<style scoped lang="scss">
.auth1-page {
    width: 100%;
    height: 100%;
    min-height: 100vh;
    background: #fff;
    display: flex;
    flex-direction: column;
    overflow-y: auto;

    .content {
        flex-grow: 1;
        overflow: hidden;
        display: flex;
        flex-direction: column;
    }
}
</style>