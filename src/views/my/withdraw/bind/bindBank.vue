<template>
  <div class="my-withdraw-bind-bank">
    <!-- 导航栏 -->
    <navigation-bar
      :pageName="navTitle"
      :is-show-back="true"
      :isBack="true"
      :isLine="false"
    />


    <!-- 内容 -->
    <div class="content p-[10px]">
        <van-form @submit="onSubmitFn">
            <van-cell-group inset>
                <template v-if="type === 'add'">
                    <div class="form-item flex flex-col items-start text-[14px]">
                        <span class="font-bold opacity-80">银行卡号</span>
                        <van-field
                            v-model="formData.bankCard"
                            name="bankCard"
                            placeholder="请输入银行卡号"
                            :rules="[{ required: true, message: '请填写银行卡号' }]"
                        />
                    </div>
                </template>
                <div class="form-item flex flex-col items-start text-[14px]">
                    <span class="font-bold opacity-80">真实姓名</span>
                    <van-field
                        v-model="formData.name"
                        name="name"
                        placeholder="请输入真实姓名"
                        :rules="[{ required: true, message: '请填写真实姓名' }]"
                    />
                </div>
                <div class="form-item flex flex-col items-start text-[14px]">
                    <span class="font-bold opacity-80">身份证号</span>
                    <van-field
                        v-model="formData.idCard"
                        name="idCard"
                        placeholder="请输入身份证号"
                        :rules="[{ required: true, message: '请填写身份证号' }]"
                    />
                </div>
                <template v-if="type === 'edit'">
                    <div class="form-item flex flex-col items-start text-[14px]">
                        <span class="font-bold opacity-80">旧银行卡号</span>
                        <van-field
                            v-model="formData.oldBankCard"
                            name="oldBankCard"
                            placeholder="请输入旧银行卡号"
                            :rules="[{ required: true, message: '请填写旧银行卡号' }]"
                        />
                    </div>
                    <div class="form-item flex flex-col items-start text-[14px]">
                        <span class="font-bold opacity-80">新银行卡号</span>
                        <van-field
                            v-model="formData.newBankCard"
                            name="newBankCard"
                            placeholder="请输入新银行卡号"
                            :rules="[{ required: true, message: '请填写新银行卡号' }]"
                        />
                    </div>
                </template>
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
                     {{ type === 'add' ? '+ 添加银行卡' : '提交' }}
                </van-button>
            </div>
        </van-form>
    </div>


    <ChangeBankDialog :show="showChangeBankDialog" @confirm="handleChangeBankConfirm" />
  </div>
</template>


<script setup>
import NavigationBar from '@/components/NavigationBar'
import ChangeBankDialog from '../components/changeBankDialog.vue'
import { useRoute } from 'vue-router'


const route = useRoute()


// 表单数据-------------------------------------
const formData = reactive({
    name: '',
    idCard: '',
    phone: '',
    code: '',
    bankCard: '',
    oldBankCard: '',
    newBankCard: '',
})
const isFormValid = computed(() => {
    if (type.value === 'add') {
        return !!formData.bankCard && !!formData.name && !!formData.idCard && !!formData.phone && !!formData.code
    } else {
        return !!formData.oldBankCard && !!formData.newBankCard && !!formData.name && !!formData.idCard && !!formData.phone && !!formData.code
    }
})

// 表单提交-------------------------------------
const onSubmitFn = () => {
    if(!isFormValid.value) return

    console.log(formData);
    if(type.value === 'edit') {
        showChangeBankDialog.value = true
    }
}


// 更新成功银行卡
const showChangeBankDialog = ref(false)
const handleChangeBankConfirm = () => {
    showChangeBankDialog.value = false
}


// 初始化------------------------------------------
const type = ref('add')
onMounted(() => {
    type.value = route.query.type
    // console.log(type.value);
})

// 导航栏标题
const navTitle = computed(() => {
    return type.value === 'add' ? '添加银行卡' : '更换银行卡'
})
</script>


<style scoped lang="scss">
@import './index.scss';
.my-withdraw-bind-bank {
    height: 100vh;
    width: 100%;
    display: flex;
    flex-direction: column;
    background: #f5f5f5;
}
</style>