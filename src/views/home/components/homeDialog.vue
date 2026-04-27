<template>
  <div
    class="page-box"
    v-if="showMax">
    <van-overlay :show="showHomeDialog">
      <div class="warapper">
        <div
          class="block"
          @click="handleBtnClick">
          <img
            :src="homeDialogDetail.coverUrl"
            alt=""
            class="main-img" />
        </div>
        <div class="close-img-box">
          <img
            src="@/assets/images/activity/Frame@2x(1).png"
            alt=""
            class="close-img"
            @click="closeClick" />
        </div>
      </div>
    </van-overlay>
  </div>
</template>
<script setup>
import { onMounted } from 'vue';
import dayjs from 'dayjs';
import { getConfing } from '@/api/base';
const { proxy } = getCurrentInstance();
const props = defineProps({
  showHomeDialog: {
    type: Boolean,
    default: false,
  },
  homeDialogDetail: {
    type: Object,
    default: () => {},
  },
});
const showMax = ref(false);
const maxCount = ref(0);
let dialogStorage = JSON.parse(localStorage.getItem('dialogStorage')) || null;
if (!dialogStorage) {
  dialogStorage = {
    integralMember: {
      date: dayjs().format('YYYY-MM-DD'),
      count: 0,
    },
  };
} else if (dialogStorage && !dialogStorage.integralMember) {
  dialogStorage.integralMember = {
    date: dayjs().format('YYYY-MM-DD'),
    count: 0,
  };
} else if (
  dialogStorage.integralMember &&
  dialogStorage.integralMember.date != dayjs().format('YYYY-MM-DD')
) {
  dialogStorage.integralMember = {
    date: dayjs().format('YYYY-MM-DD'),
    count: 0,
  };
}
onMounted(async () => {
  const configRes = await getConfing({ key: proxy.$global.HomeDialogCount });
  maxCount.value = parseInt(configRes?.data[0]?.configValue || '0');
  if (dialogStorage.integralMember.count < maxCount.value) {
    showMax.value = true;
    dialogStorage.integralMember.count++;
    localStorage.setItem('dialogStorage', JSON.stringify(dialogStorage));
  } else {
    showMax.value = false;
  }
});
const emit = defineEmits(['handleBtnClick', 'closeClick']);
const handleBtnClick = () => {
  emit('handleBtnClick');
};
const closeClick = () => {
  emit('closeClick');
};
</script>
<style lang="scss" scoped>
.page-box {
  .van-overlay {
    z-index: 100;
  }
  .warapper {
    height: 100%;
    width: 100%;
    color: #000;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    text-align: center;
    .block {
      display: flex;
      flex-direction: column;
      align-items: center;
      .main-img {
        width: 369px;
        // height: 449px;
      }
      .btn-box {
        width: 50%;
        background: #000;
      }
    }
    .close-img-box {
      .close-img {
        margin-top: -20px;
        width: 42px;
      }
    }
  }
}
</style>
