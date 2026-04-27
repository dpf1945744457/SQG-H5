<script setup>
// ==================== 导入模块 ====================
import CheckUpdateDialog from '@/components/Dialog/CheckUpdateDialog'
import { appStore, useUserStore } from '@/stores'
import { clearAllApiCache, clearExpiredCache } from '@/utils/cacheManager'
// import FloatingButton from "@/components/FloatingButton/index.vue";


// ==================== 初始化 ====================
const router = useRouter()
const transitionName = ref('')
const keepAliveNames = ref([])
const store = useStore()
const { proxy } = getCurrentInstance()
const isIosMoveBack = computed(() => {  // ios 的滑动
  // return store.getters.isIosMoveBack;
  return appStore().isIosMoveBack
})


// 应用启动时清理过期缓存
onMounted(() => {
  clearExpiredCache()
})
router.beforeEach((to, form) => {
  // 1. iOS 手势返回处理
  if (isIosMoveBack.value) {
    transitionName.value = ''
    // store.commit("SET_ISIOSMOVEBACK", false);
    appStore().SET_ISIOSMOVEBACK(false)
  }

  // 2. 添加需要缓存的页面
  if (to.meta.keepAlive && keepAliveNames.value.indexOf(to.name) === -1) {
    keepAliveNames.value.push(to.name)
  }
  
  // 3. 返回缓存前置页删除缓存
  if (form.meta.keepAlive && form.meta.keepRemove && form.meta.keepRemove === to.name) {
    keepAliveNames.value = keepAliveNames.value.filter(item => item != form.name)
  }
})


const scrollTop = ref(0)
// 这个是touchstart的判断
const isRefreshDisable = ref(false)
// 这个是子组件使用的 更优先 用于图片裁剪等需要手势滑动却引发下拉刷新的问题
const isRefreshDisableByChild = ref(false)
provide('isRefreshDisableByChild', isRefreshDisableByChild)
watch(scrollTop, (_new, _old) => {   // 监听滚动位置，控制下拉刷新
  if (_new > 0) {
    isRefreshDisable.value = true
  } else {
    isRefreshDisable.value = false
  }
})


// 下拉刷新回调--------------------------------------------
const loading = ref(false)
const randomkey = ref('')  // 强制刷新组件
const token = computed(() => store.getters.token)
const onRefresh = () => {
  localStorage.removeItem('noShowLimitFloat')
  clearAllApiCache()


  loading.value = false
  if (token.value) {
    useUserStore().GetInfo().then(() => {
      randomkey.value = Math.random().toString()
    })
  } else {
    useUserStore().GetInfo().then(() => {
      console.log('刷新了');
      randomkey.value = Math.random().toString()
    })
    // randomkey.value = Math.random().toString()
  }
}
document.addEventListener('touchstart', e => {   // 触摸事件监听，判断是否禁用下拉刷新
  if (isRefreshDisableByChild.value) return

  // 遍历当前目标元素的父元素一直到#app的是否还有顶部滚动距离
  let hasScrollTop = 0
  let target = e.target
  while (target) {
    hasScrollTop += target.scrollTop
    if (target.parentNode && target.parentNode.id == 'app') break
    target = target.parentNode
  }

  if (hasScrollTop > 0) {
    isRefreshDisable.value = true
  } else {
    let timer = setTimeout(() => {
      isRefreshDisable.value = false
      clearTimeout(timer)
    }, 100)
  }
})
</script>


<template>
  <div id="app" @touchmove="pageTouchmove">
    <!-- 检查更新弹窗 -->
    <CheckUpdateDialog />

    <!-- 路由视图容器 -->
    <router-view v-slot="{ Component, route }">
      <transition :name="transitionName">
        <van-pull-refresh
          style="min-width: 100vw; min-height: 100vh"
          v-model="loading"
          @refresh="onRefresh"
          :disabled="isRefreshDisable || isRefreshDisableByChild"
        >
          <component :key="randomkey.toString()" :is="Component" />
        </van-pull-refresh>
      </transition>
    </router-view>
    <!-- <FloatingButton v-if="useUserStore().offFloatBtn"/> -->
  </div>
</template>


<style lang="scss">
#app {
  display: flex;
  width: 100%;
  height: 100%;
  background-color: #f5f5f5;
  box-sizing: border-box;
  overflow: hidden;
  // div{
  //   box-sizing: border-box;
  // }

  // push页面时：新页面的进入动画
  .fold-left-enter-active {
    animation-name: fold-left-in;
    animation-duration: 0.4s;
  }
  // push页面时：老页面的退出动画
  .fold-left-leave-active {
    animation-name: fold-left-out;
    animation-duration: 0.4s;
  }
  // push页面时：新页面的进入动画
  @keyframes fold-left-in {
    0% {
      transform: translate(100%, 0);
      /* visibility: visible; */
    }
    100% {
      transform: translate(0, 0);
    }
  }
  // push页面时：老页面的退出动画
  @keyframes fold-left-out {
    0% {
      transform: translate(0, 0);
    }
    100% {
      transform: translate(-100%, 0);
      /* visibility: hidden; */
    }
  }

  // 后退页面时：即将展示的页面动画
  .fold-right-enter-active {
    animation-name: fold-right-in;
    animation-duration: 0.4s;
  }
  // 后退页面时：后退的页面执行的动画
  .fold-right-leave-active {
    animation-name: fold-right-out;
    animation-duration: 0.4s;
  }
  // 后退页面时：即将展示的页面动画
  @keyframes fold-right-in {
    0% {
      width: 100%;
      transform: translate(-100%, 0);
      /* visibility: visible; */
    }
    100% {
      width: 100%;
      transform: translate(0, 0);
    }
  }
  // 后退页面时：后退的页面执行的动画
  @keyframes fold-right-out {
    0% {
      width: 100%;
      transform: translate(0, 0);
    }
    100% {
      width: 100%;
      transform: translate(100%, 0);
      /* visibility: hidden; */
    }
  }
}

.full_width {
  width: 100%;
}
</style>
