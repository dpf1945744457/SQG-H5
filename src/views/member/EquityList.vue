<template>
  <div class="rights-page">
    <navigation-bar pageName="吃喝玩乐" :is-back="true"> </navigation-bar>
    <div class="rights-page-content" v-if="FUNList || MTELMList">
      <div class="card">
        <div class="title">吃喝玩乐 越用越省</div>
        <div class="subTitle">会员半年可省898元起</div>
        <div class="content">
          <div class="rightType">
            <!-- : !hasBuy
            ? proxy.$toast('请先购买会员') -->
            <div
              class="item"
              v-for="item in FUNList"
              :key="item.id"
              @click="
                vipHomeItem.partnerChnlId ==
                proxy.$global.PARTNER_CHANNEL_ID_DICT['及未']
                  ? $funcRouter({
                      funcType: 'OUT',
                      linkTypeValue: hasBuy
                        ? vipHomeItem.homeOutLink
                        : vipHomeItem.vipPrice.linkUrl,
                    })
            
                  : $funcRouter(item,false,hasBuy)
              "
            >
              <img :src="item.image" alt="" />
              <div class="title">{{ item.title }}</div>
              <div class="subTitle">{{ item.desc }}</div>
            </div>
          </div>
        </div>
        <template v-if="MTELMList && Object.keys(MTELMList).length">
          <div class="title">饿了么 美团外卖红包</div>
          <div class="subTitle">会员半年可省898元起</div>
          <div class="content">
            <div class="bannerType">
              <div
                class="item"
                v-for="item in MTELMList"
                :key="item.id"
                @click="
                  vipHomeItem.partnerChnlId ==
                  proxy.$global.PARTNER_CHANNEL_ID_DICT['及未']
                    ? $funcRouter({
                        funcType: 'OUT',
                        linkTypeValue: hasBuy
                          ? vipHomeItem.homeOutLink
                          : vipHomeItem.vipPrice.linkUrl,
                      })
                    : !hasBuy
                    ? proxy.$toast('请先购买会员')
                    : $funcRouter(item)
                "
              >
                <img :src="item.image" alt="" />
                <div class="title">{{ item.title }}</div>
                <div class="subTitle">
                  {{ item.desc }}
                  <!-- 会员价 <span class="vPrice">¥0</span> -->
                </div>
              </div>
            </div>
          </div>
        </template>
      </div>
    </div>

    <div v-if="vipHomeItem && !hasBuy" class="btn" @click="toMemberBuy">
      <div class="desc" v-if="vipDict[vipHomeItem.vipPrice.cardType].btnDesc">
        {{ vipDict[vipHomeItem.vipPrice.cardType].btnDesc }}
      </div>
      立即开通会员
    </div>
  </div>
</template>

<script setup>
import { useUserStore } from '@/stores'
const userStore = useUserStore();
const navBarStyle = {
  color: "#fff",
  background: "#232632",
  border: "none",
};
const titleStyle = {
  color: "#fff",
};

const route = useRoute();
const router = useRouter();
// 顶部权益选择数据
const store = useStore();

const vipHomeList = ref([]);
const vipHomeItem = ref(null);
const hasCardTypeList = ref(null);
const hasBuy = computed(() => {
  if (hasCardTypeList.value && vipHomeItem.value) {
    return hasCardTypeList.value
      .map((item) => item.cardType)
      .includes(vipHomeItem.value.vipPrice.cardType);
  } else {
    return false;
  }
});
const vipRightList = ref([]);
const vipRightItem = ref(null);
import { getMemberInfo } from "@/api/member";
const { proxy } = getCurrentInstance();
const vipDict = proxy.$global.vipDict;
const vipRightTypeDict = proxy.$global.vipRightTypeDict;
getMemberInfo({
  custId: userStore.info ? userStore.info.id : null,
}).then((res) => {
  const data = res.data;
  if (data.vipHomeList) {
    if (data.hasVip) {
      hasCardTypeList.value = data.vipRecordVo;
    }
    vipHomeList.value = data.vipHomeList.sort((a, b) => {
      return (
        vipDict[a.vipPrice.cardType].sort - vipDict[b.vipPrice.cardType].sort
      );
    });
    vipHomeList.value.map((item) => {
      item.dict = vipDict[item.vipPrice.cardType];
      if (hasCardTypeList.value && hasCardTypeList.value.length) {
        item.dict.default =
          item.vipPrice.cardType == hasCardTypeList.value[0].cardType;
        item.dict.invalidTime =
          item.vipPrice.cardType == hasCardTypeList.value[0].cardType
            ? hasCardTypeList.value[0].invalidTime
            : "";
      }
    });
    let cardType = route.query.cardType;
    vipHomeItem.value = vipHomeList.value.find((item) =>
      cardType ? item.vipPrice.cardType == cardType : item.dict.default
    );
    if (
      vipHomeItem.value &&
      vipHomeItem.value.viewMap &&
      vipHomeItem.value.viewMap.RIGHT &&
      vipHomeItem.value.viewMap.RIGHT.length
    ) {
      vipRightList.value = vipHomeItem.value.viewMap.RIGHT;
      vipRightList.value.map(
        (item) => (item.rightType = vipRightTypeDict[item.title])
      );
      let rightId = route.query.rightId;
      vipRightItem.value = vipRightList.value.find((item) =>
        rightId ? item.id == rightId : index == 0
      );
      getImgs();
      scrollToCurrentRight();
    }
  }
});
const scrollToCurrentRight = async () => {
  await nextTick();
  document
    .querySelector("#vipRightItem" + vipRightItem.value.id)
    .scrollIntoView({
      behavior: "smooth",
    });
};

// 图片获取
const imgs = ref({});
const getImgs = async () => {
  let types = ["", "active", "main"];
  let list = vipRightList.value.map((item) => item.rightType);
  types.forEach((type) => {
    list.forEach(async (name) => {
      let imgName = name + type;
      const { default: imgModule } = await import(
        `../../assets/images/member/rights/${imgName}.png`
      );
      imgs.value[imgName] = imgModule;
    });
  });
};

// 写死的数据结构 已经设置字典
let data = ref({
  推荐: {
    desc1: `
            1、季卡/年卡会员可享受商城推荐特权；
            <br>
            2、季卡/年卡会员使用商城额度可享受免息优惠；
            <br>
            3、季卡/年卡会员的商城额度可循环使用。
        `,
    desc2: `
            1、会员有效期内，平台会有精准借款产品推荐，包括持牌小额贷款公司、持牌银行金融分期机构等;
            <br>
            2、会员消费额度可循环使用，请保持良好信誉，如有逾期还款等不良记录，平台有权取消该项特权;
            <br>
            3、消费额度循环次数根据会员等级而定，如: 分期1期产品循环购买3次、6次、12次等;
            <br>
            4、分期产品全部免息，最长分期期数根据实际申请的产品而定;
            <br>
            5、借款服务由第三方提供，本平台只负责向优质会员推荐，最终下款以放款机构的审核为准。
        `,
  },
  精选: {
    desc1: `
            我们的商城，可享受专属分期通道推荐。
        `,
    desc2: `
            1、开通商城会员，即可享受专属分期通道推荐；
            <br>
            2、会员用户可在会员权益页面点击推荐入口申请;
            <br>
            3、借款服务由第三方提供，本平台只负责向优质会员推荐。
        `,
  },
  全场包邮: {
    desc1: `
            会员在商城进行购物时，可享受免邮服务。
        `,
    desc2: `
            1、开通会员，即可享受免邮服务;
            <br>
            2、免邮以免邮券形式或包邮商品形式向用户提供;
            <br>
            3、免邮券30天内有效 (从购买日算起)，此后每月购买日0点自动下发，若当月无此日期，则将于次月1号发放。
        `,
  },
  入会礼: {
    desc1: `
            新开通年卡会员，可免费领取以下入会礼品1次。
        `,
    desc2: `
            1、即日起，新开通的年卡/季卡新会员，可免费领取会员礼品1次，最终礼品以领取页面为准；
            <br>
            2、会员尝鲜礼品需支付相应金额后领取，同时扣减1次免费领取礼品次数;
            <br>
            3、年卡会员费如使用商城消费额度支付随账单还款后陆续安排发放礼品；
            <br>
            4、开通会员且登记礼品收货地址后，如您在15天内未选择礼品，系统将自动为您选择礼品发出，不可退换;
            <br>
            5、登记地址后符合发货要求的礼品订单14天内发货，如14天未发货请联系在线客服；
            <br>
            6、平台有权根据实际情况优化调整礼品内容和会员权益，最终解释权归商城所有。
        `,
  },
  尝鲜礼: {
    desc1: `
            新开通会员，可0元享受尝新礼1次。
        `,
    desc2: `
            1、本活动专区限会员参加，每个用户ID限免费体验1次;
            <br>
            2、活动时间会根据平台上新情况进行调整，以实际活动公布为准;
            <br>
            3、每个活动商品库存有限，先抢先得；
            <br>
            4、下单成功后10个工作日内统一发货；
            <br>
            5、平台有权根据实际情况优化调整礼品内容和改善会员权益，最终解释权归商城所有。
        `,
  },
  "0元购": {
    desc1: `
            新开通年卡/季卡/体验卡会员，可0元购福利
        `,
    desc2: `
            1、即日起新开通的年卡/季卡/体验卡会员，可享受商品0元购福利，支付邮费即可领取 (部分偏远地区除外)；
            <br>
            2、年卡会员可领取25次，季卡会员可领取12次，体验卡会员可领取2次:
            <br>
            3、0元购商品每次下单数量仅可拍1件多拍无效，领取登记后14天内发货，如14天未发货请咨询在线客服；
            <br>
            4、平台有权根据实际情况优化调整礼品内容和改善会员权益，最终解释权归商城所有。
        `,
  },
  安心服务: {
    desc1: `
            年卡新会员，在会员有效期内申请现金借款(会员商城)且审核未通过，可享受本权益1次。
        `,
    desc2: `
            1、本权益仅限在会员有效期内申请现金借款(会员商城)且审核未通过的年卡会员享有，每个身份证号1年内仅可享受本权益1次;
            <br>
            2、本权益为您精选价值超20W的个人综合保险保障，包含重疾险、意外险和事故险等，符合条件的会员用户系统会在个月内自动为你投保，如系统未自动下单会员也可以手动领取，可在权益订单记录查看订单(具体投保结果及保险权益条款以保险公司投保单为准);
            <br>
            3、本保险权益将分为12个月进行投保，每月续保时间与会员费还款时间挂钩，请及时还款，如会员订单已申请售后平台将默认取消保险投保或续保权益;
            <br>
            4、本权益领取后，用户仍可享受爱用年卡会员相关权益;
            <br>
            5、平台有权根据实际情况优化调整礼品内容和会员权益最终解释权归会员商城所有。
        `,
  },
  分期礼包: {
    desc1: `
            会员用户下单享受专属会员价。
        `,
    desc2: `
            1、分期礼包包含手机、耳机、音箱等商品，具体以最终购买的套餐为准;
            <br>
            2、分期礼包支持使用商城消费额度支付，首付低至0元，具体以实际支付为准;
            <br>
            3、会员用户下单享受专属会员价优惠。
        `,
  },
  吃喝玩乐: {
    desc1: `
            会员用户，可享受多种生活权益折扣。
        `,
    desc2: `
            成为会员，可享受更多生活权益折扣，优惠折扣以实际支付为准。
        `,
  },
  返现赚钱: {
    desc1: `
            会员可享旧机回收加价特权。
        `,
    desc2: `
            1、开通会员，可享旧机回收价格加价特权，最高可达回收价格8%;
            <br>
            2、任务达标后请提供旧机回收成功截图及本人手机号至APP在线客服，平台审核通过后7个工作日内返还现金奖励;
            <br>
            3、旧机服务由第三方提供，本平台只负责向优质会员推荐。
        `,
  },
  评级报告: {
    desc1: `
            会员查询个人信用度评级报告费用可享折扣。
        `,
    desc2: `
            1、开通会员，查个人信用度评级报告可享折扣，最低0元;
            <br>
            2、信用查询服务由第三方提供，本平台只负责向优质会员推荐;
            <br>
            3、平台有权根据实际情况优化和改善会员权益，最终解释权归商城所有。
        `,
  },
  旅游权益: {
    desc1: `
            至尊年卡会员尊享曙光水镇旅游权益。
        `,
    desc2: `
            1、成为年卡会员，可尊享曙光水镇权益;
            <br>
            2、曙光水镇权益赠送一张价值562元单人畅玩通票，通票领取后90天内任意时间可消费使用，通票一旦激活后当天内有效，过期作废:通票包含9大项目: 空中漫步、天外飞仙、无动力乐园、水世界、骑骆驼/骑马、蹦床体验馆、船桥、通舫船、乌篷船;
            <br>
            3、会员通过商城APP下单酒店住宿、游乐项目及游艇快艇立享最高7折会员优惠价;
            <br>
            4、曙光水镇的游玩项目均由曙光水镇旅游区提供，会员商城仅提供权益购买核销技术支持;
            <br>
            5、平台有权根据实际情况调整优化权益内容，最终解释权归商城所有。
        `,
  },
});

const toMemberBuy = () => {
  router.push({
    path: "/member/buy",
    query: {
      cardType: vipHomeItem.value.vipPrice.cardType,
    },
  });
};

const FUNList = computed(() => {
  let result = {};
  try {
    result = vipHomeItem.value.viewMap.FUN;
  } catch (e) {}
  return result;
});
const MTELMList = computed(() => {
  let result = {};
  try {
    result = vipHomeItem.value.viewMap.MTELM;
  } catch (e) {}
  return result;
});
</script>

<style lang="scss" scoped>
.rights-page {
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  position: relative;
  z-index: 1;
  background: #f6f7fb;
  overflow: hidden;
  &-content {
    margin: 10px auto;
    width: 345px;
    > .card {
      width: 345px;
      background: #ffffff;
      border-radius: 10px;
      padding: 12px 8px 0px 8px;
      box-sizing: border-box;
      overflow: hidden;
      position: relative;
      margin-bottom: 10px;
      > .title {
        height: 21px;
        line-height: 21px;
        font-size: 16px;
        font-weight: bold;
        color: #555555;
        margin-left: 3px;
        margin-bottom: 2px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      > .subTitle {
        height: 15px;
        line-height: 15px;
        font-size: 11px;
        color: #868686;
        margin-left: 3px;
        margin-bottom: 16px;
      }
      > .btn {
        position: absolute;
        top: 10px;
        right: 8px;
        width: 40px;
        height: 18px;
        line-height: 18px;
        border: 1px solid #464c64;
        border-radius: 5px;
        box-sizing: border-box;
        font-size: 8px;
        text-align: center;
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
            .vPrice {
              height: 16px;
              line-height: 16px;
              font-size: 12px;
              color: #464c64;
              padding-left: 4px;
              display: flex;
              align-items: center;
              img {
                display: block;
                width: 18px;
                height: 18px;
                right: 2px;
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
          grid: ". .";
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
    }
  }
  > .btn {
    width: 345px;
    margin: 20px auto 0px auto;
    height: 50px;
    background: #3b4054;
    border-radius: 25px 25px 25px 25px;
    font-size: 18px;
    color: #f8e9d2;
    line-height: 50px;
    text-align: center;
    position: fixed;
    bottom: 5px;
    left: 50%;
    transform: translateX(-50%);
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
}
</style>
