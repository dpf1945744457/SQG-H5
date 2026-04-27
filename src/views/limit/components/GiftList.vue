<template>
  <div class="page-box">
    <div class="title-box">
      <div class="title-one">入会礼 免费领</div>
      <div class="title-two">快来挑选吧！</div>
    </div>
    <Swiper
      :slides-per-view="'auto'"
      :loop="false"
      :centered-slides="true"
      :space-between="15"
      :modules="modules"
      class="mySwiper"
    >
      <SwiperSlide v-for="(item, index) in vipList[0]?.viewMap?.CARD_OPEN_GIFT.slice(0, 4)">
        <div class="content-box">
          <div class="content-box-img">
            <img :src="item?.regionSpuVO?.image" alt="" />
          </div>
          <div class="swiper-slide-box">
            {{ item?.regionSpuVO?.spuTitle }}
          </div>
          <div>
            <van-button
              round
              style="width: 235px; background: #1c2a39; color: #fff"
              @click="submitClick(item)"
            >
              确认领取
            </van-button>
          </div>
        </div>
      </SwiperSlide>
    </Swiper>
    <div class="btn-box" @click="moreClick">
      <van-button round style="width: 140px; background: rgba(255, 255, 255, 0.2); color: #fff">
        <span>查看更多</span>
        <van-icon name="arrow" />
      </van-button>
    </div>
  </div>
</template>

<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue'
import 'swiper/css'
import 'swiper/css/pagination'
import { Pagination } from 'swiper/modules'
import { onMounted } from 'vue'
import { getMemberList } from '@/api/member'

// 导入所需模块
const modules = [Pagination]
const emit = defineEmits(['submitClick', 'moreClick'])
const props = defineProps({
  vipList: {
    type: Array,
    default: () => []
  }
})
onMounted(() => {})
const giftList = async () => {
  try {
    const res = await getMemberList({ vipId: props.vipList[0].vipPrice.id })
    listData.value = res.data
  } catch (error) {
    console.log('error', error)
  }
}
const submitClick = item => {
  emit('submitClick', item)
}
const moreClick = () => {
  emit('moreClick')
}
</script>

<style lang="scss" scoped>
.page-box {
  .title-box {
    text-align: center;
    color: #fff;
    margin-bottom: 26px;

    .title-one {
      font-size: 28px;
      margin-bottom: 10px;
    }

    .title-two {
      margin-top: 20px;
      font-size: 16px;
      margin-bottom: 10px;
    }
  }

  .swiper {
    width: 100%;
    height: 360px;
  }

  .swiper-slide {
    text-align: center;
    font-size: 18px;
    background: #fff;
    border-radius: 15px;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 70%;
    height: 350px;
    box-shadow: 0px 3px 6px 1px rgba(0, 0, 0, 0.3);
    padding: 3px 2px 2px 2px;
  }

  .btn-box {
    text-align: center;
    margin-top: 10px;
    margin-bottom: 10px;
  }
  .content-box {
    width: 260px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    height: 100%;
    .content-box-img {
      // padding: 5px;
      > img {
        border-radius: 15px;
        width: 100%;
        height: 259px;
        object-fit: cover;
        vertical-align: middle;
      }
    }
    .swiper-slide-box {
      margin: 5px 0;
      font-size: 14px;
      // width: 160px;          /* 设置固定宽度 */
      white-space: nowrap; /* 不换行 */
      overflow: hidden; /* 隐藏超出部分 */
      text-overflow: ellipsis; /* 使用省略号 */
      padding: 0 10px;
    }
  }
}
</style>
