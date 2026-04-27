<template>
  <div class="page">
    <navigation-bar pageName="申请列表" :isBack="true">
      <template #nav-right>
        <div @click="toApplyRecord" class="apply-record-box">申请记录</div>
      </template>
    </navigation-bar>
    <!-- 申请记录 -->
    <!-- v-if="!loadingTabbarList" -->
    <div class="content">
      <van-tabs
        v-model:active="active"
        @change="(index) => onLoad(tabbarList[index])"
      >
        <van-tab
          :title="item.label"
          v-for="item in tabbarList"
          :key="item.name"
          :="{
            // ...(item.total ? { badge: item.total } : {})
            ...(item?.list && item.list.length
              ? { badge: item?.list.length }
              : {}),
          }"
        >
          <!-- @load="onLoad(item)" -->
          <van-list
            v-model:loading="item.loading"
            :finished="item.finished"
            finished-text="没有更多了"
          >
            <div
              class="item"
              v-for="product in item?.list"
              :key="product"
              @click="handleProductClick(product)"
            >
              <div class="title">
                <div class="product-name">
                  <img class="logo" :src="product.icon" />
                  <span class="text">{{ product.name }}</span>
                  <div v-if="product.lable" class="product-tag">
                    {{ product.lable }}
                  </div>
                </div>
              </div>
              <div class="content">
                <div class="quota">
                  <div class="amount">
                    {{ formatMoney(product.loanAmount || product.quota, 0) }}
                  </div>
                  <div class="text">平均额度（元）</div>
                </div>
                <div class="ad-words">{{ product.adWords }}</div>
                <div class="apply-btn theme-bg">
                  {{ product.orderStatus === "WAIT" ? "立即申请" : "去查看" }}
                </div>
              </div>
            </div>
          </van-list>
        </van-tab>
      </van-tabs>
    </div>
    <GuideProductListDialog ref="GuideProductListDialogRef" />
  </div>
</template>

<script setup>
import NavigationBar from "@/components/NavigationBar";
import { sendMessageToApp } from "@/utils/appBridge";
import { reqGetProductList } from "@/api/product";
import { useAsyncApplyList } from "@/views/cashLoan2/hook.js";
import GuideProductListDialog from "@/components/GuideProductListDialog";
import { pvuvInside } from "@/utils/pvuv";
import store from "@/store";
import { useUserStore } from "@/stores";
const { proxy } = getCurrentInstance();
const userStore = useUserStore();
// import { submitJoinOrder } from "@/utils/join";

const router = useRouter();
const GuideProductListDialogRef = ref(null);
const active = ref(0);
const onLoad = async (item) => {
  // item.params.pageNum += 1
  // let res = await new Promise(async (resolve) => {
  //   setTimeout(() => {
  //     resolve({
  //       total: 20,
  //       data: [
  //         { label: "产品1", value: "", count: Math.random() },
  //         { label: "产品2", value: "", count: Math.random() },
  //         { label: "产品3", value: "", count: Math.random() },
  //       ],
  //     });
  //   }, 100);
  // });

  // 新接口无分页，故注释合并数组和判断
  let { data } = await reqGetProductList(item.params);
  item.list = data.list;
  // item.list = item.list.concat(data.list)
  item.loading = false;
  // if (item.list.length >= data.total) {
  item.finished = true;
  // }
};

const showGuideProductListDialog = (firstProductId, list) => {
  GuideProductListDialogRef.value.showGuideProductDialog({
    firstProductId,
    list,
  });
};
const getToH5 = (item, list) => {
  if (item.type === "H5") {
    sendMessageToApp("otherWebView", {
      url: item.link,
    });
    // pv+uv记录
    pvuvInside(item.id, userStore.info.id);
    return;
  }
  if (item.tabStatus === "ALLOW_APPLY") {
    showGuideProductListDialog(item.id, list);
    return;
  } else {
    if (item.type === "FORM") {
      router.push({
        path: "/order-apply",
        params: { productId: item.productId },
      });
    } else if (item.type === "JOIN") {
      router.push({
        path: "/product/detail",
        query: { productId: item.productId },
      });
    } else if (item.type === "JOIN_ONLY") {
      submitJoinOrder({ id: item.productId });
    } else if (item.type === "JOIN_WHOLE") {
      router.push({
        path: "/product/whole-detail",
        query: { productId: item.productId },
      });
    } else if (item.type === "CASH_LOAN_SXG") {
      router.push({ path: "/cash-loan" });
    } else if (item.type === "CASH_LOAN_SELF") {
      router.push({
        path: "/cash-loan2",
        query: { productId: item.productId },
      });
    }
  }
};

const {
  init: initApplyList,
  loading: loadingTabbarList,
  tabbarList,
} = useAsyncApplyList();

// 监听 tabbarList 数量变化，自动切换到最后一个 tab
watch(
  () => tabbarList.value?.length,
  (newLength) => {
    if (newLength && newLength > 0) {
      active.value = newLength - 1;
    }
  },
  { immediate: true }
);

const init = async () => {
  await initApplyList();
  // 获取列表徽标
  const loadPromises = tabbarList.value.map((item) => onLoad(item));
  await Promise.all(loadPromises);
};
init();
/**
 * 申请记录
 */
const toApplyRecord = () => {
  router.push("/cashLoan2/applyRecord");
};

const handleProductClick = (product) => {
  init();
  proxy.$productRouter(product);
};
</script>

<style lang="scss" scoped>
.page {
  width: 100%;
  height: 100%;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  > .content {
    flex: 1;
    overflow-y: auto;
    position: relative;
    z-index: 1;
    ::v-deep(.van-tabs__wrap) {
      position: sticky;
      top: 0;
      z-index: 1;
    }
    .card {
      width: 355px;
      background: #ffffff;
      border-radius: 8px 8px 8px 8px;
      margin: 10px;
      padding: 15px 20px 0;
      box-sizing: border-box;
      > .item {
        margin-bottom: 15px;
        position: relative;
      }
    }
    .item {
      margin: 10px;
      background: #ffffff;
      border-radius: 8px;
      padding: 12px;
      box-shadow: 0px 1px 3px 1px rgba(0, 0, 0, 0.1);

      .title {
        display: flex;
        justify-content: space-between;
        align-items: center;

        .product-name {
          font-size: 15px;
          font-family: PingFangSC-Regular-, PingFangSC-Regular;
          font-weight: normal;
          color: #363636;
          display: flex;
          align-items: center;

          .logo {
            flex-shrink: 0;
            width: 22px;
            height: 22px;
            margin-right: 5px;
            border-radius: 5px;
          }
        }

        .product-tag {
          font-size: 12px;
          transform: scale(0.9);
          border-radius: 1px;
          color: #8b84fd;
          background: rgba(139, 132, 253, 0.1);
          padding: 2px 6px;
          margin-left: 5px;
        }
      }

      .content {
        display: flex;
        justify-content: space-between;
        margin-top: 7px;

        .quota {
          margin-right: 10px;

          .amount {
            font-size: 22px;
            font-weight: 500;
            color: #000000;
            font-family: Roboto-Medium, Roboto;
          }

          .text {
            font-size: 12px;
            transform: scale(0.9);
            margin-left: -5px;
            color: #868686;
            margin-top: 5px;
          }
        }

        .ad-words {
          flex: 1;
          font-size: 12px;
          color: #868686;
          margin-top: 5px;
        }

        .apply-btn {
          font-size: 13px;
          width: 70px;
          height: 25px;
          line-height: 25px;
          border-radius: 13px;
          color: #ffffff;
          text-align: center;
        }
      }
    }

    .item + .item {
      margin-top: 10px;
    }
  }
  .apply-record-box {
    font-size: 14px;
    color: #717271;
  }
}
</style>
