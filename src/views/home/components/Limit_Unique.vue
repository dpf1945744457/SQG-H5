<template>
  <van-overlay 
    :show="show && !noShowCheckedStorage"
    :z-index="zIndex"
    class="limit-unique-dialog-overlay "
    @click="handleOverlayClick"
  >
    <div class="limit-unique-dialog-content flex flex-col items-center justify-center" @click.stop>
      <div class="image-wrapper flex flex-col items-center justify-center">
        <img 
          :src="imageSrc" 
          alt="专属额度" 
          class="default-image"
        />
        <div 
          class="btn-area" 
          @click="handleBtnareaClick"
        ></div>


      <!--   <div class="flex items-center gap-0.5 text-white text-[15px] no-show">
          <van-checkbox v-model="noShowChecked" icon-size="15px" checked-color="#fa5625"></van-checkbox>
          <span>不再显示</span>
        </div> -->
      </div>


      <!-- 关闭按钮 -->
      <div v-if="showCloseBtn" class="close-btn" @click.stop="handleClose" >
        <van-icon name="cross" size="18" color="#fff" />
      </div>
    </div>
  </van-overlay>
</template>


<script setup>
import { computed } from 'vue'
// import noMemberImg from '@/assets/images/home/new_home/home_limit.png'


const props = defineProps({
  visible: {
    type: Boolean,
    default: true
  },
  zIndex: {
    type: Number,
    default: 2000
  },
  showCloseBtn: {
    type: Boolean,
    default: true
  },
  closeOnClickOverlay: {
    type: Boolean,
    default: false
  },
  closeOnClickImage: {
    type: Boolean,
    default: false
  },
  imageSrc: {
    type: String,
    default: ''
  }
})
const emit = defineEmits(['update:show', 'close', 'memberClick'])


// 不再显示勾选
const noShowChecked = ref(false)
const noShowCheckedStorage = computed(() => {
  return localStorage.getItem('noShowLimitUnique') === 'true'
})



// 关闭和立即领取
const handleOverlayClick = () => {   //遮罩
  if (props.closeOnClickOverlay) {
    handleClose()
  }
}
const handleBtnareaClick = () => {  //按钮区域点击
  emit('memberClick')
}
const handleClose = () => {  //关闭
  if (noShowChecked.value) {
    localStorage.setItem('noShowLimitUnique', 'true')
  }

  show.value = false
}


const show = ref(true)
onMounted(() => {
  show.value = props.visible
})
</script>



<style scoped lang="scss">
.limit-unique-dialog-overlay {
  display: flex;
  align-items: center;
  justify-content: center;
  
  :deep(.van-overlay) {
    background-color: rgba(0, 0, 0, 0.7);
  }
}
.limit-unique-dialog-content {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 80%;
  // width: 90%;
  max-width: 335px;
  
  .image-wrapper {
    position: relative;
    width: 100%;
    overflow: hidden;
    
    .default-image {
      width: 100%;
      height: auto;
      display: block;
      border-radius: 12px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
      user-select: none;
      vertical-align: top; // 消除底部空白
      line-height: 0; // 消除行内元素默认间距
      clip-path: inset(0 0 18% 0);
    }
    
    // 透明按钮覆盖在图片按钮区域
    .btn-area {
      position: absolute;
      bottom: 30%;  // 根据图片调整位置
      left: 50%;
      transform: translateX(-50%);
      width: 60%;  // 按钮宽度，根据实际图片调整
      height: 10%;  // 按钮高度，根据实际图片调整
      cursor: pointer;
      border-radius: 40px;
      // 调试时可以添加背景色查看位置
    //   background: rgba(255, 0, 0, 0.3);
      
      &:active {
        opacity: 0.8;
      }
    }

    // 不再显示
    .no-show {
      position: absolute;
      bottom: 7%;
      left: 50%;
      transform: translateX(-50%);
      border-radius: 40px;
      display: flex;
      :deep(.van-checkbox) {
        // margin-top: 2px;
      }
    }
  }
  
  .close-btn {
    position: absolute;
    top: 20px;
    right: 0px;
    width: 30px;
    height: 30px;
    background-color: rgba(0, 0, 0, 0.5);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: background-color 0.3s;
    // border: solid 1px #fff;
    
    &:hover {
      background-color: rgba(0, 0, 0, 0.7);
    }
    
    &:active {
      background-color: rgba(0, 0, 0, 0.8);
    }
  }
}
</style>