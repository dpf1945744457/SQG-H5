<template>
  <div class="my-page">
    <div>
      <!-- 用户信息 -->
      <div class=" flex items-center justify-between pt-2 px-[20px]">
        <div class="left-avatar flex items-center gap-1 ">
          <img class="avatar-img w-5 h-5 rounded-full" :src="userStore.info && userStore.info.custInfo.avatar
            ? userStore.info.custInfo.avatar
            : avatarIcon
            " alt="avatar" @click="onAvatar">
           <template  v-if="userStore.info">
           <div class="flex flex-col">
            <div class="avatar-phone text-[#ffffff] text-[15px]">{{ phoneFormat(userStore.info.phone) }}</div>
            <div class=" rounded-lg mt-[6px] px-[2px] py-[4px]  flex items-center text-[10px] text-[#ffffff] justify-center" @click="toPush">{{ isUserFlowFinish ? '已完成实名' : '资料信息补充' }}</div>
           </div>
          </template>
          <template v-else>
            <span class="avatar-phone text-[#ffffff] text-[18px] font-normal ml-[5px]" @click="onAvatar">登录/注册</span>
          </template>
        </div>
        <div class="right-icon flex items-center gap-2">
          <img :src="kefuIcon" class=" w-[26px] h-[26px] object-contain" @click="onCustomerService" />
        </div>
      </div>

      <!-- 积分 -->
      <div class=" w-[56%] mt-[5px] mx-auto mb-[20px]">
        <div class=" flex items-center justify-between">
          <span class="points-value text-[14px] text-[#FFFFFF]">积分</span>
          <span class="points-title text-[14px] text-[#FFFFFF]" @click="handleAssetsClick">{{ pointValue }}
            <van-icon name="arrow" /></span>
        </div>
        <div class="points-line mt-[5px] mx-auto ">

        </div>

      </div>

      <!-- 开通会员 -->
      <div class="h-[64px] w-[347px] mx-auto flex justify-between px-[12px] box-border items-center"  :class="currentMemberHeader.wrapperClass">
        <div >
          <div class=" flex items-center">
            <img :src="currentMemberHeader.vipIcon" alt="" class="w-[18px] h-[18px] mr-[6px]">
            <span class="text-[18px]" :style="{ color: currentMemberHeader.titleColor }">{{ currentMemberHeader.openVipTitle }}</span>
          </div>
          <div class="text-[10px] mt-[5px]" :class="currentMemberHeader.textClass">
            {{ memberDesc }}
          </div>
        </div>
        <div class="open-btn text-[12px] h-full flex items-center justify-center" :class="currentMemberHeader.textClass" @click="toMemberCenter">
          {{ currentMemberHeader.btnText  }} <van-icon name="arrow" />
        </div>
      </div>
     
    </div>


    <!-- 我的订单 -->
    <HeaderOrder @toRouterApp="toRouterApp" />


    <!-- 还款服务 -->
    <!-- <HeaderRepayment /> -->


    <!-- 常用服务 -->
    <HeaderServer @toRouterApp="toRouterApp" />


    <!-- 常购好物和精选服务（根据图片，这两个模块在一起） -->
 <!--    <HeaderFrequent /> -->

    
    <!-- 推荐商品模块-->
    <HeaderRecommend />



    <!-- 头像上传 -->
    <AvatarUpload ref="avatarUploadRef" />
    <ImageCropper ref="imageCropperRef" :ratio="[1, 1]" @cropSuccess="handleAvatarCropSuccess" />
    <input
      type="file"
      ref="avatarInputRef"
      accept="image/*"
      class="hidden-input"
      @change="handleAvatarUpload"
      style="display: none"
    />
    <!-- 头像上传结束 -->

    <!-- 入会礼弹框开始 -->
    <div class="card-open-wrapper">
      <van-popup
        v-model:show="showCardOpen"
        style="background: transparent; width: 100%; padding-top: 20px"
        class="card-open-dialog"
      >
        <div class="popup-wrapper">
          <CardOpenDialog
            :vipList="vipList"
            @submitClick="submitClick"
            @moreClick="moreClick"
          ></CardOpenDialog>
          <img src="@/assets/images/dialogImg/two@2x.png" alt="" @click="showCardOpen = false" />
        </div>
      </van-popup>
    </div>
    <!-- 入会礼弹框结束 -->

    <!-- 兑换弹框开始 -->
    <SubmitAddress
      :show="showSubmitAddress"
      @confirmClick="confirmClick"
      @editAddress="editAddress"
      :listDataCard="listDataCard"
    ></SubmitAddress>
    <!-- 兑换弹框结束 -->
    <!-- <Tabbar :active="3" /> -->
  </div>
</template>


<script setup>
import dayjs from 'dayjs'
import { phoneFormat } from '@/utils/common'
import { getAdList, getConfing, uploadBase64 } from '@/api/base'
import { getAppVersion, getToken, getAppStore } from '@/utils/auth'
import { postUserPointApi } from '@/api/points/checkin'
import { getMemberTwoInfo, submitMember, submitCard, getMemberList } from '@/api/member'
import { saveCustInfo } from '@/api/customer'
import { appLogin } from '@/utils/appJS'
import { useUserStore } from '@/stores'
import { copyTextFn } from '@/utils/utils'
import { Toast } from 'vant'
// 组件------------------------------------------
import ImageCropper from '@/components/ImageCropper/index.vue'
// import MySwiper from '@/components/MySwiper'
// import luckyDetail from '@/views/my/components/luckyDetail.vue'
import CardOpenDialog from '@/views/my/quota/cardOpenDialog.vue'
import AvatarUpload from '@/components/AvatarUpload'
// import DataWrapper from './components/DataWrapper'
// import MyService from './components/MyService'
import HeaderOrder from './components/HeaderOrder'
import HeaderRepayment from './components/HeaderRepayment'
import HeaderServer from './components/HeaderServer'
/* import HeaderFrequent from './components/HeaderFrequent' */
import HeaderRecommend from './components/HeaderRecommend'
import SubmitAddress from '@/views/block/newCard/components/submitAddress.vue'
// 图标-----------------------------
import avatarIcon from '@/assets/images/my/newMy/h-pic3.png'
import kefuIcon from '@/assets/images/my/user/kefu.png'
import vipIconImg from '@/assets/images/my/user/vipIcon.png'
import vipIconImg1 from '@/assets/images/my/user/vipIcon1.png'
import vipIconImg2 from '@/assets/images/my/user/vipIcon2.png'
import vipIconImg3 from '@/assets/images/my/user/vipIcon3.png'

// 开通会员区块配置
const memberHeaderList = [
  {
    wrapperClass: 'header-open-member',
    vipIcon: vipIconImg,
    openVipTitle: '开通会员',
    desc: '每日都可领取大额优惠券',
    btnText: '立即开通',
    textClass: 'text-[#A64D28]',
    titleColor: '#EF703B'
  },
  {
    wrapperClass: 'header-open-member1',
    vipIcon: vipIconImg1,
    openVipTitle: '普通会员',
    desc: '2026.7.10到期',
    btnText: '会员专属折扣进行中',
    textClass: 'text-[#828282]',
    titleColor: '#ADADAD'
  },
  {
    wrapperClass: 'header-open-member2',
    vipIcon: vipIconImg2,
    openVipTitle: 'VIP会员',
    desc: '2026.7.10到期',
    btnText: '会员专属折扣进行中',
    textClass: 'text-[#9E7442]',
    titleColor: '#C99257'
  },
  {
    wrapperClass: 'header-open-member3',
    vipIcon: vipIconImg3,
    openVipTitle: '高级VIP会员',
    desc: '2026.7.10到期',
    btnText: '会员专属折扣进行中',
    textClass: 'text-[#CECECE]',
    titleColor: '#FAF0D3'
  }
]

const userStore = useUserStore()


const showSubmitAddress = ref(false)
const { proxy } = getCurrentInstance()
const store = useStore()
const router = useRouter()
const swiperDatas = ref([])
const avatarUploadRef = ref(null)
const avatarInputRef = ref(null)
const imageCropperRef = ref(null)
const status = ref('')

const listDataCard = ref()


// 跳转app页面-------------------------------------
const toRouterApp = (path, state = '') => {
  if (!userStore.info) {
    appLogin()
    return
  }

  proxy.$sendMessageToApp(path, { state })
}


// 顶部信息---------------------------------------
const onAvatar = () => {  // 点击头像
  if (!userStore.info) {
    appLogin()
    return
  }

  // 使用input方式上传头像
  avatarInputRef.value.click()
}
const onCustomerService = () => {  // 点击客服
  router.push({
    path: '/iframe-view/chatlink',
    query: { groupid: 'af3f3e28a70b8c31bc1265b96c57eed5', from: 'my' }
  })
}
// 授信
const isUserFlowFinish = computed(() => userStore.info?.flow === proxy.$global.USER_FLOW_FINISH)
const toPush = () => {
  if (isUserFlowFinish.value) {
    // 分期购物
    proxy.appTabBarController('/member')
  } else if (userStore.info.flow === proxy.$global.USER_FLOW_IDCARD) {
    router.push('/credit-facilities')
  } else if (userStore.info.flow === proxy.$global.USER_FLOW_INFO) {
    router.push('/cust-info-result-two')
  }
}

// 资产信息-----------------------------------------
const handleAssetsClick = () => {
  if (!userStore.info) {
    appLogin()
    return
  }
  proxy.$sendMessageToApp('jumpPage', { jumpUrl: '/points/detail' })
  router.push('/points/detail')

}

// 开卡送好礼--------------------------------
const toMemberCenter = () => {
  proxy.$sendMessageToApp('jumpPage', { jumpUrl: '/member' })
  // router.push('/member')
}


// 处理头像上传
const handleAvatarUpload = event => {
  const file = event.target.files[0]
  if (!file) return

  // 检查文件类型
  const fileType = file.type.toLowerCase()
  if (!fileType.includes('jpeg') && !fileType.includes('jpg') && !fileType.includes('png')) {
    Toast('请上传 jpg/png 格式图片')
    return
  }

  // 转换为base64
  const reader = new FileReader()
  reader.onload = e => {
    // 使用裁剪组件处理图片
    imageCropperRef.value.startCrop(e.target.result)
  }

  reader.readAsDataURL(file)

  // 清空input，以便于再次选择同一文件
  event.target.value = ''
}
// 处理裁剪结果
const handleAvatarCropSuccess = async croppedBase64 => {
  try {
    Toast.loading({
      message: '上传中...',
      forbidClick: true
    })

    // 获取base64图片数据部分
    const photoBase64 = croppedBase64.split(',')[1]

    // 上传头像
    const uploadResult = await uploadBase64({
      base64: photoBase64,
      fileName: 'avatar.jpg'
    })

    // 保存头像信息
    await saveCustInfo({ custInfo: { avatar: uploadResult.link } })

    // 刷新用户信息
    // userStore.GetInfo();
    proxy.$sendMessageToApp('reloadUser')

    setTimeout(() => {
      Toast.success('头像更改成功！')
    }, 100)
  } catch (error) {
    console.error('上传头像时出错:', error)
    Toast.fail('头像更改失败！')
  } finally {
    Toast.clear()
  }
}



// 初始化--------------------------------------
// 用户可用积分
const pointValue = ref(0)
const initUserPoint = async () => {
  try {
    const res = await postUserPointApi()
    pointValue.value = res?.data || 0
  } catch (error) {
    console.error('初始化用户积分时出错:', error)
  }
}
// 入会礼显示
const vipList = ref([])
const showCardOpen = ref(false)
const memberInvalidTime = ref('')

/* 获取对应会员的配置及有效期 */
const currentMemberHeader = computed(() => {
  const cardType = userStore.info?.cardType
  const hasVip = userStore.info?.hasVip
  if (!hasVip || !cardType) return memberHeaderList[0]
  if (cardType === 'YEAR_CARD') return memberHeaderList[3]
  if (cardType === 'QUARTER_CARD') return memberHeaderList[2]
  if (cardType === 'EXP_CARD') return memberHeaderList[1]
  return memberHeaderList[0]
})
const memberDesc = computed(() => {
  if (userStore.info?.hasVip && memberInvalidTime.value) {
    return dayjs(memberInvalidTime.value).format('YYYY.M.D') + '到期'
  }
  return currentMemberHeader.value.desc
})
const getMemberDetail = async () => {
  try {
    const res = await getMemberTwoInfo()
    const data = res.data
    vipList.value = (data.vipHomeList || []).filter(item => {
      return item.vipPrice.cardType == userStore.info?.cardType
    })
    if (data.hasVip && data.vipRecordVO?.length > 0) {
      const card = data.vipRecordVO.find(
        has => has.cardType === userStore.info?.cardType
      )
      memberInvalidTime.value = card?.invalidTime || ''
    } else {
      memberInvalidTime.value = ''
    }
  } catch (error) {
    console.error('初始化会员信息时出错:', error)
  }
}
const giftList = async () => {
  try {
    const res = await getMemberList({ vipId: vipList.value[0].vipPrice.id })
    // console.log(111, JSON.stringify(res, null, 2));

    const status = res.data.status
    if (status === 'WAIT_RECEIVING') {
      const arr = ['QUARTER_CARD', 'YEAR_CARD']
      if (arr.includes(userStore.info?.cardType)) {
        showCardOpen.value = true
      }
    }
  } catch (error) {
    console.error('获取会员礼包列表时出错:', error)
  }
}
onMounted(() => {
  if (!userStore.info) return
  initUserPoint()
  getMemberDetail()
})


// 用户状态更新时 重载当前页面
// watch(
//   () => userStore.info,
//   (newUser, oldUser) => {
//     if (JSON.stringify(newUser) !== JSON.stringify(oldUser)) {
//       router.go(0);
//     }
//   }
// );






// 入会礼-----------------------------
const editAddress = isdefault => {
  if (isdefault) {
    proxy.$toSelectAddress()
  } else {
    proxy.$toAddressAdd()
  }
}
const confirmClick = async ({ addressId, id }) => {
  if (!addressId) {
    Toast('请选择收货地址')
    return
  }
  const res = await submitCard({ addressId: addressId, id: id })
  if (res.data === 'CANCEL') {
    showSubmitAddress.value = false
    Toast('该奖品兑换已取消')
    proxy.$sendMessageToApp('runJS', {
      effect: '/my,/limit',
      func: 'runJS_reloadPage()'
    })
  } else {
    showSubmitAddress.value = false
    router.push({
      path: '/block/success',
      query: { orderId: res.data }
    })
    proxy.$sendMessageToApp('runJS', {
      effect: '/limit',
      // effect: "/limit,/my",
      func: 'runJS_reloadPage()'
    })
  }
}
const moreClick = () => {
  showCardOpen.value = false
  router.push({ path: '/block/newCard', query: { isDialogClick: true } })
}
const submitClick = async item => {
  const params = {
    vipId: vipList.value[0].vipPrice.id,
    id: item.id
  }
  const res = await submitMember(params)
  if (res.rspCode == '0000') {
    listDataCard.value = {
      id: res.data,
      goodImg: item.regionSpuVO.image,
      type: 'myType'
    }
    showCardOpen.value = false
    showSubmitAddress.value = true
    //  router.push({path:'/block/myNewCard',query:{vipId: vipList.value[0].vipPrice.id,type:'myType',id:res.data,goodImg:item.regionSpuVO.image}})
    proxy.$sendMessageToApp('runJS', {
      effect: '/limit',
      func: 'runJS_reloadPage()'
    })
  }
}
</script>


<style lang="scss" scoped>
.my-page {
  height: 100%;
  width: 100%;
  overflow: hidden;
  overflow-y: auto;
  background-color: #f9f8fe; /* 底色，图片未覆盖或透明处会显示 */
  background-image: url('@/assets/images/my/user/myBg.png');
  background-repeat: no-repeat;
  background-size: 100% auto;
  padding-top: 35px;
  .points-line {
    border-bottom: 1px solid rgba(255, 255, 255, 0.6);
  }
  .header-open-member {
    background: url('@/assets/images/my/user/openVip.png') no-repeat;
    background-size: 100% 100%;
    
  }
  .header-open-member1 {
    background: url('@/assets/images/my/user/openVip1.png') no-repeat;
    background-size: 100% 100%;
    
  }
  .header-open-member2{
    background: url('@/assets/images/my/user/openVip2.png') no-repeat;
    background-size: 100% 100%;
  }
  .header-open-member3 {
    background: url('@/assets/images/my/user/openVip3.png') no-repeat;
    background-size: 100% 100%;
  }

}
</style>
