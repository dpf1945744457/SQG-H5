<template>
  <div class="page">
    <navigation-bar class="top_nav" :isLine="false" :isBack="true" />
    <div class="content">
      <div class="title">额度</div>
      <div class="desc">
        <span>易申请</span>
        <span>审批快</span>
        <span>利率低</span>
      </div>
      <div class="amount">
        <div class="title">
          {{
            quotaData && (quotaData.creditStatus === 'SUCC' || quotaData.creditStatus === 'PASS')
              ? '可用额度（元）'
              : '最高额度（元）'
          }}
        </div>
        <div class="value">
          {{
            quotaData && (quotaData.creditStatus === 'SUCC' || quotaData.creditStatus === 'PASS')
              ? formatMoney(quotaData.ultimaConsum, 2)
              : formatMoney(200000, 2)
          }}
        </div>
        <div class="desc">额度可在商城直接使用</div>
        <div class="btn">
          <van-button
            block
            round
            color="linear-gradient( 90deg, #FFE7D1 0%, #FFBF8F 100%)"
            @click="goNext"
            >{{ statusName }}</van-button
          >
        </div>
        <div class="tips">注：额度由第三方提供，最终审批金额以持牌机构审核为准！</div>
      </div>
      <van-notice-bar scrollable class="notice" left-icon="volume">
        逾期将上报人行征信、百行征信、失信名单
      </van-notice-bar>
      <div class="vipBlock" @click="router.push('/member?noTab=true')">
        <div class="title">闪趣购会员专享福利</div>
        <div class="sub_title">
          <div class="left">年卡会员</div>
          <div class="right">先享后付，开通即享优惠 <van-icon name="arrow" /></div>
        </div>
        <div class="list">
          <div class="item">
            <div class="left">
              <div class="title">入会礼</div>
              <div class="desc1">免费领</div>
              <div class="desc2">超值大放送</div>
            </div>
            <div class="right">
              <img src="@/assets/images/member/buy/1211@2x.png" alt="" />
            </div>
          </div>

          <div class="item">
            <div class="left">
              <div class="title">0元购</div>
              <div class="desc1">好物购不停</div>
              <div class="desc2">只需支付邮费</div>
            </div>
            <div class="right">
              <img src="@/assets/images/member/buy/1259@2x.png" alt="" />
            </div>
          </div>

          <div class="item">
            <div class="left">
              <div class="title">全场98折</div>
              <div class="desc1">享折扣</div>
              <div class="desc2">预计可省¥888</div>
            </div>
            <div class="right">
              <img src="@/assets/images/member/buy/1289@2x.png" alt="" />
            </div>
          </div>

          <div class="item">
            <div class="left">
              <div class="title">生活特权</div>
              <div class="desc1">上万商品</div>
              <div class="desc2">放心购 更低价</div>
            </div>
            <div class="right">
              <img src="@/assets/images/member/buy/1260@2x.png" alt="" />
            </div>
          </div>
        </div>
      </div>

      <div class="CategorySwiperList">
        <CategorySwiperList id="limit-f" offsetTop="2.15rem" />
      </div>
    </div>

    <member-popup ref="memberPopupRef" scene-code="FLOW" @cancel="memberCancel"></member-popup>
    <credit-loading ref="loadingRef" />
    <refuse-popup
      v-if="quotaData && quotaData.allowTime"
      ref="refusePopupRef"
      :allow-time="quotaData.allowTime"
    />
  </div>
</template>

<script setup>
import { getAdList } from '@/api/base'
import NavigationBar from '@/components/NavigationBar'
import MemberPopup from '@/components/MemberPopup'
import CreditLoading from '@/components/CreditLoading'
import RefusePopup from '@/views/cashier/components/RefusePopup'
import { listProduct } from '@/api/product'
import { Toast } from 'vant'
import { creditQuota2, getProductQuota } from '@/api/customer'
import CategorySwiperList from '@/components/categorySwiperList/index.vue'
import { onMounted } from 'vue'
import { useUserStore } from '@/stores'
const userStore = useUserStore()
const store = useStore()

const route = useRoute()

const { proxy } = getCurrentInstance()
const router = useRouter()
const productList = ref([])
let productCheck = {}
const memberPopupRef = ref(null)
const refusePopupRef = ref(null)
const loadingRef = ref(null)
const quotaData = ref(null)
onMounted(() => {
  if (userStore.info) {
    // if (localStorage.getItem(proxy.$global.LOCAL_CREDIT_PRODUCT)) {
    // 指定产品授信
    creditQuota2({
      requestType: 'query',
      // id: localStorage.getItem(proxy.$global.LOCAL_CREDIT_PRODUCT),
      id: proxy.$global.CONSUME_INSTALMENT_PRODUCT
    }).then(res => {
      quotaData.value = res.data
    })
    // } else {
    //   getProductQuota({ productType: "CONSUME" }).then((res) => {
    //     creditQuota2({
    //       requestType: "query",
    //       id: res.data[0].productId,
    //     }).then((res) => {
    //       quotaData.value = res.data;
    //     });
    //   });
    // }
  }
})

const statusName = computed(() => {
  return !userStore.info
    ? '去登录'
    : userStore.info.flow !== proxy.$global.USER_FLOW_FINISH
    ? '去实名认证'
    : !quotaData.value || !quotaData.value.creditStatus
    ? '激活额度'
    : quotaData.value.creditStatus == 'NON'
    ? '激活额度'
    : quotaData.value.creditStatus == 'NON' && new Date().getTime() >= quotaData.value.allowTime
    ? '重新申请'
    : quotaData.value.creditStatus == 'FAIL' && new Date().getTime() < quotaData.value.allowTime
    ? '审核未通过'
    : quotaData.value.creditStatus == 'APPLY' || quotaData.value.creditStatus == 'VERIFY'
    ? '申请审核中'
    : quotaData.value.creditStatus == 'SUCC' || quotaData.value.creditStatus == 'PASS'
    ? '去使用'
    : '未知异常'
})
// 去申请
const goNext = () => {
  if (statusName.value == '去登录') {
    proxy.appLogin()
  } else if (statusName.value == '去实名认证') {
    if (userStore.info.flow === proxy.$global.USER_FLOW_FINISH) {
      return false
    } else if (userStore.info.flow === proxy.$global.USER_FLOW_IDCARD) {
      router.push('/credit-facilities')
    } else if (userStore.info.flow === proxy.$global.USER_FLOW_INFO) {
      router.push('/cust-info-result')
    }
  } else if (statusName.value == '激活额度' || statusName.value == '重新申请') {
    loadingRef.value.show = true
    // creditQuota2({
    //   requestType: "credit",
    //   id: quotaData.value.productId,
    // }).then((res) => {
    //   setTimeout(() => {
    //     loadingRef.value.show = false;
    //     getProductQuota({ productType: "CONSUME" }).then((res) => {
    //       quotaData.value = res.data[0];
    //     });
    //   }, 1500);
    // });
    creditQuota2({
      requestType: 'credit',
      id: proxy.$global.CONSUME_INSTALMENT_PRODUCT
    }).then(res => {
      setTimeout(() => {
        loadingRef.value.show = false
        creditQuota2({
          requestType: 'query',
          id: proxy.$global.CONSUME_INSTALMENT_PRODUCT
        }).then(res => {
          quotaData.value = res.data
        }, 1500)
        // getProductQuota({ productType: "CONSUME" }).then((res) => {
        //   quotaData.value = res.data[0];
        // });
      }, 1500)
    })
    proxy.$sendMessageToApp('runJS', {
      effect: '/limit',
      func: 'runJS_reloadPage()'
    })
  } else if (statusName.value == '审核未通过') {
    refusePopupRef.value.show = true
  } else if (statusName.value == '申请审核中') {
    Toast('申请审核中！')
  } else if (statusName.value == '去使用') {
    // router.push("/my/gift-bag");
    document.querySelector('#limit-f').scrollIntoView({
      behavior: 'smooth' // 滚动的行为，这里使用平滑滚动
    })
  }
}

// 弹框检验、
const memberCheck = product => {
  productCheck = product
  const result = memberPopupRef.value.memberCheck()
  if (!result) {
    // 无需弹框
    proxy.$productRouter(product)
  }
}
// 暂不开通会员
const memberCancel = () => {
  proxy.$productRouter(productCheck)
}
const onBackClick = () => {
  router.replace('/')
}
</script>

<style lang="scss" scoped>
.page {
  width: 100%;
  height: 100%;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  > .top_nav {
    height: 81px;
    box-sizing: border-box;
    position: relative;
    z-index: 1;
    background: unset;
    &::before {
      content: '';
      left: 0;
      top: 0;
      position: absolute;
      width: 375px;
      height: 81px;
      background: linear-gradient(180deg, rgba(238, 200, 165, 1) 0%, rgba(238, 200, 165, 0.6) 100%);
      background-size: cover;
      z-index: -1;
    }
    &::after {
      content: '';
      left: 0;
      top: 0;
      position: absolute;
      width: 375px;
      height: 81px;
      background: url('@/assets/images/limit/蒙版组1372@2x.png') no-repeat;
      background-size: cover;
      z-index: -1;
    }
  }
  .content {
    flex: 1;
    overflow-y: auto;
    position: relative;
    z-index: 1;
    padding-bottom: 80px;
    &::before {
      content: '';
      left: 0;
      top: 0;
      position: absolute;
      width: 375px;
      height: calc(300px - 81px);
      background: linear-gradient(180deg, rgba(238, 200, 165, 0.6) 0%, rgba(238, 200, 165, 0) 100%);
      z-index: -1;
    }
    &::after {
      content: '';
      left: 0;
      top: 0;
      position: absolute;
      width: 375px;
      height: calc(180px - 81px);
      background: url('@/assets/images/limit/蒙版组1372@2x.png') no-repeat bottom;
      background-size: cover;
      z-index: -1;
    }
    > .title {
      height: 30px;
      font-family: LiSu, LiSu;
      font-weight: 400;
      font-size: 30px;
      color: #57250e;
      line-height: 30px;
      text-align: left;
      font-style: normal;
      text-transform: none;
      margin-left: 20px;
    }
    > .desc {
      width: 200px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 5px;
      margin-left: 20px;
      > span {
        font-family: Segoe UI, Segoe UI;
        font-weight: 400;
        font-size: 13px;
        color: #af5d27;
        height: 16px;
        line-height: 16px;
        text-align: left;
        font-style: normal;
        text-transform: none;
        display: flex;
        align-items: center;
        &::before {
          content: '';
          display: inline-block;
          width: 18px;
          height: 18px;
          background: url('@/assets/images/limit/蒙版组1373@2x.png') no-repeat;
          background-size: 100% 100%;
          margin-right: 5px;
        }
      }
    }
    > .amount {
      margin: 15px 10px 0;
      width: 355px;
      height: 260px;
      background: #ffffff;
      border-radius: 10px 10px 10px 10px;
      position: relative;
      z-index: 1;
      overflow: hidden;
      &::before {
        content: '';
        position: absolute;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(180deg, #f9eadc 0%, rgba(255, 255, 255, 0) 100%);
        width: 351px;
        height: 258px;
        border-radius: 10px 10px 10px 10px;
        opacity: 0.8;
        z-index: -1;
      }
      &::after {
        content: '';
        position: absolute;
        left: 50%;
        top: 0;
        transform: translateX(-50%);
        background: url('@/assets/images/limit/蒙版组1362@2x.png') no-repeat;
        background-size: 100% 100%;
        width: 159px;
        height: 168px;
        border-radius: 10px 10px 10px 10px;
        opacity: 0.8;
        z-index: -1;
      }

      text-align: center;
      > .title {
        margin-top: 32px;
        height: 21px;
        font-family: Segoe UI, Segoe UI;
        font-weight: bold;
        font-size: 16px;
        color: #af5d27;
        line-height: 21px;
        font-style: normal;
        text-transform: none;
      }
      > .value {
        margin-top: 24px;
        height: 42px;
        font-family: Bahnschrift, Bahnschrift;
        font-weight: 400;
        font-size: 42px;
        color: #1c2a39;
        line-height: 42px;
        font-style: normal;
        text-transform: none;
      }
      > .desc {
        margin-top: 19px;
        height: 16px;
        font-family: PingFangSC-Regular, PingFangSC-Regular;
        font-weight: normal;
        font-size: 13px;
        color: #666666;
        line-height: 16px;
        font-style: normal;
        text-transform: none;
      }
      > .btn {
        margin: 12px 12px 0;
        :deep(.van-button__text) {
          color: #1c2a39 !important;
        }
      }
      > .tips {
        margin-top: 7px;
        height: 15px;
        font-family: Segoe UI, Segoe UI;
        font-weight: normal;
        font-size: 12px;
        color: #9a9a9a;
        line-height: 15px;
        font-style: italic;
        text-transform: none;
      }
    }
    > .vipBlock {
      margin: 10px 10px 0;
      width: 355px;
      height: 266px;
      background: url('@/assets/images/limit/组2043@2x.png') no-repeat;
      background-size: 100% 100%;
      overflow: hidden;
      > .title {
        margin-top: 8px;
        margin-left: 20px;
        height: 19px;
        font-family: Microsoft YaHei, Microsoft YaHei;
        font-weight: 400;
        font-size: 14px;
        color: #eddfc9;
        line-height: 19px;
        font-style: normal;
        text-transform: none;
      }
      > .sub_title {
        display: flex;
        margin: 15px 15px 0;
        justify-content: space-between;
        align-items: center;
        > .left {
          height: 19px;
          font-family: Microsoft YaHei, Microsoft YaHei;
          font-weight: bold;
          font-size: 14px;
          color: #1c2a39;
          line-height: 19px;
          font-style: normal;
          text-transform: none;
        }
        > .right {
          height: 16px;
          font-family: Microsoft YaHei, Microsoft YaHei;
          font-weight: 400;
          font-size: 12px;
          color: #af5d27;
          line-height: 16px;
          font-style: normal;
          text-transform: none;
        }
      }
      > .list {
        margin: 10px 5px 5px;
        display: grid;
        grid:
          '. .'
          '. .';
        grid-gap: 5px;
        > .item {
          width: 170px;
          height: 76px;
          background: linear-gradient(293deg, #fcf9f3 0%, #f8d7b2 100%);
          border-radius: 10px 10px 10px 10px;
          display: flex;
          align-items: center;
          padding: 0 5px 0 10px;
          box-sizing: border-box;
          > .left {
            height: 66px;
            flex: 1;
            display: flex;
            flex-direction: column;
            justify-content: space-around;
            .title {
              height: 22px;
              font-family: Microsoft YaHei, Microsoft YaHei;
              font-weight: 400;
              font-size: 17px;
              color: #7b4108;
              line-height: 22px;
              text-align: left;
              font-style: normal;
              text-transform: none;
            }
            .desc1 {
              height: 16px;
              font-family: Microsoft YaHei, Microsoft YaHei;
              font-weight: 300;
              font-size: 13px;
              color: #7b4108;
              line-height: 16px;
              text-align: left;
              font-style: normal;
              text-transform: none;
            }
            .desc2 {
              height: 13px;
              font-family: Microsoft YaHei, Microsoft YaHei;
              font-weight: 300;
              font-size: 10px;
              color: #df9a60;
              line-height: 13px;
              text-align: left;
              font-style: normal;
              text-transform: none;
            }
          }
          > .right {
            width: 66px;
            height: 66px;
            background: rgba(255, 255, 255, 0.4);
            border-radius: 5px 5px 5px 5px;
            position: relative;
            z-index: 1;
            display: flex;
            justify-content: center;
            align-items: center;
            > img {
              width: 54px;
              height: 54px;
            }
          }
        }
      }
    }
  }
}
.CategorySwiperList {
  margin-top: 10px;
  $custom_height: 170px;
  min-height: calc(100vh - #{$custom_height});
}
</style>
