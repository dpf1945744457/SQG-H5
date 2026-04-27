<template>
  <div class="order-info-page">
    <navigation-bar pageName="闪趣购" :onLeftClickFn="onBackClick"></navigation-bar>
    <div class="order-info-page-context" :class="{ 'iphonex-bottom': false }">
      <div class="page-title">
        <img class="page-title-img" src="@/assets/icons/security-icon.png" />
        <span class="page-title-text">完成以下补充资料，可为您定制高通过率贷款</span>
      </div>
      <div class="element-wrapper">
        <info-first
          v-if="setpsActive === 0"
          v-model="form"
          :key-elements="keyElements"
          @on-choise="onChoise"
        />
        <info-second
          v-else-if="setpsActive === 1"
          v-model="form"
          :key-elements="keyElements"
          @on-choise="onChoise"
        />
        <info-third
          v-else-if="setpsActive === 2"
          v-model="form"
          :key-elements="keyElements"
          @on-choise="onChoise"
        />
        <info-fourth
          v-else-if="setpsActive === 3"
          v-model="form"
          :key-elements="keyElements"
          @on-choise="onChoise"
        />
        <info-fifth v-else v-model="form" :key-elements="keyElements" @on-choise="onChoise" />
        <div class="empty"></div>
        <div :class="`info-btn ${isIphoneX ? 'iphone' : ''}`">
          <div class="progress-bar-wrapper">
            <div
              class="progress-bar theme-bg"
              :style="{ width: (setpsActive / setpsLength) * 100 + '%' }"
            ></div>
            <div class="progress-text" @click="onSubmit">马上领钱</div>
          </div>
        </div>
      </div>
    </div>
    <van-popup class="ad-popup" v-model:show="loadingShow">
      <div class="loading-img">
        <img class="popup-img" src="@/assets/images/loading-gif.gif" />
      </div>
      <div class="loading-text text-center">计算匹配中...</div>
    </van-popup>
  </div>
</template>

<script setup>
import NavigationBar from '@/components/NavigationBar'
import { saveOrder } from '@/api/order'
import keyElement from './contant/keyElement'
import InfoFirst from './components/info/InfoFirst.vue'
import InfoSecond from './components/info/InfoSecond.vue'
import InfoThird from './components/info/InfoThird.vue'
import InfoFourth from './components/info/InfoFourth.vue'
import InfoFifth from './components/info/InfoFifth.vue'
import { Toast } from 'vant'
const keyElements = keyElement
const { proxy } = getCurrentInstance()
const isIphoneX = window.isIphoneX
const route = useRoute()
const setpsActive = ref(0)
const setpsLength = 5
const orderId = ref('')
const loadingShow = ref(false)
const data = reactive({
  form: {
    zhimaScore: null,
    car: null,
    fund: null,
    house: null,
    social: null,
    workingLen: null,
    monthlyIncome: null,
    creditCardLimit: null,
    wld: null,
    huabei: null,
    baitiao: null,
    insurance: null,
    useDevice: null
  }
})
const { form } = toRefs(data)
watch(
  () => form,
  (newVal, oldVal) => {
    if (
      setpsActive.value === 0 &&
      newVal.value.zhimaScore !== null &&
      newVal.value.creditCardLimit !== null
    ) {
      setTimeout(() => {
        setpsActive.value = 1
      }, 300)
    }
    if (
      setpsActive.value === 1 &&
      newVal.value.car !== null &&
      newVal.value.house !== null &&
      newVal.value.insurance !== null
    ) {
      setTimeout(() => {
        setpsActive.value = 2
      }, 300)
    }
    if (setpsActive.value === 2 && newVal.value.fund !== null && newVal.value.social !== null) {
      setTimeout(() => {
        setpsActive.value = 3
      }, 300)
    }
    if (
      setpsActive.value === 3 &&
      newVal.value.workingLen !== null &&
      newVal.value.monthlyIncome !== null
    ) {
      setpsActive.value = 4
    }
    if (
      setpsActive.value === 4 &&
      newVal.value.wld !== null &&
      newVal.value.huabei !== null &&
      newVal.value.baitiao !== null
    ) {
      setpsActive.value = 5
    }
  },
  { deep: true }
)
const router = useRouter()
const onBackClick = () => {
  router.go(-1)
}
const getLocationInfo = data => {
  form.value.useDevice = data
  if (setpsActive.value === 5) {
    loadingShow.value = true
    saveOrder({ orderId: orderId.value, loanConditions: form.value })
      .then(res => {
        if (res.data.type === 'FORM') {
          localStorage.setItem('orderProduct', JSON.stringify(res.data.productList))
          setTimeout(() => {
            loadingShow.value = false
            router.replace({
              name: 'OrderResult',
              params: {
                orderId: orderId.value
              }
            })
          }, 2000)
        } else if (res.data.type === 'H5') {
          setTimeout(() => {
            loadingShow.value = false
            proxy.appOtherWebView(res.data.link)
          }, 2000)
        } else if (res.data.type === 'JOIN') {
          setTimeout(() => {
            loadingShow.value = false
            router.replace({
              path: '/product/detail',
              query: { productId: res.data.productId }
            })
          }, 2000)
        }
      })
      .catch(() => {
        loadingShow.value = false
      })
  }
}
proxy.$receiveMessageFromApp('getLocationInfo', getLocationInfo)
const onSubmit = () => {
  proxy.$sendMessageToApp('getLocationInfo')
}
const onChoise = (key, item) => {
  form.value[key] = item.value
}
onMounted(() => {
  orderId.value = route.params.orderId
})
</script>

<style lang="scss" scoped>
.order-info-page {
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
    .page-title {
      display: flex;
      padding-top: 10px;
      padding-left: 18px;
      padding: 10px 0 25px 18px;
      background: #f7f7f7;
      color: #a8a8a8;
      font-size: 13px;
      &-img {
        width: 16px;
        height: 16px;
        margin-right: 5px;
      }
      &-text {
        line-height: 16px;
        font-weight: 500;
        font-size: 13px;
      }
    }
    .element-wrapper {
      height: 100%;
      overflow-y: auto;
      margin-top: -15px;
      padding: 0 15px;
      background: #ffffff;
      border-radius: 14px 14px 0px 0px;
      position: relative;
      .empty {
        height: 120px;
      }
      .info-btn {
        background: #ffffff;
        position: fixed;
        width: 100%;
        left: 0;
        bottom: 0;
        padding-bottom: 23px;
        .progress-bar-wrapper {
          height: 44px;
          line-height: 44px;
          background: #e1ecfe;
          border-radius: 6px;
          margin: 0 30px;
          font-size: 16px;
          text-align: center;
          color: #ffffff;
          position: relative;
          .progress-bar {
            position: absolute;
            left: 0;
            top: 0;
            height: 100%;
            border-radius: 6px;
            z-index: 10;
            transition: width 0.3s linear;
          }
          .progress-text {
            position: absolute;
            width: 120px;
            top: 0;
            left: 50%;
            margin-left: -60px;
            z-index: 11;
          }
        }
      }
      .info-btn.iphone {
        padding-bottom: 47px;
      }
    }
  }
}
.fade-enter {
  opacity: 0;
}
.fade-leave {
  opacity: 1;
}
.fade-enter-active {
  transition: opacity 0.1s;
}
.fade-leave-active {
  opacity: 0;
  transition: opacity 0.1s;
}
.loading-img {
  width: 187px;
  height: 187px;
  background: url('@/assets/images/loading-bg.png');
  background-size: 100% 100%;
  img {
    width: 100%;
  }
}
.loading-text {
  font-size: 15px;
  font-family: PingFangSC-Regular, PingFang SC;
  font-weight: 400;
  color: #ffffff;
  line-height: 21px;
  margin-top: 4px;
}
</style>
