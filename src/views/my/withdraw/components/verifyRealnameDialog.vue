<template>
  <van-overlay 
    :show="show"
    :z-index="zIndex"
    class="verify-realname-dialog-overlay"
    @click="handleOverlayClick"
  >
    <div class="dialog-content flex flex-col items-center" @click.stop>
        <div class="dialog-title text-[#333333] text-[16px] text-center font-bold mb-[12px]">{{ title }}</div>
        <div class="dialog-message text-[#333333] text-[14px] text-center mb-[20px]">{{ message }}</div>
        
        <!-- 按钮组 -->
        <div class="dialog-buttons w-full flex gap-[20px] px-[30px]">
          <div class="cancel-btn flex-1 h-[35px] bg-[#F8F8F8] text-[#333333] rounded-[40px]
          text-[14px] font-medium flex items-center justify-center
          "
            @click="handleCancel"
          >
            {{ cancelText }}
          </div>
          <div 
          class="confirm-btn flex-1 h-[35px] bg-[#0D94FF] text-[#FFFFFF] rounded-[40px] 
          text-[14px] font-medium flex items-center justify-center
          "
            @click="handleConfirm"
          >
            {{ confirmText }}
          </div>
        </div>
    </div>
  </van-overlay>
</template>


<script setup>
const props = defineProps({
  show: {
    type: Boolean,
    default: false
  },
  title: {
    type: String,
    default: '提示'
  },
  message: {
    type: String,
    default: '绑定支付宝需要实名'
  },
  cancelText: {
    type: String,
    default: '取消'
  },
  confirmText: {
    type: String,
    default: '立即实名'
  },
  zIndex: {
    type: Number,
    default: 2000
  },
  closeOnClickOverlay: {
    type: Boolean,
    default: false
  }
})
const emit = defineEmits(['update:show', 'cancel', 'confirm'])


const handleOverlayClick = () => {
  if (props.closeOnClickOverlay) {
    handleCancel()
  }
}
const handleCancel = () => {
  emit('update:show', false)
  emit('cancel')
}
const handleConfirm = () => {
  emit('confirm')
}
</script>


<style scoped lang="scss">
.verify-realname-dialog-overlay {
  display: flex;
  align-items: center;
  justify-content: center;

  .dialog-content {
    width: 80%;
    max-width: 335px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 8px;
    padding: 20px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
    background: radial-gradient(
        circle at top right,
        #BDE2FF 10%,
        #BDE2FF 10%,
        #FFFFFF 30%
    );

    .dialog-card {
        // width: 100%;
        // padding: 20px;
        // box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
        // border-radius: 8px;
        // background: linear-gradient(180deg, rgba(189, 226, 255, 0.55) 0%, rgba(255, 255, 255, 0) 100%);
        .dialog-buttons {
            // .cancel-btn {
            //     background-color: #F8F8F8;
            //     color: #333333;
            //     border: none;
            //     cursor: pointer;
            //     transition: opacity 0.3s;
                
            //         &:active {
            //             opacity: 0.8;
            //         }
            //     }
                
            //     .confirm-btn {
            //         background-color: #0D94FF;
            //         border: none;
            //         cursor: pointer;
            //         transition: opacity 0.3s;
                    
            //         &:active {
            //             opacity: 0.8;
            //         }
            // }
        }
    }

    
  }
}



.dialog-card {
  
  
}
</style>