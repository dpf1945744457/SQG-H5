<template>
  <div
    class="member-page"
    :style="{
      background: `${bgColor[newIndex]}`
    }"
  >
    <!-- :pageName="titleNane" -->
    <navigation-bar
      class="top_nav"
      :is-show-back="route.query.noTab ? true : false"
      :isLine="false"
      :navBarStyle="navBarStyle"
      :titleStyle="titleStyle"
      :is-back="true"
      pageName="会员中心"
      :style="{
        backgroundImage: `url(${bgImgs[newIndex]})`
      }"
    >
    </navigation-bar>

    <div
      class="member-page-content"
      :style="{
        '--bg-image': `url(${bgImgs[newIndex]})`
      }"
      v-if="vipHomeItem && swipeItemWidth"
    >
      <div
        class="member-service"
        :style="{
          backgroundImage: `url(${bgImgs[newIndex]})`
        }"
      >
        <!-- 会员卡轮播 -->
        <van-swipe
          @change="swiperChange"
          :initial-swipe="vipHomeItemIndex"
          style="margin-bottom: 15px"
          class="my-swipe"
          indicator-color="white"
          :loop="false"
        >
          <van-swipe-item
            v-for="(item, index) in vipHomeList"
            :key="item.vipPrice.id + index"
            class="my-swipe-item"
          >
            <div 
              class="swipe-item" 
              :class="item.vipPrice.cardType"
              :style="{
                backgroundImage: `url(${getCardBg(item.vipPrice.cardType)})`,
                backgroundRepeat: 'no-repeat',
                backgroundSize: '100% 100%'
              }"
            >
              <div class="desc">
                {{
                  item.vipPrice.cardType === 'YEAR_CARD'
                    ? '至尊'
                    : item.vipPrice.cardType === 'QUARTER_CARD'
                    ? '尊享'
                    : '专享'
                }}权益
              </div>
              <div class="main" v-if="userStore.info && item.dict.invalidTime">
                到期时间：{{ dayjs(item.dict.invalidTime).format('YYYY-MM-DD') }}
              </div>
              <div class="main" v-else>
                预计最高可节省<span>{{ item.dict.discount }}</span
                >元
              </div>
            </div>
          </van-swipe-item>
        </van-swipe>
        <!-- 会员尊享权益服务 -->
        <div class="service-title">会员尊享权益服务</div>
        <ul>
          <li
            v-if="newIndex != 2"
            @click="
              router.push(
                `/block/newCard?vipId=${NEWCARDList[0].vipId}&viewCode=${NEWCARDList[0].viewCode}&cardType=${vipHomeItem?.vipPrice?.cardType}`
              )
            "
          >
            <img :src="serveImgs.cardImgs[newIndex]" />
            <div class="foot-l">开卡礼包</div>
          </li>
          <li
            @click="
              router.push(
                `/block/zeroBuy?vipId=${ZEROBUYList[0].vipId}&viewCode=${ZEROBUYList[0].viewCode}&cardType=${vipHomeItem.vipPrice.cardType}`
              )
            "
          >
            <img :src="serveImgs.zeroImgs[newIndex]" />
            <div class="foot-l">0元购</div>
          </li>
          <li @click="router.push('/block/freeNew')">
            <img :src="serveImgs.seckillImgs[newIndex]" />
            <div class="foot-l">爆款秒杀</div>
          </li>
          <li
            @click="
              router.push(
                '/goods-list/goodsByCategoryId?regionType=MENBER_BENNEFITS&type=regionType&title=会员专享'
              )
            "
          >
            <img :src="serveImgs.memberImgs[newIndex]" />
            <div class="foot-l">会员专享</div>
          </li>
        </ul>
      </div>


      <div
        class="right-box"
        :style="{
          background: `${newIndex == 0 ? '#AA61CE ' : newIndex == 1 ? '#CC854B' : '#628FCC'}`,
          boxShadow: `${
            newIndex == 0
              ? 'inset 0px 1px 11px 0px rgba(116, 112, 169, 0.88)'
              : newIndex == 1
              ? 'inset 0px 1px 11px 0px rgba(201,158,133,0.88)'
              : 'inset 0px 1px 11px 0px rgba(94,109,150,0.88)'
          }`,
          paddingBottom: `${vipHomeItem && !hasBuy ? '120px' : '40px'}`
        }"
      >
        <!-- <div class="right" v-if="currentDict.rightBlocks.includes('安心服务')">
          <div class="title">
            <span
              >权益{{
                toChineseNum(currentDict.rightBlocks.indexOf('安心服务') + 1)
              }}</span
            >
            <span>安心服务</span>
          </div>
          <div class="content">
            <div class="card">
              <div class="titleWrap">
                <div class="title">安心服务权益</div>
                <div class="subTitle">年卡会员可享</div>
                <div class="btn">更多 ></div>
              </div>
              <div class="content">
                <img
                  class="imgType"
                  src="@/assets/images/member/index/1681.png"
                  alt=""
                />
              </div>
            </div>
          </div>
        </div> -->
        <!-- <div class="right" v-if="currentDict.rightBlocks.includes('分期购物')">
          <div class="title">
            <span
              >权益{{
                toChineseNum(currentDict.rightBlocks.indexOf('分期购物') + 1)
              }}</span
            >
            <span>分期购物</span>
          </div>
          <div class="content">
            <div class="card">
              <div class="titleWrap">
                <div class="title">分期购物 额度专享</div>
                <div class="subTitle">先享后付 分期免息</div>
                <div class="btn" @click="toClassify(null)">更多 ></div>
              </div>
              <div class="content">
                <div class="listType">
                  <template
                    v-for="(item, index) in categoryList"
                    :key="item.categoryId"
                  >
                    <div
                      v-if="index < 6"
                      class="item"
                      @click="toClassify(item)"
                      :key="item.categoryId"
                    >
                      <img :src="item.icon" alt="" />
                      <div class="title">{{ item.categoryName }}</div>
                    </div>
                  </template>
                </div>
              </div>
            </div>
          </div>
        </div> -->
        <!-- 权益一/会员礼包免费领 -->
        <div class="right" v-if="currentDict.rightBlocks.includes('会员礼包免费领')">
          <div class="title">
            <span :class="`title-bg-${newIndex}`"
              >权益{{
                toChineseNum(currentDict.rightBlocks.indexOf('会员礼包免费领') + 1)
              }}/会员礼包免费领</span
            >
          </div>
          <div class="content">
	    <!-- 免费选“豪”礼 -->
            <div
              class="card"
              :style="{
                backgroundImage: `url(${vip_bg_0})`
              }"
              v-if="NEWCARDList.length && NEWCARDList.length > 0 && titleNane != '星享周卡'"
            >
              <div class="titleWrap">
                <div class="title"
                  @click="
                    router.push(
                      `/block/newCard?vipId=${NEWCARDList[0].vipId}&viewCode=${NEWCARDList[0].viewCode}&cardType=${vipHomeItem?.vipPrice?.cardType}`
                    )
                  "
                >
                  <img src="@/assets/images/member/index/vip_icon_00.png" alt="" />
                  入会礼
                </div>
                <div class="subTitle">免费选“豪”礼</div>
              </div>
              <div class="content">
                <div class="slideType">
                  <div
                    class="item"
                    v-for="(item, index) in NEWCARDList"
                    :key="item?.regionSpuVO?.spuId + index"
                    @click="$goodsRouter(item.regionSpuVO)"
                  >
                    <img :src="item?.regionSpuVO?.image || item?.regionSpuVO?.icon || ''" alt="" />
                    <div class="title">
                      {{ item?.regionSpuVO?.spuTitle + '---' || '' }}
                    </div>
                    <div class="priceWrap">
                      <div class="price">
                        <img src="@/assets/images/member/index/text_icon.png" alt="" />
                        会员专享
                      </div>
                    </div>
                    <div class="flex items-center justify-between">
                      <div class="vPrice">
                        ￥<span>{{ formatMoney(item.regionSpuVO.vipPrice, 1) }}</span>
                      </div>
                      <div class="oPrice">
                        ￥<span>{{ formatMoney(item.regionSpuVO.price, 1) }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
	    <!-- 入会“0元购福利” -->
            <div
              class="card"
              :style="{
                backgroundImage: `url('${vip_bg_1}')`
              }"
              v-if="ZEROBUYList.length"
            >
              <div class="titleWrap">
                <div
                  class="title"
                  @click="
                    router.push(
                      `/block/zeroBuy?vipId=${ZEROBUYList[0].vipId}&viewCode=${ZEROBUYList[0].viewCode}&cardType=${vipHomeItem.vipPrice.cardType}`
                    )
                  "
                >
                  <img src="@/assets/images/member/index/vip_icon_01.png" alt="" />
                  星粉福利
                </div>
                <div class="subTitle">入会“0元购福利”</div>
              </div>
              <div class="content">
                <div class="slideType">
                  <div
                    class="item"
                    v-for="(item, index) in ZEROBUYList"
                    :key="item?.regionSpuVO?.spuId + index"
                    @click="$goodsRouter(item.regionSpuVO)"
                  >
                    <img :src="item?.regionSpuVO?.image || item?.regionSpuVO?.icon || ''" alt="" />
                    <div class="title">
                      {{ item?.regionSpuVO?.spuTitle || '' }}
                    </div>
                    <div class="priceWrap">
                      <div class="price">
                        <img src="@/assets/images/member/index/text_icon.png" alt="" />
                        会员专享
                      </div>
                    </div>
                    <div class="flex items-center justify-between">
                      <div class="vPrice">
                        ￥<span>{{ formatMoney(item.regionSpuVO.vipPrice, 1) }}</span>
                      </div>
                      <div class="oPrice">
                        ￥<span>{{ formatMoney(item.regionSpuVO.price, 1) }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <!-- 新品秒杀价 -->
            <div class="card" :style="{ backgroundImage: `url('${vip_bg_2}')` }"
              v-if="regionGoods_BLOCK_FREENEW.length"
            >
              <div class="titleWrap">
                <div
                  class="title"
                  @click="router.push('/block/freeNew')"
                  :style="{
                    background: `linear-gradient( 90deg, #E3F8FB 0%, #D4EEFB 49%, #C7E0FE 100%)`
                  }"
                >
                  <img src="@/assets/images/member/index/vip_icon_00.png" alt="" />
                  会员爆款
                </div>
                <div class="subTitle" style="color: #39373d">新品秒杀价</div>
              </div>
              <div class="content">
                <div class="slideType">
                  <div
                    class="item"
                    v-for="(item, index) in regionGoods_BLOCK_FREENEW"
                    :key="item?.spuId + index"
                    @click="productRouter(item)"
                  >
                    <img :src="item?.image || item?.icon || ''" alt="" />
                    <div class="title">{{ item?.spuTitle || '' }}</div>
                    <div class="priceWrap">
                      <div class="price">
                        <img src="@/assets/images/member/index/text_icon.png" alt="" />
                        会员专享
                      </div>
                    </div>
                    <div class="flex items-center justify-between">
                      <div class="vPrice">
                        ￥<span>{{ formatMoney(item.vipPrice, 1) }}</span>
                      </div>
                      <div class="oPrice">
                        ￥<span>{{ formatMoney(item.price, 1) }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>


        <!-- <div
          class="right"
          v-if="currentDict.rightBlocks.includes('金融产品推荐')"
        >
          <div class="title">
            <span
              >权益{{
                toChineseNum(
                  currentDict.rightBlocks.indexOf('金融产品推荐') + 1
                )
              }}</span
            >
            <span>金融产品推荐</span>
          </div>
          <div class="content content4">
            <img class="top" src="@/assets/images/member/index/4.png" alt="" />
            <div class="title">{{ productItem.title }}</div>
            <div class="subTitle">
              借款服务由正规持牌机构提供，本平台只进行信息展示
              <br />
              最终结果以机构审核为准
            </div>
            <div class="price">
              {{ formatMoney(productItem.desc, 0) }}
            </div>
            <div class="desc">最高可借额度(元)</div>
            <div
              class="btn"
              @click="
                !hasBuy
                  ? proxy.$toast('请先购买会员')
                  : $funcRouter(productItem)
              "
            >
              立即使用
            </div>
          </div>
        </div> -->
        <!-- <div
          class="right"
          v-if="currentDict.rightBlocks.includes('吃喝玩乐特权')"
        >
          <div class="title">
            <span
              >权益{{
                toChineseNum(
                  currentDict.rightBlocks.indexOf('吃喝玩乐特权') + 1
                )
              }}</span
            >
            <span>吃喝玩乐特权</span>
          </div>
          <div class="content">
            <div class="card">
              <div class="titleWrap">
                <div class="title">吃喝玩乐 越用越省</div>
                <div class="subTitle">会员半年可省898元起</div>
                <div
                  class="btn"
                  @click="
                    vipHomeItem.partnerChnlId ==
                    proxy.$global.PARTNER_CHANNEL_ID_DICT['及未']
                      ? $funcRouter({
                          funcType: 'OUT',
                          linkTypeValue: hasBuy
                            ? vipHomeItem.homeOutLink
                            : vipHomeItem.vipPrice.linkUrl,
                        })
                      : router.push({
                          path: '/member/equity-list',
                          query: { cardType: vipHomeItem?.vipPrice?.cardType },
                        })
                  "
                >
                  更多 >
                </div>
              </div>
              <div class="content">
                <div class="rightType">
                  <div
                    class="item"
                    v-for="item in FUNList"
                    :key="item.id"
                    @click="
                      vipHomeItem.partnerChnlId ==
                      proxy.$global.PARTNER_CHANNEL_ID_DICT['及未']
                        ? $funcRouter({
                            funcType: 'OUT',
                            linkTypeValue: hasBuy
                              ? vipHomeItem.homeOutLink
                              : vipHomeItem.vipPrice.linkUrl,
                          })
                        : $funcRouter(item, false, hasBuy)
                    "
                  >
                    <img :src="item?.image" alt="" />
                    <div class="title">{{ item.title }}</div>
                    <div class="subTitle">{{ item.desc }}</div>
                  </div>
                </div>
              </div>
              <template v-if="MTELMList && Object.keys(MTELMList).length">
                <div class="titleWrap">
                  <div class="title">饿了么 美团外卖红包</div>
                  <div class="subTitle">会员半年可省898元起</div>
                </div>
                <div class="content">
                  <div class="bannerType">
                    <div
                      class="item"
                      v-for="item in MTELMList"
                      :key="item.id"
                      @click="
                        vipHomeItem.partnerChnlId ==
                        proxy.$global.PARTNER_CHANNEL_ID_DICT['及未']
                          ? $funcRouter({
                              funcType: 'OUT',
                              linkTypeValue: hasBuy
                                ? vipHomeItem.homeOutLink
                                : vipHomeItem.vipPrice.linkUrl,
                            })
                          : !hasBuy
                          ? proxy.$toast('请先购买会员')
                          : $funcRouter(item, false, hasBuy)
                      "
                    >
                      <img :src="item?.image" alt="" />
                      <div class="title">{{ item.title }}</div>
                      <div class="subTitle">
                        {{ item.desc }}
                      </div>
                    </div>
                  </div>
                </div>
              </template>
            </div>
          </div>
        </div> -->
        <!-- 权益二/会员爆款秒杀 -->
        <div class="right" v-if="currentDict.rightBlocks.includes('会员爆款秒杀')">
          <div class="title">
            <span :class="`title-bg-${newIndex}`"
              >权益{{
                toChineseNum(currentDict.rightBlocks.indexOf('会员爆款秒杀') + 1)
              }}/会员爆款秒杀</span
            >
          </div>
          <div class="content">
	    <!-- 新品尝鲜价 -->
            <div
              class="card"
              :style="{
                backgroundImage: `url(${vip_bg_3})`
              }"
            >
              <div class="titleWrap">
                <div class="title" @click="router.push('/block/recommend')">
                  <img src="@/assets/images/member/index/vip_icon_00.png" alt="" />
                  会员尝鲜
                </div>
                <div class="subTitle">新品尝鲜价</div>
              </div>
              <div class="content">
                <div class="slideType">
                  <div
                    class="item"
                    v-for="(item, index) in regionGoods_RECOMMEND"
                    :key="item?.spuId + index"
                    @click="productRouter(item)"
                  >
                    <img :src="item?.image || item?.icon || ''" alt="" />
                    <div class="title">
                      {{ item?.spuTitle || '' }}
                    </div>
                    <div class="priceWrap">
                      <div class="price">
                        <img src="@/assets/images/member/index/text_icon.png" alt="" />
                        会员专享
                      </div>
                    </div>
                    <div class="flex items-center justify-between">
                      <div class="vPrice">
                        ￥<span>{{ formatMoney(item.vipPrice, 1) }}</span>
                      </div>
                      <div class="oPrice">
                        ￥<span>{{ formatMoney(item.price, 1) }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        
        <!-- 热门商品 -->
        <div class="right" v-if="regionGoods_HOT_LIST && regionGoods_HOT_LIST.length">
          <div class="title">
            <span :class="`title-bg-${newIndex}`">热门商品</span>
          </div>
          <div class="content">
	    <!-- 爆款商品推荐 -->
            <div
              class="card"
              :style="{
                backgroundImage: `url('${vip_bg_4}')`
              }"
            >
              <div class="titleWrap">
                <div
                  class="title"
                  @click="router.push('/block/hotList')"
                  :style="{
                    background: `linear-gradient( 90deg, #E3F8FB 0%, #D4EEFB 49%, #C7E0FE 100%)`
                  }"
                >
                  <img src="@/assets/images/member/index/vip_icon_00.png" alt="" />
                  热门商品
                </div>
                <div class="subTitle" style="color: #39373d">爆款商品推荐</div>
              </div>
              <div class="content">
                <div class="slideType">
                  <div
                    class="item"
                    v-for="(item, index) in regionGoods_HOT_LIST"
                    :key="item?.spuId + index"
                    @click="productRouter(item)"
                  >
                    <img :src="item?.image || item?.icon || ''" alt="" />
                    <div class="title">
                      {{ item?.spuTitle || '' }}
                    </div>
                    <div class="priceWrap">
                      <div class="price">
                        <img src="@/assets/images/member/index/text_icon.png" alt="" />
                        会员专享
                      </div>
                    </div>
                    <div class="flex items-center justify-between">
                      <div class="vPrice">
                        ￥<span>{{ formatMoney(item.vipPrice, 1) }}</span>
                      </div>
                      <div class="oPrice">
                        ￥<span>{{ formatMoney(item.price, 1) }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <!-- <div class="right">
          <div class="titleHot">
            <img src="@/assets/images/member/index/fire.png" />
            <span>热卖商品</span>
          </div>
          <div class="content">
            <div class="card">
              <div class="titleWrap">
                <div class="title">1W+商品全场爆款</div>
                <div class="subTitle"></div>
                <div class="btn" @click="router.push('/goods-list')">
                  更多 >
                </div>
              </div>
              <div class="content">
                <div class="slideType">
                  <div
                    class="item"
                    v-for="item in regionGoods_HOT_LIST"
                    :key="item?.spuId"
                    @click="productRouter(item)"
                  >
                    <img :src="item?.image || item.icon" alt="" />
                    <div class="title">
                      {{ item.spuTitle }}
                    </div>
                    <div class="price">￥{{ formatMoney(item.price, 2) }}</div>
                    <div class="vPrice">
                      <img src="@/assets/images/member/index/824.png" alt="" />
                      <div>￥{{ formatMoney(item.vipPrice, 2) }}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div> -->
      </div>
    </div>

    <!-- 登录和开通   底部 -->
    <LoginPopup v-if="!userStore.info"></LoginPopup>
    <!-- v-else-if="vipHomeItem && !hasBuy" -->
    <div
      v-else-if="vipHomeItem && !hasBuy"
      class="btn"
      :style="{
        background: `${
          newIndex == 0
            ? 'linear-gradient( 180deg, #D887FF 0%, #D49FEE 19%, #FFFFFF 100%)'
            : newIndex == 1
            ? 'linear-gradient( 180deg, #B47243 0%, #CDA87B 32%, #FFFFFF 100%)'
            : 'linear-gradient( 180deg, #649CEE 0%, #86B3F5 19%, #FFFFFF 100%)'
        }`,
        boxShadow: 'inset 4px 4px 6px 1px rgba(255,255,255,0.16)'
        // boxShadow: `${
        //   newIndex == 0
        //     ? 'inset 0px 1px 0px 0px #FFFFFF'
        //     : newIndex == 1
        //     ? 'inset 0px 1px 0px 0px #FFFFFF'
        //     : 'inset 0px 1px 11px 0px rgba(94,109,150,0.88)'
        // }`
      }"
    >
      <!-- <div class="desc" v-if="vipDict[vipHomeItem.vipPrice.cardType].btnDesc">
        {{ vipDict[vipHomeItem.vipPrice.cardType].btnDesc }}
      </div> -->
      <div
        class="btn-text"
        :style="{
          color: `${newIndex == 0 ? '#6048AB' : newIndex == 1 ? '#85481C' : '#2A5498'}`
        }"
      >
        <img :src="but_icon[newIndex]" alt="" />
        预计最高可节省<span>{{ newIndex == 0 ? '20400' : newIndex == 1 ? '5070' : '95' }}</span
        >元
      </div>
      <div
        class="btn-B"
        @click="toMemberBuy"
        :style="{
          background: `${newIndex == 0 ? '#6048AB' : newIndex == 1 ? '#85481C' : '#2A5498'}`
        }"
      >
        立即开通会员
      </div>
    </div>
  </div>
  <FloatIcon
    class="FloatIcon"
    :coefficientHeight="0.3"
    v-if="!route.query.noTab && userStore.info"
  ></FloatIcon>
  <!-- <Tabbar :active="2" /> -->
</template>

<script setup>
const swipeItemWidth = ref(document.documentElement.clientWidth * 0.9)
import FloatIcon from '@/views/activity/components/floatComponents.vue'
import Tabbar from '@/components/Tabbar'
import dayjs from 'dayjs'
import NavigationBar from '@/components/NavigationBar'
import { getMemberTwoInfo } from '@/api/member'
import { categoryList as getCategoryList, regionGoods as getRegionGoods } from '@/api/goods'
const { proxy } = getCurrentInstance()
import { toChineseNum } from '@/utils/utils'
import { onMounted, ref } from 'vue'
import { computed } from 'vue'
import LoginPopup from '@/components/LoginPopup'
import Toast from 'vant'
import { getAppVersion } from '@/utils/auth'
import { useUserStore } from '@/stores'
import HomeProduct from '@/components/HomeProduct/index'

/* eslint-disable import/no-unresolved */
import yearCardBg from '@/assets/images/member/index/year_card_2.png?url'
import quarterCardBg from '@/assets/images/member/index/quarter_card_2.png?url'
import weekCardBg from '@/assets/images/member/index/week_card_2.png?url'
/* eslint-enable import/no-unresolved */

import topbg3 from '@/assets/images/member/index/topbg_3.png'
import topbg4 from '@/assets/images/member/index/topbg_4.png'
import topbg5 from '@/assets/images/member/index/topbg_5.png'

import card1 from '@/assets/images/member/index/card1.png'
import card2 from '@/assets/images/member/index/card2.png'
import card3 from '@/assets/images/member/index/card3.png'

import zero1 from '@/assets/images/member/index/zero1.png'
import zero2 from '@/assets/images/member/index/zero2.png'
import zero3 from '@/assets/images/member/index/zero3.png'

import seckill1 from '@/assets/images/member/index/seckill1.png'
import seckill2 from '@/assets/images/member/index/seckill2.png'
import seckill3 from '@/assets/images/member/index/seckill3.png'

import member1 from '@/assets/images/member/index/member1.png'
import member2 from '@/assets/images/member/index/member2.png'
import member3 from '@/assets/images/member/index/member3.png'

import vip_bg_0 from '@/assets/images/member/index/vip_bg_0.png'
import vip_bg_1 from '@/assets/images/member/index/vip_bg_1.png'
import vip_bg_2 from '@/assets/images/member/index/vip_bg_2.png'
import vip_bg_3 from '@/assets/images/member/index/vip_bg_3.png'
import vip_bg_4 from '@/assets/images/member/index/vip_bg_5.png'

import but_icon_0 from '@/assets/images/member/index/new-but-icon_0.png'
import but_icon_1 from '@/assets/images/member/index/new-but-icon_1.png'
import but_icon_2 from '@/assets/images/member/index/new-but-icon_2.png'

const but_icon = ref([but_icon_0, but_icon_1, but_icon_2])
// 背景图
const bgImgs = ref([topbg3, topbg4, topbg5])
const serveImgs = ref({
  cardImgs: [card1, card2, card3],
  zeroImgs: [zero1, zero2, zero3],
  seckillImgs: [seckill1, seckill2, seckill3],
  memberImgs: [member1, member2, member3]
})
const bgColor = ref(['#2f2344', '#ba8861', '#4571b1'])
const userStore = useUserStore()
const navBarStyle = {
  color: '#fff',
  border: 'none'
}
const titleStyle = {
  color: '#fff'
}
const route = useRoute()
const store = useStore()

// 添加获取背景图的方法
const getCardBg = (cardType) => {
  const bgMap = {
    'YEAR_CARD': yearCardBg,
    'QUARTER_CARD': quarterCardBg,
    'EXP_CARD': weekCardBg
  }
  return bgMap[cardType] || ''
}

const vipDict = proxy.$global.vipDict
const CARD_TYPE = proxy.$global.CARD_TYPE
const currentDict = computed(() => {
  if (vipHomeItem.value) {
    let result = vipDict[vipHomeItem.value.vipPrice.cardType]
    if (!productItem.value.id) {
      result.rightBlocks = result.rightBlocks.filter(item => item != '金融产品推荐')
    }
    return result
  } else {
    return 0
  }
})
const toMemberBuy = () => {
  router.push({
    path: '/member/buy',
    query: {
      cardType: vipHomeItem.value.vipPrice.cardType
    }
  })
}

// 图片获取
const imgs = ref({})
const getImgs = async () => {
  let types = Object.keys(vipDict)
  let list = [1, 2, 3, 4, 'more']
  types.forEach(type => {
    list.forEach(async num => {
      let imgName = type + num
      const { default: imgModule } = await import(`../../assets/images/member/index/${imgName}.png`)
      imgs.value[imgName] = imgModule
    })
  })
}

const showRightsIcon = ref(false)
const toRights = (cardType, rightId) => {
  router.push({
    path: '/member/rights',
    query: {
      cardType,
      rightId
    }
  })
}

// 顶部swiper数据
const vipHomeList = ref([])
const vipHomeItem = ref(null)
const vipHomeItemIndex = ref(0)
const hasCardTypeList = ref(null)
const hasBuy = computed(() => {
  if (hasCardTypeList.value && vipHomeItem.value) {
    return hasCardTypeList.value
      .map(item => item.cardType + item.partnerChnlId)
      .includes(vipHomeItem.value.vipPrice.cardType + vipHomeItem.value.partnerChnlId)
  } else {
    return false
  }
})

window.addEventListener('resize', function () {
  swipeItemWidth.value = document.documentElement.clientWidth * 0.9
})

const init = () => {
  getImgs()
  getMemberTwoInfo().then(res => {
    const data = res.data
    // 审核版只显示体验卡
    // if (getAppVersion() === proxy.$global.APP_VERSION_VERIFY) {
    //   data.vipHomeList = data.vipHomeList.filter(
    //     (item) => item.vipPrice.cardType === CARD_TYPE["体验卡"]
    //   );
    //   if (data.hasVip) {
    //     data.vipRecordVO = data.vipRecordVO.filter(
    //       (item) => item.cardType === CARD_TYPE["体验卡"]
    //     );
    //   }
    // }
    if (data.vipHomeList) {
      if (data.hasVip) {
        hasCardTypeList.value = data.vipRecordVO.sort((a, b) => (a.level - b.level > 0 ? -1 : 1))
      }
      vipHomeList.value = data.vipHomeList.sort((a, b) => {
        return vipDict[a.vipPrice.cardType].sort - vipDict[b.vipPrice.cardType].sort
      })
      vipHomeList.value.map(item => {
        item.dict = JSON.parse(JSON.stringify(vipDict[item.vipPrice.cardType]))
        if (hasCardTypeList.value && hasCardTypeList.value.length) {
          item.dict.default = item.vipPrice.cardType == hasCardTypeList.value[0].cardType
          let hasCardTypeItem = hasCardTypeList.value.find(
            hasCardTypeItem =>
              hasCardTypeItem.cardType == item.vipPrice.cardType &&
              hasCardTypeItem.partnerChnlId == item.partnerChnlId
          )
          item.dict.invalidTime = hasCardTypeItem ? hasCardTypeItem.invalidTime : ''
        }
      })
      vipHomeItem.value = vipHomeList.value.reduce((max, item) => {
        return item?.vipPrice?.vipLevel > max?.vipPrice?.vipLevel ? item : max
      }, vipHomeList.value[0])
      vipHomeItemIndex.value = vipHomeList.value.findIndex(
        item => item?.vipPrice?.vipLevel === vipHomeItem.value?.vipPrice?.vipLevel
      )
      // if(route.query.isShowYearCard){
      //   vipHomeItemIndex.value= 1
      //   vipHomeItem.value = vipHomeList.value[1];
      // }else{
      //   vipHomeItemIndex.value = vipHomeList.value.findIndex(
      //     (item) => item.dict.default
      //   );
      //   vipHomeItem.value =
      //   vipHomeList.value.find((item) => item.dict.default) ||
      //   vipHomeList.value[0];
      // }
      
    }
  })

  getRegionGoods({
    regionType: proxy.$global.GOODS_REGION_BLOCK_FREENEW,
    pageNum: '1',
    pageSize: '10'
  }).then(res => {
    regionGoods_BLOCK_FREENEW.value = res.data
  })

  getCategoryList({ navStatus: 'Y', parentId: '0' }).then(res => {
    const data = res.data
    if (data.length > 0) {
      categoryList.value = data
    }
  })

  getRegionGoods({
    regionType: proxy.$global.GOODS_REGION_BLOCK_NEWCARD,
    pageNum: '1',
    pageSize: '10'
  }).then(res => {
    regionGoods_BLOCK_NEWCARD.value = res.data
  })

  getRegionGoods({
    regionType: proxy.$global.GOODS_REGION_RECOMMEND,
    pageNum: '1',
    pageSize: '10'
  }).then(res => {
    regionGoods_RECOMMEND.value = res.data
  })

  getRegionGoods({
    regionType: proxy.$global.GOODS_REGION_HOT_LIST,
    pageNum: '1',
    pageSize: '10'
  }).then(res => {
    regionGoods_HOT_LIST.value = res.data
  })
}
// 触发重载
// watch(
//   () => userStore.info,
//   (newUser, oldUser) => {
//     if (JSON.stringify(newUser) !== JSON.stringify(oldUser)) {
//       router.go(0);
//     }
//   }
// );
onMounted(async () => {
  await init()
})

const newIndex = ref(0)
const titleNane = ref('星耀年卡')
const swiperChange = index => {
  newIndex.value = index
  titleNane.value = index == 0 ? '星耀年卡' : index == 1 ? '星尊季卡' : '星享周卡'
  vipHomeItem.value = vipHomeList?.value[index]
}

// 权益二
const router = useRouter()
const toClassify = categoryItem => {
  if (categoryItem) {
    router.push(
      `/goods-list/goodsByCategoryId?categoryId=${categoryItem.categoryId}&&title=${categoryItem.categoryName}`
    )
  } else {
    router.push(`/goods/classify?noTab=true`)
  }
}
const categoryList = ref([])

// 权益三
const regionGoods_BLOCK_NEWCARD = ref([])
const regionGoods_BLOCK_FREENEW = ref([])
const regionGoods_BLOCK_ZEROBUY = ref([])

const NEWCARDList = computed(() => {
  let result = []
  try {
    result = vipHomeItem.value.viewMap.CARD_OPEN_GIFT || []
  } catch (e) {}
  return result
})

const ZEROBUYList = computed(() => {
  let result = []
  try {
    result = vipHomeItem.value.viewMap.ZERO_BUY || []
  } catch (e) {}
  return result
})

// getRegionGoods({
//   regionType: proxy.$global.GOODS_REGION_BLOCK_ZEROBUY,
//   pageNum: "1",
//   pageSize: "10",
// }).then((res) => {
//   regionGoods_BLOCK_ZEROBUY.value = res.data;
// });
// 查看产品详情
const productRouter = row => {
  if (row?.spuId) {
    proxy.appGoodsDetail(row?.spuId)
    return false
  }
  if (row.regionSpuVO && Object.keys(row.regionSpuVO)) {
    proxy.appGoodsDetail(row?.regionSpuVO?.spuId)
    return false
  }
  proxy.$productRouter(row)
}

// 权益四
const productItem = computed(() => {
  let result = {}
  try {
    result = vipHomeItem.value.viewMap.PRODUCTREC[0]
  } catch (e) {}
  return result
})

// 权益五
const FUNList = computed(() => {
  let result = {}
  try {
    result = vipHomeItem.value.viewMap.FUN.slice(0, 8)
  } catch (e) {}
  return result
})
const MTELMList = computed(() => {
  let result = {}
  try {
    result = vipHomeItem.value.viewMap.MTELM.slice(0, 8)
  } catch (e) {}
  return result
})

// 权益六
const FXZQList = computed(() => {
  let result = {}
  try {
    result = vipHomeItem.value.viewMap.FXZQ
  } catch (e) {}
  return result
})

// 权益七
const regionGoods_RECOMMEND = ref([])

// 热卖商品
const regionGoods_HOT_LIST = ref([])
</script>

<style lang="scss" scoped>
.member-page {
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  position: relative;
  z-index: 1;
  // background-color: #1c1c2d;

  &-content {
    flex: 1;
    overflow-y: auto;
    position: relative;
    box-sizing: border-box;
    &::before {
      content: '';
      width: 100%;
      height: calc(260px - 106px);
      background-image: var(--bg-image);
      background-repeat: no-repeat;
      background-size: 100%;
      background-position: bottom;
      z-index: -1;
      position: absolute;
      top: 0;
    }

    .my-swipe {
      margin-bottom: 15px;
      .my-swipe-item {
        height: 175px !important;
        width: 100vw !important;
        .swipe-item {
          height: 175px !important;
          width: 350px !important;
          box-sizing: border-box;
          // padding-top: 21px;
          margin: 0 auto;
          position: relative;
          z-index: 1;
          overflow: hidden;
          &.YEAR_CARD {
            // background: url('@/assets/images/member/index/年卡2.png') no-repeat;
            // background-size: 100% 100%;
            color: #6152af;
          }
          &.QUARTER_CARD {
            // background: url('@/assets/images/member/index/季卡2.png') no-repeat;
            // background-size: 100% 100%;
            color: #9f6033;
          }
          &.EXP_CARD {
            // background: url('@/assets/images/member/index/周卡2.png') no-repeat;
            // background-size: 100% 100%;
            color: #5d7ebb;
          }
          > .desc {
            padding-left: 24px;
            font-weight: 500;
            font-size: 11px;
            line-height: 13px;
            margin-top: 80px;
          }
          > .main {
            padding-left: 24px;
            font-weight: 500;
            font-size: 14px;
            font-family: Source Han Sans CN, Source Han Sans CN;
            line-height: 14px;
            margin-top: 30px;
            // > span {
            //   font-weight: 500;
            //   font-size: 25px;
            //   line-height: 31px;
            // }
          }
          > .right {
            margin: 0 20px;
            margin-bottom: 10px;
            > .item {
              width: 25%;
              text-align: center;
              display: inline-block;
              font-size: 11px;
              margin-bottom: 12px;
              > img {
                width: 35px;
                height: 35px;
                display: inline-block;
                margin-bottom: 5px;
              }
            }
          }
        }
      }
    }
    .member-service {
      width: 100%;
      margin-top: -60px;
      padding-top: 60px;
      padding-bottom: 14px;
      background: url('@/assets/images/member/index/topbg_3.png');
      // background-size: 100% 100%;
      background-size: cover;
      background-position: center;
      .service-title {
        height: 14px;
        font-family: Source Han Sans CN, Source Han Sans CN;
        font-weight: 400;
        font-size: 14px;
        color: #ffffff;
        margin: 0 0 15px 23px;
      }
      > ul {
        display: flex;
        justify-content: space-between;
        padding: 0 20px;
        > li {
          width: 25%;
          text-align: center;
          img {
            width: 41px;
            height: 41px;
          }
          div {
            height: 11px;
            font-family: Source Han Sans CN, Source Han Sans CN;
            font-weight: 300;
            font-size: 11px;
            color: #ffffff;
            line-height: 19px;
          }
        }
      }
    }
    .right-box {
      border-top-left-radius: 20px;
      border-top-right-radius: 20px;
      background: #484383;
      box-shadow: inset 0px 1px 11px 0px rgba(116, 112, 169, 0.88);
      padding: 0 10px;
    }
    .right {
      overflow: hidden;
      > .title {
        margin: 17px auto 12px;
        white-space: nowrap;
        display: flex;
        align-items: center;
        justify-content: center;
        > span {
          display: inline-block;
          font-weight: bold;
          font-size: 16px;
          color: #f6fafd;
          line-height: 19px;
          text-align: center;
        }
        .title-bg-0,
        .title-bg-1,
        .title-bg-2 {
          &::after,
          &::before {
            content: '';
            display: inline-block;
            width: 16px;
            height: 13px;
            background-size: 100% 100%;
            background-repeat: no-repeat;
          }
          &::after {
            margin-left: 10px;
          }
          &::before {
            margin-right: 10px;
          }
          &.title-bg-0 {
            &::after {
              background-image: url('@/assets/images/member/index/new_right_0.png');
            }
            &::before {
              background-image: url('@/assets/images/member/index/new_left_0.png');
            }
          }
          &.title-bg-1 {
            &::after {
              background-image: url('@/assets/images/member/index/new_right_1.png');
            }
            &::before {
              background-image: url('@/assets/images/member/index/new_left_1.png');
            }
          }
          &.title-bg-2 {
            &::after {
              background-image: url('@/assets/images/member/index/new_right_2.png');
            }
            &::before {
              background-image: url('@/assets/images/member/index/new_left_2.png');
            }
          }
        }
      }
      > .titleHot {
        padding-top: 10px;
        padding-left: 20px;
        margin-bottom: 10px;
        white-space: nowrap;
        display: flex;
        align-items: center;
        > img {
          width: 16px;
          height: 20px;
          display: block;
          margin-right: 5px;
        }
        > span {
          font-size: 18px;
          display: inline-block;
          position: relative;
          z-index: 1;
          padding-right: 5px;
          font-weight: bold;
          background: linear-gradient(180deg, #ffb7b7 0%, #ff5057 100%);
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
        }
      }
      > .content {
        width: 100%;
        position: relative;
        > .card {
          background-size: 100% 100%;
          background-repeat: no-repeat;
          width: 355px;
          height: 174px;
          margin: 0 auto;
          position: relative;
          margin-bottom: 12px;
          &:last-child {
            margin-bottom: 0;
          }
          > .titleWrap {
            position: absolute;
            left: 14px;
            bottom: 12px;
            display: flex;
            flex-direction: column;
            align-items: center;
            > .title {
              border-radius: 21px 21px 21px 21px;
              background: linear-gradient(90deg, #f9d8a5 0%, #eac382 49%, #d7ab64 100%);
              padding: 2px 8px 2px 8px;
              font-weight: 500;
              font-size: 12px;
              color: #38353c;
              line-height: 14px;
              display: flex;
              align-items: center;
              > img {
                width: 20px;
                height: 20px;
                margin-right: 4px;
              }
            }
            > .subTitle {
              margin-top: 8px;
              font-weight: bold;
              font-size: 12px;
              color: #ffffff;
              line-height: 14px;
            }
          }
          > .content {
            background: #ffffff;
            border-radius: 6px 6px 6px 6px;
            padding: 6px 8px;
            position: absolute;
            right: 8px;
            top: 6px;
            width: 194px;
            height: 150px;
            > .imgType {
              width: 100%;
              display: block;
            }
            > .listType {
              > .item {
                text-align: center;
                display: inline-block;
                width: 33%;
                margin-bottom: 15px;
                img {
                  width: 88px;
                  height: 88px;
                  border-radius: 10px;
                  display: inline-block;
                  margin-bottom: 10px;
                }
                .title {
                  height: 19px;
                  line-height: 19px;
                  font-size: 14px;
                  font-weight: 600;
                  color: #ffffff;
                  overflow: hidden;
                  text-overflow: ellipsis;
                  white-space: nowrap;
                }
                .subTitle {
                  height: 15px;
                  line-height: 15px;
                  font-size: 11px;
                  color: #868686;
                }
              }
            }
            > .slideType {
              display: flex;
              overflow: hidden;
              overflow-x: auto;
              > .item {
                width: 94px;
                text-align: left;
                margin-right: 10px;
                > img {
                  width: 94px;
                  height: 94px;
                  border-radius: 6px;
                  display: inline-block;
                  margin-bottom: 4px;
                }
                .title {
                  font-weight: 400;
                  font-size: 11px;
                  color: #333333;
                  line-height: 13px;
                  text-align: left;
                  // 超出两行省略
                  display: -webkit-box;
                  -webkit-line-clamp: 1;
                  -webkit-box-orient: vertical;
                  overflow: hidden;
                  margin-bottom: 4px;
                }
                .priceWrap {
                  display: flex;
                  align-items: flex-end;
                  justify-content: space-between;
                  .price {
                    display: flex;
                    align-items: center;
                    background: rgba(110, 146, 255, 0.24);
                    padding: 2px;
                    font-weight: 500;
                    font-size: 8px;
                    color: #4673fc;
                    line-height: 9px;
                    border-radius: 5px;
                    > img {
                      width: 13px;
                      height: 13px;
                      margin-right: 1px;
                    }
                  }
                }
                .vPrice {
                  // 文字底部对其
                  font-weight: bold;
                  font-size: 12px;
                  line-height: 9px;
                  text-align: right;
                  color: #ff3343;
                  margin-right: 5px;

                  > span {
                    font-weight: bold;
                    font-size: 13px;
                    line-height: 15px;
                  }
                }
                .oPrice {
                  color: #333333;
                  font-size: 10px;
                  line-height: 9px;
                  text-align: right;
                  text-decoration: line-through;

                  > span {
                    font-size: 11px;
                    line-height: 15px;
                  }
                }
              }
            }
            > .rightType {
              box-sizing: border-box;
              padding: 10px;
              > .item {
                display: inline-block;
                width: 25%;
                text-align: center;
                img {
                  width: 46px;
                  height: 46px;
                  border-radius: 10px;
                  display: inline-block;
                  margin-bottom: 2px;
                }
                .title {
                  height: 13px;
                  line-height: 13px;
                  font-size: 10px;
                  color: #999999;
                  overflow: hidden;
                  text-overflow: ellipsis;
                  white-space: nowrap;
                }
                .subTitle {
                  height: 15px;
                  line-height: 15px;
                  font-size: 11px;
                  color: #ffffff;
                }
              }
            }

            > .bannerType {
              box-sizing: border-box;
              display: grid;
              grid: '. .';
              grid-gap: 10px;
              > .item {
                height: 70px;
                background: #f8f9fe;
                border-radius: 10px 10px 10px 10px;
                padding: 10px;
                box-sizing: border-box;
                position: relative;
                img {
                  width: 53px;
                  height: 53px;
                  border-radius: 10px;
                  display: inline-block;
                  position: absolute;
                  top: 8px;
                  right: 8px;
                }
                .title {
                  height: 17px;
                  font-size: 13px;
                  font-weight: 600;
                  color: #555555;
                  line-height: 17px;
                  position: absolute;
                  top: 17px;
                  overflow: hidden;
                  text-overflow: ellipsis;
                  white-space: nowrap;
                }
                .subTitle {
                  height: 15px;
                  font-size: 11px;
                  color: #d33540;
                  line-height: 15px;
                  position: absolute;
                  top: 40px;
                  > span {
                    font-style: italic;
                  }
                }
              }
            }
          }
        }
      }
    }
  }
  > .btn {
    width: 100%;
    padding: 14px 0 20px 0;
    border-top-left-radius: 16px;
    border-top-right-radius: 16px;
    position: fixed;
    bottom: 0;
    left: 0;
    z-index: 1;
    .btn-text {
      margin-left: 10px;
      margin-bottom: 10px;
      display: flex;
      align-items: center;
      font-size: 12px;
      font-weight: 400;
      > img {
        margin-right: 4px;
        width: 14px;
        height: 14px;
      }
      // > span {
      //   font-size: 22px;
      //   font-weight: 500;
      // }
    }
    .btn-B {
      margin: 0 10px;
      font-weight: 500;
      font-size: 20px;
      color: #ffffff;
      text-align: center;
      padding: 12px 0;
      border-radius: 40px;
    }
    // .desc {
    //   display: block;
    //   background: #d33540;
    //   border-radius: 12.5px 12.5px 0px 12.5px;
    //   height: 25px;
    //   padding: 0 10px;
    //   font-size: 13px;
    //   color: #ffffff;
    //   line-height: 25px;
    //   position: absolute;
    //   left: 8px;
    //   top: -15px;
    // }
  }
}
.FloatIcon {
  top: 100px;
}
.top_nav {
  // background-image: url('@/assets/images/member/index/topbg.png');
  background-size: 100%;
  background-repeat: no-repeat;
}
</style>
