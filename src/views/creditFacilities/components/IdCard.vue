<template>
  <div class="idcard-page">
    <div class="tips-title">温馨提示</div>
    <div class="tips-info">
      扫描身份证需要获取您的相机权限，身份证信息需要你本人真实信息，否则将申请失败，请知悉。
    </div>
    <!-- <div class="tips-info">信息仅用于核实您的身份，将加密保障您的信息安全</div> -->
    <div class="content">
      <div class="title">
        <div class="title-main">上传身份证</div>
        <!-- <div class="title-save">
          <img src="@/assets/images/id_card/save.png" />
          <span>信息安全保护中</span>
        </div> -->
        <div class="title-desc">请上传身份证照片验证身份，确保照片清晰、四角完整</div>
      </div>
      <div class="pic-wrapper">
        <div class="picture-item">
          <div class="upload id-font">
            <div class="add"></div>
            <img v-if="modelValue.idcardFrontImg" class="img" :src="modelValue.idcardFrontImg" />
            <van-icon
              size="20"
              v-if="modelValue.idcardFrontImg"
              class="close"
              name="clear"
              @click.stop="onDelImg('idcardFrontImg')"
            />
            <input
              type="file"
              ref="frontImageInput"
              accept="image/*"
              class="hidden-input"
              @change="handleImageUpload($event, 'FRONT')"
            />
          </div>
          <div class="upload-text"><span>点击拍摄</span><span class="highlight">人像面</span></div>
        </div>
        <div class="picture-item">
          <div class="upload id-back">
            <div class="add"></div>
            <img v-if="modelValue.idcardBackImg" class="img" :src="modelValue.idcardBackImg" />
            <van-icon
              size="20"
              v-if="modelValue.idcardBackImg"
              class="close"
              name="clear"
              @click.stop="onDelImg('idcardBackImg')"
            />
            <input
              type="file"
              ref="backImageInput"
              accept="image/*"
              class="hidden-input"
              @change="handleImageUpload($event, 'BACK')"
            />
          </div>
          <div class="upload-text"><span>点击拍摄</span><span class="highlight">国徽面</span></div>
        </div>
      </div>
    </div>
    <div class="agreement flex">
      <van-checkbox v-model="agreement" icon-size="15px" checked-color="#6e92ff"></van-checkbox>
      <div class="text">
        <span>我已阅读并同意</span>
        <span class="deepen" @click="onAgreement('SIGNATURE_AUTHORIZATION')"
          >《电子签章授权书》</span
        >
        <span class="deepen" @click="onAgreement('FACE_RECOGNITION')">《人脸识别授权书》</span>
        <span class="deepen" @click="onAgreement('INFO_AUTHORIZATION')"
          >《个人信息查询及使用综合授权书》</span
        >
      </div>
    </div>
    <div :class="`submit-btn ${valid && agreement ? '' : 'disabled'}`" @click="onVliad">下一步</div>
    <div class="line"></div>
    <div class="shoot-title">拍摄须知</div>
    <div class="shoot-notice">
      <img src="@/assets/images/id_card/notice1@2x.png" alt="" />
      <img src="@/assets/images/id_card/notice2@2x.png" alt="" />
      <img src="@/assets/images/id_card/notice3@2x.png" alt="" />
      <img src="@/assets/images/id_card/notice4@2x.png" alt="" />
    </div>
    <AgreementPopup ref="agreementPopupRef" :_key="agreementKey" />
    <van-popup
      v-model:show="validShow"
      position="bottom"
      :class="{ 'iphonex-bottom': false }"
      :style="{
        'max-height': '90vh',
        display: 'flex',
        'flex-direction': 'column',
        'border-radius': '16px 16px 0px 0px'
      }"
    >
      <div class="popup-title">
        <div class="text-center text-[16px]">实名认证</div>
      </div>
      <div class="valid-content">
        <div class="valid-tips">请确认你的身份信息准确无误，一经实名信息不可更改</div>
        <div class="valid-info">姓名：{{ modelValue.name }}</div>
        <div class="valid-info">
          身份证号：{{ modelValue.idcard ? idCardFormat(modelValue.idcard) : '' }}
        </div>
        <div class="valid-submit" @click="onNext">确认提交</div>
      </div>
    </van-popup>

    <!-- 直接在页面实现旋转弹窗 -->
    <image-cropper ref="imageCropperRef" @cropSuccess="handleCropSuccess" />
  </div>
</template>

<script setup>
import NavigationBar from '@/components/NavigationBar'
import { uploadBase64, countValid, ocrSubmit } from '@/api/base'
import { Dialog, Toast } from 'vant'
import { isUnder18 } from '@/utils/common.js'
import { ref, watch, onMounted, onActivated, getCurrentInstance, defineExpose } from 'vue'
import { useRouter } from 'vue-router'
import AgreementPopup from '@/components/agreementPopup/index.vue'
import ImageCropper from '@/components/ImageCropper/index.vue'

const isIphoneX = window.isIphoneX
const { proxy } = getCurrentInstance()
const validShow = ref(false)
const router = useRouter()
const valid = ref(false)
const agreement = ref(false)

// 图片上传处理
const frontImageInput = ref(null)
const backImageInput = ref(null)

// 协议相关
const agreementPopupRef = ref(null)
const agreementKey = ref('')

// 裁剪相关
const imageCropperRef = ref(null)
const currentImageSide = ref('')

const props = defineProps({
  modelValue: {
    type: Object
  }
})

const emit = defineEmits(['on-next', 'updateAgreement'])

watch(
  () => props.modelValue,
  newVal => {
    if (newVal.idcardFrontImg && newVal.idcardBackImg) {
      valid.value = true
    }
  },
  {
    deep: true
  }
)

// 暴露设置协议状态的方法
const setAgreement = value => {
  agreement.value = value
}

// 使用defineExpose暴露方法
defineExpose({
  setAgreement
})

// 处理裁剪结果
const handleCropSuccess = async croppedBase64 => {
  try {
    Toast.loading({
      message: '处理中...',
      forbidClick: true
    })

    // 获取base64图片数据部分
    const photoBase64 = croppedBase64.split(',')[1]

    // 先上传图片获取URL
    const uploadResult = await uploadBase64({
      base64: photoBase64,
      fileName: currentImageSide.value === 'FRONT' ? 'idcardfront' : 'idcardback'
    })

    // 进行OCR识别
    Toast.loading({
      message: '识别中...',
      forbidClick: true
    })

    try {
      const res = await ocrSubmit({
        apiCode: 'UC004',
        side: currentImageSide.value,
        base64Image: photoBase64,
        requestId: Date.now()
      })

      const data = res.data

      // 设置识别数据和图片URL
      if (currentImageSide.value === 'FRONT') {
        Object.assign(props.modelValue, {
          idcardFrontImg: uploadResult.link,
          idcard: data.idcard,
          name: data.name,
          gender: data.gender,
          nation: data.nation,
          birthday: data.birthday,
          idcardAddr: data.idcardAddr
        })
      } else {
        Object.assign(props.modelValue, {
          idcardBackImg: uploadResult.link,
          office: data.office,
          startTime: data.startTime,
          endTime: data.endTime
        })
      }

      // 缓存整个表单数据
      // localStorage.setItem('testCache_idCardForm', JSON.stringify(props.modelValue));

      // 检查是否两面都有数据
      if (props.modelValue.idcardFrontImg && props.modelValue.idcardBackImg) {
        valid.value = true
      }

      Toast.success('识别成功')
    } catch (error) {
      console.error('OCR识别失败:', error)
      Toast.fail('识别失败，请重试')
    }
  } catch (error) {
    console.error('处理图片时出错:', error)
    Toast.fail('处理失败，请重试')
  } finally {
    Toast.clear()
  }
}

// 修改图片上传处理，使用裁剪组件
const handleImageUpload = async (event, side) => {
  const file = event.target.files[0]
  if (!file) return

  // 保存当前操作面
  currentImageSide.value = side

  // 转换为base64
  const reader = new FileReader()
  reader.onload = async e => {
    // 使用裁剪组件处理图片
    imageCropperRef.value.startCrop(e.target.result)
  }

  reader.readAsDataURL(file)

  // 清空input，以便于再次选择同一文件
  event.target.value = ''
}

// 简化测试缓存加载方法
const useCachedData = () => {
  const cachedForm = localStorage.getItem('testCache_idCardForm')
  if (cachedForm && !props.modelValue.idcardFrontImg) {
    // 直接恢复整个表单数据
    Object.assign(props.modelValue, JSON.parse(cachedForm))

    // 如果两边都有数据，设置有效标志
    if (props.modelValue.idcardFrontImg && props.modelValue.idcardBackImg) {
      valid.value = true
    }
  }
}

const onVliad = () => {
  if (valid.value && agreement.value) {
    validShow.value = true
  }
}

const onAgreement = keys => {
  agreementKey.value = keys
  agreementPopupRef.value.show = true
}

const idCardFormat = idcard => {
  return idcard.substring(0, 6) + ' ' + idcard.substring(6, 14) + ' ' + idcard.substring(14, 18)
}

const onDelImg = name => {
  props.modelValue[name] = ''
  valid.value = false
}

const onNext = async () => {
  if (!props.modelValue.idcard || !props.modelValue.name) {
    Toast('请上传身份证')
    return
  }
  if (isUnder18(props.modelValue.idcard)) {
    validShow.value = false
    Toast('您暂不符合当前产品申请条件！')
    return
  }
  // 直接触发下一步，让父组件处理认证
  emit('on-next')
}

onMounted(() => {
  countValid().then(res => {
    if (res.data !== 'Y') {
      Dialog.alert({
        message: '今日实名次数已超限，请明天再尝试。'
      }).then(() => {
        router.go(-1)
      })
    }
  })

  // 测试用：自动使用缓存数据填充表单
  // useCachedData();
})
</script>

<style lang="scss" scoped>
.idcard-page {
  padding: 15px;
  overflow: hidden;
  overflow-y: auto;
  background: #ffffff;
}

.hidden-input {
  position: absolute;
  opacity: 0;
  width: 100%;
  height: 100%;
  left: 0;
  top: 0;
  z-index: 1;
  cursor: pointer;
}
.tips-title {
  font-size: 16px;
  font-family: Arial, Arial;
  font-weight: 400;
  color: #333333;
  line-height: 19px;
}
.tips-info {
  margin-top: 10px;
  font-size: 12px;
  font-family: Arial, Arial;
  font-weight: 400;
  color: rgba(102, 102, 102, 0.7);
  line-height: 14px;
}
.content {
  margin-top: 22px;
  .title {
    // background-image: url('@/assets/images/idcard-bg.png');
    // background-repeat: no-repeat;   //不重复
    // background-size: 100% 100%;     // 满屏
    background-color: #ffffff;
    height: 32px;
    position: relative;
    margin-bottom: 59px;
    > .title-main {
      height: 15px;
      font-size: 12px;
      font-weight: 400;
      font-family: Inter, Inter;
      color: #000000;
      line-height: 14px;
      position: absolute;
      top: 0;
      left: 14px;
    }
    // > .title-save {
    //   background: #ff772b;
    //   display: inline-flex;
    //   align-items: center;
    //   height: 22px;
    //   line-height: 22px;
    //   border-radius: 22px 8px 8px 22px;
    //   box-sizing: border-box;
    //   padding: 0 8px;
    //   position: absolute;
    //   right: 22px;
    //   top: 22px;
    //   > img {
    //     width: 10.11px;
    //     margin-right: 5px;
    //   }
    //   > span {
    //     font-size: 10px;
    //     color: #ffffff;
    //   }
    // }
    > .title-desc {
      height: 15px;
      font-size: 12px;
      font-family: Inter, Inter;
      font-weight: 100;
      color: #666666;
      line-height: 14px;
      position: absolute;
      bottom: 1px;
      left: 14px;
    }
  }
  .pic-wrapper {
    background: #ffffff;
    padding-bottom: 66px;
    display: flex;
    justify-content: space-between;
  }
  .picture-item {
    width: 168px;
    // margin: 0 auto;
    height: 98px;
    position: relative;
    // padding-top: 20px;
    .upload {
      height: 98px;
      background-repeat: no-repeat; //不重复
      background-size: 100% 100%;
      position: relative;
      .img {
        width: 100%;
        height: 100%;
        border-radius: 8px;
      }
      .close {
        position: absolute;
        right: -12px;
        top: -10px;
        color: #000000;
      }
    }
    .upload.id-font {
      position: relative;
      z-index: 1;
      > .add {
        display: block;
        width: 44px;
        height: 44px;
        border-radius: 50%;
        position: absolute;
        left: 50%;
        top: 22px;
        transform: translate(-50%, 0);
        z-index: -1;
        background-image: url('@/assets/images/id_card/upload@2x.png');
        background-size: 100% 100%;
        // &::before {
        //   content: '';
        //   display: block;
        //   width: 40%;
        //   height: 2.5px;
        //   border-radius: 2.5px;
        //   position: absolute;
        //   left: 50%;
        //   top: 50%;
        //   transform: translate(-50%, -50%);
        //   background-color: #ff772b;
        // }
        // &::after {
        //   content: '';
        //   display: block;
        //   width: 40%;
        //   height: 2.5px;
        //   border-radius: 2.5px;
        //   position: absolute;
        //   left: 50%;
        //   top: 50%;
        //   background-color: #ff772b;
        //   // rotate: -90deg;
        //   transform: translate(-50%, -50%) rotate(90deg);
        //   transform-origin: center center;
        // }
      }
      &::after {
        content: '';
        display: block;
        width: 100%;
        height: 100%;
        position: absolute;
        left: 0;
        top: 0;
        background-image: url('@/assets/images/id_card/id-font@2x.png');
        background-size: 100% 100%;
        z-index: -2;
      }
    }
    .upload.id-back {
      position: relative;
      z-index: 1;
      > .add {
        display: block;
        width: 44px;
        height: 44px;
        border-radius: 50%;
        position: absolute;
        left: 50%;
        top: 22px;
        transform: translate(-50%, 0);
        z-index: -1;
        background-image: url('@/assets/images/id_card/upload@2x.png');
        background-size: 100% 100%;
        // &::before {
        //   content: '';
        //   display: block;
        //   width: 40%;
        //   height: 2.5px;
        //   border-radius: 2.5px;
        //   position: absolute;
        //   left: 50%;
        //   top: 50%;
        //   transform: translate(-50%, -50%);
        //   background-color: #ff772b;
        // }
        // &::after {
        //   content: '';
        //   display: block;
        //   width: 40%;
        //   height: 2.5px;
        //   border-radius: 2.5px;
        //   position: absolute;
        //   left: 50%;
        //   top: 50%;
        //   background-color: #ff772b;
        //   // rotate: -90deg;
        //   transform: translate(-50%, -50%) rotate(90deg);
        //   transform-origin: center center;
        // }
      }
      &::after {
        content: '';
        display: block;
        width: 100%;
        height: 100%;
        position: absolute;
        left: 0;
        top: 0;
        background-image: url('@/assets/images/id_card/id-back@2x.png');
        background-size: 100% 100%;
        z-index: -2;
      }
    }
  }
  .upload-text {
    /* width: 106px; */
    height: 16px;
    font-size: 14px;
    font-weight: bold;
    font-family: Inter, Inter;
    color: #666666;
    line-height: 16px;
    position: absolute;
    left: 50%;
    bottom: 7px;
    margin-left: -54px;
    .highlight {
      color: #6e92ff;
      margin-left: 8px;
    }
  }
  .empty {
    height: 110px;
  }
}
.credit-explain {
  text-align: center;
  margin-top: 26px;
  font-size: 12px;
  font-weight: 400;
  color: #a8a8a8;
}
.submit-btn {
  width: 316px;
  margin: 20px auto;
  text-align: center;
  font-size: 16px;
  height: 56px;
  line-height: 56px;
  color: #ffffff;
  border-radius: 44px;
  margin-bottom: 20px;
  background: #6e92ff;
}
.submit-btn.disabled {
  background: #d9dee7 !important;
}
.line {
  margin: 39px 0 13px;
  border-top: 1px solid rgba(102, 102, 102, 0.31);
}
.shoot-title {
  height: 18px;
  font-family: Arial, Arial;
  font-weight: 400;
  font-size: 16px;
  color: #333333;
  line-height: 18px;
  margin-bottom: 10px;
}
.shoot-notice {
  display: flex;
  justify-content: space-between;
  margin-bottom: 50px;
  img {
    width: 71px;
    height: 67px;
  }
}
.valid-tips {
  font-family: Inter, Inter;
  font-weight: 400;
  font-size: 13px;
  text-align: center;
  color: rgba(102, 102, 102, 0.7);
  margin-bottom: 8px;
}
.valid-info {
  margin: 16px 30px;
  background: #f7f7f7;
  border-radius: 8px;
  padding: 13px 17px;
  color: #333333;
  font-family: Inter, Inter;
  font-weight: 500;
  font-size: 14px;
}
.valid-submit {
  margin: 16px 26px 25px;
  height: 49px;
  line-height: 49px;
  color: #ffffff;
  text-align: center;
  font-family: Arial, Arial;
  font-weight: 400;
  font-size: 16px;
  border-radius: 44px;
  background: #6e92ff;
}
.agreement {
  // margin: 10px 15px;
  // margin-top: 20px;
  .text {
    flex: 1;
    font-size: 12px;
    font-family: Arial, Arial;
    font-weight: 400;
    color: #666666;
    line-height: 14px;
    margin-left: 5px;
    // .deepen {
    // color: #ff772b;
    // }
  }
}
</style>
