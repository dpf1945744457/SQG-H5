<template>
  <div class="my-account-page">
    <navigation-bar
      pageName="账号与安全"
      :onLeftClickFn="onBackClick"
    ></navigation-bar>
    <div class="my-account-page-content">
      <div class="fun-wrapper">
        <div class="my-cell">
          <div class="cell-content solid-bottom">
            <div class="cell-title">头像</div>
            <div class="cell-value">
              <img
                v-if="userStore.info"
                style="
                  width: 26px;
                  height: 26px;
                  margin-right: 5px;
                  border-radius: 5000px;
                "
                :src="
                  userStore.info && userStore.info.custInfo.avatar ? userStore.info.custInfo.avatar : avatar
                "
                @click="onAvatar"
              />
              <van-icon name="arrow" />
            </div>
          </div>
        </div>
        <div class="my-cell">
          <div class="cell-content solid-bottom">
            <div class="cell-title">手机号码</div>
            <div class="cell-value" @click="onPhone">
              <span class="text">{{
                userStore.info ? phoneFormat(userStore.info.phone) : "未知"
              }}</span
              ><van-icon name="arrow" />
            </div>
          </div>
        </div>
        <div v-if="getAppVersion() != proxy.$global.APP_VERSION_VERIFY" class="my-cell">
          <div class="cell-content solid-bottom">
            <div class="cell-title">实名认证</div>
            <div class="cell-value" @click="toRealName">
              <span class="text">{{
                userStore.info
                  ? userStore.info.flow !== $global.USER_FLOW_FINISH
                    ? "未完成实名认证"
                    : "已完成实名认证"
                  : "未知"
              }}</span>
              <van-icon name="arrow" />
            </div>
          </div>
        </div>
        <div class="my-cell" @click="onCancel">
          <div class="cell-content solid-bottom">
            <div class="cell-title">账号注销</div>
            <div class="cell-value">
              <span class="text">{{ userStore.info ? "" : "未登录" }}</span
              ><van-icon name="arrow" />
            </div>
          </div>
        </div>
      </div>
    </div>
    <avatar-upload ref="avatarUploadRef" />
  </div>
</template>

<script setup>
import { getAppVersion } from "@/utils/auth";
import NavigationBar from "@/components/NavigationBar";
import { phoneFormat } from "@/utils/common";
import AvatarUpload from "@/components/AvatarUpload";
// import avatar from '@/assets/images/avatar.png'
// 更换用户新的ui头像
import avatar from "@/assets/images/my/newMy/h-pic.png";
import { Toast } from "vant";
import { useUserStore } from '@/stores'
const userStore = useUserStore();

const { proxy } = getCurrentInstance();
const router = useRouter();
const store = useStore();
const avatarUploadRef = ref(null);
const onBackClick = () => {
  router.go(-1);
};
const toRealName = () => {
  if (userStore.info.flow === proxy.$global.USER_FLOW_FINISH) {
    return false
  } else if (userStore.info.flow === proxy.$global.USER_FLOW_IDCARD) {
    router.push("/credit-facilities");
  } else if (userStore.info.flow === proxy.$global.USER_FLOW_INFO) {
    router.push("/cust-info-result");
  }
};
const onPhone = () => {
  Toast("暂不支持修改手机号");
};
const onCancel = () => {
  if (userStore.info) {
    router.push("/my/account/cancel");
  } else {
    Toast("未登录");
  }
};
const onAvatar = () => {
  avatarUploadRef.value.showChoose = true;
};
</script>

<style lang="scss" scoped>
.my-account-page {
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  position: absolute;
  &-content {
    flex-grow: 1;
    overflow: hidden;
  }
}
</style>
