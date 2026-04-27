<template>
  <div class="page-face">
    <div class="tips-title">为了保障资金安全</div>
    <div class="tips-info">需采集你本人的人脸信息以核实身份</div>
    <div class="face-warpper">
      <img src="@/assets/images/face-bg.png" />
    </div>
    <div class="footer">
      <div class="text">信息仅用于核实您的身份，将加密保障您的信息安全</div>
      <div class="face-btn theme-bg" @click="appMotion">
        开始识别
      </div>
    </div>
  </div>
</template>

<script setup>
  import { uploadBase64 } from '@/api/base'
  import { Toast } from 'vant'
  const props = defineProps({
    modelValue: {
      type: Object
    },
    custIdCard: {
      type: Object,
      default: () => {}
    }
  })
  const { proxy } = getCurrentInstance()
  const validShow = ref(false)
  const emit = defineEmits(['on-submit'])
  const motion = (params) => {
    const data = JSON.parse(params.replace(/\r|\n/g,''))
    if(data.faceStatus ==='PASS') {
      props.modelValue.faceScore = data.faceScore
      props.modelValue.faceStatus = data.faceStatus
      emit('on-submit')
      // const imgBase64 = data.faceImg.replace(/\n/g, '')
      // uploadBase64({ base64: imgBase64, fileName: 'faceImg' }).then(res => {
      //   props.modelValue.faceImg = res.link
      //   props.modelValue.faceScore = data.faceScope
      //   props.modelValue.faceStatus = data.faceStatus
      //   emit('on-submit')
      // })
    } else {
      Toast.fail('识别失败，请重试！')
    }
  }
  const appMotion = () => {
    // uni.postMessage({
    //   data: {
    //     action: 'motion',
    //     data: { idcard: props.custIdCard.idcard, name: props.custIdCard.name }
    //   }
    // })
    proxy.$sendMessageToApp("motion",{ idcard: props.custIdCard.idcard, name: props.custIdCard.name });
  }
  onMounted(() => {
    // window.motion = motion
    proxy.$receiveMessageFromApp("motion",motion);
  })
</script>

<style lang="scss" scoped>
  .page-face{
    padding: 15px;
    overflow: hidden;
    overflow-y: auto;
  }
  .tips-title{
    margin-top: 7px;
    font-size: 18px;
    font-weight: 500;
    color: #363636;
  }
  .tips-info{
    margin-top: 3px;
    font-size: 13px;
    line-height: 18px;
    color: #909090;
    font-weight: 500;
  }
  .face-warpper{
    margin-top: 38px;
    padding-bottom: 40px;
    img {
      width: 100%;
    }
  }
  .footer{
    .text{
      text-align: center;
      font-size: 12px;
      color: #A8A8A8;
      margin-bottom: 10px;
    }
    .face-btn{
      margin: 0 30px;
      height: 49px;
      border-radius: 25px;
      color: #ffffff;
      line-height: 49px;
      font-size: 16px;
      text-align: center;
    }
  }
</style>