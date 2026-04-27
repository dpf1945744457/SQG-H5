<template>
  <div class="setting-page">
    <NavigationBar pageName="设置" is-back></NavigationBar>

    <div class="setting-page-content">
      <div class="fun-wrapper">
        <router-link to="/my/app">
          <div class="my-cell">
            <div class="cell-content solid-bottom">
              <div class="cell-title">关于我们</div>
              <div class="cell-value">
                <van-icon name="arrow" />
              </div>
            </div>
          </div>
        </router-link>
        <router-link to="/my/account">
          <div class="my-cell">
            <div class="cell-content solid-bottom">
              <div class="cell-title">账号与安全</div>
              <div class="cell-value">
                <van-icon name="arrow" />
              </div>
            </div>
          </div>
        </router-link>
        <!--  <div class="my-cell" @click="openApp">
          <div class="cell-content solid-bottom">
            <div class="cell-title">系统权限</div>
            <div class="cell-value">
              <van-icon name="arrow" />
            </div>
          </div>
        </div> -->
        <router-link to="/my/privacy/center">
          <div class="my-cell">
            <div class="cell-content solid-bottom">
              <div class="cell-title">隐私中心</div>
              <div class="cell-value">
                <van-icon name="arrow" />
              </div>
            </div>
          </div>
        </router-link>
        <div class="my-cell">
          <div class="cell-content solid-bottom">
            <div class="cell-title">个性化推送设置</div>
            <div class="cell-value">
              <van-switch
                v-model="isPersonalizedPush"
                @change="handleChange"
                active-color="#1A85FF"
              />
            </div>
          </div>
        </div>
      </div>

      <div class="logout-btn" v-if="userStore.info" @click="onLogout">退出登录</div>
      <div class="logout-btn" v-else @click="onLogin">立即登录</div>
    </div>
  </div>
</template>

<script setup>
import NavigationBar from '@/components/NavigationBar'
import { Toast } from 'vant'
import { useUserStore } from '@/stores'


const { proxy } = getCurrentInstance()
const userStore = useUserStore()
const router = useRouter()


// 个性化推送设置-----------------------------------------
const isPersonalizedPush = ref(JSON.parse(localStorage.getItem('isPersonalizedPush')) || false)
const handleChange = () => {
  localStorage.setItem('isPersonalizedPush', isPersonalizedPush.value)
}


// 系统权限------------------------------------------
const openApp = () => {
  // uni.postMessage({
  //   data: {
  //     action: 'systemPermission'
  //   }
  // })
  proxy.$sendMessageToApp('systemPermission')
}


// 登录 、 退登-----------------------------------------
const onLogout = () => {
  // 调用登出方法清除 token 和用户信息
  userStore.FedLogOut().then(() => {
    Toast({
      message: '退出成功',
      forbidClick: true,
      duration: 1000,
      onClose() {
        proxy.$sendMessageToApp('exitout')
        // 延迟跳转，确保状态已清除
        // setTimeout(() => {
        //   router.push('/my')
        // }, 300)
      }
    })
  }).catch(() => {
    // 即使出错也清除本地状态
    userStore.SET_TOKEN(null)
    userStore.SET_USER(null)
    
    Toast({
      message: '退出成功',
      forbidClick: true,
      duration: 1000,
      onClose() {
        proxy.$sendMessageToApp('exitout')
        // setTimeout(() => {
        //   router.push('/my')
        // }, 300)
      }
    })
  })
}
const onLogin = () => {
  router.replace('/my')
  proxy.appLogin()
}
</script>

<style lang="scss" scoped>
.setting-page {
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  position: absolute;
  &-content {
    flex-grow: 1;
    overflow: hidden;
    .logout-btn {
      margin: 10px;
      height: 47px;
      line-height: 47px;
      color: #333333;
      font-size: 16px;
      text-align: center;
      background: #ffffff;
      border-radius: 6px;
    }
  }
}
</style>
