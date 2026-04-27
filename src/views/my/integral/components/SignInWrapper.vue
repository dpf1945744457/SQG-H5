<template>
  <div class="sign-wrapper">
    <div class="sign-wrapper-title">已签{{ signNum }}天</div>
    <div class="sign-wrapper-content">
      <div class="notice" v-if="bonusSign">再签{{ 7-signNum }}天，可获得连签奖{{bonusSign.integral}}积分</div>
      <div class="list">
        <div :class="`item ${item.flag === 'Y' ? 'active' : ''}`" v-for="item in signList" :key="item.day">
          <div class="mini-text">+{{ item.integral }}</div>
          <img class="sign-img" :src="item.flag === 'Y' ? activeImg : inactiveImg">
          <div class="day mini-text">
            <span v-if="item.today==='Y'">今天</span>
            <span v-else>第{{ item.day }}天</span>
          </div>
        </div>
      </div>
    </div>
    <div class="sign-btn">
      <div v-if="!isSign" class="btn" @click="handleSignIn">立即签到</div>
      <div v-else class="text">已签到，明日再来哦~</div>
    </div>
  </div>
</template>

<script setup>
  import { getIntegralSign, submitSign } from '@/api/customer'
  import activeImg from '@/assets/icons/my/integral-active.png'
  import inactiveImg from '@/assets/icons/my/integral-inactive.png'
  import { Toast } from 'vant'
  const signNum = ref(0)
  const isSign = ref(false)
  const data = reactive({
    bonusSign: {}
  })
  const signList = ref([])
  const { bonusSign } = toRefs(data)
  const emit = defineEmits(['updateIntegral'])
  onMounted(() => {
    integralSign()
  })
  const integralSign = () => {
    getIntegralSign().then(res => {
      const today = new Date()
      const week = today.getDay() === 0 ? 7 : today.getDay()
      let list = res.data.signList.map(item => {
        if (item.day < week) { // 今日之前的不可再签到
          item.disabled = true
        } else if (item.day === week) { // 今天
          item.today = 'Y'
          isSign.value = item.flag === 'Y' ? true : false
        }
        if (item.flag ==='Y') { // 累计签到
          signNum.value ++
        }
        return item
      })
      signList.value = list
      bonusSign.value = res.data.bonusSign
    })
  }
  const handleSignIn = () => {
    if(!isSign.value) {
      submitSign().then(res => {
        Toast.success('签到成功！')
        integralSign()
        emit('updateIntegral')
      })
    } else {
      Toast('今日已签到')
    }
  }
</script>

<style lang="scss" scoped>
  .sign-wrapper{
    margin: 10px;
    padding: 0 10px;
    padding-top: 8px;
    background: #FFFFFF;
    border-radius: 12px;
    &-title{
      font-size: 15px;
      font-family: PingFang-SC-Bold, PingFang-SC;
      font-weight: bold;
      color: #363636;
      line-height: 21px;
    }
    &-content{
      .notice{
        margin-top: 5px;
        font-size: 12px;
        transform: scale(0.9);
        transform-origin: left top;
        font-family: PingFangSC-Regular, PingFang SC;
        font-weight: 400;
        color: #A8A8A8;
      }
      .list {
        margin-top:10px;
        display: flex;
        .item {
          width: 45px;
          padding-top: 5px;
          padding-bottom: 3px;
          background: #F5F5F2;
          border-radius: 4px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          margin-right: 6px;
          .mini-text{
            font-size: 12px;
            transform: scale(0.85);
            transform-origin: center top;
          }
          .day{
            color: #EF8F39;
          }
          .sign-img{
            width: 42px;
            height: 42px;
            display: block;
            margin: 0 auto;
          }
        }
        .item.active{
          color: #EAC68C;
        }
        .item:last-child {
          margin-right: 0;
        }
      }
    }
    .sign-btn{
      display: flex;
      justify-content: center;
      .btn{
        width: 161px;
        height: 33px;
        display: flex;
        justify-content: center;
        align-items: center;
        background: linear-gradient(180deg, #5A8AFF 0%, #FF772B 100%);
        border-radius: 17px;
        font-size: 14px;
        font-family: PingFang-SC-Bold, PingFang-SC;
        font-weight: bold;
        color: #FFFFFF;
        margin-top: 14px;
        margin-bottom: 10px;
      }
      .text{
        margin-top: 21px;
        margin-bottom: 16px;
        font-size: 14px;
        font-family: PingFangSC-Regular, PingFang SC;
        font-weight: 400;
        color: #A8A8A8;
        line-height: 20px;
      }
    }
  }
</style>