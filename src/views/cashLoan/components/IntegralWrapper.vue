<template>
  <div class="integral">
    <div class="integral-left"></div>
    <div class="integral-right">
      <div class="integral-right-info">
        <div class="need">
          <div class="need-left">我的积分({{ integralData.normalLevel }})</div>
          <!-- <div class="need-right">该申请需要消耗{{ needIntegral }}积分</div> -->
          <div class="need-right">需积分等级达到{{ needIntegral }}及以上</div>
        </div>
        <div class="my" @click="toMember">
          <div class="my-left">积分余额：{{ integralData.avaliableIntegral }}</div>
          <div class="my-right">
            去获得积分<van-icon name="play" size="5" color="#A8A8A8" />
          </div>
        </div>
      </div>
      <!-- <div class="integral-right-icon">
        <van-checkbox
          v-model="checked"
          checked-color="#FF772B"
          icon-size="24px"
          @change="onChange"
        ></van-checkbox>
      </div> -->
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  integralData: {
    type: Object,
    default: () => {},
  },
  needIntegral: {
    type: Number,
    default: 0,
  },
});
const checked = ref(true);
const emit = defineEmits(["updateChecked"]);
const onChange = (val) => {
  emit("updateChecked", val);
};
const router = useRouter();
const toMember = () => {
  // router.push('/member?partnerId=9')
  router.push("/my/integral");
};
</script>

<style lang="scss" scoped>
.integral {
  height: 74px;
  background: #ffffff;
  border-radius: 8px;
  margin: 0 12px;
  display: flex;
  overflow: hidden;
  &-left {
    width: 3px;
    height: 74px;
    background: #FF772B;
    border-radius: 8px;
  }
  &-right {
    flex: 1;
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-left: 17px;
    margin-right: 16px;
    &-info {
      flex: 1;
      margin-right: 12px;
      .my {
        margin-top: 12px;
      }
      .need,
      .my {
        display: flex;
        justify-content: space-between;
        align-items: center;
        .need-left {
          font-size: 15px;
          font-family: PingFang-SC-Bold, PingFang-SC;
          font-weight: bold;
          color: #363636;
          line-height: 21px;
        }
        .need-right {
          font-size: 14px;
          font-family: PingFangSC-Regular, PingFang SC;
          font-weight: 400;
          color: #363636;
          line-height: 20px;
        }
        .my-left {
          font-size: 12px;
          font-family: PingFangSC-Regular, PingFang SC;
          font-weight: 400;
          color: #a8a8a8;
          line-height: 17px;
        }
        .my-right {
          font-size: 12px;
          font-family: PingFangSC-Regular, PingFang SC;
          font-weight: 400;
          color: #a8a8a8;
          line-height: 17px;
        }
      }
    }
    &-icon {
      .integral-btn {
        width: 79px;
        height: 32px;
        line-height: 32px;
        text-align: center;
        background: linear-gradient(180deg, #5a8aff 0%, #FF772B 100%);
        border-radius: 16px;
        font-size: 14px;
        font-family: PingFang-SC-Bold, PingFang-SC;
        font-weight: bold;
        color: #ffffff;
      }
    }
  }
}
</style>
