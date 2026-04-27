<template>
  <div>
    <van-popup overlay-class="popupClass" v-model:show="showPhotoInfo" position="top">
      <p class="fileText">相机授权提示</p>
      <div class="divBox">
        <p class="fileO">访问照片、媒体内容和文件使用说明</p>
        <p class="fileO">用于上传照片、更换头像等场景</p>
      </div>
    </van-popup>

    <van-popup
      :safe-area-inset-bottom="true"
      v-model:show="showChoose"
      :style="{ background: 'inherit' }"
      position="bottom"
    >
      <div class="choose-wrapper">
        <div class="camera item solid-bottom">
          <!-- <label @click="clickOnceTitle" for="camera">拍照</label> -->
          <label @click="openCamera">拍照</label>
          <!-- <input type="file" id="camera" accept="image/*" capture="camera" class="file-input" @change="updateFile" /> -->
        </div>
        <div class="photo-album item">
          <!-- <label @click="clickOnceTitle" for="photoAlbum">从相册选择</label> -->
          <label @click="openPhotoAlbum">从相册选择</label>
          <!-- <input
            type="file"
            id="photoAlbum"
            accept="image/*"
            mutiple="mutiple"
            class="file-input"
            @change="updateFile"
          /> -->
        </div>
      </div>
      <div class="cancel-wrapper" @click="showChoose = false">取消</div>
    </van-popup>

    <van-popup
      class="bg-tran"
      v-model:show="showCropper"
      :style="{ width: '100%', height: '100%' }"
    >
      <div class="flex-column-center height100">
        <vueCropper
          ref="cropper"
          :img="option.img"
          :outputSize="option.outputSize"
          :outputType="option.outputType"
          :info="option.info"
          :full="option.full"
          :autoCropWidth="option.autoCropWidth"
          :autoCropHeight="option.autoCropHeight"
          :canMove="option.canMove"
          :canMoveBox="option.canMoveBox"
          :original="option.original"
          :autoCrop="option.autoCrop"
          :fixed="option.fixed"
          :fixedNumber="option.fixedNumber"
          :centerBox="option.centerBox"
          :infoTrue="option.infoTrue"
          :fixedBox="option.fixedBox"
          :high="option.high"
          :mode="option.mode"
        ></vueCropper>
        <div class="popup_bottom" :class="{ 'iphonex-bottom': false }">
          <div class="bottom_item">
            <span @click="cancelCropper">取消</span>
          </div>
          <div class="bottom_item">
            <span @click="rotateImage"><van-icon name="replay" /></span>
          </div>
          <div class="bottom_item text-blue">
            <span @click="getCropBlob">确定</span>
          </div>
        </div>
      </div>
    </van-popup>
  </div>
</template>

<script setup>
import 'vue-cropper/dist/index.css'
import { VueCropper } from 'vue-cropper'
import { Toast } from 'vant'
import { uploadBase64 } from '@/api/base'
import { saveCustInfo } from '@/api/customer'
import { useUserStore } from '@/stores'
const userStore = useUserStore()
const isIphoneX = window.isIphoneX
const { proxy } = getCurrentInstance()
const store = useStore()
const cameraFileRef = ref(null)
const photoAlbumFileRef = ref(null)
const data = reactive({
  option: {
    img: '',
    outputSize: 0.8,
    info: false, // 裁剪框的大小信息
    outputType: 'jpeg', // 裁剪生成图片的格式
    canScale: true, // 图片是否允许滚轮缩放
    autoCrop: true, // 是否默认生成截图框
    autoCropWidth: window.innerWidth - 100 + 'px', // 默认生成截图框宽度
    autoCropHeight: window.innerWidth - 100 + 'px', // 默认生成截图框高度
    high: true, // 是否按照设备的dpr 输出等比例图片
    fixedBox: true, // 固定截图框大小 不允许改变
    fixed: true, // 是否开启截图框宽高固定比例
    fixedNumber: [1, 1], // 截图框的宽高比例
    full: true, // 是否输出原图比例的截图
    canMoveBox: false, // 截图框能否拖动
    original: false, // 上传图片按照原始比例渲染
    centerBox: false, // 截图框是否被限制在图片里面
    infoTrue: false, // true 为展示真实输出图片宽高 false 展示看到的截图框宽高
    mode: '100% auto' // 图片默认渲染方式
  }
})
const showCropper = ref(false)
const imageAccept = ref('/jpg,/png,/jpeg')
const imageFileName = ref('')
const cropper = ref(null)
const showChoose = ref(false)
const { option } = toRefs(data)
const showPhotoInfo = ref(false)

const openCamera = () => {
  // 获取设备的主摄像头
  const camera = plus.camera.getCamera()

  // 设置相机拍照参数
  const resolution = camera.supportedImageResolutions[0] // 支持的最高分辨率
  const format = camera.supportedImageFormats[0] // 支持的格式

  // 调用相机拍照
  camera.captureImage(
    path => {
      // 获取图片的本地路径
      plus.io.resolveLocalFileSystemURL(path, entry => {
        entry.file(
          file => {
            // 此处的 file 就是拍摄后的 File 对象
            const e = { target: { files: [file] } }
            updateFile(e)
          },
          error => {
            console.error('文件读取失败', error.message)
          }
        )
      })
    },
    error => {
      console.error('相机调用失败', error.message)
    },
    { resolution, format } // 设置参数
  )
}
const openPhotoAlbum = () => {
  plus.gallery.pick(
    path => {
      // 获取图片的本地路径
      plus.io.resolveLocalFileSystemURL(path, entry => {
        entry.file(
          file => {
            // 此处的 file 是从相册中选取的 File 对象
            const e = { target: { files: [file] } }
            updateFile(e) // 使用相同的处理逻辑
          },
          error => {
            console.error('文件读取失败', error.message)
          }
        )
      })
    },
    error => {
      console.error('相册选择失败', error.message)
    },
    { filter: 'image' } // 确保只选择图片
  )
}
const clickOnceTitle = () => {
  // showPhotoInfo.value = true;
  // setTimeout(() => {
  //   showPhotoInfo.value = false;
  // }, 5000);
  // if (!localStorage.getItem("showPhotoInfo")) {
  //   showPhotoInfo.value = true;
  //   setTimeout(()=>{showPhotoInfo.value = false;},3000)
  // }
}

const updateFile = event => {
  // showPhotoInfo.value = false;
  // localStorage.setItem("showPhotoInfo", true);
  showChoose.value = false
  beforeRead(event.target.files[0])
}
const beforeRead = file => {
  if (!imageAccept.value.includes(getFileSuffix(file.type))) {
    return Toast('请上传 jpg/png 格式图片')
  }
  showCropper.value = true
  imageFileName.value = file.name
  // 本地图片转成base64，用于截图框显示本地图片
  imageToBase64(file)
  // document.getElementById("camera").value = "";
  // document.getElementById("photoAlbum").value = "";
}
const getFileSuffix = fileName => {
  return fileName.match(/\/\w+$/)[0].toLowerCase()
}
const isRefreshDisableByChild = inject('isRefreshDisableByChild')
// 将本地图片转化为Base64，否则vue-cropper组件显示不出要本地需要剪裁的图片
const imageToBase64 = file => {
  // let reader = new FileReader();
  // 改成plus支持的FileReader
  let reader = new plus.io.FileReader()
  reader.readAsDataURL(file)
  reader.onload = () => {
    // 截图框中的图片
    option.value.img = reader.result
    isRefreshDisableByChild.value = true
  }
  reader.onerror = function (error) {
    console.log('Error: ', error)
  }
}
// 旋转图片
const rotateImage = () => {
  cropper.value.rotateRight()
}
// 取消截图上传头像
const cancelCropper = () => {
  isRefreshDisableByChild.value = false
  showCropper.value = false // 隐藏切图遮罩
}
// 获取截图
const getCropBlob = async () => {
  isRefreshDisableByChild.value = false
  cropper.value.getCropData(data => {
    if (data.length > 1024 * 1024) {
      imgCompress(data)
    } else {
      uploadSubmit(data)
    }
  })
}
const uploadSubmit = base64 => {
  Toast('上传中', 0)
  uploadBase64({ base64, fileName: imageFileName.value })
    .then(res => {
      saveCustInfo({ custInfo: { avatar: res.link } }).then(res => {
        Toast('头像更改成功！')
        // store.dispatch("GetInfo");
        userStore.GetInfo()
        showCropper.value = false // 隐藏切图遮罩
      })
    })
    .catch(() => {
      Toast.fail('头像更改失败！')
    })
}
// 压缩图片
const imgCompress = base64 => {
  let quality = 1
  if (1024 * 1024 < base64.length < 1024 * 1024 * 3) {
    quality = 0.5
  } else if (base64.length > 1024 * 1024 * 3) {
    quality = 0.1
  }
  let canvas = document.createElement('canvas') //创建画布
  let ctx = canvas.getContext('2d')
  let img = new Image()
  img.src = base64
  img.onload = () => {
    canvas.width = img.width
    canvas.height = img.height
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
    base64 = canvas.toDataURL('image/jpeg', quality) //将图片转为Base64 之后预览要用
    uploadSubmit(base64)
  }
}
defineExpose({ showChoose, beforeRead })
</script>

<style lang="scss" scoped>
.fileText {
  padding-top: 50px;
  font-size: 20px;
  text-align: center;
  font-weight: 700;
}
.divBox {
  margin: 10px 0;
}
.fileO {
  font-size: 15px;
  padding: 0px 20px;
  text-align: center;
}
.popupClass {
  // text-align:center;
  // color:red;
}
.height100 {
  position: relative;
  height: 100%;
}
.flex-column-center {
  display: flex;
  flex-flow: column;
  justify-content: center;
  align-items: center;
}
.vue-cropper {
  background: #000;
  .cropper-view-box {
    outline: 1px solid #fff !important;
    outline-color: #fff !important;
  }
}
.popup_bottom {
  position: fixed;
  background: #ffffff;
  bottom: 0;
  width: 100%;
  height: 50px;
  display: flex;
  align-items: center;
  .bottom_item {
    flex: 1;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;
  }
}
.file-input {
  display: none;
}
.choose-wrapper {
  background: #ffffff;
  border-radius: 14px;
  margin: 0 15px;
  .item {
    font-size: 18px;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    color: #363636;
    text-align: center;
    padding: 18px;
  }
  label {
    display: inline-block;
    width: 100%;
  }
}
.cancel-wrapper {
  height: 57px;
  background: #ffffff;
  border-radius: 14px;
  font-size: 18px;
  font-family: PingFangSC-Regular, PingFang SC;
  font-weight: 400;
  color: #363636;
  text-align: center;
  line-height: 57px;
  margin: 9px 15px 15px;
}
</style>
