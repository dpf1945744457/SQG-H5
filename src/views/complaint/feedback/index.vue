<template>
  <div class="feedback-page">
    <NavigationBar pageName="意见反馈" is-back></NavigationBar>

    <div class="content">
      <!-- 分类 -->
      <div class="feedback-classify">
        <div class="mark-title">
          <span class="start">*</span>
          <span class="text">选择分类</span>
        </div>
        <div class="classify-list">
          <div 
            class="classify-item" 
            v-for="item in feedbackClassifyArr" :key="item.id" 
            @click="handleClassifyItemClick(item.id)"
            :class="{ active: complaintType === item.id }"
          >
            <span class="classify-item-title">{{ item.title }}</span>
          </div>
        </div>
      </div>
    
      <!-- 建议与需求 -->
      <div class="feedback-suggestion">
        <div class="mark-title">
          <span class="start">*</span>
          <span class="text">产品建议</span>
        </div>
        <div class="suggestion-input">
          <van-field
            v-model="complaintContent"
            rows="6"
            autosize
            type="textarea"
            maxlength="200"
            placeholder="请输入您的建议"
            :show-word-limit="true"
          />
        </div>
        <div class="suggestion-picture">
          <van-uploader 
            v-model="pictureList" 
            :max-size="3 * 1024 * 1024"
            :max-count="9"
            multiple
            :after-read="handleAfterRead"
            @oversize="handleOversize"
            @delete="handleDelete"
          >
            <img class="w-[32px] h-[32px] object-contain" :src="CameraIcon" alt="">
            <span>添加照片</span>
            <span>最多9张</span>
          </van-uploader>
        </div>
      </div>
    
      <!-- 联系方式 -->
      <div class="feedback-phone">
        <van-field v-model="complaintPhone" type="tel" maxlength="11" label="联系电话" placeholder="请填写可以联系到你的手机号码" />
      </div>


      <!-- 提交 -->
      <div class="feedback-submit">
        <van-button type="primary" block @click="handleSubmitFeedback">提交</van-button>
      </div>
    </div>
  </div>
</template>


<script setup>
import { onMounted, ref } from 'vue'
import NavigationBar from '@/components/NavigationBar'
import { uploadImageApi, complaintAddApi } from '@/api/complaint'
import { checkPhoneNumber } from '@/utils/utils'
import { useUserStore } from '@/stores'
import { useRouter } from 'vue-router'
import { Toast } from 'vant'

// 图标
import CameraIcon from '@/assets/images/complaint/feedback/camera.png'



const userStore = useUserStore()
const router = useRouter()


// 选择分类------------------------------
const complaintType = ref(1)
const feedbackClassifyArr = ref([
  {
    id: 1,
    title: '建议与需求'
  },
  {
    id: 2,
    title: '使用故障'
  },
  {
    id: 3,
    title: '投诉'
  },
  {
    id: 4,
    title: '商品问题'
  },
  {
    id: 5,
    title: '付款问题'
  },
  {
    id: 6,
    title: '其他'
  }
])
const handleClassifyItemClick = (id) => {
  complaintType.value = id
}


// 产品建议 & 联系电话---------------------------------
const complaintContent = ref('')
const complaintPhone = ref('')


// 反馈图片-------------------------------
const pictureList = ref([])
const uploadedImageUrls = ref([])
const handleAfterRead = async (file) => {
  // file 可能是单个文件对象，也可能是文件数组（multiple模式）
  const files = Array.isArray(file) ? file : [file]
  // console.log(files);
  try {
    for (const item of files) {
      const formData = new FormData()
      formData.append('apiCode', 'BA005')
      formData.append('imageFile', item.file)
      const res = await uploadImageApi(formData)

      if(res.rspCode === '0000') {
        uploadedImageUrls.value.push(res.link)
      }else {
        Toast.fail(res.rspMsg)
      }
    }
  }catch (error) {
    console.error('图片上传失败:', error)
    Toast.fail('图片上传失败')
  }
}
const handleOversize = () => {  //图片太大
  Toast('图片大小不能超过 3MB')
}
const handleDelete = (file, detail) => {  // 删除图片
  uploadedImageUrls.value.splice(detail.index, 1)
}


// 提交---------------------------------
const isSubmitting = ref(false)
const checkSubmitParams = () => {
  if (!complaintType.value) {
    Toast('请选择分类')
    return
  }
  if (!complaintContent.value || !complaintContent.value.trim()) {
    Toast('请输入您的建议')
    return
  }
  if (!complaintPhone.value) {
    Toast('请填写联系电话')
    return
  }
  if (!checkPhoneNumber(complaintPhone.value)) {
    Toast('请填写正确的手机号码')
    return
  }

  return true
}
const handleSubmitFeedback = async () => {
  // console.log(111, complaintType.value, complaintContent.value, complaintPhone.value);
  // console.log(222, JSON.stringify(uploadedImageUrls.value, null, 2));
  if (!checkSubmitParams()) return
  if (isSubmitting.value) return

  
  isSubmitting.value = true
  try {
    await complaintAddApi({
      complaintType: complaintType.value,
      complaintTypeName: feedbackClassifyArr.value.find(item => item.id === complaintType.value)?.title,
      complaintContent: complaintContent.value,
      complaintPhone: complaintPhone.value,
      picture: uploadedImageUrls.value.length > 0 ? uploadedImageUrls.value : null
    })

    Toast.success('提交成功')
    setTimeout(() => {
      router.go(-1)
    }, 2000);
  } catch (error) {
    console.log('意见反馈提交失败', error);
  } finally {
    isSubmitting.value = false
  }
}


// 初始化----------------------------------------
const isRefreshDisableByChild = inject('isRefreshDisableByChild')
onMounted(()=> {
  if(!userStore.info) return
  if(userStore.info?.phone) {
    complaintPhone.value = userStore.info.phone
  }

  isRefreshDisableByChild.value = true
})
onUnmounted(() => {
  isRefreshDisableByChild.value = false
})
</script>


<style scoped lang="scss">
.feedback-page {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
  .content {
    flex: 1;
    min-height: 0;
    padding: 15px;
    overflow-y: auto;

    .feedback-classify {
      padding: 15px;
      background: #fff;
      border-radius: 12px;
      .classify-list {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
        .classify-item {
          width: 84px;
          height: 30px;
          line-height: 30px;
          text-align: center;
          background: #F6F6F6;
          border-radius: 40px;
          font-size: 12px;
          padding: 0 5px;
          color: #666666;
          opacity: 0.6;
          &.active {
            background: #DBDBDB;
            opacity: 1;
          }
          .classify-item-title {
            font-size: 14px;
            color: #333333;
          }
        }
      }
    }

    .feedback-suggestion {
      padding: 15px;
      background: #fff;
      border-radius: 12px;
      margin: 10px 0;
      .suggestion-input {
        :deep(.van-field) {
          padding: 10px !important;
          background: #F6F6F6 !important;
          border-radius: 8px;
          .van-field__value {
            .van-field__control {
              font-size: 12px !important;
            }
            .van-field__word-limit {
              font-size: 12px !important;
              color: #999999 !important;
            }
          }
        }
      }
      .suggestion-picture {
        margin-top: 10px;
        :deep(.van-uploader) {
          
          .van-uploader__input-wrapper {
            border-radius: 8px;
            border: 1px dashed #999999;
            padding: 10px 18px;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            gap: 5px;
            .van-uploader__preview {
              .van-uploader__preview-delete {
                // transform: scale(1.4) !important;
                // top: 1px !important;
                // right: 1px !important;
              }
            }
            span {
              font-size: #999999;
              font-size: 12px;
              opacity: 0.8;
            }
          }
        }
      }
    }

    .feedback-phone {
      padding: 15px;
      background: #fff;
      border-radius: 12px;
      :deep(.van-field) {
        padding: 0 !important;
        .van-field__label {
          width: auto !important;
          font-size: 14px !important;
           color: #333333 !important;
           font-weight: 600;
        }
        .van-field__value {
          .van-field__control {
            // font-size: 12px !important;
          }
        }
      }
    }

    .feedback-submit {
      margin-top: 20px;
      :deep(.van-button--primary) {
        padding: 0 !important;
        border-radius: 40px !important;
      }
    }

    
    // 标记标题
    .mark-title {
      font-size: 14px;
      color: #333333;
      margin-bottom: 10px;
      .start {
        color: #FF3D12;
      }
      .text {
        font-weight: bold;
      }
    }
  }
}
</style>