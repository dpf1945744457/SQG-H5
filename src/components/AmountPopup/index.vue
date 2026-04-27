<template>
  <div class="amount_popup" v-if="modelValue">
    <!-- 遮罩层 开始 -->
    <div class="blk"></div>
    <!-- 遮罩层 end -->

    <!-- 弹框内容 开始 -->
    <div class="amount_popup_content">
      <div class="inner">
        <h2 class="h2">您的额度可提升</h2>
        <h3 class="h3">
          您的额度待更新，点击一健提额系统将跳转至{{ flagText[flag] }}查询页面
        </h3>
        <div class="btn_group">
          <van-button class="btn" round :disabled="!checked" @click="goLift()"
            >一键提额</van-button
          >
        </div>
        <div class="protocol">
          <van-checkbox
            v-model="checked"
            icon-size="15px"
            checked-color="#FF9700"
          >
          </van-checkbox>
          <div class="txt">
            <span>点击按钮即代表您同意</span>
            <span class="sp" @click.stop="lookContract('zdgz')"
              >《中大公证服务协议》</span
            >
            <span>及</span>
            <span class="sp" @click.stop="lookContract('person')"
              >《个人信息查询使用授权》</span
            >
          </div>
        </div>
      </div>

      <div class="close_icon" @click="closePopup">
        <img src="@/assets/icons/delete-icon.png" class="img" alt="" />
      </div>
    </div>
    <!-- 弹框内容 end -->
  </div>
</template>
<script setup>
import { Checkbox } from "vant";
import { GET_PROJECT_LIFT } from "@/api/audit";
import { appOtherWebView } from "@/utils/appJS";
import { useRouter } from "vue-router";
const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false,
  },
  flag: {
    type: String,
    default: "",
  },
});
const router = useRouter();
const emit = defineEmits(["update:modelValue"]);
const checked = ref(false);

const flagText = ref({
  "app-alipay-any": "支付宝信息",
  chsi: "国内学历信息",
  "app-gjzwfw-dzsb": "个人社保参保信息",
  "app-gjzwfw-gjj": "公积金信息",
  "app-tax-income": "个税信息查询",
});

// 关闭弹框
const closePopup = () => {
  emit("update:modelValue", false);
};

// 去提额
const goLift = () => {
  if (!props.flag) {
    return false;
  }
  let _params = {};
  _params.site = props.flag;
  GET_PROJECT_LIFT(_params).then((res) => {
    let _obj = res.data || {};
    if (res.rspCode == "0000") {
      appOtherWebView(_obj.redirectUrl);
    }
  });
};

// 查看合同
const lookContract = (id) => {
  let _page = "ContractZdgz";
  if (id == "person") {
    _page = "ContractPerson";
  }
  router.push({ name: _page });
};
</script>
<style lang="scss" scoped>
@import "./index.scss";
</style>
