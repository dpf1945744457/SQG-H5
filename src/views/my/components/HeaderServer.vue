<template>
  <div class="header-server">
    <div class="server-header">
      <span>我的服务</span>
    </div>


    <div class="server-list">
      <div 
        v-for="(item, index) in contentListData" 
        :key="index"
        class="content-item"
        @click="item.type === 'repayment' ? handleRepaymentClick(item) : handleServerClick(item.id)"
      >
        <img :src="item.img" alt="" class="img">
        <span class="title">{{ item.title }}</span>
      </div>
    </div>
  </div>
</template>


<script setup>
import { getFunGroup } from '@/api/home'
import repaymentIcon1 from '@/assets/images/my/user/repayment_icon1.png'
import repaymentIcon2 from '@/assets/images/my/user/repayment_icon2.png'
import repaymentIcon3 from '@/assets/images/my/user/repayment_icon3.png'
import repaymentIcon4 from '@/assets/images/my/user/repayment_icon4.png'
import serverIcon1 from '@/assets/images/my/user/server_icon1.png'
import serverIcon2 from '@/assets/images/my/user/server_icon2.png'
import serverIcon3 from '@/assets/images/my/user/server_icon3.png'
import serverIcon4 from '@/assets/images/my/user/server_icon4.png'
import serverIcon5 from '@/assets/images/my/user/server_icon5.png'
import serverIcon6 from '@/assets/images/my/user/server_icon6.png'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores'
import { appLogin } from '@/utils/appJS'
import { funcRouter } from '@/utils/toRouter'


const { proxy } = getCurrentInstance()
const router = useRouter()
const userStore = useUserStore()


const emit = defineEmits(['toRouterApp'])


// 账单列表---------------------------------------
const repaymentData = ref([])
const getRepaymentDataFn = async () => {
  if (!userStore.info) return
  const res = await getFunGroup({ funcRegion: proxy.$global.ICON_FUN_MY_QUOTA })
  const isShowQuota = localStorage.getItem('lastIsShowQuota') === 'true'
  
  // 筛选
  const infoMap = {
    '/my/bill/repaymentPlan': {
      title: '还款',
      img: repaymentIcon1,
    },
    '/my/repaymentRecord': {
      title: '借还记录',
      img: repaymentIcon2,
    },
    '/my/repayment': {
      title: '待还款',
      img: repaymentIcon3,
    },
    '/my/bill': {
      title: '账单',
      img: repaymentIcon4,
    }
  }
  const newData = res.data.map(item => ({
    ...item,
    newIcon: infoMap[item.linkTypeValue]?.img || '',
    title: infoMap[item.linkTypeValue]?.title || ''
  }))
  // repaymentData.value = newData
  repaymentData.value = isShowQuota ? newData : newData.filter(item => item.title === '账单')
  // console.log(111, JSON.stringify(newData, null, 2));
}
const handleRepaymentClick = (item) => {
  funcRouter(item)
}
// 服务列表-----------------------------------------
const serverData = ref([
  {
    id: 1,
    title: '购物车',
    icon: serverIcon1,
    bgColor: '#E3F2FD'
  },
  {
    id: 2,
    title: '银行卡',
    icon: serverIcon2,
    bgColor: '#FFF3E0'
  },
  {
    id: 3,
    title: '收货地址',
    icon: serverIcon3,
    bgColor: '#E8F5E9'
  },
  {
    id: 4,
    title: '设置',
    icon: serverIcon4,
    bgColor: '#F5F5F5'
  },
  {
    id: 5,
    title: '投诉与反馈',
    icon: serverIcon5,
    bgColor: '#F5F5F5'
  },
  {
    id: 6,
    title: '购物金',
    icon: serverIcon6,
    bgColor: '#F5F5F5'
  }
])
const handleServerClick = (id) => {
  if (!userStore.info) {
    appLogin()
    return
  }


  if (id === 1) {  //购物车
    emit('toRouterApp', 'myCart')
  } else if (id === 2) {  //银行卡
    router.push('/my/bankcard')
  } else if (id === 3) {  //收货地址
    emit('toRouterApp', 'addressList')
  } else if (id === 4) {  //设置
    router.push('/system-setting')
  } else if (id === 5) {  //投诉与反馈
    router.push('/complaint')
  } else if (id === 6) {  //优惠券专区
    router.push('/shoppingCredit/list')
  }
}
// 合并列表
const contentListData = computed(() => {
  const repaymentItems = repaymentData.value.map(item => {
    return {
      ...item,
      img: item.newIcon,
      type: 'repayment'
    }
  })

  const serverItems = serverData.value.map(item => {
    return {
      ...item,
      img: item.icon,
      type: 'server'
    }
  })

  return [ ...serverItems, ...repaymentItems ]
})


onMounted(() => {
  getRepaymentDataFn()
})
</script>


<style scoped lang="scss">
.header-server {
  background: #fff;
  border-radius: 8px;
  margin: 0 10px;
  padding: 14px 10px;

  .server-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 10px;
    font-size: 12px;
    font-weight: 500;
    color: #333;
  }

  .server-list {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 15px;

    .content-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 5px;
      .img {
        width: 28px;
        height: 28px;
        object-fit: contain;
      }
      .title {
        font-size: 10px;
        color: #333;
        line-height: 1;
      }
    }
  }
}
</style>