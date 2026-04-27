<template>
  <div class="order action">
    <!-- <div class="title_box">
      <div class="title t_left">我的订单</div>
      <div @click="toOrderList()" class="title t_right">
        全部订单
        <div class="icon_all"></div>
        <van-icon name="arrow" />
      </div>
    </div> -->
    <div class="order-title">我的订单</div>
    <div class="action-group">
      <div class="order-item" @click="toOrderList('PAYING')">
        <van-badge color="#FF772B" :show-zero="false" :content="orderData.PAYING">
          <img src="@/assets/images/my/newMy/new-h-icon1.png" />
        </van-badge>
        <div class="text">待付款</div>
      </div>
      <div class="order-item" @click="toOrderList('WAIT_DELIVER')">
        <van-badge color="#FF772B" :show-zero="false" :content="orderData.WAIT_DELIVER">
          <img src="@/assets/images/my/newMy/new-h-icon2.png" />
        </van-badge>
        <div class="text">待发货</div>
        <!-- <div class="text">待审核</div> -->
      </div>
      <div class="order-item" @click="toOrderList('WAIT_RECEIVING')">
        <van-badge color="#FF772B" :show-zero="false" :content="orderData.WAIT_RECEIVING">
          <img src="@/assets/images/my/newMy/new-h-icon3.png" />
        </van-badge>
        <div class="text">待收货</div>
      </div>
      <div class="order-item" @click="toAfterSales">
        <van-badge color="#FF772B" :show-zero="false" :content="0">
          <img src="@/assets/images/my/newMy/new-h-icon4.png" />
        </van-badge>
        <div class="text">退换/售后</div>
      </div>

      <div class="order-item" @click="toOrderList()">
        <van-badge color="#FF772B" :show-zero="false" :content="0">
          <img src="@/assets/images/my/newMy/new-h-icon5.png" />
        </van-badge>
        <div class="text">全部订单</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { orderState } from '@/api/goods'
import { useUserStore } from '@/stores'
const userStore = useUserStore()

const store = useStore()
const data = reactive({
  orderData: {
    PAYING: 0,
    WAIT_DELIVER: 0,
    WAIT_RECEIVING: 0
  }
})
const { orderData } = toRefs(data)
const emit = defineEmits(['toRouterApp', 'toOrderList'])
const toAfterSales = () => {
  emit('toRouterApp', 'afterSales', 1)
}
const toOrderList = state => {
  emit('toOrderList', state)
}
onMounted(() => {
  if (userStore.info) {
    // 订单信息
    orderState().then(res => {
      // console.log(111, JSON.stringify(res.data, null , 2));
      
      if (res.data.PAYING) {
        orderData.value['PAYING'] = res.data.PAYING
      }
      if (res.data.WAIT_DELIVER) {
        orderData.value['WAIT_DELIVER'] = res.data.WAIT_DELIVER
      }
      if (res.data.WAIT_RECEIVING) {
        orderData.value['WAIT_RECEIVING'] = res.data.WAIT_RECEIVING
      }
      if (res.data.WAIT_RECEIVING) {
        orderData.value['VERIFY'] = res.data.VERIFY
      }
    })
  }
})
</script>

<style lang="scss" scoped>
.action {
  background: #ffffff;
  border-radius: 8px;
  margin: 12px 8px 0 8px;
  padding: 10px 12px;
  .title_box {
    overflow: hidden;
    .title {
      font-size: 15px;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: 500;
      color: #363636;
      line-height: 21px;
      padding-left: 15px;
      padding-top: 13px;
    }
    .t_left {
      float: left;
    }
    .t_right {
      float: right;
      margin-right: 20px;
      font-size: 12px;
      color: #3d3c4a;
      position: relative;
      .icon_all {
        position: absolute;
        top: 20px;
        right: -15px;
        width: 7px;
        height: 7px;
        background: #3d3c4a;
      }
    }
  }

  &-group {
    display: flex;
    // padding-bottom: 14px;
    // padding-top: 5px;
  }
  .text {
    font-weight: 400;
    font-size: 12px;
    color: #212121;
    line-height: 12px;
  }
}
.order {
  &-title {
    font-weight: bold;
    font-size: 13px;
    color: #212121;
    font-family: Source Han Sans CN, Source Han Sans CN;
    margin-bottom: 11px;
  }
  .action-group {
    display: flex;
    // flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    width: 100%;
  }
  .order-item {
    width: 20%;
    height: 48px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    // width: 41%;
    // padding: 1px 12px 1px 14px;
    // background: rgba(242, 243, 245, 0.65);
    // border-radius: 4px 4px 4px 4px;
    // margin-bottom: 6px;
    &:nth-child(4) {
      border-right: 1px solid #212121;
      // margin-bottom: 10px;
    }
    .van-badge__wrapper {
      height: 28px;
    }
    img {
      width: 28px;
      height: 28px;
    }
  }
}
</style>
