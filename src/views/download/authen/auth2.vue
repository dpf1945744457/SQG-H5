<template>
  <div class="auth2-page">
    <NavigationBar pageName="基本信息" is-back :isLine="false"/>

    <div class="content" id="show_words">
        <div class="title">完善基本信息</div>
        <van-form >
            <!-- 个人嘻嘻 -->
            <van-cell-group>
                <div class="two-title">个人信息</div>
                <van-field
                    v-model="form.educationName"
                    label="学历"
                    is-link
                    readonly
                    input-align="right"
                    error-message-align="right"
                    placeholder="请选择您的学历"
                    @click="showEducation = true"
                    :rules="[{ required: true, message: '请选择您的学历' }]"
                />
                <van-field
                    v-model="form.companyPositionName"
                    label="职业"
                    is-link
                    readonly
                    input-align="right"
                    error-message-align="right"
                    placeholder="请选择您的职业"
                    @click="showCompanyPosition = true"
                    :rules="[{ required: true, message: '请选择您的职业' }]"
                />
            </van-cell-group>
            <!-- 公司信息 -->
            <van-cell-group>
                <div class="two-title">公司信息</div>
                <van-field
                    v-model="form.company"
                    input-align="right"
                    error-message-align="right"
                    label="公司名称"
                    class="right-interval"
                    placeholder="如：***市*****有限公司"
                    :rules="[{ required: true, message: '请填写公司名字' }]"
                />
                <van-field
                    v-model="form.companyTele"
                    label="办公电话"
                    input-align="right"
                    error-message-align="right"
                    class="right-interval"
                    placeholder="0755-请填电话或手机号"
                    maxlength="13"
                    type="tel"
                    :rules="[{ required: true, message: '请填电话或手机号' }]"
                />
                <van-field
                    v-model="form.companyAreaData"
                    is-link
                    readonly
                    input-align="right"
                    error-message-align="right"
                    label="工作地址"
                    placeholder="请选择省市区"
                    :rules="[{ validator: validCompanyArea, message: '请选择省市区' }]"
                    @click="showCompanyArea = true"
                />
                <van-field
                    v-model="form.companyAddr"
                    placeholder="请补充详细工作地址 如：XX路/街道XX号XX小区XX栋XX"
                    type="textarea"
                    :rules="[{ required: true, message: '请填写详细工作地址' }]"
                />
            </van-cell-group>
            <!-- 家庭信息 -->
            <van-cell-group class="mt-[10px]">
                <div class="two-title">家庭信息</div>
                <van-field
                    v-model="form.contacts[0].name"
                    input-align="right"
                    error-message-align="right"
                    class="right-interval"
                    label="家庭联系人"
                    placeholder="请填写联系人姓名"
                    :rules="[{ required: true, message: '请填写联系人姓名' }]"
                />
                <van-field
                    v-model="form.contacts[0].phone"
                    input-align="right"
                    class="right-interval"
                    error-message-align="right"
                    label="联系人电话"
                    placeholder="请填写联系人电话"
                    maxlength="11"
                    type="tel"
                    :rules="[{ required: true, validator: validatorPhone, message: '请填写联系人电话' }]"
                />
                <van-field
                    v-model="form.contacts[0].relationshipName"
                    label="关系"
                    is-link
                    readonly
                    input-align="right"
                    error-message-align="right"
                    placeholder="请选择联系人关系"
                    @click="showRelationship1 = true"
                    :rules="[{ required: true, message: '请选择联系人关系' }]"
                />
            </van-cell-group>
            <!-- 其他信息 -->
            <van-cell-group class="mt-[10px]">
                <div class="two-title">其他信息</div>
                <!-- @focus="onFocus" -->
                <van-field
                    v-model="form.contacts[1].name"
                    label="其他联系人"
                    class="right-interval"
                    input-align="right"
                    error-message-align="right"
                    placeholder="请填写联系人姓名"
                    :rules="[{ required: true, message: '请填写联系人姓名' }]"
                />
                <van-field
                    v-model="form.contacts[1].phone"
                    label="联系人电话"
                    class="right-interval"
                    input-align="right"
                    error-message-align="right"
                    placeholder="请填写联系人电话"
                    type="tel"
                    maxlength="11"
                    :rules="[ { required: true, validator: validatorPhone, message: '请填写联系人电话' } ]"
                />
                <van-field
                    v-model="form.contacts[1].relationshipName"
                    label="关系"
                    is-link
                    readonly
                    input-align="right"
                    error-message-align="right"
                    placeholder="请选择联系人与您的关系"
                    @click="showRelationship2 = true"
                    :rules="[{ required: true, message: '请选择联系人关系' }]"
                />
            </van-cell-group>
        </van-form>

        <!-- 提交 -->
        <div class="form-btn" @click="onSubmit">
          <van-button color="#6E92FF" round block type="primary" native-type="submit">
            提交
          </van-button>
        </div>
    </div>


    <!-- 学历选择 -->
    <van-popup v-model:show="showEducation" position="bottom" :safe-area-inset-bottom="true">
      <van-picker
        :columns="educationOptions"
        @confirm="onConfirmEducation"
        @cancel="showEducation = false"
      />
    </van-popup>
    <!-- 职业选择 -->
    <van-popup v-model:show="showCompanyPosition" position="bottom" :safe-area-inset-bottom="true">
      <van-picker
        :columns="companyPositionOptions"
        @confirm="onConfirmCompanyPosition"
        @cancel="showCompanyPosition = false"
      />
    </van-popup>
    <!-- 工作地址选择 -->
    <van-popup v-model:show="showCompanyArea" position="bottom" :safe-area-inset-bottom="true">
      <van-area
        :value="companyDistrictCode"
        :area-list="areaList"
        @confirm="onCompanyAreaConfirm"
        @cancel="showCompanyArea = false"
      />
    </van-popup>
    <!-- 家庭关系选择 -->
    <van-popup v-model:show="showRelationship1" position="bottom" :safe-area-inset-bottom="true">
      <van-picker
        :columns="relationship1Options"
        @confirm="onConfirmRelationship1"
        @cancel="showRelationship1 = false"
      />
    </van-popup>
    <!-- 其他关系选择 -->
    <van-popup v-model:show="showRelationship2" position="bottom" :safe-area-inset-bottom="true">
      <van-picker
        :columns="relationship2Options"
        @confirm="onConfirmRelationship2"
        @cancel="showRelationship2 = false"
      />
    </van-popup>
  </div>
</template>


<script setup>
import NavigationBar from '@/components/NavigationBar'
import { useRoute, useRouter } from 'vue-router'
import { useUserStore } from '@/stores'
import { validPhone } from '@/utils/common'
import { areaList } from '@vant/area-data'
import { saveCustInfo } from '@/api/customer'


const { proxy } = getCurrentInstance()
const route = useRoute()
const router = useRouter()
const userStore = useUserStore()
const isIphoneX = window.isIphoneX
const isAndroid = () => {
  let u = navigator.userAgent
  let isAndroid = u.indexOf('Android') > -1 || u.indexOf('Linux') > -1 // android终端或者uc浏览器
  return isAndroid === true
}


// 表单数据------------------------------------
const form = ref({
    // 个人信息
    educationName: '',
    companyPositionName: '',
    // 公司信息
    company: '',  
    companyTele: '',
    companyAreaData: '',
    companyAddr: '',
    // 家庭信息
    contacts: [
      {
        index: 1,
        name: '',
        phone: '',
        relationship: ''
      },
      {
        index: 2,
        name: '',
        phone: '',
        relationship: ''
      }
    ]
})
const validCompanyArea = val => (val ? true : false)
const validatorPhone = val => {
  if (!validPhone(val)) {
    return '请填写正确的手机号码'
  } else if (val === userStore.preOpenCardInfo.phone) {
    return '联系电话不能是本人的手机号'
  } else if (form.value.contacts[0].phone === form.value.contacts[1].phone) {
    return '家庭联系人电话和其他联系人电话不能是同一个'
  }
}
const marginTop = ref(30)
const onFocus = e => {
  if (isAndroid()) {
    const hhh =
      window.innerHeight -
      e.target.getBoundingClientRect().y -
      e.target.getBoundingClientRect().height
    if (hhh < 320) {
      marginTop.value = 30 + (320 - hhh)
    } else {
      marginTop.value = 30
    }
    nextTick(() => {
      const div = document.getElementById('show_words')
      div.scrollTop = div.scrollHeight
    })
  }
}
const onSubmit = () => {
  saveCustInfo({ custInfo: form.value }).then(res => {
    proxy.onToastSucc(() => {
        router.replace('/download/bindBankcard')
    }, '提交成功')
  })
}



// 弹窗选择--------------------------------------------
// 学历
const showEducation = ref(false)
const educationOptions = proxy.$global.EDUCATION_OPTIONS
const onConfirmEducation = val => {
  form.value.education = val.value
  form.value.educationName = val.text
  showEducation.value = false
}
// 职业
const showCompanyPosition = ref(false)
const companyPositionOptions = proxy.$global.COMPANY_POSITION_OPTIONS
const onConfirmCompanyPosition = val => {
  form.value.companyPosition = val.value
  form.value.companyPositionName = val.text
  showCompanyPosition.value = false
}
// 工作地址
const showCompanyArea = ref(false)
const companyDistrictCode = ref('')
const onCompanyAreaConfirm = areaValues => {
  form.value.companyAreaData = areaValues
    .filter(item => !!item)
    .map(item => item.name)
    .join('/')
  form.value.companyProvince = areaValues[0].name
  form.value.companyCity = areaValues[1].name
  form.value.companyDistrict = areaValues[2].name
  companyDistrictCode.value = areaValues[2].code
  showCompanyArea.value = false
}
// 家庭关系
const showRelationship1 = ref(false)
const relationship1Options = proxy.$global.RELATIONSHOP1_OPTIONS
const onConfirmRelationship1 = val => {
  form.value.contacts[0].relationship = val.value
  form.value.contacts[0].relationshipName = val.text
  showRelationship1.value = false
}
// 其他关系
const showRelationship2 = ref(false)
const relationship2Options = proxy.$global.RELATIONSHOP2_OPTIONS
const onConfirmRelationship2 = val => {
  form.value.contacts[1].relationship = val.value
  form.value.contacts[1].relationshipName = val.text
  showRelationship2.value = false
}

</script>


<style scoped lang="scss">
.auth2-page {
    width: 100%;
    height: 100%;
    min-height: 100vh;
    background: #fff;
    display: flex;
    flex-direction: column;

    .content {
        flex: 1;
        overflow-x: hidden;
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        padding-bottom: 80px;

        .title {
            padding: 10px 15px;
            color: #666;
            font-size: 14px;
            background-color: #f7f7f7;
        }

        :deep(.van-form) {
            .van-cell-group {
                &::after {
                    border: none !important;
                }
                .two-title {
                    padding: 10px;
                    font-size: 15px;
                    font-weight: 500;
                    color: #0a0a0a;
                    background: #ededed;
                }

                .van-field {
                    .van-field__label {

                    }
                    .van-field__value {
                        .van-field__body {
                            input {
                                &::placeholder {
                                    color: #666;
                                }
                            }
                        }
                    }
                    .van-cell__right-icon {
                        color: #c8c8cc;
                    }
                }
            }

            
        }

        .form-btn {
          margin: 40px 10px;
        }
    }
}
</style>