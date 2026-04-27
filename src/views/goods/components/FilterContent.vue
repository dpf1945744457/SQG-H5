<template>
  <van-popup v-model:show="show" position="right" round :style="{height: '100%', width: '8.8rem'}">
    <div class="filter-content">
      <div class="filter-row">
        <div class="title">价格区间</div>
        <div class="content">
          <div class=""></div>
        </div>
      </div>
      <div class="filter-row">
        <div class="title">品牌</div>
        <div class="content"></div>
      </div>
      <div class="filter-row">
        <div class="title">类目</div>
        <div class="content">
          <van-grid :column-num="3" :gutter="10" :border="false">
            <van-grid-item class="custom-grid-item" v-for="item in categrayList" :key="item.id">
              <div :class="`grid-col ${ modelValue.category === item.id ? 'active' : '' }`">{{item.name}}</div>
            </van-grid-item>
          </van-grid>
        </div>
      </div>
      <div class="filter-btn">
        <div class="reset-btn btn">重置</div>
        <div class="confirm-btn btn">确认</div>
      </div>
    </div>
  </van-popup>
</template>

<script setup>
  const props = defineProps({
    modelValue: {
      type: Object,
      default: () => {}
    }
  })
  const categrayList = ref([])
  const show = ref(false)
  onMounted(() => {
    categrayList.value = [
      {id: 1, name: '类目1'},
      {id: 2, name: '类目2'},
      {id: 3, name: '类目3'},
      {id: 4, name: '类目4'}
    ]
  })
  defineExpose({
    show
  })
</script>

<style lang="scss" scoped>
  .filter-content{
    position: relative;
    padding-top: 20px;
    .filter-row{
      margin-top: 38px;
      .title{
        padding: 0 15px;
        font-size: 14px;
        font-family: PingFang-SC-Bold, PingFang-SC;
        font-weight: bold;
        color: #222222;
        line-height: 20px;
      }
      .content{
        padding: 0 5px;
        margin-top: 10px;
        .grid-col{
          height: 30px;
          background: #F7F8FA;
          border-radius: 15px;
          line-height: 30px;
          text-align: center;
          font-size: 11px;
          font-family: PingFangSC-Regular, PingFang SC;
          font-weight: 400;
          color: #222222;
          width: 100%;
        }
        .grid-col.active{
          height: 28px;
          background: #FFF6F6;
          border: 1px solid #FA1414;
          line-height: 28px;
          color: #FA1414;
        }
      }
    }
    .filter-btn{
      width: calc(100% - 36px);
      position: fixed;
      bottom: 0;
      padding: 0 18px 46px 18px;
      display: flex;
      justify-content: space-between;
      .btn{
        width: 140px;
        height: 36px;
        border-radius: 18px;
        line-height: 36px;
        text-align: center;
        font-size: 13px;
        font-family: PingFang-SC-Bold, PingFang-SC;
        font-weight: bold;
      }
      .reset-btn{
        border: 1px solid #D5D5D5;
        height: 34px;
        line-height: 34px;
      }
      .confirm-btn{
        background: linear-gradient(270deg, #FA6B14 0%, #FA1414 100%);
        color: #FFFFFF;
      }
    }
  }
</style>