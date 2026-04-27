<template>
  <van-overlay 
    :show="show" 
    @click="handleOverlayClick"
    :z-index="zIndex"
    class="verify-member-dialog-overlay"
  >
    <div class="no-member-dialog-content" @click.stop>
      <div class="image-wrapper">
        <img 
          :src="imageSrc" 
          alt="会员提示" 
          class="no-member-image"
        />
        <div 
          class="member-btn-area" 
          @click="handleMemberClick"
        ></div>
      </div>


      <!-- 关闭按钮 -->
      <div v-if="showCloseBtn" class="close-btn" @click="handleClose" >
        <van-icon name="cross" size="24" color="#fff" />
      </div>
    </div>
  </van-overlay>
</template>


<script setup>
import { computed } from 'vue'
import noMemberImg from '@/assets/images/my/newMy/no_member.png'


const props = defineProps({
  show: {
    type: Boolean,
    default: false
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
    default: noMemberImg
  }
})
const emit = defineEmits(['update:show', 'close', 'memberClick'])



const handleOverlayClick = () => {
  if (props.closeOnClickOverlay) {
    handleClose()
  }
}
const handleImageClick = () => {
  if (props.closeOnClickImage) {
    handleClose()
  }
}

const handleMemberClick = () => {  // 点击会员按钮
  emit('memberClick')
}
const handleClose = () => {
  emit('update:show', false)
  emit('close')
}
</script>



<style scoped lang="scss">
.verify-member-dialog-overlay {
  display: flex;
  align-items: center;
  justify-content: center;
  
  :deep(.van-overlay) {
    background-color: rgba(0, 0, 0, 0.7);
  }
}
.no-member-dialog-content {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 90%;
  max-width: 335px;
  
  .image-wrapper {
    position: relative;
    width: 100%;
    
    .no-member-image {
      width: 100%;
      height: auto;
      display: block;
      border-radius: 12px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
      user-select: none;
    }
    
    // 透明按钮覆盖在图片按钮区域
    .member-btn-area {
      position: absolute;
      bottom: 5%;  // 根据图片调整位置
      left: 50%;
      transform: translateX(-50%);
      width: 60%;  // 按钮宽度，根据实际图片调整
      height: 15%;  // 按钮高度，根据实际图片调整
      cursor: pointer;
      border-radius: 40px;
      // 调试时可以添加背景色查看位置
    //   background: rgba(255, 0, 0, 0.3);
      
      &:active {
        opacity: 0.8;
      }
    }
  }
  
  .close-btn {
    position: absolute;
    top: -12px;
    right: -12px;
    width: 32px;
    height: 32px;
    background-color: rgba(0, 0, 0, 0.5);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: background-color 0.3s;
    
    &:hover {
      background-color: rgba(0, 0, 0, 0.7);
    }
    
    &:active {
      background-color: rgba(0, 0, 0, 0.8);
    }
  }
}
</style>