<template>
  <div class="cardpwd-list-page">
    <navigation-bar pageName="我的礼品卡" :onLeftClickFn="onBackClick">
      <template #nav-right>
        <div class="nav-right" @click="retrieveLog">回收订单</div>
      </template>
    </navigation-bar>
    <div class="cardpwd-list-page-context" :class="{ 'iphonex-bottom': false }">
      <div v-if="list.length > 0" class="list">
        <van-list
          v-model:loading="loading"
          :finished="finished"
          finished-text="——没有更多了——"
          @load="getList"
          :immediate-check="false"
        >
          <div class="item" v-for="(item, index) in list" :key="index">
            <div class="item-title">
              <div class="item-title-left">
                <img src="@/assets/icons/order-icon.png" /><span class="order">{{
                  item.orderId
                }}</span>
              </div>
              <div class="item-title-right">
                {{ parseTime(item.createTime, '{y}年{m}月{d}日') }}
              </div>
            </div>
            <div class="item-context" v-for="(item2, index2) in item.ecardList" :key="index2">
              <div class="item-context-title solid-bottom" @click="onRouter(item2)">
                <div class="name">{{ item2.cardName }}</div>
                <!-- <span v-if="item.recyclable === 'N'" class="text-gray text-sm">
                  {{
                    item2.status === "NOT_USED"
                      ? "未使用"
                      : item2.status === "USED"
                      ? "已核销"
                      : item2.status === "INVALID"
                      ? "已失效"
                      : "--"
                  }}
                </span>
                <span v-else class="status-text">待回收</span> -->
              </div>
              <div class="info">
                <div class="label">卡券码：</div>
                <div class="text" id="txt">{{ item2.cardNo }}</div>
                <div class="btn" v-if="item.cardType !== 'GOLD_SXG'" @click="onCopy(item2.cardNo)">
                  复制
                </div>
              </div>
              <div class="info last">
                <div class="label">卡密码：</div>
                <div :class="`text ${item2.passwordPlain ? '' : 'star'}`">
                  {{ item2.passwordPlain ? item2.passwordPlain : item2.password }}
                </div>
                <div
                  class="btn"
                  v-if="item2.passwordPlain"
                  @click="onCopy(item2.passwordPlain.replace(/-/g, ''))"
                >
                  复制卡密
                </div>
                <template v-else>
                  <div class="btn" v-if="item.recyclable !== 'Y'" @click="onView(index, index2)">
                    <!-- item.cardType !== 'GOLD_SXG' ||  此判断条件暂时注释掉 -->
                    查看卡密
                  </div>
                </template>
              </div>
              <div
                class="solid-top flex justify-center"
                style="padding: 12px 0"
                v-if="
                  item.recyclable === 'Y' ||
                  item.deliverable === 'Y' ||
                  item.recoveryMode == 'H5' ||
                  item.returnUrl ||
                  item2.returnUrl
                "
              >
                <div
                  v-if="
                    item.recyclable === 'Y' ||
                    item.recoveryMode == 'H5' ||
                    item.returnUrl ||
                    item2.returnUrl
                  "
                  class="retrieve-btn"
                  @click="goRetrieve(item, item2)"
                >
                  去第三方回收
                </div>
                <div v-if="item.deliverable === 'Y'" class="exchange-btn" @click="goExchange(item)">
                  兑换实物商品
                </div>
              </div>
              <div
                class="solid-top flex justify-center"
                style="padding: 12px 0"
                v-if="item.actionFlag === 'OFFLINE'"
              >
                <div class="retrieve-btn" @click="goOrderDetail(item)">查看订单</div>
              </div>
            </div>
          </div>
        </van-list>
      </div>
      <div v-else>
        <van-empty description="暂无数据" />
      </div>
    </div>
    <!-- <van-popup v-model:show="smsShow" round :close-on-click-overlay="false">
      <div class="sms-popup">
        <div class="phone-text">安全验证</div>
        <div class="tips">
          为保证您权益的安全性，需要进行短信核验，确保本人操作
        </div>
        <div class="phone-hide">{{ phoneFormat(user.phone) }}</div>
        <van-field
          v-model="code"
          placeholder="请输入验证码"
          type="number"
          @input="resetInputVal"
        >
          <template #button>
            <van-button
              class="sms-btn theme-text"
              size="small"
              round
              type="text"
              >{{ codeText }}</van-button
            >
          </template>
        </van-field>
        <div class="btn-wrapper">
          <div class="cancel-btn btn" @click="smsShow=false">取消</div>
          <div class="confirm-btn btn theme-bg" @click="onValidCode">确认</div>
        </div>
      </div>
    </van-popup> -->
    <van-popup round v-model:show="show">
      <div class="popup-container">
        <div class="title">发货说明</div>
        <div class="content">
          兑换实物商品，将失去回收权益资格，平台会于3-7个工作日安排发货处理，请您关注订单物流信息
          <div>
            *您所购的商品为贵重物品，我司概不接受商品发货后因自身原因发起的转寄或者退换货申请
          </div>
        </div>
        <div class="flex justify-between">
          <div class="btn cancel" @click="show = false">放弃</div>
          <div class="btn" @click="onConfirmExchange">我要发货</div>
        </div>
      </div>
    </van-popup>

    <!-- 风险提示弹框 开始 -->
    <popup-risk v-model="showRiskPopup" @close="onRiskClose" />
    <!-- 风险提示弹框 end -->

    <!-- 短信提示 开始 -->
    <bill-sms-valid ref="billSmsValidRef" v-model="orderId" @billValidSucc="billValidSucc" />
    <!-- 短信提示 end -->
  </div>
</template>

<script setup>
import NavigationBar from '@/components/NavigationBar'
import PopupRisk from '@/components/PopupRisk'
import BillSmsValid from './components/BillSMSValid'
import { cardPwdList, pwdPlaintext, smsCardPwd } from '@/api/customer'
import { cardDelivery } from '@/api/goods'
import { Toast } from 'vant'
import { phoneFormat } from '@/utils/common'
import { onActivated, onMounted } from 'vue'
import { useUserStore } from '@/stores'
const userStore = useUserStore()

const { proxy } = getCurrentInstance()
const isIphoneX = window.isIphoneX
const store = useStore()
const router = useRouter()
const list = ref([])
const loading = ref(false)
const finished = ref(false)
const verifyCode = ref('')
const code = ref('')
const smsShow = ref(false)
const show = ref(false)
const times = ref(0)
const codeText = ref('重新获取')
const _index = ref(0)
const _index2 = ref(0)
const orderId = ref('') //当前订单编号
const billSmsValidRef = ref(null)
const showCopy = ref('') // 是否展示复制卡密按钮
const data = reactive({
  queryParams: {
    pageNum: '1',
    pageSize: '10'
  },
  curCard: {}
})
const { queryParams, curCard } = toRefs(data)

// 风险提示弹框
const showRiskPopup = ref(false)

const onRiskClose = () => {
  // smsShow.value = true;
  // getCode();
  billSmsValidRef.value.show = true
  billSmsValidRef.value.getCode()
}

// 短信输入完成回调
const billValidSucc = code => {
  let params = {}
  params.verifyCodeType = 'VERIFY'
  params.verifyCode = code
  params.id = list.value[_index.value].ecardList[_index2.value].id
  getPlainText(params)
}

const onBackClick = () => {
  //proxy.appGoBack();
  router.go(-1)
}
const getList = () => {
  cardPwdList(queryParams.value)
    .then(res => {
      loading.value = false
      list.value = [...list.value, ...res.data]
      if (list.value.length >= res.total) {
        finished.value = true
      } else {
        queryParams.value.pageNum++
      }
    })
    .catch(() => {
      loading.value = false
      finished.value = true // 防止死循环
    })
    .catch(() => {
      loading.value = false
      finished.value = true // 防止死循环
    })
}
// 复制
const onCopy = cardNo => {
  let oInput = document.createElement('input')
  oInput.value = cardNo
  document.body.appendChild(oInput)
  oInput.select()
  document.execCommand('Copy')
  Toast('复制成功')
  oInput.remove()
}
// 查看密码
const onView = (index, index2) => {
  _index.value = index
  _index2.value = index2
  showRiskPopup.value = true
  orderId.value = list.value[index].orderId
  // if (verifyCode.value) {
  //   getPlainText({
  //     verifyCodeType: "TEMP_KEY",
  //     verifyCode: verifyCode.value,
  //     id: list.value[_index.value].ecardList[_index2.value].id,
  //   });
  // } else {
  //   smsShow.value = true;
  //   getCode();
  // }
}

// 验证短信
const onValidCode = () => {
  getPlainText({
    verifyCodeType: 'VERIFY',
    verifyCode: code.value,
    id: list.value[_index.value].ecardList[_index2.value].id
  })
}
// 获取明文密码
const getPlainText = data => {
  pwdPlaintext(data).then(res => {
    billSmsValidRef.value.show = false
    if (data.verifyCodeType === 'VERIFY') {
      // 短信获取
      smsShow.value = false
      verifyCode.value = res.data.verifyCode
      localStorage.setItem('verifyCode', res.data.verifyCode)
      list.value[_index.value].ecardList[_index2.value].passwordPlain = res.data.ecard.password
    } else {
      if (res.data.flag === 'N') {
        // 临时失效
        smsShow.value = true
        getCode()
      } else {
        list.value[_index.value].ecardList[_index2.value].passwordPlain = res.data.ecard.password
      }
    }
  })
}
// 获取短信
const getCode = () => {
  if (times.value === 0) {
    times.value = 60
    codeText.value = '重新获取（' + times.value + 's）'
    const timer = setInterval(function () {
      times.value--
      codeText.value = '重新获取（' + times.value + 's）'
      if (times.value === 0) {
        clearInterval(timer)
        codeText.value = '重新获取'
      }
    }, 1000)
    smsCardPwd({ phone: userStore.info.phone }).then(res => {
      Toast('发送成功，请注意查收')
    })
  }
}
const resetInputVal = () => {
  const code = '' + code.value
  if (code > 6) {
    code.value = code.substring(0, 6)
  }
}
// 去回收
const goRetrieve = (item, row) => {
  let _url = item.returnUrl || row.returnUrl
  if (_url) {
    proxy.appOtherWebView(_url)
    return false
  }

  // 提交过，但未使用
  // if(item.recyclable == 'N' && row.status == 'NOT_USED' && item.recoveryMode == 'H5'){
  //   router.push({ path: "/middle/recycle", query: {orderId:item.recoveryOrderId,faceValue:row.faceValue,actionFlag:row.actionFlag,status:row.status,selfApp:true} });
  //   return false;
  // }

  // 已使用过
  // if (row.status == "USED") {
  //   //proxy.appOtherWebView("http://test.h5.feedov.com/#/pages/withdrawal/withdrawal")
  //   router.push({ path: "/middle/recycle", query: {orderId:item.recoveryOrderId,faceValue:row.faceValue,actionFlag:row.actionFlag,status:row.status,selfApp:true} });
  //   return false;
  // }

  router.push({
    path: '/my/cardpwd/retrieve',
    query: { orderId: item.orderId, cardNo: row.cardNo, id: row.id }
  })
}
const goExchange = item => {
  show.value = true
  curCard.value = item
}
const onConfirmExchange = () => {
  cardDelivery({ orderId: curCard.value.orderId }).then(res => {
    Toast.success('操作成功！')
    queryParams.value.pageNum = 1
    show.value = false
    list.value = []
    getList()
  })
}
const goOrderDetail = item => {
  proxy.appGoodsDetail(item.orderId)
}
const retrieveLog = () => {
  router.push({ path: '/my/cardpwd/retrieve-log' })
}
const onRouter = item => {
  if (item.supplierId === 'JD') {
    router.push('/my/JDcard')
  } else if (item.supplierId === 'GOLD') {
    // 黄金
    router.push('/my/GOLDcard')
  }
}
onMounted(() => {
  getList()
  verifyCode.value = localStorage.getItem('verifyCode') ? localStorage.getItem('verifyCode') : ''
})

onActivated(() => {
  getList()
  verifyCode.value = localStorage.getItem('verifyCode') ? localStorage.getItem('verifyCode') : ''
})
</script>

<style lang="scss" scoped>
.cardpwd-list-page {
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  position: absolute;
  .nav-right {
    font-size: 14px;
    font-weight: 500;
    color: #363636;
    position: absolute;
    width: 120px;
    left: -75px;
  }
  &-context {
    flex-grow: 1;
    overflow: hidden;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    background: #f9f9f9;
    .list {
      padding: 0 15px;
      .item {
        margin-top: 10px;
        &-title {
          display: flex;
          padding: 10px 0;
          align-items: center;
          justify-content: space-between;
          font-size: 13px;
          font-family: PingFangSC-Regular, PingFang SC;
          font-weight: 400;
          color: #666666;
          &-left {
            display: flex;
            align-items: center;
            img {
              width: 16px;
              height: 16px;
              margin-right: 5px;
            }
            span {
              font-size: 13px;
              font-family: PingFangSC-Regular, PingFang SC;
              font-weight: 400;
              color: #666666;
            }
          }
        }
        &-context {
          background: #ffffff;
          &-title {
            display: flex;
            justify-content: space-between;
            margin: 0 15px;
            padding-bottom: 10px;
            padding-top: 15px;
            .name {
              font-size: 15px;
              font-family: PingFangSC-Regular, PingFang SC;
              font-weight: 400;
              color: #222222;
            }
            .status-text {
              font-size: 12px;
              font-family: PingFangSC-Regular, PingFang SC;
              font-weight: 400;
              color: #d89e41;
            }
          }
          .info.last {
            padding-bottom: 10px;
          }
          .info {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-top: 10px;
            padding: 0 15px;
            .label {
              font-size: 12px;
              font-family: PingFangSC-Regular, PingFang SC;
              font-weight: 400;
              color: #333333;
              width: 48px;
            }
            .text {
              text-align: left;
              flex: 1;
              display: flex;
              margin-left: 20px;
              align-items: center;
              font-size: 12px;
              font-family: PingFangSC-Regular, PingFang SC;
              font-weight: 400;
              color: #333333;
            }
            .text.star {
              margin-top: 5px;
            }
            .btn {
              // width: 50px;
              // height: 25px;
              // line-height: 25px;
              // border-radius: 13px;
              // text-align: center;
              // border: 1px solid #d5d5d5;
              // font-size: 12px;
              // font-family: PingFangSC-Regular, PingFang SC;
              // font-weight: 400;
              // color: #999999;
              font-size: 12px;
              font-family: Microsoft YaHei-Regular, Microsoft YaHei;
              font-weight: 400;
              color: #d33540;
              text-decoration: underline;
            }
          }
          .retrieve-btn {
            text-align: center;
            width: 160px;
            height: 36px;
            background: #ff772b;
            border-radius: 22px;
            line-height: 36px;
            font-size: 14px;
            font-family: PingFangSC-Medium, PingFang SC;
            border: 1px solid #ff772b;
            font-weight: 500;
            color: #ffffff;
          }
          .exchange-btn {
            width: 110px;
            height: 36px;
            text-align: center;
            border-radius: 22px;
            border: 1px solid #ff772b;
            font-size: 14px;
            color: #ff772b;
            line-height: 36px;
            margin-left: 12px;
          }
        }
      }
    }
  }
}
.item-context + .item-context {
  border-top: 1px solid #ededee;
}
.popup-container {
  width: 260px;
  .content {
    font-size: 14px;
    color: #747474;
    line-height: 20px;
  }
  .btn.cancel {
    border: 1px solid #cccccc;
    background: #ffffff;
    color: #ffffff;
    font-weight: 500;
    color: #a8a8a8;
  }
  .btn {
    margin-top: 19px;
    width: 120px;
    height: 40px;
    line-height: 40px;
    text-align: center;
    background: #fa6b14;
    border: 1px solid #fa6b14;
    border-radius: 21px;
    font-size: 14px;
    font-weight: 500;
    color: #ffffff;
  }
}
</style>
