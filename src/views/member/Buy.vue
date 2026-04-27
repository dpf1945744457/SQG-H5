<template>
  <div class="member-buy-page">
    <div v-if="paymentLink" v-html="paymentLink"></div>
    <navigation-bar 
      pageName="会员购买" 
      :is-show-back="true" 
      :isLine="false" 
      :isBack="false"
      :onLeftClickFn="handleGoBack"
    >
    </navigation-bar>

    <div class="member-buy-page-content">
      <div class="card">
        <div class="select">
          <div class="title">
            <img src="@/assets/images/member/buy/4695@2x.png" alt="" />
            <div class="left">会员选择</div>
            <div class="right" @click="showMemberRightExplain(true)">会员权益</div>
            <van-icon class="icon" name="arrow" />
          </div>
          <div class="list">
            <div
              v-for="item in vipHomeList"
              :key="item.vipPrice.id"
              @click="changeVipHomeItem(item)"
            >
              <div class="item" :class="{ active: vipHomeItem.vipPrice.id == item.vipPrice.id }">
                <div class="title">
                  {{ item.vipPrice.vipName }}{{ vipDict[item.vipPrice.cardType].day }}天
                </div>
                <div class="desc">
                  {{ vipDict[item.vipPrice.cardType].iconDesc }}
                </div>
                <div class="priceWrap">
                  ￥<span class="price">{{
                    showMoney(item.vipPrice.price, vipDict[item.vipPrice.cardType].day)
                  }}</span>
                  <span class="priceUnit">/日</span>
                </div>
                <div class="fixPrice">
                  ￥<span class="price">{{ getFixPrice(item.vipPrice.cardType) }}</span>
                </div>
              </div>
            </div>
          </div>
          <div
            class="warn"
            v-if="
              vipHomeItem &&
              vipHomeItem.vipPrice.cardType != CARD_TYPE['体验卡'] &&
              getAppVersion() !== 'VERIFY'
            "
          >
            <img class="icon" src="@/assets/images/member/buy/Frame@2x.png" alt="" />
            <div class="desc">
              本平台涉及分期会员服务，平台只进行展示，会员权益一切解释权归本平台所有。
            </div>
          </div>
        </div>
      </div>
      <div class="card">
        <div class="right" v-if="vipHomeItem">
          <!-- <template v-if="vipHomeItem.vipPrice.cardType == CARD_TYPE['年卡'] && getAppVersion() !== 'VERIFY'">
            <div class="title">安心服务</div>
            <div class="imgType">
              <img src="@/assets/images/member/buy/1508@2x.png" alt="" />
            </div>
          </template> -->

          <div class="title">
            <img src="@/assets/images/member/buy/4695@2x.png" alt="" />
            <span>会员礼品免费领</span>
          </div>
          <div class="listType">
            <div class="item">
              <div>
                <div class="image-with-text">权益1</div>
                <div class="title">开卡礼</div>
                <div class="subTitle">积分兑换</div>
              </div>
            </div>
            <div class="item">
              <div>
                <div class="image-with-text">权益2</div>
                <div class="title">会员尝鲜</div>
                <div class="subTitle">新品尝新 尝鲜价</div>
              </div>
            </div>
            <div class="item">
              <div>
                <div class="image-with-text">权益3</div>
                <div class="title">会员享0元购</div>
                <div class="subTitle">甄选好礼 多款任选</div>
              </div>
            </div>
            <div class="item">
              <div>
                <div class="image-with-text">权益4</div>
                <div class="title">更多好礼</div>
                <div class="subTitle">更多惊喜等着你</div>
              </div>
            </div>
          </div>

          <!-- <template v-if="vipHomeItem.vipPrice.cardType == CARD_TYPE['体验卡']">
            <div class="title">会员限时专享</div>
            <div class="imgType">
              <img src="@/assets/images/member/buy/1689@2x.png" alt="" />
              <div class="warn">
                <div class="icon">i</div>
                <div class="desc">
                  本平台涉及分期服务均由持有金融牌照的专业机构提供，平台只进行展示，不对最终结果做出任何承诺
                </div>
              </div>
            </div>
          </template> -->
        </div>
      </div>

      <div class="card" v-if="vipHomeItem">
        <div
          class="right"
          v-if="
            [CARD_TYPE['年卡'], CARD_TYPE['季卡']].includes(vipHomeItem.vipPrice.cardType) &&
            getAppVersion() !== 'VERIFY'
          "
        >
          <div class="title">
            <img src="@/assets/images/member/buy/4695@2x.png" alt="" />
            <span>更多权益</span>
          </div>
          <div class="listItem">
            <div>
              <div>免费权益</div>
              <img src="@/assets/images/member/buy/Line@2x.png" alt="" />
              <div>超级低价</div>
            </div>
            <img src="@/assets/images/member/buy/Vector@2x.png" alt="" />
          </div>
          <div class="listItem">
            <div>
              <div>会员折扣返现</div>
              <img src="@/assets/images/member/buy/Line@2x.png" alt="" />
              <div>返现优惠</div>
            </div>
            <img src="@/assets/images/member/buy/Frame2@2x.png" alt="" />
          </div>
          <div class="listItem">
            <div>
              <div>会员甄选</div>
              <img src="@/assets/images/member/buy/Line@2x.png" alt="" />
              <div>+10W商品</div>
            </div>
            <img src="@/assets/images/member/buy/Frame3@2x.png" alt="" />
          </div>
         <!--  <div class="listItem">
            <div>
              <div>优惠购</div>
              <img src="@/assets/images/member/buy/Line@2x.png" alt="" />
              <div>专属额度</div>
            </div>
            <img src="@/assets/images/member/buy/Frame4@2x.png" alt="" />
          </div> -->
          <!-- <div class="listType">
            <div class="item">
              <div>
                <div class="title">分期免费</div>
                <div class="subTitle">超级低价</div>
              </div>
              <img src="@/assets/images/member/buy/1288@2x.png" alt="" />
            </div>
            <div class="item">
              <div>
                <div class="title">会员折扣返现</div>
                <div class="subTitle">返现优惠</div>
              </div>
              <img src="@/assets/images/member/buy/1289@2x.png" alt="" />
            </div>
            <div class="item">
              <div>
                <div class="title">会员甄选</div>
                <div class="subTitle">+10W商品</div>
              </div>
              <img src="@/assets/images/member/buy/1290@2x.png" alt="" />
            </div>
            <div class="item">
              <div>
                <div class="title">优惠购</div>
                <div class="subTitle">专属额度</div>
              </div>
              <img src="@/assets/images/member/buy/1291@2x.png" alt="" />
            </div>
          </div> -->
        </div>
      </div>

      <div class="right" v-if="currentDict?.rightBlocks?.includes('会员礼包免费领')">
        <div class="title">
          <span>会员礼包免费领</span>
          <!-- <span>/ 权益{{ toChineseNum(currentDict?.rightBlocks?.indexOf("会员礼包免费领") + 1) }}</span> -->
        </div>
        <div class="content">
          <div class="card" v-if="NEWCARDList.length">
            <div class="title">
              <div>入会礼</div>
              <div class="subTitle">（开通会员即可领取）</div>
            </div>

            <div
              class="btn"
              @click="
                !hasBuy
                  ? proxy.$toast('请先购买会员')
                  : router.push(
                      `/block/newCard?vipId=${NEWCARDList[0].vipId}&viewCode=${NEWCARDList[0].viewCode}&cardType=${vipHomeItem.vipPrice.cardType}`
                    )
              "
            >
              更多
              <img src="@/assets/images/member/buy/rightArrow@2x.png" alt="" />
            </div>
            <div class="content">
              <div class="slideType">
                <div
                  class="item"
                  v-for="item in NEWCARDList"
                  :key="item.regionSpuVO.spuId"
                  @click="!hasBuy ? proxy.$toast('请先购买会员') : $goodsRouter(item.regionSpuVO)"
                >
                  <img :src="item.regionSpuVO.image || item.regionSpuVO.icon" alt="" />
                  <!-- <div class="title">
                    {{ item.regionSpuVO.spuTitle }}
                  </div> -->
                  <!-- <div class="price">
                    ￥{{ formatMoney(item.regionSpuVO.price, 2) }}
                  </div> -->
                  <div class="vService">会员专享</div>
                  <div class="vPrice">
                    <!-- <img src="@/assets/images/member/index/824.png" alt="" /> -->
                    <span>￥</span>
                    <div>{{ formatMoney(item.regionSpuVO.vipPrice, 2) }}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="card" v-if="ZEROBUYList.length">
            <div class="title titleAlias">
              <div>星粉福利</div>
              <div class="subTitle subTitleAlias">（好货福利）</div>
            </div>
            <div
              class="btn btnAlias"
              @click="
                !hasBuy
                  ? proxy.$toast('请先购买会员')
                  : router.push(
                      `/block/zeroBuy?vipId=${ZEROBUYList[0].vipId}&viewCode=${ZEROBUYList[0].viewCode}&cardType=${vipHomeItem.vipPrice.cardType}`
                    )
              "
            >
              更多
              <img src="@/assets/images/member/buy/rightArrow2@2x.png" alt="" />
            </div>
            <div class="content">
              <div class="slideType">
                <div
                  class="item"
                  v-for="item in ZEROBUYList"
                  :key="item.regionSpuVO.spuId"
                  @click="!hasBuy ? proxy.$toast('请先购买会员') : $goodsRouter(item.regionSpuVO)"
                >
                  <img :src="item.regionSpuVO.image || item.regionSpuVO.icon" alt="" />
                  <!-- <div class="title">
                    {{ item.regionSpuVO.spuTitle }}
                  </div> -->
                  <!-- <div class="price">
                    ￥{{ formatMoney(item.regionSpuVO.price, 2) }}
                  </div> -->
                  <div class="vService vServiceAlias">会员专享</div>
                  <div class="vPrice">
                    <!-- <img src="@/assets/images/member/index/824.png" alt="" /> -->
                    <span>￥</span>
                    <div>{{ formatMoney(item.regionSpuVO.vipPrice, 2) }}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="btnWrap">
      <div class="btn" @click="buy" v-if="vipHomeItem">
        <!-- <div class="desc" v-if="vipDict[vipHomeItem.vipPrice.cardType].btnDesc">
          {{ vipDict[vipHomeItem.vipPrice.cardType].btnDesc }}
        </div> -->
        <!-- ￥{{ formatMoney(vipHomeItem.vipPrice.price) }}  -->
        立即支付
      </div>
      <div class="checkbtn">
        <van-checkbox v-model="agreement" direction="horizontal" checked-color="#996425">
          <span class="agreement"
            >支付即为同意<span @click.stop="onAgreement('MEMBER')">《会员服务协议》</span></span
          >
        </van-checkbox>
      </div>
    </div>
    <agreement-popup
      ref="agreementPopupRef"
      :_key="agreementKey"
      :card-type="vipHomeItem?.vipPrice?.cardType"
    />
    <MemberRightExplain
      v-if="vipHomeItem"
      ref="MemberRightExplainRef"
      :hideBtn="HideMemberRightExplainBtn"
      :cb="toBuy"
      :cardType="vipHomeItem.vipPrice.cardType"
    ></MemberRightExplain>
    <!-- 应用商店支付确认协议 -->
    <zhifuMemberRightExplain
      v-if="vipHomeItem"
      ref="zhifuMemberRightExplainRef"
      :hideBtn="HideZhifuMemberRightExplainBtn"
      :cb="toBuy"
      :cardType="vipHomeItem.vipPrice.cardType"
    ></zhifuMemberRightExplain>
  </div>
  <bill-sms-valid ref="billSmsValidRef" v-model="orderId" @billValidSucc="billValidSucc" />
  <bind-card-explain ref="bindCardExplainRef" @toBindCard="toBindCardBill" />
  <bind-card-explain-cash ref="bindCardExplainCashRef" @toBindCard="toBindCardBill" />
</template>

<script setup>
const paymentLink = ref(null)
const fn = () => {
  Toast('暂无相关协议')
}

import {  version } from "@/api/home";
import { submitMemberTwoOrder } from '@/api/member'
import BindCardExplain from '@/views/cashier/components/BindCardExplain'
import NavigationBar from '@/components/NavigationBar'
import { getMemberTwoInfo, createMemberTwoOrder } from '@/api/member'
import { payVipProduct } from '@/api/vipCashier'
import { getDefaultAddr } from '@/api/customer'
import MemberRightExplain from '@/views/cashier/components/MemberRightExplain.vue'
import zhifuMemberRightExplain from '@/views/cashier/components/zhifuMemberRightExplain.vue'
import BindCardExplainCash from '@/views/cashier/components/BindCardExplainCash.vue'
import { categoryList as getCategoryList, regionGoods as getRegionGoods } from '@/api/goods'
const { proxy } = getCurrentInstance()
const vipDict = proxy.$global.vipDict
const CARD_TYPE = proxy.$global.CARD_TYPE
const MEMBER_CARD_PRICE = proxy.$global.MEMBER_CARD_PRICE;
import { appGoPage } from '@/utils/appJS'
import { ref } from 'vue'
import { computed } from 'vue'
import { Dialog, Toast } from 'vant'
import { euqityOrderList } from '@/api/member'
import { nextTick } from 'vue'
import { getAppVersion } from '@/utils/auth'
import { Decimal } from 'decimal.js'
import { toChineseNum } from '@/utils/utils'
import { bankCardTWOList } from '@/api/bankcard'
import { payProduct, submitPay, chnlSmsSubmit } from '@/api/cashier'
import BillSmsValid from '@/views/cashier/components/BillSMSValid.vue'
import { useUserStore } from '@/stores'
const userStore = useUserStore()

const orderId = ref('')
const productInfo = ref({})
const router = useRouter()
const route = useRoute()
const store = useStore()

const bankCardsData = ref([])
// 顶部会员选择数据
const vipHomeList = ref([])
const vipHomeItem = ref(null)
const bankFirstId = ref(0)
const hasCardTypeList = ref(null)
const billSmsValidRef = ref(null)
const cashiers = ref({})
const bindCardExplainRef = ref(null)
const bindCardExplainCashRef = ref(null)


// 返回------------------------------
const handleGoBack = ()=> {
  if(route.query.from === '/block/newCard') {
    window.__skipNextJumpPage = true
    proxy.$sendMessageToApp('jumpPage', { 
      jumpUrl: route.query.from,
      query: { twoPageBack: true }
    })
  }

  window.history.length > 1 ? router.go(-1) : router.replace('/member')
}


getMemberTwoInfo().then(res => {
  const data = res.data
  // 审核版只显示体验卡
  // if (getAppVersion() === proxy.$global.APP_VERSION_VERIFY) {
  //   data.vipHomeList = data.vipHomeList.filter(
  //     (item) => item.vipPrice.cardType === CARD_TYPE["体验卡"]
  //   );
  //   if (data.hasVip) {
  //     data.vipRecordVO = data.vipRecordVO.filter(
  //       (item) => item.cardType === CARD_TYPE["体验卡"]
  //     );
  //   }
  // }
  // console.log(111, JSON.stringify(data, null, 2));
  // return
  if (data.vipHomeList) {
    if (data.hasVip) {
      hasCardTypeList.value = data.vipRecordVO.sort((a, b) => (a.level - b.level > 0 ? -1 : 1))
      data.vipHomeList = data.vipHomeList.filter(item => {
        return !hasCardTypeList.value
          .map(hasCardTypeItem => hasCardTypeItem.cardType + hasCardTypeItem.partnerChnlId)
          .includes(item.vipPrice.cardType + item.partnerChnlId)
      })
    }
    vipHomeList.value = data.vipHomeList.sort((a, b) => {
      return vipDict[a.vipPrice.cardType].sort - vipDict[b.vipPrice.cardType].sort
    })
    vipHomeList.value.map(item => {
      item.dict = vipDict[item.vipPrice.cardType]
    })
    let cardType = route.query.cardType
    // console.log(111, JSON.stringify(vipHomeList.value, null, 2));
    vipHomeItem.value = vipHomeList.value.find(item =>
      cardType ? item.vipPrice.cardType == cardType : item.dict.default
    )
  }
})
const changeVipHomeItem = item => {
  vipHomeItem.value = item
}

const MemberRightExplainRef = ref(null)
const HideMemberRightExplainBtn = ref(false)
const showMemberRightExplain = showBtn => {
  HideMemberRightExplainBtn.value = showBtn
  MemberRightExplainRef.value.showFn(vipHomeItem.value.dict.cardName)
}

const zhifuMemberRightExplainRef = ref(null)
const HideZhifuMemberRightExplainBtn = ref(false)
const showZhifuMemberRightExplain = showBtn => {
  HideZhifuMemberRightExplainBtn.value = showBtn
  zhifuMemberRightExplainRef.value?.showFn(vipHomeItem.value.dict.cardName)
}

import agreementPopup from '@/components/agreementPopup/index.vue'
const agreement = ref(false)
const agreementPopupRef = ref(null)
const agreementKey = ref('')
const onAgreement = keys => {
  agreementKey.value = keys
  agreementPopupRef.value.show = true
}
// 分期支付前先验证实名/资料
const validateUserFlowForInstallment = () => {
  // 体验卡不做实名校验
  if (vipHomeItem.value.vipPrice.cardType === CARD_TYPE['体验卡']) return true

  if (userStore.info.flow === proxy.$global.USER_FLOW_IDCARD) {
    Dialog.confirm({
      title: '提示',
      message: '请先完成实名认证'
    }).then(() => {
      router.replace('/credit-facilities')
    })
    return false
  } else if (userStore.info.flow === proxy.$global.USER_FLOW_INFO) {
    Dialog.confirm({
      title: '提示',
      message: '请先完善个人信息'
    }).then(() => {
      /* router.replace('/cust-info-result') */
      router.replace('/cust-info-result-two')
    })
    return false
  }

  return true
}


const buy = async () => {
  if (!agreement.value) {
    Toast('请先勾选同意协议')
    return
  }
  //商店弹窗协议
  const goZhifuInstallmentFlow = () => {
    showZhifuMemberRightExplain()
  }

  //渠道实名
  const goInstallmentFlow = () => {
    if (!validateUserFlowForInstallment()) return
    showMemberRightExplain()
  }

  try {
    // false=正式商店；true=渠道引流
    const { data: appVersion } = await version()
    const isOfficialStore = appVersion == false
    const isOpenInstallment = userStore.info.isOpenSelfSpBind === '1'

    // 渠道引流：直接走分期
    if (!isOfficialStore) {
      goInstallmentFlow()
      return
    }

    // 正式商店且不开分期：一次性付款
    if (!isOpenInstallment) {
      goZhifuInstallmentFlow()
      return
    }

    // 正式商店且开分期：弹窗确认
    try {
      await Dialog.confirm({
        title: '提示',
        message: '是否分期支付？',
        confirmButtonText: '先享后付',
        cancelButtonText: '一次性付款'
      })
      goInstallmentFlow()
    } catch {
      goZhifuInstallmentFlow()
    }
  } catch {
    goInstallmentFlow()
  }
}
const alipay = () => {
  proxy.$sendMessageToApp('alipayClient', {
    orderStr: orderId.value,
    type: 'member'
  })
}
import { throttle } from '@/utils/common'
const toBuy = throttle(async billFlag => {
  createMemberTwoOrder({
    productId: vipHomeItem.value.vipPrice.id
  }).then(res => {
    payVipProduct({ orderId: res.data.orderId, billFlag }).then(async res => {
      // 外部会员购买，但是是自家收银台
      orderId.value = res.data.orderId
      productInfo.value = res.data || []
      cashiers.value = productInfo.value?.cashiers[0] || {}
      if (cashiers.value.payType === 'ALIPAY') {
        alipay()
      } else if (cashiers.value.payType === 'QUICKPAY') {
        if (!userStore.info.bindCardFlag) return (bindCardExplainCashRef.value.show = true)
        bankPay()
      } else {
        // 年卡、季卡走这个分支。周卡走上面两个判断
        // 如果没有绑定银行卡 去绑定银行卡
        if (!bankCardsData.value.length) {
          bindCardExplainRef.value.show = true
          return
        }
        if (cashiers.value.existBill) {
          Dialog.confirm({
            title: '提示',
            message: '您有消费分期订单未结清，请还款后再申请!'
          }).then(() => {
            router.replace('/my/bill')
          })
          return
        }
        let productId = cashiers.value?.trials[0].productResponse.productId
        let subProductId = cashiers.value?.trials[0].productResponse.subProductId
        // console.log(111, productId, subProductId);
        submitOrder(productId, subProductId)
      }
    })
  })
})

const bankPay = () => {
  bankCardTWOList({
    pageNum: 1,
    pageSize: 100,
    /*  channelId: cashiers.value?.bankChannelId || '', */
    bankCardType: 'QUICKPAY'
  }).then(res => {
    if (res.data.length > 0) {
      bankFirstId.value = res?.data[0]?.id
      if (cashiers.value?.paySmsFlag === 'Y') {
        // 渠道短验
        const params = {
          payType: cashiers.value?.payType,
          orderId: orderId.value
        }
        if (cashiers.value?.payType === proxy.$global.PAY_TYPE_QUICKPAY) {
          // 快捷
          params.id = res.data[0]?.id || ''
        }
        return
        submitMemberTwoOrder(params).then(res => {
          billSmsValidRef.value.show = true
        })
      } else {
        // 平台短验
        billSmsValidRef.value.show = true
        billSmsValidRef.value.getCode()
      }
    }
    // else{
    //   router.push({
    //     path: "/my/bankcard/add",
    //     query: {
    //       channelId: cashiers.value?.bankChannelId,
    //       type: cashiers.value?.cardBindType,
    //       returnUrl: "/cashier?orderId=" + orderId.value,
    //     },
    //   });
    // }
  })
}

// 发送
const billValidSucc = code => {
  // const cashiers = productInfo.value.cashiers[0]||{};
  const params = {
    payType: cashiers.value.payType,
    orderId: orderId.value,
    verifyCode: code
  }
  if (cashiers.value.paySmsFlag === 'Y') {
    // 通道验证码提交订单
    chnlSmsSubmit(params).then(res => {
      submitPayRoute(params.payType)
    })
  } else {
    if (cashiers.value.payType === proxy.$global.PAY_TYPE_QUICKPAY) {
      // 快捷
      params.id = bankFirstId.value
    }
    // else if ( cashiers.value.payType === proxy.$global.PAY_TYPE_BILLPAY || cashiers.value.payType === proxy.$global.PAY_TYPE_CREDITSALES ) {
    //   if (cashiers.value.financeProductId !== 0) {
    //     // 新消费分期
    //     params.subProductId = subProduct.value;
    //   }
    //   params.productId = periodsChecked.value;
    // } else if (cashiers.value.payType === proxy.$global.PAY_TYPE_MEMBERPAY) {
    //   params.bankCardId = bankFirstId.value;
    //   params.productId = periodsChecked.value;
    //   // 会员
    //   submitMemberTwoOrder(params).then((res) => {
    //     submitPayRoute(params.payType);
    //   });
    //   return;
    // }
    // if (cashiers.value.payType === proxy.$global.PAY_TYPE_CREDITSALES) {
    //   const agreementDict = proxy.$global.agreementDict;
    //   params.keys = [
    //     agreementDict["SIGNATURE_AUTHORIZATION"],
    //     agreementDict["CREDIT_AUTHORIZATION"],
    //     agreementDict["FACE_RECOGNITION"],
    //     agreementDict["CREDIT_SALES"],
    //   ].join(",");
    // }
    submitMemberTwoOrder(params).then(res => {
      // submitPayRoute(params.payType);
      router.push('/paySuccess')
    })
    return
  }
}
const getBankCardList = () => {
  bankCardTWOList({
    pageNum: 1,
    pageSize: 100,
    bankCardType: 'QUICKPAY'
    /* channelId: userStore.info.bankChannelId */
  }).then(res => {
    // console.log('会员购买', JSON.stringify(res.data, null, 2))

    bankCardsData.value = res.data
  })
}

const submitOrder = (productId, subProductId) => {
  submitMemberTwoOrder({
    productId,
    subProductId,
    orderId: orderId.value,
    payType: proxy.$global.PAY_TYPE_MEMBERPAY
  }).then(res => {
    // console.log(111, JSON.stringify(res, null, 2));
    // submitPayRoute(proxy.$global.PAY_TYPE_MEMBERPAY);
    router.push('/paySuccess')
  })
  // 去收银台
  // router.replace(
  //   "/cashier?orderId=" +
  //     orderId +
  //     "&orderSource=" +
  //     proxy.$global.CASHIER_VIP_BUY
  // );
}
// 支付提交后的路由跳转
const submitPayRoute = payType => {
  debugger
  router.replace({
    path: '/pay-result',
    query: {
      orderId: orderId.value,
      state: 'Y',
      type: payType,
      orderSource: proxy.$global.CASHIER_VIP_BUY
    }
  })
}

const toBindCardBill = () => {
  router.push({
    path: '/my/bankcard/addTwo',
    query: {
      /* channelId: userStore.info.bankChannelId, */
      type: userStore.info.cardBindType
    }
  })
}

// 支付宝支付返回结果
const payResult = data => {
  const result = typeof data === 'string' ? JSON.parse(data) : data
  router.replace({
    path: '/pay-result',
    query: {
      orderId: orderId.value,
      state: result.payResult,
      orderSource: proxy.$global.CASHIER_VIP_BUY
    }
  })
}
const getFixPrice = (cardType) => {
  if (cardType === CARD_TYPE['年卡']) {
    return MEMBER_CARD_PRICE.YEAR_CARD * 3;
  } else if (cardType === CARD_TYPE['季卡']) {
    return MEMBER_CARD_PRICE.QUARTER_CARD;
  } else if (cardType === CARD_TYPE['体验卡']) {
    return MEMBER_CARD_PRICE.EXP_CARD;
  }
  return ''
}

const showMoney = (price, days) => {
  let result = ''
  if (price) {
    result = proxy.formatMoney(new Decimal(price).div(days))
  }
  return result
}
const currentDict = computed(() => {
  if (vipHomeItem.value) {
    let result = vipDict[vipHomeItem.value.vipPrice.cardType]
    return result
  } else {
    return 0
  }
})
const NEWCARDList = computed(() => {
  let result = []
  try {
    result = vipHomeItem.value.viewMap.CARD_OPEN_GIFT || []
  } catch (e) {}
  return result
})
const ZEROBUYList = computed(() => {
  let result = []
  try {
    result = vipHomeItem.value.viewMap.ZERO_BUY || []
  } catch (e) {}
  return result
})
const hasBuy = computed(() => {
  if (hasCardTypeList.value && vipHomeItem.value) {
    return hasCardTypeList.value
      .map(item => item.cardType + item.partnerChnlId)
      .includes(vipHomeItem.value.vipPrice.cardType + vipHomeItem.value.partnerChnlId)
  } else {
    return false
  }
})
onMounted(() => {
  getBankCardList()
  proxy.$receiveMessageFromApp('payClient', payResult)
})
</script>

<style lang="scss" scoped>
.member-buy-page {
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  position: relative;
  z-index: 1;
  background: #ebebeb;
  &-content {
    flex: 1;
    overflow-y: auto;
    position: relative;
    .card {
      width: 355px;
      background: #ffffff;
      border-radius: 10px 10px 10px 10px;
      margin: 10px;
      overflow: hidden;
      > .select {
        > .title {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 10px;
          height: 40px;
          > .left {
            width: 60px;
            height: 16px;
            font-size: 15px;
            font-weight: 400;
            color: #212121;
            line-height: 18px;
            flex: 1;
            margin-left: 6px;
          }
          > .right {
            width: 48px;
            height: 15px;
            font-size: 12px;
            font-weight: 500;
            color: #636268;
            line-height: 14px;
          }
          .icon {
            font-size: 10px;
          }
          img {
            width: 25px;
            height: 25px;
          }
        }
        .list {
          overflow: hidden;
          box-sizing: border-box;
          padding: 0 5px;
          margin-bottom: 15px;
          > div {
            display: inline-block;
            width: 33.33%;
            box-sizing: border-box;
            padding: 0 5px;
            .item {
              width: 100%;
              font-size: 12px;
              border-radius: 10px;
              overflow: hidden;
              background-color: rebeccapurple;
              height: 106px;
              background: #fffdfa;
              position: relative;
              z-index: 1;
              background-image: url('@/assets/images/member/buy/Group@4x.png');
              background-size: 100% 100%;
              &.active {
                background: linear-gradient(180deg, #fff2d6 0%, #fff0cc 22%, #ffe9b2 100%);
                background-image: url('@/assets/images/member/buy/Group@3x.png');
                background-size: 100% 100%;
                > .priceWrap {
                  color: #f7321f;
                  .price {
                    color: #f7321f;
                  }
                }
              }
              > .title {
                display: inline-block;
                padding-right: 8px;
                height: 17px;
                background: linear-gradient(90deg, #ff2b11 0%, #ff5e26 63%, #fe7c32 100%);
                border-radius: 8px 8px 8px 0;
                border: 0px solid;
                position: relative;
                left: -10px;
                line-height: 17px;
                text-indent: 15px;
                font-size: 11px;
                color: #ffffff;
              }
              > .desc {
                height: 18px;
                line-height: 18px;
                // background: #fff6e2;
                text-align: center;
                font-size: 15px;
                color: #35231f;
                margin: 7px auto 0;
              }
              > .priceWrap {
                height: 28px;
                margin: 6px auto;
                text-align: center;
                font-size: 14px;
                color: #474747;
                line-height: 27px;
                .price {
                  font-size: 23px;
                  font-weight: 500;
                  font-weight: bold;
                }
                .priceUnit {
                  font-size: 11px;
                  font-weight: 400;
                  color: #666666;
                }
              }
              > .fixPrice{
                padding-right:5px ;
                margin-top: 11px;
                text-align: center;
                font-size: 10px;
                color: #FFFFFF;
              }
            }
          }
        }
        .warn {
          display: flex;
          margin: 0 10px 15px 10px;
          .icon {
            width: 14px;
            min-width: 14px;
            height: 14px;
            line-height: 14px;
            margin-right: 4px;
          }
          .desc {
            font-size: 12px;
            font-weight: normal;
            color: #aaaaaa;
            line-height: 16px;
          }
        }
      }
      > .right {
        padding: 10px 14px;
        > .title {
          font-size: 15px;
          font-weight: 500;
          color: #212121;
          display: flex;
          align-items: center;
          > img {
            width: 25px;
            height: 25px;
          }
          > span {
            margin-left: 6px;
          }
        }
        > .imgType {
          img {
            width: 100%;
          }
          .warn {
            display: flex;
            margin: 10px 10px 15px 10px;
            .icon {
              color: #d33540;
              box-sizing: border-box;
              border: 1px solid #d33540;
              border-radius: 100%;
              text-align: center;
              min-width: 15px;
              height: 15px;
              line-height: 15px;
              width: 15px;
              font-size: 13px;
              margin-right: 5px;
            }
            .desc {
              font-size: 12px;
              font-weight: normal;
              color: #aaaaaa;
              line-height: 16px;
            }
          }
        }
        .listType {
          display: grid;
          grid:
            '. .'
            '. .';
          grid-gap: 5px;
          margin-top: 10px;
          .item {
            border-radius: 10px;
            box-sizing: border-box;
            // padding: 10px;
            width: 160px;
            height: 70px;
            background: #fff9f9;
            display: flex;
            // align-items: center;
            // justify-content: space-between;
            background-size: 100% 100%;

            .image-with-text {
              font-size: 11px;
              width: 44px;
              height: 18px;
              position: relative;
              line-height: 18px;
              background-image: url('@/assets/images/member/buy/Rectangle@2x.png');
              background-size: 100% 100%;
              text-align: center;
            }

            .title {
              width: 39px;
              font-size: 13px;
              font-weight: bold;
              color: #6b301e;
              margin: 10px 0 10px 12px;
              white-space: nowrap;
            }
            .subTitle {
              width: 82px;
              font-size: 10px;
              color: #555555;
              margin: 10px 0 0 12px;
              white-space: nowrap;
            }
          }
          .item:first-child {
            background-image: url('@/assets/images/member/buy/Group1@2x.png');
          }
          .item:nth-child(2) {
            background-image: url('@/assets/images/member/buy/Group2@2x.png');
          }
          .item:nth-child(3) {
            background-image: url('@/assets/images/member/buy/Group3@2x.png');
          }
          .item:last-child {
            background-image: url('@/assets/images/member/buy/Group4@2x.png');
          }
        }
        .listItem {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 8px 15px 8px 12px;
          margin-top: 10px;
          background-image: url('@/assets/images/member/buy/Rectangle2@2x.png');
          background-size: 100% 100%;
          > div {
            display: flex;
            div:first-child {
              height: 28px;
              font-family: Inter, Inter;
              font-weight: bold;
              font-size: 16px;
              color: #6b301e;
              line-height: 28px;
              text-align: center;
              font-style: normal;
              text-transform: none;
            }
            div:last-child {
              height: 28px;
              font-family: Inter, Inter;
              font-weight: 400;
              font-size: 13px;
              color: #89491c;
              line-height: 28px;
              text-align: center;
              font-style: normal;
              text-transform: none;
            }
            img {
              height: 28px;
              margin: 0 8px;
            }
          }
          > img {
            width: 38px;
            height: 38px;
          }
        }
      }
    }

    > .right {
      > .title {
        height: 22px;
        font-size: 18px;
        color: #212121;
        text-align: center;
        text-overflow: ellipsis;
        white-space: nowrap;
        line-height: 22px;
        padding-top: 8px;
        // margin-bottom: 15px;
        // display: flex;
        // justify-content: center;
        // align-items: flex-end;
        // > span:nth-child(1) {
        //   font-size: 18px;
        //   font-weight: 600;
        //   color: #3d4358;
        //   display: inline-block;
        //   position: relative;
        //   z-index: 1;
        //   &::before {
        //     content: '';
        //     position: absolute;
        //     display: block;
        //     width: 100%;
        //     height: 3px;
        //     border-radius: 1.5px;
        //     background: #ff772b;
        //     bottom: -1px;
        //     z-index: -1;
        //   }
        // }
        // > span:nth-child(2) {
        //   margin-left: 3px;
        //   font-size: 12px;
        //   color: #ff772b;
        // }
      }
      > .content {
        margin: 0 auto 10px;
        // width: 345px;
        &.content4 {
          position: relative;
          .btn {
            width: 300px;
            height: 44px;
            line-height: 44px;
            background: #3d3c4a;
            border-radius: 20px 20px 20px 20px;
            font-size: 15px;
            font-weight: 400;
            color: #f8e9d2;
            text-align: center;
            position: absolute;
            top: 151px;
            transform: translateX(-50%);
            left: 50%;
          }
          .top {
            width: 345px;
            height: 210px;
            display: block;
          }
          .title {
            height: 45px;
            line-height: 45px;
            width: 300px;
            border-bottom: 1px dashed #464c64;
            top: 0;
            position: absolute;
            left: 50%;
            transform: translateX(-50%);
            text-align: center;
            font-size: 16px;
            color: #464c64;
          }
          .subTitle {
            width: 300px;
            height: 33px;
            line-height: 18px;
            font-size: 11px;
            color: #3d3c4a;
            top: 55px;
            position: absolute;
            left: 50%;
            transform: translateX(-50%);
            text-align: center;
          }
          .price {
            height: 47px;
            font-size: 35px;
            font-weight: 600;
            color: #000000;
            line-height: 47px;
            top: 84px;
            position: absolute;
            left: 50%;
            transform: translateX(-50%);
            text-align: center;
          }
          .desc {
            height: 14px;
            font-size: 10px;
            color: #3d3c4a;
            line-height: 14px;
            top: 132px;
            position: absolute;
            left: 50%;
            transform: translateX(-50%);
            text-align: center;
          }
          .bottom {
            width: 345px;
            height: 100px;
            display: block;
          }
        }
        > .card {
          // width: 345px;
          background: #ffffff;
          border-radius: 10px;
          padding: 12px 8px 0px 8px;
          box-sizing: border-box;
          overflow: hidden;
          position: relative;
          margin-bottom: 10px;
          background-image: url('@/assets/images/member/buy/Group@2x.png');
          background-size: 100% 100%;
          > .title {
            height: 18px;
            line-height: 18px;
            font-size: 15px;
            font-weight: bold;
            color: #c6400a;
            // margin-left: 3px;
            margin-bottom: 10px;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            display: flex;
            align-items: center;
            > .subTitle {
              height: 16px;
              line-height: 16px;
              font-size: 11px;
              font-weight: 500;
              color: #c6400a;
              // margin-left: 3px;
              // margin-bottom: 16px;
            }
          }
          > .btn {
            position: absolute;
            top: 10px;
            right: 8px;
            width: 50px;
            height: 17px;
            line-height: 16px;
            color: #c6400a;
            // border: 1px solid #464c64;
            border-radius: 5px;
            box-sizing: border-box;
            font-size: 14px;
            display: flex;
            justify-content: center;
            align-items: center;
            // text-align: center;
            > img {
              width: 17px;
              height: 17px;
            }
          }
          > .content {
            margin-bottom: 15px;
            > .imgType {
              width: 100%;
              display: block;
            }
            > .listType {
              > .item {
                text-align: center;
                display: inline-block;
                width: 33%;
                margin-bottom: 15px;
                img {
                  width: 88px;
                  height: 88px;
                  border-radius: 10px;
                  display: inline-block;
                  margin-bottom: 10px;
                }
                .title {
                  height: 19px;
                  line-height: 19px;
                  font-size: 14px;
                  font-weight: 600;
                  color: #555555;
                  overflow: hidden;
                  text-overflow: ellipsis;
                  white-space: nowrap;
                }
                .subTitle {
                  height: 15px;
                  line-height: 15px;
                  font-size: 11px;
                  color: #868686;
                }
              }
            }
            > .slideType {
              box-sizing: border-box;
              display: flex;
              overflow: hidden;
              overflow-x: auto;
              > .item {
                width: 88px;
                text-align: left;
                margin-right: 10px;
                background: #ffffff;
                border-radius: 7px;
                > img {
                  width: 88px;
                  height: 88px;
                  border-radius: 10px;
                  display: inline-block;
                  margin-bottom: 10px;
                }
                .title {
                  height: 19px;
                  line-height: 19px;
                  font-size: 14px;
                  color: #868686;
                  padding-left: 4px;
                  overflow: hidden;
                  text-overflow: ellipsis;
                  white-space: nowrap;
                  margin-bottom: 8px;
                }
                .price {
                  height: 14px;
                  line-height: 14px;
                  font-size: 10px;
                  color: #a8a8a8;
                  padding-left: 4px;
                  text-decoration: line-through;
                  margin-bottom: 4px;
                  overflow: hidden;
                  text-overflow: ellipsis;
                  white-space: nowrap;
                
                }
                .vService {
                  width: 56px;
                  height: 16px;
                  font-size: 9px;
                  font-weight: 500;
                  color: #c6400a;
                  line-height: 16px;
                  text-align: right;
                  padding-right: 4px;
                  background-image: url('@/assets/images/member/buy/vService@2x.png');
                  background-size: 100% 100%;
                }
                .vPrice {
                  height: 17px;
                  line-height: 17px;
                  font-size: 14px;
                  color: #3e3d3d;
                  padding-right: 4px;
                  display: flex;
                  justify-content: flex-end;
                  align-items: center;
                  margin: 3px 0;
                  img {
                    display: block;
                    width: 18px;
                    height: 18px;
                    right: 2px;
                  }
                  span {
                    font-size: 11px;
                  }
                  div {
                    overflow: hidden;
                    text-overflow: ellipsis;
                    white-space: nowrap;
                  }
                }
              }
            }
            > .rightType {
              box-sizing: border-box;
              > .item {
                display: inline-block;
                width: 25%;
                text-align: center;
                img {
                  width: 46px;
                  height: 46px;
                  border-radius: 10px;
                  display: inline-block;
                  margin-bottom: 2px;
                }
                .title {
                  height: 13px;
                  line-height: 13px;
                  font-size: 10px;
                  color: #999999;
                  overflow: hidden;
                  text-overflow: ellipsis;
                  white-space: nowrap;
                }
                .subTitle {
                  height: 15px;
                  line-height: 15px;
                  font-size: 11px;
                  color: #d33540;
                }
              }
            }

            > .bannerType {
              box-sizing: border-box;
              display: grid;
              grid: '. .';
              grid-gap: 10px;
              > .item {
                height: 70px;
                background: #f8f9fe;
                border-radius: 10px 10px 10px 10px;
                padding: 10px;
                box-sizing: border-box;
                position: relative;
                img {
                  width: 53px;
                  height: 53px;
                  border-radius: 10px;
                  display: inline-block;
                  position: absolute;
                  top: 8px;
                  right: 8px;
                }
                .title {
                  height: 17px;
                  font-size: 13px;
                  font-weight: 600;
                  color: #555555;
                  line-height: 17px;
                  position: absolute;
                  top: 17px;
                  overflow: hidden;
                  text-overflow: ellipsis;
                  white-space: nowrap;
                }
                .subTitle {
                  height: 15px;
                  font-size: 11px;
                  color: #d33540;
                  line-height: 15px;
                  position: absolute;
                  top: 40px;
                  > span {
                    font-style: italic;
                  }
                }
              }
            }
          }
          .titleAlias,
          .subTitleAlias,
          .btnAlias {
            color: #694b25 !important;
          }
          .vServiceAlias {
            color: #dc7a0f !important;
            background-image: url('@/assets/images/member/buy/vService2@2x.png') !important;
          }
        }
        > .card:last-child {
          background-image: url('@/assets/images/member/buy/Group5@2x.png');
        }
      }
    }
  }
  > .btnWrap {
    overflow: hidden;
    // background: #fff;
    height: 111px;
    background: linear-gradient(180deg, #e2b681 1%, #ffe2bf 9%, #ffffff 37%, #ffffff 82%);
    box-shadow: inset 0px 1px 0px 0px #ffdb83;
    border-radius: 20px 20px 0 0;
    z-index: 2;
    .btn {
      width: 351px;
      height: 48px;
      margin: 20px auto 10px auto;
      // background: #3b4054;
      background: linear-gradient(91deg, #996425 0%, #56330d 100%);
      border-radius: 35px;
      font-size: 15px;
      color: #ffffff;
      line-height: 48px;
      text-align: center;
      position: relative;
      font-family: Inter, Inter;
      font-weight: bold;
      .desc {
        display: block;
        background: #d33540;
        border-radius: 12.5px 12.5px 0px 12.5px;
        height: 25px;
        padding: 0 10px;
        font-size: 13px;
        color: #ffffff;
        line-height: 25px;
        position: absolute;
        left: 8px;
        top: -15px;
      }
    }
    .checkbtn {
      width: 345px;
      margin: 10px auto;
      // padding-bottom: 10px;
      font-size: 12px;
      .agreement {
        color: #996425;
      }
    }
  }
}
</style>
