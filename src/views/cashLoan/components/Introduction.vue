<template>
  <div class="introduction">
    <div class="title">借款攻略</div>
    <div class="content">
      <div class="header">
        <span>点击了解更多借钱小知识</span>
        <!-- <van-icon name="play" size="5" color="#363636" /> -->
      </div>
      <div class="list">
        <div class="item">
          <img src="@/assets/images/cash-loan/credit1.png" alt="" />
          <div class="line"></div>
          <span>良好信用 双倍额度</span>
        </div>
        <div class="item">
          <img src="@/assets/images/cash-loan/credit2.png" alt="" />
          <div class="line"></div>
          <span>会员福利 申请专享</span>
        </div>
        <div class="item">
          <img src="@/assets/images/cash-loan/credit3.png" alt="" />
          <div class="line"></div>
          <span>限时开放 名额有限</span>
        </div>
      </div>
      <div class="desc">
        推荐产品的最高额度以各产品历史授信额度综合测算，<br />
        仅供参考，具体额度请以第三方产品批准为准。
      </div>
    </div>
  </div>
</template>

<script setup></script>

<style lang="scss" scoped>
.introduction {
  margin-top: 20px;

  .title {
    font-size: 18px;
    font-family: PingFangSC-Medium, PingFang SC;
    font-weight: 500;
    color: #363636;
    line-height: 25px;
    margin-left: 21px;
  }
  .content {
    border-radius: 8px;
    margin: 0 12px;
    padding: 0 15px;
    margin-top: 17px;
    padding-bottom: 13px;
    overflow: hidden;
    background: linear-gradient(180deg, #cfe2f8 1%, #e7f1f9 38%, #fbfeff 100%);
    box-shadow: inset 0px 1px 1px 0px #ffffff;
    box-sizing: border-box;
    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-top: 17px;
      span {
        font-size: 13px;
        font-family: PingFangSC-Regular, PingFang SC;
        font-weight: 500;
        color: #0b78c7;
        line-height: 16px;
      }
    }
    .list {
      margin-top: 14px;
      .item {
        border-radius: 8px;
        text-align: center;
        font-size: 14px;
        font-family: PingFang-SC-Bold, PingFang-SC;
        font-weight: bold;
        color: #363636;
        margin-top: 12px;
        background: #ffffff;
        border: 1px solid #a9daf4;
        display: flex;
        align-items: center;
        padding: 5px 12px;
        box-sizing: border-box;
        position: relative;

        img {
          width: 60px;
          height: 60px;
          margin-right: 10px;
        }
        span{
          margin-left: 20px;
        }

        .line {
          position: absolute;
          left:65px;
          top: 50%;
          width: 38px;
          height: 0px;
          border-radius: 0px;
          transform: rotate(90deg);
          border: 1px solid;
          border-image: linear-gradient(
              90deg,
              rgba(153, 153, 153, 0),
              rgba(160, 160, 160, 1),
              rgba(153, 153, 153, 0)
            )
            1 1;
        }
      }
    }
    .desc {
      height: 32px;
      font-family: PingFangSC-Regular, PingFangSC-Regular;
      font-weight: normal;
      font-size: 12px;
      color: #a1a1a1;
      text-align: center;
      font-style: normal;
      text-transform: none;
      margin-top: 12px;
      line-height: 18px;
    }
  }
}
</style>
