<template>
  <van-dialog
    :show="show"
    @update:show="$emit('update:show', $event)"
    :showConfirmButton="false"
    style="background-color: transparent"
    width="265"
  >
    <div class="content-box">
      <div class="box-top">
        <div class="box-title">入会礼 免费领</div>
        <div class="box-text">快来兑换吧！</div>
      </div>
      <img :src="closeImg" alt="" class="closeImg" v-if="props.hasClose" @click="handleCloseFn">
      <div class="box-main">
        <div class="img-box">
          <img
            :src="
              listDataCard?.type === 'myType'
                ? listDataCard.goodImg
                : listItem?.appVipViewDTO?.regionSpuVO.image
            "
            alt=""
          />
        </div>
        <div class="title">
          <div class="label">收货地址</div>
          <van-button
            plain
            style="
              height: 24px;
              width: 50px;
              padding: unset;
              border-radius: 4px;
              border-color: #ff772b;
              color: #ff772b;
            "
            @click="editAddress"
            >{{ isDefaultAddress ? '修改' : '新增' }}</van-button
          >
        </div>
        <div class="desc" v-if="!isDefaultAddress">请添加收货地址</div>
        <div class="info" v-if="isDefaultAddress">
          <div class="name">{{ addressInfo.contactName }}</div>
          <div class="phone">{{ addressInfo.contactTel }}</div>
        </div>
        <div class="address" v-if="isDefaultAddress">
          {{ addressInfo.province }}{{ addressInfo.city }}{{ addressInfo.district
          }}{{ addressInfo.town || '' }}{{ addressInfo.address }}
        </div>
      </div>

      <div class="box-btn-out">
        <div class="box-btn" @click="confirmClick(addressInfo.id)">确认</div>
      </div>
    </div>
  </van-dialog>
</template>
<script setup>
import { onMounted, watchEffect } from 'vue'
import { getDefaultAddr } from '@/api/customer.js'
import { getAddressGift } from '@/api/member'
import closeImg from '@/assets/images/home/new_home/gift_Popup_x.png'
const store = useStore()
const emit = defineEmits(['confirmClick', 'editAddress', 'update:show', 'update:hasClose'])
const { proxy } = getCurrentInstance()

const props = defineProps({
  show: {
    type: Boolean,
    default: false
  },
  listItem: {
    type: Object
  },
  listDataCard: {
    type: Object
  },
  hasClose: {
    type: Boolean,
    default: false
  }
})
const isDefaultAddress = ref(false)
const addressInfo = ref({})
import { useUserStore } from '@/stores'
const userStore = useUserStore()

onMounted(async () => {
  // getAddressDefault();
  if (userStore.info) {
    getDefaultAddress()
  }
})
const handleCloseFn = () => {
  emit('update:show', false)
  emit('update:hasClose', false)
}

proxy.$receiveMessageFromApp('refreshWebView', async function (data) {
  if (data) {
    addressInfo.value = data
    isDefaultAddress.value = true
  } else {
    getDefaultAddress()
  }
})
proxy.$receiveMessageFromApp('getAddress', async function (data) {
  if (data) {
    addressInfo.value = data
    isDefaultAddress.value = true
  } else {
    getDefaultAddress()
  }
})
const getAddressDefault = async () => {
  const res = await getAddressGift()
  isDefaultAddress.value = res.data
}
const getDefaultAddress = async () => {
  try {
    const res = await getDefaultAddr()
    addressInfo.value = res.data
    isDefaultAddress.value = !!res.data.id
  } catch (error) {
    console.log('error', error)
  }
}
// 确认按钮点击事件
const confirmClick = addressId => {
  let id = ''
  if (props.listDataCard.type === 'myType') {
    id = props.listDataCard.id
  } else {
    id = props.listItem?.id
  }
  emit('confirmClick', { addressId, id })
}
//修改按钮点击事件
const editAddress = () => {
  emit('editAddress', isDefaultAddress.value)
}
</script>
<style lang="scss" scoped>
.content-box {
  color: #ffffff;
  margin-top: 40px;
  position: relative;
  .closeImg {
    width: 30px;
    height: 30px;
    object-fit: contain;
    position: absolute;
    top: 6%;
    right: 0;
    z-index: 3001;
  }

  .box-top {
    text-align: center;
    .box-title {
      font-size: 25px;
      font-weight: 600;
      margin-bottom: 20px;
    }
    .box-text {
      font-size: 20px;
      margin-bottom: 10px;
    }
  }
  .box-main {
    box-sizing: border-box;
    border-radius: 15px;
    padding: 5px;
    width: 100%;
    background: #fff;
    color: #1c2a39;
    .img-box {
      border-radius: 15px;
      overflow: hidden;
      > img {
        width: 100%;
        object-fit: cover;
        height: 265px;
      }
    }
    .title {
      margin-top: 10px;
      padding: 0 10px;
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 10px;
    }
    .desc {
      margin-top: -5px;
      padding: 0 10px;
      color: #999999;
      font-size: 14px;
      margin-bottom: 30px;
    }
    .info {
      padding: 0 10px;
      display: flex;
      align-items: center;
      color: #999999;
      gap: 10px;
      margin-bottom: 5px;
    }
    .address {
      padding: 0 10px;
      color: #999999;
      margin-bottom: 30px;
      /* 超出2行。。。 */
    }
  }
  .box-btn-out {
    display: flex;
    justify-content: center;
    align-items: center;
    .box-btn {
      text-align: center;
      width: 85%;
      margin-top: 20px;
      align-items: center;
      line-height: 45px;
      height: 45px;
      border-radius: 20px;
      background: #ff772b;
    }
  }
}
</style>
