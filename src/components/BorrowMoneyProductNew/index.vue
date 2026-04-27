<template>
  <div>
    <div class="product_information_content">
      <div v-for="(item, index) in list.filter((item) => item.id != excludeProductId)" :key="index"
        class="product_information_content_item" @click="getToH5(item)">
        <!-- 热门标签 -->
        <div class="hot-tag"></div>

        <!-- 产品信息   @/assets/images/limitNew/limit_logo.png-->
        <div class="product-header">
          <img class="product-logo" :src="item.icon || ' @/assets/images/limitNew/limit_logo.png'" alt="" />
          <span class="product-name">{{ item.name || '有钱花' }}</span>
        </div>

        <!-- 额度信息 -->
        <div class="product-quota">
          <div class="quota-label">最高额度(元)</div>
          <div class="quota-value">{{ formatMoney(item.quota || 10000, 0) }}</div>
        </div>

        <!-- 产品特性 -->
        <div class="product-features">
          <!-- <div class="feature-item">
            <img class="feature-icon" src="@/assets/images/limitNew/icon4.png" alt="" />
            <div class="feature-text">{{ item.adWords }}</div>
          </div> -->
          <div class="feature-item">
            <img class="feature-icon" src="@/assets/images/limitNew/icon4.png" alt="" />
            <div class="feature-text">年利率7.2%起</div>
          </div>
          <div class="feature-item">
            <img class="feature-icon" src="@/assets/images/limitNew/icon4.png" alt="" />
            <div class="feature-text">额度高</div>
          </div>
        </div>
        <!-- <div class="product_apply">
          已有超过{{ item.userNum > 10000 ? item.userNum : "10000+" }}人申请
        </div> -->
      </div>
    </div>

    <ProductDialog ref="ProductDialogRef" />
    <GuideProductListDialog ref="GuideProductListDialogRef" @dialogClose="onDialogClose" />
  </div>
</template>

<script setup>
import { Toast } from "vant";
import { appLogin } from "@/utils/appJS";
import { sendMessageToApp } from "@/utils/appBridge";
import ProductDialog from "@/components/ProductDialog";
const ProductDialogRef = ref(null);
const selectProduct = (item) => {
  ProductDialogRef.value.product = item;
  ProductDialogRef.value.showProductDialog = true;
};
const { proxy } = getCurrentInstance();
import { pvuvInside, pvuvInsideProduct } from "@/utils/pvuv";
import { submitJoinOrder } from "@/utils/join";
import { useUserStore } from "@/stores";
import { useProductStore } from '@/stores'
const userStore = useUserStore();
const productStore = useProductStore()

import GuideProductListDialog from "@/components/GuideProductListDialog";
const props = defineProps({
  list: {
    type: Array,
    default: () => [],
  },
  isCheckMember: {
    type: Boolean,
    default: false,
  },
  agreement: {
    type: Boolean,
    default: true,
  },
  regionTypeBorrow: {
    type: String,
    default: "",
  },
  excludeProductId: {
    default: "",
  },
});
const emit = defineEmits(["memberCheck", "selectProduct", "dialogClose", "productClick"]);
const GuideProductListDialogRef = ref(null);
const showGuideProductListDialog = (
  firstProductId,
  regionTypeBorrow,
  onClose
) => {
  GuideProductListDialogRef.value.showGuideProductDialog({
    firstProductId,
    regionTypeBorrow,
    excludeProductId: props.excludeProductId,
    onClose,
  });
};
import store from "@/store";

const router = useRouter();

const getToH5 = (item, onClose) => {
  console.log("item", JSON.stringify(item));
  if (!props.agreement) {
    return Toast('请先阅读并同意相关协议')
  }
  // 触发产品点击事件，让父组件处理协议检查和跳转
  emit("productClick", item, onClose);
}

const onDialogClose = (closeNum) => {
  emit("dialogClose", closeNum);
};

defineExpose({
  getToH5,
});
</script>

<style lang="scss" scoped>
.product_information_content {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
  padding: 10px 14px 30px;
  background: #fff;
}

.product_information_content_item {
  position: relative;
  background: #F8F8F8;
  border-radius: 8px;
  padding: 10px 21px;
  box-sizing: border-box;

  // 热门标签 - 右上角三角形
  .hot-tag {
    position: absolute;
    top: 0;
    left: 0;
    width: 32px;
    height: 22px;
    overflow: hidden;
    z-index: 1;
    background: #000;
    background: url("@/assets/images/limitNew/hot.png") no-repeat;
    background-size: 100% 100%;

  }

  // 产品头部 - Logo + 名称
  .product-header {
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 6px;

    .product-logo {
      width: 20px;
      height: 20px;
      margin-right: 4px;
      border-radius: 3px;
    }

    .product-name {
      font-size: 14px;
      font-weight: 500;
      color: #333333;
      line-height: 22px;
    }
  }

  // 额度信息
  .product-quota {
    display: flex;
    flex-direction: column;
    margin-bottom: 6px;

    .quota-label {
      margin: 0 auto;
      font-size: 12px;
      color: #666666;
      line-height: 22px;
      margin-bottom: 6px;
    }

    .quota-value {
      margin: 0 auto;
      font-size: 24px;
      font-weight: 600;
      color: #333333;
      line-height: 22px;
      font-family: 'Arial', sans-serif;
    }
  }

  // 产品特性
  .product-features {
    display: flex;
    min-height: 22px;

    .feature-item {
      display: flex;
      align-items: center;
      margin: 0 auto;

      .feature-icon {
        width: 12px;
        height: 12px;
      }

      .feature-text {
        font-size: 10px;
        color: #666666;
        line-height: 22px;
        white-space: nowrap;
      }
    }
  }

  .product_apply {
    font-size: 10px;
    color: #666666;
    font-weight: bold;
    line-height: 14px;
    text-align: center;
  }
}
</style>
