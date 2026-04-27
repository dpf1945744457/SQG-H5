<template>
    <div>
      <div
        class="wrap"
        ref="floatButton"
      >
        <div class="content-box">
          <img src="@/assets/images/activity/Group4451@2x.png" alt="" class="img-box" />
          <div class="hour-box">00</div>
          <div class="minite-box">00</div>
          <div class="second-box">00</div>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import { getFunGroup } from "@/api/home";
  export default {
    props: {
      itemWidth: {
        // 悬浮按钮宽度
        type: Number,
        default: 40,
      },
      itemHeight: {
        // 悬浮按钮高度
        type: Number,
        default: 50,
      },
      gapWidth: {
        // 距离左右两边距离
        type: Number,
          // default:315,
        //   (ios和安卓的距离不适配,暂不设置左右,按照窗口位置来)
      },
      coefficientHeight: {
        // 从上到下距离比例
        type: Number,
        //   default: 0.6,
      },
    },
    data() {
      return {
        funcGroup: [],
        clientWidth: 0,
        clientHeight: 0,
        timer: null,
        currentTop: 0,
        left: 0,
        top: 0,
      };
    },
    created() {
      this.clientWidth = document.documentElement.clientWidth;
      this.clientHeight = document.documentElement.clientHeight;
      // 适配ios和安卓的距离
      this.top = this.clientHeight * this.coefficientHeight;
      this.initData();
    },
    methods: {
      initData() {
        getFunGroup({ funcRegion: this.region }).then((res) => {
          this.funcGroup = res.data;
        });
      },
      remove(item) {
        this.funcGroup.splice(this.funcGroup.indexOf(item), 1);
      },
      handleScrollEnd() {
        let scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
        if (scrollTop === this.currentTop) {
          if (this.left > this.clientWidth / 2) {
            this.left = this.clientWidth - this.itemWidth - this.gapWidth;
          } else {
            this.left = this.gapWidth;
          }
        }
        clearTimeout(this.timer);
      },
    },
    mounted() {
      this.$nextTick(() => {
        const floatButton = this.$refs.floatButton;
        floatButton.addEventListener("touchstart", (e) => {
          e.stopPropagation()
          floatButton.style.transition = "none";
        });
        // 在拖拽过程中，组件应该跟随手指的移动而移动
        floatButton.addEventListener("touchmove", (e) => {
          e.stopPropagation()
          if (e.targetTouches.length === 1) {
            // 一根手指
            let touch = e.targetTouches[0];
            this.left = touch.clientX - 20;
            this.top = touch.clientY - 25;
          }
        });
        // 拖拽结束后，重新调整组件的位置并重新设置过渡动画
        floatButton.addEventListener("touchend", (e) => {
          e.stopPropagation()
          floatButton.style.transition = "all 0.3s";
          if (this.left > document.documentElement.clientWidth / 2) {
            this.left = document.documentElement.clientWidth - 180;
          } else {
            this.left = 10;
          }
        });
      });
    },
    beforeDestroy() {
      window.removeEventListener("scroll", this.handleScrollStart);
    },
  };
  </script>
  
  <style lang="scss" scoped>
  .wrap {
    position: fixed;
    top: 450px;
    left: 10px;
    animation: breathe 2s infinite;
    z-index: 99;
    > div {
      margin-bottom: 20px;
      position: relative;
      img{
        width: 139px;
      }
      .hour-box{
        position: absolute;
        top: 60%;
        transform: translateY(-50%);
        font-size: 18px;
        font-weight: 500;
        color: #CE1717;
        left: 28px;
      }
      .minite-box{
        position: absolute;
        top: 60%;
        transform: translateY(-50%);
        font-size: 18px;
        font-weight: 500;
        color: #CE1717;
        left: 60px;
      }
      .second-box{
        position: absolute;
        top: 60%;
        transform: translateY(-50%);
        font-size: 18px;
        font-weight: 500;
        color: #CE1717;
        left: 92px;
      }
      // .wheel-bac5 {
      //   width: 63px;
      //   height: 63px;
      //   display: block;
      // }
  
      // .wheel-bac5-text {
      //   width: 63px;
      //   height: 22px;
      //   font-size: 12px;
      //   color: #ffffff;
      //   line-height: 14px;
      //   z-index: 1;
      //   border-radius: 22px;
      //   line-height: 22px;
      //   text-align: center;
      //   margin-top: -15px;
      //   position: relative;
      //   z-index: 1;
      // }
  
      // > .close {
      //   position: absolute;
      //   top: -2px;
      //   right: -20px;
      //   font-size: 14px;
      //   color: #ffffff;
      //   background: rgba($color: #000, $alpha: 0.4);
      //   border-radius: 50%;
      //   padding: 3px;
      // }
    }
  }
  @keyframes breathe {
    0%,
    100% {
      transform: scale(1);
      opacity: 1;
    }
    50% {
      transform: scale(1.1);
      opacity: 1;
    }
  }
  </style>
  