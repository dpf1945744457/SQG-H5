<template>
  <van-popup :show="localShow" @update:show="handleUpdateShow" round :close-on-click-overlay="false">
    <div class="sms-popup">
      <div class="phone-text">确认手机号</div>
      <div class="tips">已发送验证码短信到</div>
      <div class="phone-hide">{{ phoneFormat(phone) }}</div>
      <van-field v-model="code" placeholder="请输入验证码" type="number" maxlength="6">
        <template #button>
          <van-button v-if="times >= 60" class="sms-btn text-[#1c2a39]" size="small" round type="text" :disabled="!phone"
            @click="getCode">发送验证码</van-button>
          <van-button v-else class="sms-btn text-gray" size="small" round type="text">{{ times }}s</van-button>
        </template>
      </van-field>
      <div class="btn-wrapper">
        <div class="cancel-btn btn" @click="closePopup">取消</div>
        <div class="confirm-btn btn theme-bg" @click="saveInfo">确认</div>
      </div>
    </div>
  </van-popup>
</template>
<script setup>
import { ref, watch } from "vue";
import { Toast } from "vant";
import { phoneFormat } from "@/utils/common";
import { checkPhoneNumber } from '@/utils/utils';
import { smsCode } from '@/api/base';
const emits = defineEmits(["update:show", "save"]);
const props = defineProps({
  show: {
    type: Boolean,
    default: false,
  },
  phone: {
    type: [String, Number],
    default: "",
  },
});

const localShow = ref(props.show);

watch(() => props.show, (newVal) => {
  localShow.value = newVal;
});

const handleUpdateShow = (value) => {
  localShow.value = value;
  emits("update:show", value);
};

// 时间
const times = ref(60);

// 短信验证码
const code = ref("");

// 获取短信验证码
const getCode = () => {
  let params = {};
  params.phone = props.phone;
  if (!checkPhoneNumber(props.phone)) {
    Toast('请输入正确的手机号码');
    return false;
  }
  let _time = times.value;
  let timeInterval = setInterval(function () {
    if (_time <= 0) {
      clearInterval(timeInterval);
      times.value = 60;
      return false;
    }
    _time--;
    times.value = _time;
  }, 1000);
  smsCode(params).then(res => {

  })


};

// 关闭弹框
const closePopup = () => {
  localShow.value = false;
  emits("update:show", false);
  code.value = '';
};

// 提交信息
const saveInfo = () => {
  if (!code.value) {
    Toast('请输入验证码');
    return false;
  }
  emits('save', code.value)
  closePopup()
};
</script>
<style lang="scss" scoped></style>