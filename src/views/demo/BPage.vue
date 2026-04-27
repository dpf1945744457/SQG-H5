<template>
  <div class="b-page">
    <navigation-bar title="B页面" :showBack="true" @leftClick="goBack"></navigation-bar>
    <div class="content">
      <h1>认证结果页面</h1>
      <div class="result-box">
        <van-icon name="success" size="60" color="#07c160" v-if="isSuccess" />
        <van-icon name="cross" size="60" color="#ee0a24" v-else />
        <p class="result-text">{{ isSuccess ? '认证成功' : '认证失败' }}</p>
      </div>
      <van-button type="default" size="large" @click="goBack">
        返回
      </van-button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const isSuccess = ref(false);

onMounted(() => {
  // 解析URL参数，判断认证是否成功
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.has('status') && urlParams.get('status') === 'success') {
    isSuccess.value = true;
  }
});

const goBack = () => {
  window.history.back();
};
</script>

<style scoped lang="scss">
.b-page {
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
    
    .result-box {
      display: flex;
      flex-direction: column;
      align-items: center;
      margin-bottom: 40px;
      
      .result-text {
        margin-top: 20px;
        font-size: 18px;
        font-weight: bold;
      }
    }
  }
}
</style> 