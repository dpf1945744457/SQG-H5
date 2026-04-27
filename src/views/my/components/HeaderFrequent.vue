<template>
  <div class="frequent-goods rounded-[8px] mx-[10px] my-1">
        <div class="flex items-stretch justify-between gap-1">
            <!-- 左侧：常购好物 -->
            <div class="flex-1 rounded-[8px] p-1" @click="goToMallFn"
                :style="{ 
                    backgroundImage: `url(${frequentBg})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat'
                }"
            >
                <div class="flex items-center justify-between mb-1">
                    <span class="w-[50%] text-[15px] font-medium text-[#333] ">常购好物</span>
                    <div class="flex items-center text-[10px] text-[#999] ">
                    <span>查看更多</span>
                    <van-icon name="arrow" size="10" color="#999" />
                    </div>
                </div>
                <div class="goods-list grid grid-cols-2 gap-1 ">
                    <div 
                    v-for="item in frequentData.purchaseArr" 
                    :key="item.id"
                    class="goods-item flex flex-col items-center justify-center py-1"
                    >
                    <img :src="item.icon" alt="" class="w-[65px] h-[65px] object-contain">
                    <div class="mb-0.5 text-[#FF0301] text-[10px] bg-[#FFF2E6] rounded-[8px] px-0.5 h-[15px] leading-[15px]">
                        {{ item.desc }}
                    </div>
                    <div class="w-full flex items-center justify-center gap-0.5">
                        <span class="text-block text-[12px]">¥{{ item.price }}</span>
                    </div>
                    </div>
                </div>
            </div>
            <!-- 右侧：精选服务 -->
            <div class="w-[45%] rounded-[8px] p-1" @click="goToMallFn"
                :style="{ 
                    backgroundImage: `url(${frequentBg})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat'
                }"
            >
                <div class="text-[15px] font-medium text-[#333] mb-1">精选服务</div>
                <div class="service-list flex flex-col gap-1">
                    <div 
                    v-for="item in frequentData.siftArr" 
                    :key="item.id"
                    class="service-item flex items-center justify-between gap-0.5 bg-[#f8f8f8] rounded-[8px] p-1"
                    :style="{ backgroundColor: item.bgColor }"
                    >
                    <div class="service-left flex flex-col items-start justify-center gap-1 flex-1">
                        <div class="text-[#333] text-[13px] font-bold leading-none">{{ item.title }}</div>
                        <div class="text-[#999] text-[10px] font-medium leading-none flex items-center whitespace-nowrap">
                        <span :style="{ color: item.dcColor }">{{ item.desc }}</span>
                        <van-icon name="arrow" size="10" :color="item.dcColor"   />
                        </div>
                    </div>
                    <div class="service-right">
                        <img :src="item.icon" alt="" class="w-[55px] h-[55px] object-contain">
                    </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>


<script setup>
import { useRouter } from 'vue-router'
import frequentBg from '@/assets/images/my/user/frequentBg.png'
import purchase1 from '@/assets/images/my/user/purchase1.png'
import purchase2 from '@/assets/images/my/user/purchase2.png'
import purchase3 from '@/assets/images/my/user/purchase3.png'
import purchase4 from '@/assets/images/my/user/purchase4.png'
import openGood1 from '@/assets/images/my/user/sift1.png'
import openGood2 from '@/assets/images/my/user/sift2.png'
import openGood3 from '@/assets/images/my/user/sift3.png'


const { proxy } = getCurrentInstance()
const router = useRouter()


// 数据-------------------------------------------------
const frequentData = reactive({
  purchaseArr: [
    {
      id: 1,
      price: '739',
      desc: '正品保障',
      icon: purchase1,
    },
    {
      id: 2,
      price: '328',
      desc: '高颜实用',
      icon: purchase2,
    },
    {
      id: 3,
      price: '298',
      desc: '超值优选',
      icon: purchase3,
    },
    {
      id: 4,
      price: '98',
      desc: '品质好物',
      icon: purchase4,
    },
  ],
  siftArr: [
    {
      id: 1,
      title: '积分兑换',
      desc: '用积分兑好物',
      icon: openGood1,
      bgColor: '#FFF2F1',
      dcColor: '#DD4747'
    },
    {
      id: 2,
      title: '爆款秒杀',
      desc: '限时低价速抢购',
      icon: openGood2,
      bgColor: '#FFFAEE',
      dcColor: '#DD8725'
    },
    {
      id: 3,
      title: '每日必选',
      desc: '品质生活必选',
      icon: openGood3,
      bgColor: '#EEF7FC',
      dcColor: '#3D83DE'
    }
  ]
})



const goToMallFn = () => {
  proxy.$sendMessageToApp('jumpPage', { jumpUrl: '/member' })
  // router.push('/member')
}
</script>


<style scoped lang="scss">

</style>