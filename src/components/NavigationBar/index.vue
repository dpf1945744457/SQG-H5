<template>
  <div
    class="nav-bar z-index-max"
    :class="[{ 'bottom-line': pageName && isLine }]"
    :style="navBarStyle"
  >
    <div class="nav-bar-old">
      <div v-if="!isSearch" class="left" @click="onLeftClick">
        <!-- 默认状态 -->
        <van-icon
          v-if="isDefault && isShowBack"
          size="0.5rem"
          name="arrow-left"
          :color="iconColor"
        />
        <!-- 定制具名插槽 -->
        <slot name="nav-left"></slot>
      </div>
      <div class="center">
        <!-- 默认状态 -->
        <span class="page-title" :style="titleStyle" v-if="isDefault">{{ pageName }}</span>
        <!-- 定制具名插槽 -->
        <slot name="nav-center"></slot>
      </div>
      <div v-if="!isSearch" class="right">
        <!-- 定制具名插槽 -->
        <slot name="nav-right"></slot>
      </div>
    </div>
    <div class="nav-bar-search" v-if="isBarSearch">
      <!-- 定制具名插槽 -->
      <slot name="nav-bar-search"></slot>
    </div>
  </div>
</template>

<script setup>
import { sendMessageToApp } from '@/utils/appBridge'
const router = useRouter()
const props = defineProps({
  // 是否展示默认状态
  isDefault: {
    default: true,
    type: Boolean
  },
  isShowBack: {
    default: true,
    type: Boolean
  },
  isSearch: {
    default: false,
    type: Boolean
  },
  isLine: {
    default: true,
    type: Boolean
  },
  // 默认状态下页面标题的名称
  pageName: {
    default: '',
    type: String
  },
  // navBar样式
  navBarStyle: {
    type: Object,
    default: function () {
      return {
        backgroundColor: 'white'
      }
    }
  },
  // title样式
  titleStyle: {
    type: Object,
    default: function () {
      return {}
    }
  },
  // 是否默认返回事件
  isBack: {
    type: Boolean,
    default: false
  },

  // 上一个页面类型
  prePageType: {
    type: String,
    default: ''
  },

  // app返回
  appBack: {
    type: Boolean,
    default: false
  },
  onLeftClickFn: {
    type: Function,
    default: null
  },
  placeholder: {
    type: String,
    default: '请输入搜索关键字'
  },
  isBarSearch: {
    type: Boolean,
    default: false
  },
  onSearchFn: {
    type: Function,
    default: null
  },
  onCancelFn: {
    type: Function,
    default: null
  },
  iconColor: {
    type: String,
    default: '#333333' // 默认颜色
  }
})
const store = useStore()
const isIphoneX = window.isIphoneX
// const emit = defineEmits(["onLeftClick"]);
if (props.onLeftClickFn) {
  window.onLeftClickFn = props.onLeftClickFn
} else {
  window.onLeftClickFn = null
}
const onLeftClick = () => {
  // 返回app页面
  if (props.appBack) {
    sendMessageToApp('goBack')
    return false
  }

  if (props.isBack) {
    if (props.prePageType === 'app') {
      sendMessageToApp('goBack')
    } else {
      if (window.history.length > 1) {
        router.go(-1)
      } else {
        sendMessageToApp('goBack')
      }
    }
    return false
  }
  if (props.onLeftClickFn) props.onLeftClickFn()
}
</script>

<style lang="scss" scoped>
.nav-bar {
  // box-sizing: border-box;
  .nav-bar-old {
    position: relative;
    width: 100%;
    height: 66px;
    display: flex;
    justify-content: space-between;
    // 适配手机 stateBar
    padding-top: 25px;
    align-items: center;
    flex-shrink: 0;
    .left,
    .right {
      flex-shrink: 0;
    }
    .left {
      padding-left: 6px;
      width: 32px;
      display: flex;
      align-items: center;
    }
    .right {
      display: flex;
      padding-right: 9px;
      align-items: center;
      //width: 32px;
      position: relative;
      box-sizing: border-box;
    }

    .center {
      flex: 1;
      display: flex;
      height: 100%;
      // flex-grow: 1;
      padding: 5px 5px 0px 5px;
      box-sizing: border-box;
      overflow: hidden;
      .page-title {
        position: absolute;
        left: 50%;
        transform: translateX(-50%);
        align-self: center;
        margin: 0 auto;
        font-size: 18px;
        font-family: PingFangSC-Medium, PingFang SC;
        font-weight: 500;
        color: #333333;
        white-space: nowrap;
      }
    }
  }
}

.bottom-line {
  border-bottom: 1px solid #e5e5e5;
}
</style>
