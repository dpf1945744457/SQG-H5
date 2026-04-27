<template>
  <!-- 风险提醒弹框 开始 -->
  <van-popup
    :show="localShow"
    @update:show="handleUpdateShow"
    class="risk_van_popup"
    safe-area-inset-top
    safe-area-inset-bottom
    :close-on-click-overlay="false"
  >
    <div class="risk_popup">
      <div class="popup_title">{{ title }}</div>
      <div class="popup_content">
        <p>
          本平台不会以任何方式向您索要卡密
          相关任何信息，如私自提供造成的损失，平台概不负责。
        </p>
      </div>
      <div class="btn_box">
        <van-button class="btn" round @click="closeRiskPopup">{{
          btnText
        }}</van-button>
      </div>
    </div>
  </van-popup>
  <!-- 风险提醒弹框 end -->
</template>
<script setup>
import { ref, watch } from "vue";
const props = defineProps({
  title: {
    type: String,
    default: "风险提示！",
  },
  content: {
    type: String,
    default:
      "本平台不会以任何方式向您索要卡密相关任何信息，如私自提供造成的损失，平台概不负责。",
  },
  btnText: {
    type: String,
    default: "确定",
  },
  modelValue: {
    type: Boolean,
    default: true,
  },
});

const emit = defineEmits(["update:modelValue", "close"]);

const localShow = ref(props.modelValue);

watch(() => props.modelValue, (newVal) => {
  localShow.value = newVal;
});

const handleUpdateShow = (value) => {
  localShow.value = value;
  emit("update:modelValue", value);
};

// 关闭弹框
const closeRiskPopup = () => {
  localShow.value = false;
  emit("update:modelValue", false);
  emit("close");
};
</script>
<style lang="scss">
.risk_van_popup {
  border-radius: 12px;
}
</style>
<style lang="scss" scoped>
.risk_popup {
  //background: #ffffff;
  background: linear-gradient(182deg, #FF772B 0%, #fff 30%, #ffffff 100%);
  padding: 28px 24px;
  // width: 326px;
  box-sizing: border-box;

  .popup_title {
    position: relative;
    font-size: 24px;
    font-family: Segoe UI-Bold, Segoe UI;
    font-weight: bold;
    color: #363636;
    line-height: 32px;
    padding: 4px 0;
  }

  .popup_content {
    padding: 18px 0 22px 0;

    p {
      font-size: 14px;
      font-family: PingFangSC-Regular-, PingFangSC-Regular;
      font-weight: normal;
      color: #333333;
      line-height: 26px;
    }

    p:first-child {
      margin-top: 0;
    }
  }

  .btn_box {
    text-align: center;
    .btn {
      width: 241px;
      height: 50px;
      background: #FF772B;
      border-radius: 25px;
      font-size: 16px;
      font-family: PingFangSC-Medium-, PingFangSC-Medium;
      font-weight: normal;
      color: #ffffff;
    }

    .btn:disabled {
      background: #dddddd;
    }
  }
}
</style>