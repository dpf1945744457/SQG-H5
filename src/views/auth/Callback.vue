<template>
  <div class="auth-callback">
    <div class="loading-text">认证完成，正在返回...</div>
  </div>
</template>

<script>
export default {
  name: 'AuthCallback',
  mounted() {
    const SESSION_KEY = 'fd_auth_pending'
    const cachedData = sessionStorage.getItem(SESSION_KEY)
    setTimeout(() => {
      if (cachedData) {
        try {
          const authData = JSON.parse(cachedData)
          
          // 如果有 returnPath,使用 router.replace 跳转
          if (authData.returnPath) {
            this.$router.replace(authData.returnPath)
          } else {  // 没有，使用 history.back()
            window.history.back()  
          }
        } catch (error) {
          window.history.back()
        }
      } else {
        window.history.back()
      }
    }, 1500)

    // 简单地返回上一页
    // setTimeout(() => {
    //   window.history.back();
    // }, 1500);
  }
}
</script>

<style scoped>
.auth-callback {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}
.loading-text {
  font-size: 16px;
  color: #666;
}
</style> 