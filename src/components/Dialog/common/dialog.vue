<template>
  <div v-if="visible" class="dialog-overlay">
    <div class="dialog-box">
      <div class="dialog-body">
        <div class="title">提示</div>
        <p class="dialog-message">您的部分积分已被冻结，请先解冻积分，否则将无法提交订单!</p>
        <p class="bot-content">注: {{ message }}</p>
      </div>
      <div class="dialog-footer">
        <button class="dialog-button cancel" @click="onCancel">取消</button>
        <button class="dialog-button confirm" @click="onConfirm">去处理</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { defineProps, ref, defineEmits } from 'vue'
import { useRouter } from 'vue-router' // 确保从 vue-router 导入
const router = useRouter()

const props = defineProps({
  message: {
    type: String,
    required: true
  },
  redirectUrl: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['confirm', 'cancel'])
const visible = ref(true)

const onConfirm = () => {
  visible.value = false
  router.push('/my/bill')
  //   emit("confirm", props.redirectUrl);
  //   ;
}

const onCancel = () => {
  visible.value = false
  emit('cancel')
}
</script>

<style scoped>
.dialog-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.1);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.dialog-box {
  background: white;
  border-radius: 8px;
  width: 80%;
  max-width: 500px;
  padding: 20px;
  text-align: center;
}
.title {
  font-size: 20px;
  margin-bottom: 20px;
  font-weight: 700;
}
.bot-content {
  font-size: 14px;
  color: red;
  margin-bottom: 20px;
}

.dialog-message {
  font-size: 14px;
  margin-bottom: 20px;
  color: #717171;
}

.dialog-footer {
  display: flex;
  justify-content: center;
  gap: 10px;
}

.dialog-button {
  border: none;
  padding: 10px 20px;
  border-radius: 20px;
  cursor: pointer;
  font-size: 14px;
  color: white;
}

.confirm {
  width: 40%;
  background-color: #8b84fd;
}

.cancel {
  border: 1px solid #6c757d;
  color: #6c757d;
  background: none;
  width: 40%;
  height: 80rpx;
}
</style>
