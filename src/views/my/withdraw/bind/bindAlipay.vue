<template>
  <div class="my-withdraw-bind-alipay">
    <!-- 导航栏 -->
    <navigation-bar
      pageName="绑定支付宝"
      :is-show-back="true"
      :isBack="true"
      :isLine="false"
    />


    <div class="content p-[10px]">
        <van-form @submit="onSubmitFn">
            <van-cell-group inset>
                <div class="form-item flex flex-col items-start text-[14px]">
                    <span class="font-bold opacity-80">真实姓名</span>
                    <van-field
                        v-model="formData.name"
                        name="name"
                        placeholder="请输入支付宝认证的真实姓名"
                        :rules="[{ required: true, message: '请填写真实姓名' }]"
                    />
                </div>
                <div class="form-item flex flex-col items-start text-[14px]">
                    <span class="font-bold opacity-80">支付宝账号</span>
                    <van-field
                        v-model="formData.account"
                        name="account"
                        placeholder="请输入支付宝账号"
                        :rules="[{ required: true, message: '请填写支付宝账号' }]"
                    />
                </div>
            </van-cell-group>
            <van-cell-group inset>
                <div class="form-item flex flex-col items-start text-[14px]">
                    <span class="font-bold opacity-80">手机号</span>
                    <van-field
                        v-model="formData.phone"
                        name="phone"
                        placeholder="请输入手机号"
                        maxlength="11"
                        type="number"
                        :rules="[{ required: true, message: '请填写手机号' }]"
                    />
                </div>
                <div class="form-item flex flex-col items-start text-[14px]">
                    <span class="font-bold opacity-80">验证码</span>
                    <van-field
                        v-model="formData.code"
                        name="code"
                        placeholder="请输入验证码"
                        maxlength="6"
                        :rules="[{ required: true, message: '请填写验证码' }]"
                    >
                        <template #button>
                            <div class="code text-[#0D94FF] text-[12px]">获取验证码</div>
                        </template>
                    </van-field>
                </div>
            </van-cell-group>
            <div class="mt-[30px]">
                <van-button 
                    round block 
                    type="primary" 
                    native-type="submit" 
                    :disabled="!isFormValid"
                    :class="{ 'btn-disabled': !isFormValid }"
                >
                    + 绑定支付宝
                </van-button>
            </div>
        </van-form>
    </div>
  </div>


  <!-- 实名认证提示弹窗 -->
    <RealNameVerifyDialog 
      v-model:show="showRealNameDialog"
      @confirm="handleRealNameConfirm"
    />
</template>


<script setup>
import NavigationBar from '@/components/NavigationBar'
import RealNameVerifyDialog from '../components/verifyRealnameDialog.vue'
import { onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'


const router = useRouter()


// 实名认证弹窗控制
const showRealNameDialog = ref(false)
const handleRealNameConfirm = () => {
    console.log('跳转到实名认证页面')
    // router.push('/real-name-verify')
    showRealNameDialog.value = false
}


// 表单数据-------------------------
const formData = reactive({
    name: '',
    account: '',
    phone: '',
    code: ''
})
const isFormValid = computed(() => {
  return !!formData.name && !!formData.account && !!formData.phone && !!formData.code
})
const onSubmitFn = (values) => {
    console.log('submit', values);
}



// 初始化---------------------------
onMounted(()=> {
    showRealNameDialog.value = true
})
</script>


<style scoped lang="scss">
@import './index.scss';
.my-withdraw-bind-alipay {
    height: 100vh;
    width: 100%;
    display: flex;
    flex-direction: column;
    background: #f5f5f5;

    .content {
    }
}
</style>