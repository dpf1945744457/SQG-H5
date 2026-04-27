<template>
  <div class="full_width exchange_page">
    <navigation-bar pageName="金豆记录" is-back></navigation-bar>

    <div class="cell_box">
      <div class="name">积分总数</div>
      <div class="value_box">
        <span class="num">{{ integralData.avaliableIntegral || 0 }}</span>
        <span class="unit">积分</span>
      </div>
    </div>

    <div class="tips_box">
      <span>积分金豆比例：</span>
      <span class="blue">10:1</span>
    </div>

    <div class="cell_box">
      <div class="name">金豆个数</div>
      <div class="value_box">
        <div class="input_box">
          <!-- <input type="number" v-model="goldenBean" class="a_input" placeholder="请输入金豆个数" /> -->
          <van-stepper v-model="goldenBean" integer :max="maxGolden" @change="onGoldenChange" />
        </div>
        <span class="unit">颗</span>
      </div>
    </div>

    <div class="btn_group">
      <van-button class="btn" type="primary" round :disabled="!goldenBean" @click="applyExchange()"
        >申请兑换</van-button
      >
    </div>

    <!-- 手机验证码弹框 开始 -->
    <mobile-message v-model:show="showPopup" :phone="phone" @save="saveExchange"></mobile-message>
    <!-- 手机验证码弹框 end -->
  </div>
</template>

<script setup>
import { getIntegral } from '@/api/customer'
import { SUBMIT_EXCHANGE_GOLDEN } from '@/api/my'
import { Toast } from 'vant'
import MobileMessage from '@/components/MobileMessage/index.vue'
const { proxy } = getCurrentInstance()
const router = useRouter()
const store = useStore()
import { useUserStore } from '@/stores'
const userStore = useUserStore()

// 积分
const integralData = ref({})

// 金豆数量
const goldenBean = ref(0)

// 按钮loading
const loading = ref(false)

// 弹框是否显示
const showPopup = ref(false)

const phone = ref('')

const maxGolden = ref(0)

// 获取用户积分
const getInfo = () => {
  getIntegral().then(res => {
    let _obj = res.data || {}
    integralData.value = res.data || {}
    maxGolden.value = parseInt(Number(_obj.avaliableIntegral) / 10)
  })
}

// 申请兑换
const applyExchange = () => {
  let _num = Number(goldenBean.value) * 10
  let m = Number(integralData.value.avaliableIntegral)
  if (_num > m) {
    Toast('积分不足')
    return false
  }
  showPopup.value = true
}

// 申请兑换
const saveExchange = e => {
  let params = {}
  params.goldBean = Number(goldenBean.value)
  params.code = e
  SUBMIT_EXCHANGE_GOLDEN(params).then(res => {
    if (res.rspCode == '0000') {
      router.push('/my/integral/result')
    }
  })
}

// 生命周期-页面加载完成
onMounted(() => {
  phone.value = userStore.info?.phone
  getInfo()
})
</script>

<style lang="scss" scoped>
.cell_box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 56px;
  background: #ffffff;
  border-radius: 4px;
  margin: 20px 10px 0 10px;
  padding: 10px;
  box-sizing: border-box;

  .name,
  .unit {
    flex-shrink: 0;
    font-size: 15px;
    font-family: PingFang-SC-Bold, PingFang-SC;
    font-weight: bold;
    color: #363636;
    line-height: 21px;
  }

  .unit {
    margin-left: 8px;
  }

  .value_box {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    margin-left: 10px;

    .num {
      font-size: 15px;
      font-family: PingFang-SC-Bold, PingFang-SC;
      font-weight: bold;
      color: #ff772b;
      line-height: 21px;
    }

    .input_box {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: flex-end;

      .a_input {
        width: 100%;
        text-align: right;
        font-size: 15px;
        font-family: PingFang-SC-Bold, PingFang-SC;
        font-weight: bold;
        color: #a8a8a8;
        line-height: 21px;
        height: 21px;
        padding: 0;
        border: 0;
        box-sizing: border-box;
      }
    }
  }
}

.tips_box {
  font-size: 12px;
  font-family: PingFang-SC-Regular, PingFang-SC;
  font-weight: 400;
  color: #363636;
  line-height: 17px;
  margin: 6px 10px 0 10px;

  .blue {
    color: #ff772b;
  }
}

.btn_group {
  margin: 82px 10px 0 10px;

  .btn {
    width: 100%;
    height: 44px;
    background: #ff772b;
    border-radius: 22px;
  }
}
</style>
