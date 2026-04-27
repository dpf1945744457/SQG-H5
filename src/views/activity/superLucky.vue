<template>
  <navigation-bar
    pageName="幸运锦鲤"
    :is-back="true">
  </navigation-bar>

  <div class="page-content">
    <img
      src="@/assets/images/activity/9c348b82dc3b70dc16d3ac1007cfe042@2x.png"
      alt="" />
    <div class="lucky-content-box">
      <div class="lucky-content-main">
        <div class="lucky-img-box">
          <img
            src="@/assets/images/activity/Union@2x.png"
            alt=""
            class="line-img" />
          <div class="time-box">
            活动时间：{{ acStartTime }}-{{ acEndTime }}
          </div>
        </div>
        <img
          src="@/assets/images/activity/Frame276@2x.png"
          alt=""
          class="coin-img" />
        <div class="rule-box">
          <div class="rule-text">活动规则：</div>
          <img
            src="@/assets/images/activity/Group4378@2x.png"
            alt=""
            class="text-img" />
          <div class="line-box"></div>
        </div>
        <!-- <div>活动时间：2024年12月1日-12日</div> -->
        <div class="desc-box">
          <img
            src="@/assets/images/activity/Frame@2x.png"
            alt=""
            class="desc-img" />
          点击页面下方“立即参与”按钮可参加此次活动；
        </div>
        <div class="desc-box">
          <img
            src="@/assets/images/activity/Frame@2x.png"
            alt=""
            class="desc-img" />
          {{
            appVersion === 'VERIFY'
              ? `在${activityInfo?.countdown}分钟内成功开通年卡会员并支付会员费`
              : `在${activityInfo?.countdown}分钟内开通年卡会员，领取入会礼品并成功支付首期会员费用；`
          }}
        </div>
        <div
          class="desc-box"
          v-if="appVersion !== 'VERIFY'">
          <img
            src="@/assets/images/activity/Frame@2x.png"
            alt=""
            class="desc-img" />
          {{
            `已开通年卡会员的用户，点击“立即参与”后在${activityInfo?.countdown}分钟内成功支付首期会员费用;`
          }}
        </div>
        <div class="desc-box">
          <img
            src="@/assets/images/activity/Frame@2x.png"
            alt=""
            class="desc-img" />
          除免费领取入会礼外，可额外获得限时锦鲤大奖一份；
        </div>
        <div class="desc-box">
          <img
            src="@/assets/images/activity/Frame@2x.png"
            alt=""
            class="desc-img" />
          为确保能成功领取奖品，请先添加收货地址；
        </div>
      </div>
    </div>
    <div class="prize-box">
      <div class="prize-text-box">
        <img
          src="@/assets/images/activity/Group4378@2x.png"
          alt=""
          class="text-img" />
        <div class="prize-text-title">奖品信息：</div>
      </div>
      <div class="prize-desc">
        锦鲤大奖:价值299元 爱登堡Edenbo 时尚体闲双肩包
        <span style="color: #f63234">(仅限赠送一个)</span><br />
        颜色随机，产品尺寸：340*225*130mm；
      </div>
      <div class="gift-box">
        <div class="gift-main">
          <div class="gift-img-box">
            <img
              src="@/assets/images/activity/主图0021@2x.png"
              alt=""
              class="gift-img" />
          </div>
          <div class="gift-desc">黄色</div>
        </div>
        <div class="gift-main">
          <div class="gift-img-box">
            <img
              src="@/assets/images/activity/主图0031@2x.png"
              alt=""
              class="gift-img" />
          </div>
          <div class="gift-desc">蓝色</div>
        </div>
        <div class="gift-main">
          <div class="gift-img-box">
            <img
              src="@/assets/images/activity/主图0041@2x.png"
              alt=""
              class="gift-img" />
          </div>
          <div class="gift-desc">黑色</div>
        </div>
        <div class="gift-main">
          <div class="gift-img-box">
            <img
              src="@/assets/images/activity/主图0011@2x.png"
              alt=""
              class="gift-img" />
          </div>
          <div class="gift-desc">红色</div>
        </div>
      </div>
    </div>
    <div class="btn-box">
      <van-button
        round
        class="btn"
        style="width: 100%"
        v-if="getAppVersion() === 'VERIFY'"
        @click="handleVerifySubmit"
        >{{
          joinStatus === 'NON'
            ? '立即参与'
            : joinStatus === 'JOIN'
            ? '立即开通'
            : '查看结果'
        }}</van-button
      >
      <van-button
        round
        class="btn"
        style="width: 100%"
        @click="handleOfficialSubmit"
        v-if="getAppVersion() === 'OFFICIAL'"
        >{{
          joinStatus === 'NON'
            ? '立即参与'
            : joinStatus === 'JOIN'
            ? '立即开通'
            : joinStatus === 'WAIT'
            ? '继续完成任务'
            : '查看结果'
        }}</van-button
      >
    </div>
  </div>

  <!-- 会员弹框页面 -->
  <MemberRightExplain
    ref="MemberRightExplainRef"
    :hideBtn="false"></MemberRightExplain>
</template>
<script setup>
import MemberRightExplain from '@/views/activity/components/memberRightExplainAct.vue';
import { onMounted } from 'vue';
import { getConfing } from '@/api/base';
import { getAppVersion } from '@/utils/auth';
import { getAddressGift } from '@/api/member';
import { getDefaultAddr } from '@/api/customer.js';
import {
  getLuckcyKioDetail,
  submitLuckcyKio,
  getLuckcyKioSuccess,
} from '@/api/activity.js';
const router = useRouter();
const MemberRightExplainRef = ref(null);
const HideMemberRightExplainBtn = ref(false);
const timeLuckyEnd = ref(0);
const appVersion = ref('OFFICIAL');
const { proxy } = getCurrentInstance();
const isDefaultAddress = ref(false);
const activityInfo = ref({});
const acEndTime = ref('');
const acStartTime = ref('');
const joinStatus = ref('');

onMounted(async () => {
  await getAcitivityInfo();
  await getDefaultAddress();
  appVersion.value = getAppVersion();

  proxy.$receiveMessageFromApp('refreshWebView', async function (data) {
    if (data) {
      isDefaultAddress.value = true;
    } else {
      isDefaultAddress.value = false;
    }
  });
  const configRes = await getConfing({ key: proxy.$global.Lucky_Koi });
  timeLuckyEnd.value = configRes?.data[0]?.configValue;
});

// 后端传的时间戳，前端转成年月日时分秒
const formatTimestamp = (timestamp) => {
  // 创建日期对象
  const date = new Date(timestamp);

  // 获取各个部分并格式化
  const year = date.getFullYear(); // 获取年份
  const month = String(date.getMonth() + 1).padStart(2, '0'); // 获取月份 (0-11)
  const day = String(date.getDate()).padStart(2, '0'); // 获取日期
  const hours = String(date.getHours()).padStart(2, '0'); // 获取小时
  const minutes = String(date.getMinutes()).padStart(2, '0'); // 获取分钟
  const seconds = String(date.getSeconds()).padStart(2, '0'); // 获取秒

  // 返回格式化的字符串
  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
};

// 活动开始时间结束时间截取日期
const formatDate = (dateTimeString) => {
  // 使用字符串分割方法
  let datePart = dateTimeString.split(' ')[0]; // 获取日期部分
  let [year, month, day] = datePart.split('-'); // 分别获取年、月、日
  // 返回格式化的字符串
  return `${year}年${parseInt(month)}月${parseInt(day)}日`;
};

const getAcitivityInfo = async () => {
  const res = await getLuckcyKioDetail({ flag: 'query' });
  activityInfo.value = res.data;
  joinStatus.value = res.data.status;
  acEndTime.value = formatDate(formatTimestamp(res.data.acEndTime));
  acStartTime.value = formatDate(formatTimestamp(res.data.acStartTime));
};
const getDefaultAddress = async () => {
  try {
    const { data } = await getDefaultAddr();
    if (Object.keys(data).length === 0) {
      isDefaultAddress.value = false;
    } else {
      isDefaultAddress.value = true;
    }
  } catch (error) {
    console.log('error', error);
  }
};
const handleVerifySubmit = async () => {
  if (!isDefaultAddress.value) {
    proxy.$toAddressAdd();
    await getDefaultAddress();
    return;
  }
  if (joinStatus.value === 'NON') {
    handleClickLuckcyKio();
    return;
  }
  if (joinStatus.value === 'JOIN') {
    //弹出年卡会员购买
    showMemberRightExplain();
    return;
  }
  if (joinStatus.value === 'FINISH') {
  }
  if (
    joinStatus.value === 'OVER' ||
    joinStatus.value === 'FINISH' ||
    joinStatus.value === 'END'
  ) {
    // 未完成/已经完成/已结束
    router.push({
      path: '/result/success',
      query: {
        joinStatus: joinStatus.value,
        orderId: activityInfo.value.orderId,
      },
    });
    return;
  }
};
const handleClickLuckcyKio = async () => {
  const res = await submitLuckcyKio({ eleId: activityInfo.value.id });
  if (res) {
    await getAcitivityInfo();
    if (activityInfo.value.cardType !== 'YEAR_CARD') {
      showMemberRightExplain();
      return;
    }

    if (getAppVersion() === 'OFFICIAL') {
      proxy.$sendMessageToApp('runJS', {
        effect: '/limit',
        func: 'runJS_reloadPage()',
      });
    }

    proxy.$sendMessageToApp('runJS', {
      effect: '/my,/member,/goods/classify',
      func: 'runJS_reloadPage()',
    });
  }
};
const handleOfficialSubmit = async () => {
  if (!isDefaultAddress.value) {
    proxy.$toAddressAdd();
    getDefaultAddress();
    return;
  }
  if (joinStatus.value === 'NON') {
    handleClickLuckcyKio();
    return;
  }
  if (joinStatus.value === 'JOIN') {
    //弹出年卡会员购买
    showMemberRightExplain();
    return;
  }
  if (joinStatus.value === 'WAIT') {
    // 正式版去继续完成任务
    router.push({ path: '/my/bill', query: { isLuckyDog: true } });
    return;
  }
  if (joinStatus.value === 'FINISH') {
    const res = await getLuckcyKioSuccess({ eleId: activityInfo.value.id });
    if (res.data.status === 'SUCCESS') {
      router.push({
        path: '/result/success',
        query: { joinStatus: res.data.status, orderId: res.data.orderId },
      });
    }
    await getAcitivityInfo();
    return;
  }
  if (joinStatus.value === 'OVER') {
    // 未完成/已经完成/已结束
    router.push({
      path: '/result/success',
      query: {
        joinStatus: joinStatus.value,
        orderId: activityInfo.value.orderId,
      },
    });
    return;
  }
  if (joinStatus.value === 'SUCCESS') {
    // 未完成/已经完成/已结束
    router.push({
      path: '/result/success',
      query: {
        joinStatus: joinStatus.value,
        orderId: activityInfo.value.orderId,
      },
    });
    return;
  }
};

const showMemberRightExplain = (showBtn) => {
  HideMemberRightExplainBtn.value = showBtn;
  MemberRightExplainRef.value.show = true;
};
const handleSubmit = () => {
  //弹出年卡会员购买
  showMemberRightExplain();
  // 去结果页
  // router.push('/result/success')
  // 正式版去继续完成任务
  // router.push({ path: "/my/bill", query: { isLuckyDog: true } });
};
</script>
<style lang="scss" scoped>
.page-content {
  overflow-y: auto;
  width: 100%;
  height: calc(100vh - 88px);
  // margin-top: -10px;
  background: linear-gradient(165deg, #f83134 70%, #ca0e0d 100%);
  > img {
    width: 100%;
  }
  .lucky-content-box {
    margin: 15px 20px;
    .lucky-content-main {
      position: relative;
      background-color: #fff;
      padding: 0 15px 30px 15px;
      font-size: 14px;
      border-radius: 8px 8px 8px 8px;
      .lucky-img-box {
        width: 100%;
        text-align: center;
        position: relative;
        .time-box {
          position: absolute;
          top: 48%;
          left: 8px;
          color: #ffffff;
          font-weight: 500;
          transform: translateY(-50%);
          font-size: 14px;
        }
        .line-img {
          width: 300px;
          height: 40px;
        }
      }
      .coin-img {
        width: 46px;
        height: 46px;
        position: absolute;
        right: -10px;
      }
      .rule-box {
        margin-bottom: 12px;
        position: relative;
        .rule-text {
          position: absolute;
          top: 50%;
          color: #fff;
          font-size: 12px;
          left: 10px;
        }
        .text-img {
          width: 70px;
          height: 24px;
          margin-top: 14px;
        }
      }
    }
  }
  .desc-box {
    color: #333333;
    font-weight: 500;
    font-size: 14px;
    line-height: 16px;
    display: flex;
    align-items: flex-start;
    margin-bottom: 10px;
    .desc-img {
      width: 14px;
      height: 14px;
      margin-right: 5px;
    }
  }
  .prize-box {
    margin: 16px 20px 85px 20px;
    position: relative;
    background-color: #fff;
    padding: 0 10px 10px 10px;
    font-size: 14px;
    border-radius: 8px 8px 8px 8px;
    padding: 0 15px 10px 15px;
    .prize-box-top {
      width: 100%;
      text-align: center;
      position: relative;
      .line-img {
        width: 261px;
      }
      .prize-box-time {
        position: absolute;
        top: 50%;
        left: 32px;
        font-size: 12px;
        transform: translateY(-50%);
        color: #fff;
        font-weight: 500;
      }
    }
    .prize-desc {
      font-weight: 500;
      color: #333333;
      font-size: 14px;
      line-height: 18px;
    }
    .prize-text-box {
      position: relative;
      margin-bottom: 10px;
      .text-img {
        width: 70px;
        height: 24px;
        margin-top: 14px;
      }
      .prize-text-title {
        font-size: 12px;
        color: #fff;
        transform: translateY(-50%);
        position: absolute;
        top: 66%;
        left: 10px;
      }
    }
    .gift-box {
      display: flex;
      margin-top: 10px;
      .gift-main {
        .gift-img-box {
          display: flex;
          align-items: center;
          justify-content: center;
          margin-right: 17px;
          width: 62px;
          height: 72px;
          background: #fff1ee;
          box-shadow: inset 0px 0px 2px 0px #ec4837;
          border-radius: 6px 6px 6px 6px;
          border: 1px solid #fe7858;
          .gift-img {
            width: 38px;
            height: 62px;
            line-height: 72px;
          }
        }
        .gift-desc {
          width: 62px;
          text-align: center;
          margin-top: 10px;
          color: #666666;
          font-size: 12px;
        }
      }
    }
  }
}
.btn-box {
  width: 100%;
  padding: 10px 15px;
  box-sizing: border-box;
  background-color: #fff;
  bottom: 0px;
  position: fixed;
  .btn {
    height: 50px;
    color: #fff;
    font-size: 18px;
    background-color: rgba(231, 86, 13, 1);
    border: unset;
  }
}
</style>
