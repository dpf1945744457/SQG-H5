<template>
  <div class="apply-page">
    <navigation-bar
      pageName="闪趣购"
      :onLeftClickFn="onBackClick"
    ></navigation-bar>
    <div class="apply-page-context" :class="{ 'iphonex-bottom': false }">
      <div class="content-title">
        <div class="p1">以下是为您定制的高通过率贷款方案</div>
        <div class="p2">
          与您资质相同的用户，<span class="prominent">93%</span
          >成功申请了以下产品
        </div>
      </div>
      <div class="product-wrapper">
        <div class="product-title">
          为您提供贷款的机构如下，具体以审批通过且最终为您提供贷款的机构为准。若你取消勾选，我们将把该机构从可为您提供贷款的机构中去除。
        </div>
        <div class="product-list">
          <van-checkbox-group v-model="checked" ref="checkboxGroup">
            <div
              v-for="item in productList"
              :key="item.id"
              class="product-item"
            >
              <div class="product-item-left">
                <div class="item-title">
                  <img class="logo" :src="item.icon" />
                  <div class="product-name">{{ item.name }}</div>
                </div>
                <div class="quota">
                  <div class="quota-wrapper">
                    <div class="amount">{{ formatMoney(item.quota, 0) }}</div>
                    <div class="ad-words">{{ item.adWords }}</div>
                  </div>
                  <div class="text">平均额度（元）</div>
                </div>
                <div :style="{ height: item.explain ? '27px' : '20px' }"></div>
              </div>
              <div class="product-item-right">
                <van-checkbox
                  :icon-size="15"
                  :name="item.id"
                  :ref="(el) => (checkboxRefs[index] = el)"
                  class="custom-check"
                  @click.stop
                >
                  <template #icon="props">
                    <img
                      class="img-check-icon"
                      :src="props.checked ? activeIcon : inactiveIcon"
                    />
                  </template>
                </van-checkbox>
              </div>
              <div class="remark" v-if="item.explain">
                {{ item.explain }}
              </div>
              <div class="label" v-if="item.lable">
                {{ item.lable }}
              </div>
            </div>
          </van-checkbox-group>
        </div>
      </div>
      <div class="agreement">
        <div class="agreement-decs">
          <van-checkbox v-model="agreement">
            <template #icon="props">
              <img
                class="img-icon"
                :src="props.checked ? activeIcon : inactiveIcon"
              />
            </template>
          </van-checkbox>
          <span
            >我已阅读并同意<span class="highlight" @click="showAgreement"
              >《产品服务协议》</span
            ></span
          >
        </div>
        <div
          :class="`agreement-btn theme-bg ${agreement ? '' : 'disabled'}`"
          @click="onSubmit"
        >
          确认提交
        </div>
      </div>
    </div>
    <van-popup
      class="tips-popup"
      v-model:show="showTips"
      round
      :style="{ width: '85%' }"
      :close-on-click-overlay="false"
    >
      <div class="tips-title">提示说明</div>
      <div class="tips-desc">您正在申请借款、请您充分阅读提示内容</div>
      <div class="tips-content">
        <p>
          1、贷款到账前，以<span class="text-organe">“验资费”、“保证金”</span
          >等理由收款的行为都是诈骗，请拒绝付费。
        </p>
        <p>
          2、正规贷款不会互索要银行卡号、密码和短信验证号，请匆提供给陌生人。
        </p>
        <p>
          3、本平台客服及信贷经理不会单独向用户收费或要求线下还款、对私打款，谨防诈骗。
        </p>
        <p>
          4、本平台作为移动金融智选平台，本身不从事资金放贷，向您展示的贷款产品均由第三方机构提供，您在选择贷款产品前请细仔阅读相关产品信息及注意风险。
        </p>
      </div>
      <div
        :class="`tips-btn theme-bg ${countDown > 0 ? 'disabled' : ''}`"
        @click="showTips = false"
      >
        我已知悉<span v-if="countDown > 0">（{{ countDown }}s）</span>
      </div>
    </van-popup>
    <product-agreement ref="productAgreementRef" />
  </div>
</template>

<script setup>
import NavigationBar from '@/components/NavigationBar'
import ProductAgreement from '@/components/ProductAgreement'
import activeIcon from '@/assets/icons/active.png'
import inactiveIcon from '@/assets/icons/inactive.png'
import { Toast } from 'vant'
import { productOrder } from '@/api/order'
const { proxy } = getCurrentInstance()
const isIphoneX = window.isIphoneX
const productList = ref([])
const agreement = ref(false)
const checked = ref([])
const checkboxRefs = ref([])
const checkboxGroup = ref(null)
const showTips = ref(false)
const countDown = ref(5)
const route = useRoute()
const router = useRouter()
const orderId = ref('')
const productAgreementRef = ref(null)
const onBackClick = () => {
  router.go(-1)
}
onMounted(() => {
  productList.value = JSON.parse(localStorage.getItem('orderProduct'))
  productList.value.map((item) => {
    checked.value.push(item.id)
  })
  orderId.value = route.params.orderId
  setTimeout(() => {
    showTips.value = true
    countDown.value = 5
    const interval = setInterval(() => {
      countDown.value--
      if (countDown.value === 0) {
        clearInterval(interval)
      }
    }, 1000)
  }, 500)
})
// 初始化
onBeforeUpdate(() => {
  checkboxRefs.value = []
})
const showAgreement = () => {
  productAgreementRef.value.show = true
}
const onSubmit = () => {
  if (agreement.value) {
    if (checked.value.length > 0) {
      productOrder({ orderId: orderId.value, idList: checked.value }).then(
        (res) => {
          router.replace({ name: 'OrderFinish' })
        }
      )
    } else {
      Toast.fail('请选择借款产品')
    }
  }
}
</script>

<style lang="scss" scoped>
.apply-page {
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
    .content-title {
      background: url('@/assets/images/programme-bg.png');
      background-size: 100% 100%;
      height: 170px;
      text-align: center;
      .p1 {
        font-size: 17px;
        font-family: PingFangSC-Medium, PingFang SC;
        font-weight: 500;
        color: #ffffff;
        line-height: 24px;
        margin-top: 23px;
      }
      .p2 {
        font-size: 13px;
        color: #ffffff;
        line-height: 18px;
        margin-top: 3px;
        .prominent {
          font-size: 18px;
        }
      }
    }
    .product-wrapper {
      background: #ffffff;
      border-radius: 8px;
      margin: 0 10px;
      margin-top: -80px;
      .product-title {
        padding: 20px;
        font-size: 12px;
        color: #363636;
        line-height: 17px;
      }
      .product-list {
        padding: 0 12px 30px;
        .product-item {
          border-radius: 8px;
          border: 1px solid #ededed;
          padding: 0 12px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          position: relative;
          .product-item-left {
            .item-title {
              display: flex;
              align-items: center;
              margin-top: 15px;
              .logo {
                width: 14px;
                height: 14px;
                margin-right: 8px;
                font-size: 0;
              }
              .product-name {
                color: #363636;
                font-size: 15px;
                font-family: PingFangSC-Regular, PingFang SC;
              }
            }
            .quota {
              margin-top: 5px;
              .quota-wrapper {
                display: flex;
                align-items: center;
                .amount {
                  font-size: 22px;
                  font-family: Roboto-Medium, Roboto;
                  width: 95px;
                  font-weight: 500;
                  color: #000000;
                }
                .ad-words {
                  font-size: 12px;
                  color: #868686;
                }
              }
              .text {
                font-size: 12px;
                transform: scale(0.9);
                transform-origin: left top;
                margin-top: 5px;
                color: #868686;
              }
            }
          }
          .remark {
            color: #cc7a2c;
            font-size: 12px;
            transform: scale(0.9);
            transform-origin: left top;
            position: absolute;
            bottom: 10px;
          }
          .label {
            background: #ffeed7;
            border-radius: 1px;
            font-size: 12px;
            transform: scale(0.9);
            transform-origin: left top;
            color: #cc7a2c;
            position: absolute;
            right: 5px;
            top: 15px;
            padding: 3px;
          }
        }
        .product-item + .product-item {
          margin-top: 10px;
        }
      }
    }
    .agreement {
      position: fixed;
      bottom: 0;
      left: 0;
      width: calc(100% - 60px);
      padding: 0 30px;
      background: #ffffff;
      &-decs {
        font-size: 12px;
        color: #a8a8a8;
        padding: 10px;
        display: flex;
        align-items: center;
        .highlight {
          color: #363636;
          font-size: 12px;
          font-family: PingFangSC-Regular, PingFang SC;
          font-weight: 400;
        }
      }
      &-btn {
        font-size: 16px;
        font-weight: 500;
        color: #ffffff;
        height: 49px;
        border-radius: 25px;
        line-height: 49px;
        text-align: center;
        margin-bottom: 23px;
      }
      &-btn.disabled {
        opacity: 0.5;
      }
      .img-icon {
        height: 15px;
        font-size: 0;
        margin-right: 3px;
      }
    }
  }
}
.check-box {
  width: 14px;
  height: 14px;
}
.tips-popup {
  .tips-title {
    font-size: 18px;
    font-weight: 500;
    color: #363636;
    padding: 15px;
    text-align: center;
  }
  .tips-desc {
    color: #cc7a2c;
    font-size: 15px;
    font-weight: 500;
    padding: 15px;
    padding-top: 0;
    text-align: center;
  }
  .tips-content {
    font-size: 13px;
    color: #363636;
    line-height: 20px;
    padding: 0 27px;
  }
  .tips-btn {
    margin: 30px 15px 24px 15px;
    height: 42px;
    line-height: 42px;
    border-radius: 21px;
    font-size: 16px;
    font-weight: 500;
    color: #ffffff;
    text-align: center;
  }
  .tips-btn.disabled {
    background: #dddddd;
  }
}
</style>
