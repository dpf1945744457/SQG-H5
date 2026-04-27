<template>
  <div>
    <van-popup v-model:show="showCropper" :style="{ width: '100%', height: '100%' }" :safe-area-inset-bottom="true">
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
        <div class="popup_bottom" :class="{ 'iphonex-bottom': isIphoneX }">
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
import "vue-cropper/dist/index.css";
import { VueCropper } from "vue-cropper";
import { Toast } from "vant";
import { ref, reactive, toRefs, defineEmits, getCurrentInstance, inject, onUnmounted, watch } from "vue";

const isIphoneX = window.isIphoneX;
const { proxy } = getCurrentInstance();
const emit = defineEmits(["cropSuccess"]);

// 添加props，支持自定义裁剪比例
const props = defineProps({
  // 裁剪比例 [width, height]，默认为身份证比例[1.585, 1]
  ratio: {
    type: Array,
    default: () => [1.585, 1]
  }
});

// 注入父组件提供的变量，用于控制下拉刷新
const isRefreshDisableByChild = inject('isRefreshDisableByChild');

const data = reactive({
  option: {
    img: "",
    outputSize: 0.8,
    info: false,
    outputType: "jpeg",
    canScale: true,
    autoCrop: true,
    autoCropWidth: window.innerWidth + "px",
    autoCropHeight: (window.innerWidth / (props.ratio[0] / props.ratio[1])) + "px",
    high: true,
    fixedBox: true,
    fixed: true,
    fixedNumber: props.ratio,
    full: true,
    canMoveBox: false,
    original: false,
    centerBox: false,
    infoTrue: false,
    mode: "100% auto",
  },
});

const showCropper = ref(false);
const cropper = ref(null);
const { option } = toRefs(data);

// 监听裁剪弹窗状态，控制下拉刷新
watch(showCropper, (newVal) => {
  if (newVal) {
    // 裁剪弹窗显示时，禁用下拉刷新
    isRefreshDisableByChild.value = true;
  } else {
    // 裁剪弹窗关闭时，恢复下拉刷新
    isRefreshDisableByChild.value = false;
  }
});

// 确保组件销毁时恢复下拉刷新状态
onUnmounted(() => {
  isRefreshDisableByChild.value = false;
});

// 旋转图片
const rotateImage = () => {
  cropper.value.rotateRight();
};

// 取消
const cancelCropper = () => {
  showCropper.value = false;
  // 确保关闭时恢复下拉刷新
  isRefreshDisableByChild.value = false;
};

// 获取裁剪结果
const getCropBlob = async () => {
  cropper.value.getCropData((data) => {
    if (data.length > 1024 * 1024) {
      imgCompress(data);
    } else {
      emit("cropSuccess", data);
      showCropper.value = false;
      // 确保关闭时恢复下拉刷新
      isRefreshDisableByChild.value = false;
    }
  });
};

// 压缩图片
const imgCompress = (base64) => {
  let quality = 1;
  if (1024 * 1024 < base64.length && base64.length < 1024 * 1024 * 3) {
    quality = 0.5;
  } else if (base64.length > 1024 * 1024 * 3) {
    quality = 0.1;
  }
  let canvas = document.createElement("canvas");
  let ctx = canvas.getContext("2d");
  let img = new Image();
  img.src = base64;
  img.onload = () => {
    try {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      base64 = canvas.toDataURL("image/jpeg", quality);
      emit("cropSuccess", base64);
      showCropper.value = false;
      // 确保关闭时恢复下拉刷新
      isRefreshDisableByChild.value = false;
    } catch (error) {
      console.error('图片压缩失败:', error);
      // 压缩失败时，尝试使用原图
      emit("cropSuccess", base64);
      showCropper.value = false;
      // 确保关闭时恢复下拉刷新
      isRefreshDisableByChild.value = false;
    }
  };
  
  img.onerror = () => {
    console.error('图片加载失败');
    Toast.fail('图片处理失败，请重试');
    showCropper.value = false;
    // 确保关闭时恢复下拉刷新
    isRefreshDisableByChild.value = false;
  };
};

// 开始裁剪
const startCrop = (imageBase64) => {
  option.value.img = imageBase64;
  showCropper.value = true;
  // 开始裁剪时禁用下拉刷新
  isRefreshDisableByChild.value = true;
};

defineExpose({ startCrop });
</script>

<style lang="scss" scoped>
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
</style>
