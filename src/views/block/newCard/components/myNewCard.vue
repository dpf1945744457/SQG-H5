<template>
  <div class="page-box">
    <navigation-bar :pageName="'入会礼'" :isBack="true" :isLine="false" class="nav-bar" />
    <div class="img-box">
      <img src="@/assets/images/block/newCard/Group4054@3x.png" alt="" />
    </div>
    <div class="contentWrap">
      <div class="notice">
        <van-notice-bar
          background="#FF7A00"
          color="#ffffff"
          left-icon="info"
          text="温馨提示：为了保障实物奖品配送信息的准确性，请您在获奖3天内及时确认收货地址。如未确认收货地址，我们将以您的默认地址信息来发货！"
        />
      </div>
      <van-list
        v-model:loading="loading"
        :finished="finished"
        finished-text="没有更多了"
        @load="onLoad"
      >
        <div class="content-box">
          <div class="content-box-list" v-for="(item, index) in listData" :key="index">
            <div class="content-box-left">
              <img :src="item?.appVipViewDTO?.regionSpuVO.image" alt="" />
            </div>
            <div class="content-box-middle">
              <div class="top-desc">
                {{ item?.appVipViewDTO.regionSpuVO.spuTitle }}
              </div>
              <div class="middle-desc">
                ￥<span>{{ item.appVipViewDTO.regionSpuVO.vipPrice }}</span>
              </div>
              <div class="bottom-desc">￥{{ item.appVipViewDTO.regionSpuVO.price }}</div>
              <div class="content-box-right">领取时间：{{ parseTime(item.createTime) }}</div>
            </div>
            <div
              class="btn"
              @click="toExchange(item)"
              v-if="item.status !== 'EXCHANGE' && item.status !== 'CANCEL'"
            >
              去兑换
            </div>
            <div class="btn" @click="toDetail(item)" v-if="item.status == 'EXCHANGE'">查看详情</div>
            <div class="btn-disabled" v-if="item.status == 'CANCEL'">已取消</div>
          </div>
          <div></div>
        </div>
      </van-list>
    </div>

    <submitAddress
      :show="showSubmitAddress"
      @confirmClick="confirmClick"
      @editAddress="editAddress"
      :listItem="listItem"
      :listDataCard="listDataCard"
    ></submitAddress>
  </div>
</template>
<script setup>
import { ref, reactive, onMounted } from 'vue'
import NavigationBar from '@/components/NavigationBar'
import submitAddress from '@/views/block/newCard/components/submitAddress.vue'
import { getMemberList, submitCard } from '@/api/member'
import { useRoute, useRouter } from 'vue-router'
import { Toast } from 'vant'

const showSubmitAddress = ref(false)
const { proxy } = getCurrentInstance()
const listData = ref([])
const router = useRouter()
const route = useRoute()
const pageNum = ref(0)
const pageSize = ref(10)
const loading = ref(false)
const finished = ref(false)
const listItem = ref({})
const listDataCard = ref({})
const listStatus = ref('')
onMounted(() => {
  if (route.query.type === 'myType') {
    listDataCard.value = {
      id: route.query.id,
      goodImg: route.query.goodImg,
      type: route.query.type
    }
    return
  }
  // await giftList();
})
const toExchange = item => {
  listItem.value = item
  showSubmitAddress.value = true
}
const onLoad = async () => {
  loading.value = true
  let res = await getMemberList({
    pageNum: (pageNum.value += 1),
    pageSize: pageSize.value
  })
  loading.value = false
  listData.value = listData.value.concat(res.data)
  // if (route.query.id) {
  //   const listTemp = listData.value.filter((item) => {
  //     return item.id == route.query.id;
  //   });
  //   listStatus.value = listTemp[0].status;
  //   if (listStatus.value !== "EXCHANGE") {
  //     showSubmitAddress.value = true;
  //     return;
  //   }
  //   return;
  // }

  if (listData.value.length >= res.total) {
    finished.value = true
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
  } else {
    showSubmitAddress.value = false
    router.push({
      path: '/block/success',
      query: { orderId: res.data }
    })
  }
  proxy.$sendMessageToApp('runJS', {
    effect: '/limit,/my',
    func: 'runJS_reloadPage()'
  })
}
const toDetail = item => {
  proxy.appOrderDetail(item.orderId)
}
const editAddress = isdefault => {
  if (isdefault) {
    proxy.$toSelectAddress()
  } else {
    proxy.$toAddressAdd()
  }
}
const giftList = async () => {
  try {
    const res = await getMemberList()
    listData.value = res.data
  } catch (error) {
    console.log('error', error)
  }
}
</script>
<style lang="scss" scoped>
.page-box {
  display: flex;
  flex-direction: column;
  height: 100vh;
  .img-box {
    width: 375px;
    > img {
      width: 100%;
    }
  }
  .contentWrap {
    width: 375px;
    margin-top: -30px;
    flex: 1;
    overflow-y: auto;
    background: #fcfcfc;
    overflow-x: hidden;
    box-shadow: 0px -4px 9px 0px rgba(91, 159, 103, 0.2);
    border-radius: 16px 16px 0px 0px;
    box-sizing: border-box;
    position: relative;
    .notice {
      z-index: 1;
      position: fixed;
      top: 221px;
      width: 375px;
      box-sizing: border-box;
      overflow: hidden;
      border-radius: 16px 16px 0px 0px;
    }
    .content-box {
      margin-top: 30px;
      background: #fcfcfc;
      overflow-x: hidden;
      box-shadow: 0px -4px 9px 0px rgba(91, 159, 103, 0.2);
      border-radius: 16px 16px 0px 0px;
      .content-box-list {
        position: relative;
        margin-top: 10px;
        display: flex;
        background: #ffffff;
        box-sizing: border-box;
        border-radius: 4px 4px 4px 4px;
        padding: 6px 10px;
        border-bottom: 1px solid #eeeeee;

        .content-box-left {
          background-color: #f5f5f5;
          margin-right: 10px;
          width: 104px;
          height: 104px;
          > img {
            width: 104px;
            height: 104px;
          }
        }
        .content-box-middle {
          font-size: 14px;
          margin-right: 13px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          .top-desc {
            line-height: 16px;
            height: 30px;
            overflow: hidden;
            text-overflow: ellipsis;
            display: -webkit-box;
            -webkit-box-orient: vertical;
            -webkit-line-clamp: 2;
          }
          .middle-desc {
            color: #ff5055;
            > span {
              font-size: 18px;
            }
          }
          .bottom-desc {
            color: #999999;
            text-decoration: line-through; /* 添加中划线 */
          }
          .content-box-right {
            font-size: 12px;
            color: #cccccc;
          }
        }
      }
      .btn {
        position: absolute;
        bottom: 30px;
        right: 20px;
        background-color: #1c2a39;
        color: #ffffff;
        border-radius: 20px;
        font-size: 14px;
        padding: 6px 12px;
        width: 79px;
        height: 28px;
        text-align: center;
        line-height: 28px;
      }
      .btn-disabled {
        position: absolute;
        bottom: 45px;
        right: 20px;
        font-size: 16px;
        color: #999999;
      }
    }
  }
}
</style>
