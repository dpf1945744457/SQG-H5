<template>
    <div class="support-farmers-page">
        <navigation-bar pageName="助农免费尝鲜" :is-back="true" />
        <div class="page-content">
            <div class="banner-pic">
            </div>
            <div class="conenct_area">
                <div class='tab_area'>
                    ·近期上新推荐·
                </div>
                <div class="recommendation_area">
                    <div class="recommendation_box ">
                        <img class="w-[124px] h-[124px] rounded-[4px]"
                            src="@/assets/images/member/supportFarmers/banner_pic.png" alt="">
                        <div class="mx-[8px] pt-[8px]">
                            <p class="titleDescription text-[14px] leading-[20px]">
                                烟台富士苹果5kg单果190g起x烟台富士苹果5kg单果19烟台富士苹果5kg单果190g起x烟台富士苹果5kg单果19</p>
                            <p class="text-[10px] text-[#1E892C] mt-[26px] mb-[4px]">市场价：¥129.9</p>
                            <div class="btn_area flex">
                                <div class="flex  items-center justify-center">
                                    <span class="text-[10px] text-[#FFFFFF]">¥</span>
                                    <span class="text-[16px] text-[#FFFFFF]">0</span>
                                </div>
                                <div class="text-[12px] text-[#FD750E] bg-[#fff] rounded-[14px] px-[15px] py-[5px]">
                                    立即抢
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="recommendation_box my-[12px]">
                        <img class="w-[124px] h-[124px] rounded-[4px]"
                            src="@/assets/images/member/supportFarmers/banner_pic.png" alt="">
                        <div class="mx-[8px] pt-[8px]">
                            <p class="titleDescription text-[14px] leading-[20px]">
                                烟台富士苹果5kg单果190g起x烟台富士苹果5kg单果19烟台富士苹果5kg单果190g起x烟台富士苹果5kg单果19</p>
                            <p class="text-[10px] text-[#1E892C] mt-[26px] mb-[4px]">市场价：¥129.9</p>
                            <div class="btn_area flex">
                                <div class="flex  items-center justify-center">
                                    <span class="text-[10px] text-[#FFFFFF]">¥</span>
                                    <span class="text-[16px] text-[#FFFFFF]">0</span>
                                </div>
                                <div class="text-[12px] text-[#FD750E] bg-[#fff] rounded-[14px] px-[15px] py-[5px]">
                                    立即抢
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="recommendation_box">
                        <img class="w-[124px] h-[124px] rounded-[4px]"
                            src="@/assets/images/member/supportFarmers/banner_pic.png" alt="">
                        <div class="mx-[8px] pt-[8px]">
                            <p class="titleDescription text-[14px] leading-[20px]">
                                烟台富士苹果5kg单果190g起x烟台富士苹果5kg单果19烟台富士苹果5kg单果190g起x烟台富士苹果5kg单果19</p>
                            <p class="text-[10px] text-[#1E892C] mt-[26px] mb-[4px]">市场价：¥129.9</p>
                            <div class="btn_area flex">
                                <div class="flex  items-center justify-center">
                                    <span class="text-[10px] text-[#FFFFFF]">¥</span>
                                    <span class="text-[16px] text-[#FFFFFF]">0</span>
                                </div>
                                <div class="text-[12px] text-[#FD750E] bg-[#fff] rounded-[14px] px-[15px] py-[5px]">
                                    立即抢
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="conenct_area">
                <div class='tab_area'>
                    ·好物推荐·
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { Toast } from "vant";
import { homePointsGoodsListApi } from "@/api/points/goods";
import { appPointGoodsDetail } from "@/utils/appJS";
import defaultGoodsImg from "@/assets/images/member/member-main-bg.png";

const FALLBACK_GOODS = [
    {
        key: "fallback-1",
        title: "烟台富士苹果5kg 单果190g起",
        subtitle: "清甜多汁 新鲜直达",
        pic: defaultGoodsImg,
    },
    {
        key: "fallback-2",
        title: "烟台富士苹果5kg 单果190g起",
        subtitle: "果香浓郁 口感脆甜",
        pic: defaultGoodsImg,
    },
    {
        key: "fallback-3",
        title: "烟台富士苹果5kg 单果190g起",
        subtitle: "农户直供 会员专享",
        pic: defaultGoodsImg,
    },
    {
        key: "fallback-4",
        title: "烟台富士苹果5kg 单果190g起",
        subtitle: "新鲜好物",
        pic: defaultGoodsImg,
    },
    {
        key: "fallback-5",
        title: "烟台富士苹果5kg 单果190g起",
        subtitle: "会员0元尝鲜",
        pic: defaultGoodsImg,
    },
    {
        key: "fallback-6",
        title: "烟台富士苹果5kg 单果190g起",
        subtitle: "源头直发",
        pic: defaultGoodsImg,
    },
    {
        key: "fallback-7",
        title: "烟台富士苹果5kg 单果190g起",
        subtitle: "品质保障",
        pic: defaultGoodsImg,
    },
];

const latestList = ref([]);
const recommendList = ref([]);

const normalizeGoods = (item, index) => {
    return {
        key: item?.pointProductId || item?.spuId || `goods-${index}`,
        pointProductId: item?.pointProductId,
        title: item?.spuTitle || item?.title || "精选农货",
        subtitle: item?.subtitle || item?.subTitle || "助农好货 限时尝鲜",
        pic: item?.thumbPics || item?.image || item?.pic || FALLBACK_GOODS[index % FALLBACK_GOODS.length].pic,
    };
};

const getGoodsList = async () => {
    try {
        const res = await homePointsGoodsListApi({
            groupName: "GOODS_OUT",
            pageNum: 1,
            pageSize: 10,
        });

        const list = (Array.isArray(res?.data) ? res.data : [])
            .map((item, index) => normalizeGoods(item, index));

        if (!list.length) {
            latestList.value = FALLBACK_GOODS.slice(0, 3);
            recommendList.value = FALLBACK_GOODS.slice(3, 7);
            return;
        }

        latestList.value = list.slice(0, 3);
        recommendList.value = list.slice(3, 7);

        if (!recommendList.value.length) {
            recommendList.value = list.slice(0, 4);
        }
    } catch (error) {
        latestList.value = FALLBACK_GOODS.slice(0, 3);
        recommendList.value = FALLBACK_GOODS.slice(3, 7);
    }
};

const onBuy = (item) => {
    if (!item?.pointProductId) {
        Toast("商品信息加载中，请稍后重试");
        return;
    }
    appPointGoodsDetail(item.pointProductId);
};

onMounted(() => {
    getGoodsList();
});
</script>

<style scoped lang="scss">


.support-farmers-page {
    height: 100vh;
    background: #f7f8f5;
    display: flex;
    flex-direction: column;
}

.page-content {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
    scroll-behavior: smooth;

    .banner-pic {
        background: url('@/assets/images/member/supportFarmers/banner_pic.png') no-repeat;
        background-size: 100% 100%;
        height: 506px;
    }

    .conenct_area {
        padding: 14px;
        background: #FFFECE;



        .tab_area {
            background: url('@/assets/images/member/supportFarmers/tab_pic.png') no-repeat;
            background-size: 100% 100%;
            height: 44px;
            width: 222px;
            margin: auto;
            font-weight: 600;
            font-size: 20px;
            color: #1E892C;
            display: flex;
            justify-content: center;
            align-items: center;
            padding-top: 10px;
        }

        .recommendation_area {
            background: #A2CE4D;
            border-radius: 8px 8px 8px 8px;
            padding: 12px 8px;
            box-sizing: border-box;
        }

        .recommendation_box {
            background: linear-gradient(0deg, #FFFFFF 37.95%, #FFEFC8 100%);
            border-radius: 8px 8px 8px 8px;
            display: flex;
            padding-top: 8px;


            .titleDescription {
                overflow: hidden;
                text-overflow: ellipsis;
                display: -webkit-box;
                -webkit-box-orient: vertical;
                -webkit-line-clamp: 2;
                line-clamp: 2;
                word-break: break-all;
            }

            .btn_area {
                background: linear-gradient(90deg, #FD710B 0%, #FFBD41 100%);
                border-radius: 17px 17px 17px 17px;
                display: flex;
                align-items: center;
                padding: 4px 11px;
                box-sizing: border-box;
                justify-content: space-between;
            }

        }

        .goodStuff{
            border: 1px solid red;
        }
    }
}
</style>
