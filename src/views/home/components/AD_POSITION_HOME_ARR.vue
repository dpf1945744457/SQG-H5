<template>
  <div
    v-if="ad_list?.length"
    class="wrap"
    :style="wrapStyle"
  >
    <div v-for="(item, index) in ad_setting.list" :key="index"
      :style="{
        ...itemStyle,
        ...(index == ad_setting.list.length - 1
          ? { 'margin-bottom': 0, 'margin-right': 0 }
          : {}),
      }"
      >
      <!-- <div style="font-size: 5px;">{{ index_list[index] }}</div> -->
      <div class="imgWrap"
        v-for="(item2, index2) in index_list[index] || []"
        :key="index2"
        :style="{
          ...imgStyle,
          ...(index2 == index_list[index].length - 1
            ? { 'margin-bottom': 0, 'margin-right': 0 }
            : {}),
        }">
        <!-- 第{{ index +1}}行
        第{{ index2 +1}}列
        <div style="font-size: 5px;">{{ item2 }}</div> -->
          <my-swiper
            v-if="item2?.length"
            :swiperDatas="item2"
            :swipeStyle="{ height: 'auto' }"
          >
          </my-swiper>
      </div>
    </div>
  </div>
</template>

<script setup>
import { getConfing } from '@/api/base';
import MySwiper from '@/components/MySwiper';
import { getAdList } from '@/api/base';
const { proxy } = getCurrentInstance();
const ad_list = ref([]);
const ad_setting = ref({});
const wrapStyle = ref({});
const itemStyle = ref({});
const imgStyle = ref({});
const backgroundImg = ref('');
const generateIndexList = (list, countList = [], ad_list_data) => {
  let index_list = [];
  if (!countList.length) {
    countList = new Array(ad_list_data.length).fill(1);
  }
  let currentIndex = 0;
  let currentCountIndex = 0;
  for (const groupSize of list) {
    const groupIndexes = [];
    for (let i = 0; i < groupSize; i++) {
      let swiperDatas = [];
      for (let j = 0; j < countList[currentCountIndex]; j++) {
        swiperDatas.push(ad_list_data[currentIndex]);
        currentIndex++;
      }
      currentCountIndex++;
      groupIndexes.push(swiperDatas);
    }
    index_list.push(groupIndexes);
  }
  return index_list;
};
const index_list = ref([]);
const init = async () => {
  const { data: getConfing_res } = await getConfing({
    key: proxy.$global.AD_POSITION_HOME_ARR_SET,
  });
  // console.log(111, getConfing_res);
  
  if (getConfing_res?.length) {
    try {
      ad_setting.value = JSON.parse(getConfing_res[0]?.configValue);
      // console.log(222, ad_setting.value);
      
      wrapStyle.value = {
        display: 'flex',
        'flex-direction': ad_setting.value.direction == 'row' ? 'column' : 'row',
        // gap: ad_setting.value.inPadding + "px",
        padding: ad_setting.value.outPadding + 'px',
        'background-size': '100% 100%',
      };
      itemStyle.value = {
        display: 'flex',
        'flex-direction': ad_setting.value.direction,
        [ad_setting.value.direction == 'row'
          ? 'margin-bottom'
          : 'margin-right']: ad_setting.value.inPadding + 'px',
        // gap: ad_setting.value.inPadding + "px",
      };
      imgStyle.value = {
        [ad_setting.value.direction == 'row'
          ? 'margin-right'
          : 'margin-bottom']: ad_setting.value.inPadding + 'px',
        // gap: ad_setting.value.inPadding + "px",
      };
      getAdList({
        regionType: [proxy.$global.AD_POSITION_HOME_ARR],
      }).then((res) => {
        // console.log(333, JSON.stringify(res.data, null, 2));
        
        let _obj = res.data || {};
        let backgroundIndex = Number(ad_setting.value.background || 0) - 1;
        let ad_list_data = _obj[proxy.$global.AD_POSITION_HOME_ARR];
        ad_list_data?.sort((a, b) => {
          return a.sort - b.sort;
        });
        if (backgroundIndex >= 0 && ad_list_data?.length) {
          backgroundImg.value = ad_list_data[backgroundIndex];
          ad_list_data.splice(backgroundIndex, 1);
          if (backgroundImg.value.pic) {
            wrapStyle.value[
              'background-image'
            ] = `url(${backgroundImg.value.pic})`;
          }
        }
        ad_list.value = ad_list_data;
        if (ad_list_data?.length)
          index_list.value = generateIndexList(
            ad_setting.value.list,
            ad_setting.value.count,
            ad_list_data
          );

          // console.log(666, JSON.stringify(index_list.value, null, 2));
      });
    } catch (e) {
      console.log(e);
    }
  }
};
init();
</script>


<style lang="scss" scoped>
.wrap {
  .imgWrap {
    width: 100%;
    height: 100%;
    overflow: hidden;
    img {
      width: 100%;
      height: 100%;
      display: block;
    }
  }
}
</style>
