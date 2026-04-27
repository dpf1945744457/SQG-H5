<template>
  <div class="bonus">
    <navigation-bar :isLine="false" isBack :pageName="'福利'"> </navigation-bar>
    <div class="bonus-content">
      <div class="card">
        <div class="right">
          <div class="title">热门活动</div>
          <div class="imgType">
            <img src="@/assets/images/member/buy/1654@2x.png" alt="" />
          </div>

          <div class="title">会员礼品免费领</div>
          <div class="listType">
            <div class="item">
              <div>
                <div class="title">入会礼</div>
                <div class="subTitle">开通即可领取一次</div>
              </div>
              <img src="@/assets/images/member/buy/1211@2x.png" alt="" />
            </div>
            <div class="item">
              <div>
                <div class="title">会员尝鲜</div>
                <div class="subTitle">新品上新 尝鲜价</div>
              </div>
              <img src="@/assets/images/member/buy/1258@2x.png" alt="" />
            </div>
            <div class="item">
              <div>
                <div class="title">会员享0元购</div>
                <div class="subTitle">甄选好礼 多款任选</div>
              </div>
              <img src="@/assets/images/member/buy/1259@2x.png" alt="" />
            </div>
            <div class="item">
              <div>
                <div class="title">更多好礼</div>
                <div class="subTitle">更多惊喜等着你</div>
              </div>
              <img src="@/assets/images/member/buy/1260@2x.png" alt="" />
            </div>
          </div>
          <div class="imgType">
            <img src="@/assets/images/member/buy/1655@2x.png" alt="" />
          </div>

          <div class="title">更多权益</div>
          <div class="listType">
            <div class="item">
              <div>
                <div class="title">免费权益</div>
                <div class="subTitle">超级低价</div>
              </div>
              <img src="@/assets/images/member/buy/1288@2x.png" alt="" />
            </div>
            <div class="item">
              <div>
                <div class="title">会员折扣返现</div>
                <div class="subTitle">返现优惠</div>
              </div>
              <img src="@/assets/images/member/buy/1289@2x.png" alt="" />
            </div>
            <div class="item">
              <div>
                <div class="title">会员甄选</div>
                <div class="subTitle">+10W商品</div>
              </div>
              <img src="@/assets/images/member/buy/1290@2x.png" alt="" />
            </div>
           <!--  <div class="item">
              <div>
                <div class="title">优惠购</div>
                <div class="subTitle">专属额度</div>
              </div>
              <img src="@/assets/images/member/buy/1291@2x.png" alt="" />
            </div> -->
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup></script>

<style lang="scss" scoped>
.bonus {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  &-content {
    flex: 1;
    overflow-y: auto;
    box-sizing: border-box;
    background: #ffffff;
    padding-bottom: 50px;
    .card {
      overflow: hidden;
      > .right {
        padding: 0 20px;
        > .title {
          height: 40px;
          line-height: 40px;
          font-size: 16px;
          font-weight: bold;
          color: #555555;
        }
        > .imgType {
          img {
            width: 100%;
          }
          .warn {
            display: flex;
            margin: 10px 10px 15px 10px;
            .icon {
              color: #d33540;
              box-sizing: border-box;
              border: 1px solid #d33540;
              border-radius: 100%;
              text-align: center;
              min-width: 15px;
              height: 15px;
              line-height: 15px;
              width: 15px;
              font-size: 13px;
              margin-right: 5px;
            }
            .desc {
              font-size: 12px;
              font-weight: normal;
              color: #aaaaaa;
              line-height: 16px;
            }
          }
        }
        .listType {
          display: grid;
          grid:
            ". ."
            ". .";
          grid-gap: 5px;
          margin-bottom: 5px;
          .item {
            border-radius: 10px;
            box-sizing: border-box;
            padding: 10px;
            background: #fff9f9;
            display: flex;
            align-items: center;
            justify-content: space-between;
            .title {
              width: 39px;
              font-size: 13px;
              font-weight: 600;
              color: #555555;
              margin-bottom: 10px;
              white-space: nowrap;
            }
            .subTitle {
              width: 82px;
              font-size: 10px;
              color: #555555;
              white-space: nowrap;
            }
            img {
              width: 53px;
              height: 53px;
            }
          }
        }
      }
    }
  }
}
</style>
