<template>
  <div>
    <div
      class="item"
      v-for="item in list.filter((item) => item.id != excludeProductId)"
      :key="item"
      @click="getToH5(item)"
    >
      <div class="flex aligin-center justify-between">
        <div class="title">
          <div class="product-name">
            <img class="logo" :src="item.icon" />
            <span class="text">{{ item.name }}</span>
            <div v-if="item.lable" class="product-tag">{{ item.lable }}</div>
          </div>
          <div class="content">
            <div class="quota">
              <div class="text">最高额度（元）</div>
              <div class="amount">{{ formatMoney(item.quota, 0) }}</div>
            </div>
            <div class="ad-words">{{ item.adWords }}</div>
          </div>
        </div>
        <div>
          <div
            :class="
              item.orderStatus === 'WAIT' ? 'apply-btn' : 'apply-btn review'
            "
          >
            {{ item.orderStatus === "WAIT" ? "立即申请" : "去查看" }}
          </div>
          <div>
            <div class="ad-words1">
              已有{{ item.userNum > 10000 ? item.userNum : "10000+" }}人申请
            </div>
          </div>
        </div>
      </div>
    </div>

    <ProductDialog ref="ProductDialogRef" />
    <GuideProductListDialog
      ref="GuideProductListDialogRef"
      @dialogClose="onDialogClose"
    />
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
const emit = defineEmits(["memberCheck", "selectProduct", "dialogClose"]);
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
  // console.log("item", JSON.stringify(item, null, 2));
  // return
  if (!props.agreement) {
    return Toast('请先阅读并同意相关协议')
  } 
  if (item.type === "H5") {
    const user = userStore.info;
    if (user) {
      sendMessageToApp("otherWebView", {
        url: item.link,
      });
      // pv+uv记录
      // pvuvInside(item.id, userStore.info.id)
      pvuvInsideProduct(item.id, userStore.info.id);
    } else {
      appLogin();
    }
    if (onClose) onClose();
  } else if (item.orderStatus === "WAIT") {
    // showGuideProductListDialog(item.id, props.regionTypeBorrow, onClose);
    // selectProduct(item);
    // if (onClose) onClose();
    proxy.$productRouter(item)
    setTimeout(() => {
      // if (onClose) onClose();
      productStore.fetchProductList(
        { regionType: props.regionTypeBorrow },
        props.regionTypeBorrow == 'OUT_PRODUCT'
      ) // 更新全局 store 中的数据
    }, 1000)
  } else {
    if (item.type === "FORM") {
      router.push({
        path: "/order-apply",
        params: { productId: item.id },
      });
    } else if (item.type === "JOIN") {
      router.push({
        path: "/product/detail",
        query: { productId: item.id },
      });
    } else if (item.type === "JOIN_ONLY") {
      submitJoinOrder({ id: item.id });
    } else if (item.type === "JOIN_WHOLE") {
      router.push({
        path: "/product/whole-detail",
        query: { productId: item.id },
      });
    } else if (item.type === "CASH_LOAN_SXG") {
      router.push({ path: "/cash-loan" });
    } else if (item.type === "CASH_LOAN_SELF") {
      router.push({
        path: "/cash-loan2",
        query: { productId: item.id },
      });
    }
    if (onClose) onClose();
  }
};

const onDialogClose = (closeNum) => {
  emit("dialogClose", closeNum);
};

defineExpose({
  getToH5,
});
</script>

<style lang="scss" scoped>
.item {
  background: #ffffff;
  border-radius: 8px;
  padding: 12px;
  /* box-shadow: 0px 1px 3px 1px rgba(0, 0, 0, 0.1); */
  box-shadow: inset 0px 2px 6px 0px rgba(220, 232, 243, 0.63);

  .title {
    flex: 1;
    .product-name {
      font-size: 15px;
      font-family: PingFangSC-Regular-, PingFangSC-Regular;
      font-weight: normal;
      color: #363636;
      display: flex;
      align-items: center;

      .logo {
        flex-shrink: 0;
        width: 24px;
        height: 24px;
        margin-right: 4px;
        border-radius: 5px;
      }

      .text {
        font-family: PingFang SC, PingFang SC;
        font-weight: 500;
        font-size: 14px;
        color: #333333;
        line-height: 22px;
      }
    }

    .product-tag {
      font-size: 10px;
      transform: scale(0.9);
      border-radius: 1px;
      color: #6e92ff;
      background: rgba(33, 206, 153, 0.1);
      padding: 2px;
      margin-left: 2px;
    }
  }

  .content {
    margin-top: 7px;

    .quota {
      margin-right: 10px;

      .text {
        font-size: 12px;
        transform: scale(0.9);
        margin-left: -12px;
        font-family: PingFang SC, PingFang SC;
        font-weight: 500;
        color: #333333;
      }

      .amount {
        font-size: 26px;
        font-weight: 600;
        color: #333333;
        font-family: MiSans, MiSans;
        margin-top: 5px;
      }
    }

    .ad-words {
      flex: 1;
      font-size: 12px;
      color: #868686;
      margin-top: 10px;
    }
  }
  .apply-btn {
    font-size: 14px;
    width: 119px;
    height: 42px;
    line-height: 42px;
    border-radius: 30px;
    background-color: #2d5bf9;
    color: #ffffff;
    text-align: center;
    margin-top: 28px;
    font-family: PingFang SC, PingFang SC;
    font-weight: 500;
    border: 1px solid blue;
  }
  .ad-words1 {
    flex: 1;
    font-size: 12px;
    color: #868686;
    margin-top: 10px;
    text-align: center;
  }
  .review {
    background-color: #e5f0ff;
    color: #4085ea;
  }
}

.item + .item {
  margin-top: 10px;
}
</style>
