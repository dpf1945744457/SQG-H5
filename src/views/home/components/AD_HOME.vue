<template>
  <div>
    <MySwiper 
      :swiperDatas="adArr" 
      :swipeStyle="{ height: 'auto' }"
    > 
    </MySwiper>
  </div>
</template>

<script setup>
import { getAdList } from '@/api/base';
import MySwiper from '@/components/MySwiper';


const { proxy } = getCurrentInstance();


const adArr = ref([]);
const initAdFn = async () => {
  const res = await getAdList({ regionType: [proxy.$global.AD_POSITION_HOME_ARR] })
  
  let ad_list_data = res.data[proxy.$global.AD_POSITION_HOME_ARR];
  ad_list_data?.sort((a, b) => {return a.sort - b.sort});
  adArr.value = ad_list_data;
  // console.log(333, JSON.stringify(ad_list_data, null, 2));
}
initAdFn()
</script>


<style scoped lang="scss">

</style>