<template>
  <div class="my-withdraw-bind-wechat">
    <!-- 导航栏 -->
    <navigation-bar
      pageName="绑定微信"
      :is-show-back="true"
      :isBack="true"
      :isLine="false"
    >
    </navigation-bar>


    <div class="content p-[10px]">
        <van-form @submit="onSubmitFn">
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
                    提交信息
                </van-button>
            </div>
        </van-form>
    </div>
  </div>
</template>


<script setup>
import NavigationBar from '@/components/NavigationBar'
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'


const router = useRouter()



// 表单数据-------------------------
const formData = reactive({
    phone: '',
    code: ''
})
const isFormValid = computed(() => {
  return !!formData.phone && !!formData.code
})
const onSubmitFn = (values) => {
    console.log('submit', values);
}
</script>


<style scoped lang="scss">
@import './index.scss';
.my-withdraw-bind-wechat {
    height: 100vh;
    width: 100%;
    display: flex;
    flex-direction: column;
    background: #f5f5f5;

    .content {
        
    }
}
</style>