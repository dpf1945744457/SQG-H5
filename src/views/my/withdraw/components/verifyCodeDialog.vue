<template>
  <van-overlay 
    :show="show"
    :z-index="zIndex"
    class="verify-code-dialog-overlay"
    @click="handleOverlayClick"
  >
    <div class="dialog-content flex flex-col items-center" @click.stop>
        <div class="dialog-title text-[#333333] text-[16px] text-center font-bold mb-[12px]">{{ title }}</div>
        <div class="dialog-message text-[#333333] text-[14px] text-center ">{{ message }}</div>

        <div class="code-input-wrapper my-[15px]">
            <van-field
                v-model="codeValue"
                name="code"
                placeholder="请输入短信验证码"
                maxlength="6"
                :rules="[{ required: true, message: '请填写验证码' }]"
            >
                <template #button>
                    <div class="code text-[#0D94FF] text-[12px]">获取验证码</div>
                </template>
            </van-field>
        </div>
        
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
    default: '提现短信验证'
  },
  message: {
    type: String,
    default: '短信验证码将发送至: 138 **** 8888'
  },
  cancelText: {
    type: String,
    default: '取消'
  },
  confirmText: {
    type: String,
    default: '确认'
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


// 短信验证码
const codeValue = ref('')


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
.verify-code-dialog-overlay {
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
    )
  }

  .code-input-wrapper {
    width: 100%;
    border-radius: 40px;
    background: #F8F8F8;
    :deep(.van-field) {
        border-radius: 40px;
        background: #F8F8F8;
        .van-field__control {
            font-size: 14px !important;
        }
        .van-field__button{
            .code {
                position: relative;
                padding-left: 10px; // 给竖线留空间
                &::before {
                    content: '';
                    position: absolute;
                    left: 0;
                    top: 55%;
                    transform: translateY(-50%);
                    width: 1.5px;
                    height: 14px;      // 竖线高度
                    background-color: #ddd; // 竖线颜色
                }
            }
        }
    }
  }
}
</style>