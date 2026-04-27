<template>
  <div class="a-page">
    <navigation-bar title="A页面" :showBack="true"></navigation-bar>
    <div class="content">
      <h1>法大大测试页面</h1>
      <van-button type="primary" size="large" @click="startTest"> 开始法大大测试 </van-button>
    </div>
  </div>
</template>

<script setup>
import { requestPermissions } from "@/utils/appJS";
import NavigationBar from "@/components/NavigationBar";
const startTest = async () => {
  try {

    // 添加权限请求，传入相机和联系人权限
    await requestPermissions([
      "android.permission.CAMERA", // 相机权限
    ]);

    let params, result, token;

    // 第一步：登录获取token
    params = {
      apiCode: "BA003",
      partnerCode: "0000000000000000",
      phone: "15338223198",
      code: "665825",
    };

    result = await (
      await fetch("https://apptest.fenzhuantech.com/utd/gateway", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(params),
      })
    ).json();

    token = result.data.appToken;
    console.log("获取到token:", token);

    // 第二步：提交认证信息
    params = {
      apiCode: "UC064",
      custName: "",
      custIdcardNo: "",
      bundleId: "",
      type: "H5",
      returnUrl: `${window.location.origin}/auth/callback`,
      resultType: "success_redirect",
    };

    result = await (
      await fetch("https://apptest.fenzhuantech.com/utd/gateway", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          appToken: token,
        },
        body: JSON.stringify(params),
      })
    ).json();

    console.log("认证结果:", result);

    if (result.data) {
      // 跳转到返回的URL
      window.location.href = result.data;
    } else {
      alert("获取认证URL失败");
    }
  } catch (error) {
    alert(error.message);
  }
};
</script>

<style scoped lang="scss">
.a-page {
  height: 100vh;
  background-color: #f7f8fa;

  .content {
    padding: 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    margin-top: 100px;

    h1 {
      margin-bottom: 30px;
      font-size: 22px;
      font-weight: bold;
    }
  }
}
</style>
