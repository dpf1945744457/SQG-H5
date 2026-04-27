<template>
  <div class="info-page">
    <navigation-bar pageName="基本信息" :onLeftClickFn="onBackClick"></navigation-bar>
    <div class="info-page-context" id="show_words" :class="{ 'iphonex-bottom': false }">
      <div class="title">完善基本信息</div>
      <div class="mt-[10px] mb-[10px] ml-[10px] text-[15px] font-500 text-[#0a0a0a]">个人信息</div>
      <van-form @submit="onSubmit">
        <van-cell-group>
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
        <div class="mt-[10px] mb-[10px] ml-[10px] text-[15px] font-500 text-[#0a0a0a]">公司信息</div>
        <van-cell-group class="mt-[10px]">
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
        <div class="mt-[10px] mb-[10px] ml-[10px] text-[15px] font-500 text-[#0a0a0a]">家庭信息</div>
        <van-cell-group class="mt-[10px]">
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
            :rules="[{ required: true, validator: validatorPhone0, message: '请填写联系人电话' }]"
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
        <div class="mt-[10px] mb-[10px] ml-[10px] text-[15px] font-500 text-[#0a0a0a]">其他信息</div>
        <van-cell-group class="mt-[10px]">
          <van-field
            v-model="form.contacts[1].name"
            label="其他联系人"
            @focus="onFocus"
            class="right-interval"
            input-align="right"
            error-message-align="right"
            placeholder="请填写联系人姓名"
            :rules="[{ required: true, message: '请填写联系人姓名' }]"
          />
          <van-field
            v-model="form.contacts[1].phone"
            label="联系人电话"
            @focus="onFocus"
            class="right-interval"
            input-align="right"
            error-message-align="right"
            placeholder="请填写联系人电话"
            type="tel"
            maxlength="11"
            :rules="[
              { required: true, validator: validatorOtherPhone, message: '请填写联系人电话' }
            ]"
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

        <!-- <van-cell-group>
          <van-field
            v-model="form.marriageName"
            label="婚姻"
            is-link
            readonly
            placeholder="请选择婚姻状况"
            @click="showMarriage = true"
            :rules="[{ required: true, message: '请选择婚姻状况' }]"
          />
          
          <van-field
            v-model="form.liveStatusName"
            label="住房情况"
            is-link
            readonly
            placeholder="请选择住房情况"
            @click="showLiveStatus = true"
            :rules="[{ required: true, message: '请选择住房情况' }]"
          />
          <van-field
            v-model="form.liveAreaData"
            is-link
            readonly
            label="居住地址"
            placeholder="点击选择省市区"
            :rules="[{ validator: validLiveArea, message: '请选择省市区' }]"
            @click="showLiveArea = true"
          />
          <van-field
            v-model="form.liveAddr"
            placeholder="请补充详细居住地址 如：XX路/街道XX号XX小区XX栋XX"
            type="textarea"
            :rules="[{ required: true, message: '请填写详细居住地址' }]"
          />
        </van-cell-group>
        <van-cell-group class="mt-[10px]">
          
          <van-field
            v-model="form.companyProfessionName"
            label="行业"
            is-link
            readonly
            placeholder="请选择您的行业"
            @click="showCompanyProfession = true"
            :rules="[{ required: true, message: '请选择您的行业' }]"
          />
          <van-field
            v-model="form.yearIncomeName"
            label="年收入"
            is-link
            readonly
            placeholder="请选择您的年收入"
            @click="showYearIncome = true"
            :rules="[{ required: true, message: '请选择您的年收入' }]"
          />
        </van-cell-group> -->

        <div
          :style="{ 'margin-top': marginTop + 'px' }"
          :class="`form-btn ${isIphoneX ? 'iphonex-bottom' : ''}`"
        >
          <van-button color="#6E92FF" round block type="primary" native-type="submit">
            提交
          </van-button>
        </div>
      </van-form>
    </div>
    <van-popup v-model:show="showEducation" position="bottom" :safe-area-inset-bottom="true">
      <van-picker
        :columns="educationOptions"
        @confirm="onConfirmEducation"
        @cancel="showEducation = false"
      />
    </van-popup>
    <van-popup v-model:show="showCompanyPosition" position="bottom" :safe-area-inset-bottom="true">
      <van-picker
        :columns="companyPositionOptions"
        @confirm="onConfirmCompanyPosition"
        @cancel="showCompanyPosition = false"
      />
    </van-popup>
    <van-popup
      v-model:show="showCompanyProfession"
      position="bottom"
      :safe-area-inset-bottom="true"
    >
      <van-picker
        :columns="companyProfessionOptions"
        @confirm="onConfirmCompanyProfession"
        @cancel="showCompanyProfession = false"
      />
    </van-popup>
    <van-popup v-model:show="showYearIncome" position="bottom" :safe-area-inset-bottom="true">
      <van-picker
        :columns="yearIncomeOptions"
        @confirm="onConfirmYearIncome"
        @cancel="showYearIncome = false"
      />
    </van-popup>
    <van-popup v-model:show="showLiveStatus" position="bottom" :safe-area-inset-bottom="true">
      <van-picker
        :columns="liveStatusOptions"
        @confirm="onConfirmLiveStatus"
        @cancel="showLiveStatus = false"
      />
    </van-popup>
    <van-popup v-model:show="showLiveArea" position="bottom">
      <van-area
        :value="form.LiveDistrictCode"
        :area-list="areaList"
        @confirm="onLiveAreaConfirm"
        @cancel="showLiveArea = false"
      />
    </van-popup>
    <van-popup v-model:show="showMarriage" position="bottom" :safe-area-inset-bottom="true">
      <van-picker
        :columns="marriageOptions"
        @confirm="onConfirmMarriage"
        @cancel="showMarriage = false"
      />
    </van-popup>
    <van-popup v-model:show="showCompanyArea" position="bottom">
      <van-area
        :value="form.companyDistrictCode"
        :area-list="areaList"
        @confirm="onCompanyAreaConfirm"
        @cancel="showCompanyArea = false"
      />
    </van-popup>
    <van-popup v-model:show="showRelationship1" position="bottom" :safe-area-inset-bottom="true">
      <van-picker
        :columns="relationship1Options"
        @confirm="onConfirmRelationship1"
        @cancel="showRelationship1 = false"
      />
    </van-popup>
    <van-popup v-model:show="showRelationship2" position="bottom" :safe-area-inset-bottom="true">
      <van-picker
        :columns="relationship2Options"
        @confirm="onConfirmRelationship2"
        @cancel="showRelationship2 = false"
      />
    </van-popup>
  </div>
</template>

<script setup name="CustInfo">
import { saveCustInfo } from '@/api/customer'
import NavigationBar from '@/components/NavigationBar'
import { areaList } from '@vant/area-data'
import { validPhone } from '@/utils/common'
import { useUserStore } from '@/stores'
import { getInfo } from '@/api/login'
import {  version } from "@/api/home";

const { proxy } = getCurrentInstance()
const isIphoneX = window.isIphoneX
const store = useStore()
const route = useRoute()
const userStore = useUserStore()

const router = useRouter()
const backRouter = ref('')
const data = reactive({
  form: {
    education: '',
    educationName: '',
    liveStatus: '',
    liveStatusName: '',
    liveProvince: '',
    liveCity: '',
    liveDistrict: '',
    liveAddr: '',
    liveAreaData: '',
    liveDistrictCode: '',
    marriage: '',
    marriageName: '',
    spouseIdCard: '',
    spouseName: '',
    spousePhone: '',
    spouseCompany: '',
    companyPosition: '',
    companyPositionName: '',
    companyProfession: '',
    companyProfessionName: '',
    yearIncome: '',
    yearIncomeName: '',
    company: '',
    companyTele: '',
    companyAreaData: '',
    companyDistrict: '',
    companyDistrictCode: '',
    companyAddr: '',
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
  }
})
let params = {}
const { form } = toRefs(data)
const validLiveArea = val => (val ? true : false)
const validCompanyArea = val => (val ? true : false)
const validatorPhone0 = val => {
  if (!validPhone(val)) {
    return '请填写正确的手机号码'
  } else if (val === userStore.info.phone) {
    return '联系电话不能是本人的手机号'
  } else if (val === form.value.contacts[1].phone) {
    return '家庭联系人电话和其他联系人电话不能是同一个'
  }
}
const validatorOtherPhone = val => {
  if (!validPhone(val)) {
    return '请填写正确的手机号码'
  } else if (val === userStore.info.phone) {
    return '联系电话不能是本人的手机号'
  } else if (val === form.value.contacts[0].phone) {
    return '其他联系人电话和家庭联系人电话不能是同一个'
  }
}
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
// 行业
const showCompanyProfession = ref(false)
const companyProfessionOptions = proxy.$global.COMPANY_PROFESSION_OPTIONS
const onConfirmCompanyProfession = val => {
  form.value.companyProfession = val.value
  form.value.companyProfessionName = val.text
  showCompanyProfession.value = false
}
// 年收入
const showYearIncome = ref(false)
const yearIncomeOptions = proxy.$global.YEAR_INCOME_OPTIONS
const onConfirmYearIncome = val => {
  form.value.yearIncome = val.value
  form.value.yearIncomeName = val.text
  showYearIncome.value = false
}
// 居住情况
const showLiveStatus = ref(false)
const liveStatusOptions = proxy.$global.LIVESTATUS_OPTIONS
const onConfirmLiveStatus = val => {
  form.value.liveStatus = val.value
  form.value.liveStatusName = val.text
  showLiveStatus.value = false
}
// 婚姻情况
const showMarriage = ref(false)
const marriageOptions = proxy.$global.MARRIAGE_OPTIONS
const onConfirmMarriage = val => {
  form.value.marriage = val.value
  form.value.marriageName = val.text
  showMarriage.value = false
}
// 居住区域选择
const showLiveArea = ref(false)
const onLiveAreaConfirm = areaValues => {
  form.value.liveAreaData = areaValues
    .filter(item => !!item)
    .map(item => item.name)
    .join('/')
  form.value.liveProvince = areaValues[0].name
  form.value.liveCity = areaValues[1].name
  form.value.liveDistrict = areaValues[2].name
  form.value.liveDistrictCode = areaValues[2].code
  showLiveArea.value = false
}
// 公司区域选择
const showCompanyArea = ref(false)
const onCompanyAreaConfirm = areaValues => {
  form.value.companyAreaData = areaValues
    .filter(item => !!item)
    .map(item => item.name)
    .join('/')
  form.value.companyProvince = areaValues[0].name
  form.value.companyCity = areaValues[1].name
  form.value.companyDistrict = areaValues[2].name
  form.value.companyDistrictCode = areaValues[2].code
  showCompanyArea.value = false
}
const showRelationship1 = ref(false)
const relationship1Options = proxy.$global.RELATIONSHOP1_OPTIONS
const onConfirmRelationship1 = val => {
  form.value.contacts[0].relationship = val.value
  form.value.contacts[0].relationshipName = val.text
  showRelationship1.value = false
}
const showRelationship2 = ref(false)
const relationship2Options = proxy.$global.RELATIONSHOP2_OPTIONS
const onConfirmRelationship2 = val => {
  form.value.contacts[1].relationship = val.value
  form.value.contacts[1].relationshipName = val.text
  showRelationship2.value = false
}
const onBackClick = () => {
  router.go(-1)
}
const onSubmit = () => {
  backRouter.value = sessionStorage.getItem('backUrl') || ''
  saveCustInfo({ custInfo: form.value }).then(res => {
    proxy.$sendMessageToApp('reloadUser')
    proxy.onToastSucc(() => {
      if (params.whole === '1') {
        router.replace({ path: '/product/whole-detail', query: { productId: params.productId } })
      } else {
        // router.replace({ name: 'ActiveLoading' })
        // 人脸识别完不再自动授信,此问题修改后的逻辑
        goToNext()
        // proxy.$sendMessageToApp("reloadUrl", { url: "/limit" });
      }
    }, '提交成功')
    // store.dispatch("GetInfo").then((res) => {
    //   proxy.onToastSucc(() => {
    //     if (params.whole === "1") {
    //       router.replace({ path: "/product/whole-detail", query: { productId: params.productId } });
    //     } else {
    //       // router.replace({ name: 'ActiveLoading' })
    //       // 人脸识别完不再自动授信,此问题修改后的逻辑
    //       goToNext();
    //     }
    //     proxy.$sendMessageToApp("reloadUrl", { url: "/limit" });
    //   }, "提交成功");
    // });
  })
}
const goToNext = async () => {
  if (backRouter.value) {
    sessionStorage.removeItem('backUrl')
    router.replace(backRouter.value)
  } else {
    const res = await version()
    const appVersion = res.data
    const vipRedirectPath = localStorage.getItem('vipRedirectPath')
    if (vipRedirectPath) {
      localStorage.removeItem('vipRedirectPath')
      proxy.appTabBarController(vipRedirectPath, true)
    } else if(appVersion == false){
      proxy.appTabBarController("/member", true);
    } else {
      proxy.appTabBarController('/limit', true)
    }
    // proxy.appTabBarController("/limit", true);
    // router.replace({ path: '/cash-loan2', query: { type: 'isLimit' } })
    // router.replace('/prescribedAmount')
  }
}
const isAndroid = () => {
  let u = navigator.userAgent
  let isAndroid = u.indexOf('Android') > -1 || u.indexOf('Linux') > -1 // android终端或者uc浏览器
  return isAndroid === true
}
const marginTop = ref(30)

// 添加模拟数据方法
const useCachedData = () => {
  // 模拟数据
  const mockData = {
    education: '01',
    educationName: '大专',
    liveStatus: '01',
    liveStatusName: '自有住房',
    liveProvince: '广东省',
    liveCity: '深圳市',
    liveDistrict: '南山区',
    liveAddr: '科技园路123号',
    liveAreaData: '广东省/深圳市/南山区',
    liveDistrictCode: '440305',
    marriage: '01',
    marriageName: '已婚',
    companyPosition: '01',
    companyPositionName: '企业管理人员',
    companyProfession: '01',
    companyProfessionName: '金融业',
    yearIncome: '03',
    yearIncomeName: '20-50万',
    company: '深圳市科技有限公司',
    companyTele: '0755-88888888',
    companyAreaData: '广东省/深圳市/南山区',
    companyDistrict: '南山区',
    companyDistrictCode: '440305',
    companyAddr: '科技园路456号',
    contacts: [
      {
        index: 1,
        name: '张三',
        phone: '13800138000',
        relationship: '01',
        relationshipName: '配偶'
      },
      {
        index: 2,
        name: '李四',
        phone: '13900139000',
        relationship: '02',
        relationshipName: '父母'
      }
    ]
  }

  // 将模拟数据赋值给表单
  Object.assign(form.value, mockData)
}

const getUserInfo = async () => {
  try {
    const userInfo = await useUserStore().GetInfo()
    if (userInfo.data && userInfo.data.custInfo) {
      const custInfo = userInfo.data.custInfo
      // 确保 contacts 数组存在且有正确的结构
      if (!custInfo.contacts || !Array.isArray(custInfo.contacts)) {
        custInfo.contacts = [
          {
            index: 1,
            name: '',
            phone: '',
            relationship: '',
            relationshipName: ''
          },
          {
            index: 2,
            name: '',
            phone: '',
            relationship: '',
            relationshipName: ''
          }
        ]
      } else {
        // 确保数组至少有两个元素
        while (custInfo.contacts.length < 2) {
          custInfo.contacts.push({
            index: custInfo.contacts.length + 1,
            name: '',
            phone: '',
            relationship: '',
            relationshipName: ''
          })
        }
      }

      // 合并用户信息到表单
      Object.assign(form.value, custInfo)

      // 处理下拉选项的显示值
      form.value.educationName =
        educationOptions.find(item => item.value === form.value.education)?.text || ''

      form.value.companyPositionName =
        companyPositionOptions.find(item => item.value === form.value.companyPosition)?.text || ''

      if (form.value.companyProvince && form.value.companyCity && form.value.companyDistrict) {
        form.value.companyAreaData =
          form.value.companyProvince +
          '/' +
          form.value.companyCity +
          '/' +
          form.value.companyDistrict
      }
    }
  } catch (error) {
    console.error('获取用户信息失败:', error)
    // 如果获取失败，使用默认值
    form.value.contacts = [
      {
        index: 1,
        name: '',
        phone: '',
        relationship: '',
        relationshipName: ''
      },
      {
        index: 2,
        name: '',
        phone: '',
        relationship: '',
        relationshipName: ''
      }
    ]
  }
}

// 在组件挂载时调用
onMounted(() => {
  // useCachedData();
  getUserInfo()
})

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
</script>

<style lang="scss" scoped>
.info-page {
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  position: absolute;
  background-color: #eeeeee;
  &-context {
    flex-grow: 1;
    overflow: hidden;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    .title {
      padding: 10px 15px;
      color: #666;
      font-size: 14px;
      background-color: #f7f7f7;
    }
  }
}
.form-btn {
  margin: 46px 30px 23px;
}
.form-btn.android {
  margin-top: 200px;
}

.color-1 {
  color: #0a0a0a;
}

::v-deep .van-cell__right-icon {
  color: #c8c8cc;
}
::v-deep input::-webkit-input-placeholder {
  color: #666;
}
.right-interval ::v-deep .van-cell__value {
  padding-right: 20px;
}
</style>
