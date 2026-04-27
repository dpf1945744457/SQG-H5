<template>
  <div class="classify_page">
    <!-- <navigation-bar pageName="全部分类"  :isBack="true"></navigation-bar> -->
    <navigation-bar
      pageName="分类"
      :is-show-back="true"
      :is-back="true"
      :isBarSearch="true"
      :isLine="false"
      :navBarStyle="{
        backgroundImage: `url(${classifyNavBg})`,
        backgroundSize: '100% 100%',
        backgroundRepeat: 'no-repeat',
        paddingBottom: '16px',
        zIndex: 9
      }"
    >
      <!-- 顶部搜索 开始 -->
      <template #nav-bar-search>
        <div class="top_search" @click="goSearch">
          <div class="a_input">
            <img src="@/assets/images/search-icon.png" alt="" />
            <span class="placeholder">搜索商品关键词</span>
          </div>
        </div>
      </template>
      <!-- 顶部搜索 end -->
    </navigation-bar>

    <!-- 分类导航区域 -->
    <div
      class="category-nav"
      :style="{
        backgroundImage: `url(${classifyNavBg2})`,
        backgroundSize: '100% 100%',
        backgroundRepeat: 'no-repeat'
      }"
    >
      <div class="category-tags-container" ref="categoryTagsContainer" v-show="!showMore">
        <div class="category-tags">
          <div
            v-for="(item, index) in goodsList"
            :key="index"
            class="category-item"
            @click="selectCategory(item)"
          >
            <img
              :src="item.icon || item.image"
              alt=""
              class="category-icon"
              :class="{ active: activeCategory === item.id }"
            />
            <span class="category-name" :class="{ active: activeCategory === item.id }">{{
              item.categoryName
            }}</span>
          </div>
        </div>
      </div>

      <div class="overlay" v-show="showMore" @click="showMore = false">
        <div class="category-tags-container-more" :class="{ show: showMore }">
          <div class="category-tags-more-title">{{ categoryName }}</div>
          <div class="category-tags-more-content category-tags">
            <div
              v-for="(item, index) in goodsList"
              :key="index"
              class="category-item"
              @click="selectCategory(item)"
            >
              <img
                :src="item.icon || item.image"
                alt=""
                class="category-icon"
                :class="{ active: activeCategory === item.id }"
              />
              <span class="category-name" :class="{ active: activeCategory === item.id }">{{
                item.categoryName
              }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="category-more" :class="{ 'fold-up': showMore }" @click="toggleMore">
        <div>{{ showMore ? '收 起' : '全 部' }}</div>
        <img v-show="!showMore" src="@/assets/images/classify_arrow.png" alt="" />
        <img v-show="showMore" src="@/assets/images/classify_arrow2.png" alt="" />
      </div>
    </div>
    <!-- 底部内容 开始 -->
    <div class="content_box">
      <!-- 左侧菜单 开始 -->
      <div class="menu_box">
        <div
          class="van-ellipsis cell"
          :class="categoryId == item.categoryId ? 'cell_active' : ''"
          v-for="(item, index) in classifyList"
          :key="`menu_${index}`"
          :ref="el => setMenuItemRef(el, item.categoryId)"
          :id="'menu-item-' + item.categoryId"
          @click="menuEvent(item)"
        >
          <div class="cell_icon"></div>
          {{ item.categoryName }}
        </div>
      </div>
      <!-- 左侧菜单 end -->

      <!-- 右侧产品列表 开始 -->
      <!-- @touchstart="handleTouchStart" @touchend="handleTouchEnd" -->
      <div class="product_box" ref="productBoxRef">
        <!-- 一个子分类循环 开始 -->
        <!-- <div class="product_banner" v-if="classifyBanner.length > 0">
          <img
            :src="classifyBanner[0].pic"
            class="product_banner_img"
            @click="$adRouter(classifyBanner[0])"
            alt=""
          />
        </div> -->
        <!-- 注释 -->
        <div class="product_content">
          <point-product
            :categoryId="newId"
            :key="`home-product-${newId}`"
          />
          <!-- <van-list
            v-model:loading="loading"
            :finished="finished"
            finished-text="没有更多了"
            @load="onLoad"
          >
            <div
              class="wares-list"
              v-for="(item, index) in waresList"
              :key="index"
              @click="$goodsRouter(item)"
            >
              <img :src="item.image || item.icon" class="img" />
              <div class="info">
                <div class="title">
                  {{ item.spuTitle || '暂无标题' }}
                </div>
                <img class="tag" src="@/assets/images/v-price.png" />
                <div class="price-plus">
                  <div class="price">
                    <div class="vip"><span>￥</span>{{ formatMoney(item.vipPrice, 2) }}</div>
                    <div class="origin">￥{{ formatMoney(item.price, 2) }}</div>
                  </div>
                  <img class="plus" src="@/assets/images/plus.png" alt="" />
                </div>
              </div>
            </div>
          </van-list> -->
          <!-- <template v-for="(item, index) in goodsList">
            <div
              class="flex flex-direction "
              :key="`type_${index}`"
              v-if="item && item.categoryName"
            >
              <div class="product_item" @click="toClassify(item)">
                <div class="product_item_img">
                  <img :src="item.icon || item.image" alt="" />
                </div>
              </div>
              <div class="product_item_title">
                {{ item.categoryName }}
              </div>
            </div>
          </template> -->
        </div>
        <!-- 一个子分类循环 end -->
      </div>
      <!-- 右侧产品列表 end -->
    </div>
    <!-- 底部内容 end -->
    <FloatIcon
      class="FloatIcon"
      :coefficientHeight="0.3"
      v-if="!route.query.noTab && userStore.info"
    ></FloatIcon>
    <!-- <Tabbar :active="1" /> -->
  </div>
</template>
<script setup>
import {
  categoryList,
  regionGoods,
  subCategoryGoods,
  GET_PRODUCT_LIST,
  goodsList as goodsInfoList
} from '@/api/goods'
import { getAdList } from '@/api/base'
import PointProduct from '@/components/PointProduct/index'
import FloatIcon from '@/views/activity/components/floatComponents.vue'
import { useRouter } from 'vue-router'
import { useUserStore, useCategoryStore } from '@/stores'
import { Toast } from 'vant'
const categoryStore = useCategoryStore()
const userStore = useUserStore()
import Tabbar from '@/components/Tabbar'
import classifyTopBg from '@/assets/images/classify_top_bg.png'
import classifyNavBg from '@/assets/images/classify_nav_bg.png'
import classifyNavBg2 from '@/assets/images/classify_nav_bg2.png'

const { proxy } = getCurrentInstance()
const classifyList = ref([]) // 商品分类
const route = useRoute()
const categoryId = ref(route.query?.categoryId || localStorage.getItem('categoryId') || null) // 当前选中的分类id
const goodsList = ref([]) // 商品列表
const pageNum = ref(0) // 当前页数
const pageSize = ref(9) //每页显示条数
const router = useRouter()
const store = useStore()
const classifyBanner = ref([]) // 分类广告图
const menuItemRefs = ref({})
const categoryName = ref('为你推荐')
const productBoxRef = ref(null)
let isLoading = ref(false) // 防止重复请求
const startY = ref(0) // 手势起始Y坐标
const isRefreshDisableByChild = inject('isRefreshDisableByChild')
isRefreshDisableByChild.value = false

const activeCategory = ref(1)
const waresList = ref([])
const loading = ref(false)
const finished = ref(false)

const newId = ref(route.query?.categoryId || localStorage.getItem('categoryId') || null)  //当前商品id
// 分类切换事件
const categoryTagsContainer = ref(null)
const selectCategory = category => {
  if(newId.value == category.categoryId) return
  // console.log(222, category);
  activeCategory.value = category.id
  newId.value = category.categoryId
  pageNum.value = 0
  waresList.value = []
  finished.value = false
  // onLoad()
  // 关闭弹窗
  showMore.value = false

  nextTick(() => {
    setTimeout(() => {
      // 获取顶部导航中的分类容器
      const container = document.querySelector(
        '.category-tags-container:not(.overlay .category-tags-container)'
      )
      if (!container) return

      // 获取所有分类项
      const items = container.querySelectorAll('.category-item')
      const targetItem = Array.from(items).find(item => {
        const itemId = item.querySelector('.category-name').textContent.trim()
        return itemId === category.categoryName
      })

      if (targetItem) {
        // 使用 offsetLeft 和 offsetWidth 进行精确计算
        const containerWidth = container.clientWidth
        const targetOffsetLeft = targetItem.offsetLeft
        const targetWidth = targetItem.offsetWidth
        // 计算需要滚动的距离
        const scrollLeft = targetOffsetLeft - containerWidth / 2 + targetWidth / 2
        // 添加边界检查
        const maxScrollLeft = container.scrollWidth - containerWidth
        const minScrollLeft = 0
        let finalScrollLeft = Math.max(minScrollLeft, Math.min(maxScrollLeft, scrollLeft))
        // 滚动到目标位置
        container.scrollTo({
          left: finalScrollLeft,
          behavior: 'smooth'
        })
      }
    }, 50)
  })
}
const setMenuItemRef = (el, id) => {
  if (el) {
    menuItemRefs.value[id] = el
  }
}

const getCategoryName = categoryId => {
  let changeItem = classifyList.value.find(item => {
    return categoryId == item.categoryId
  })
  categoryName.value = changeItem?.categoryName
}

// 获取侧边栏分类------------------------------------------
const getCategoryList = function () {
  categoryList({ parentId: '0', navStatus: 'Y' }).then(res => {
    let _list = res.data || []
    classifyList.value = _list
    if (!categoryId.value) {
      categoryId.value = _list[0] ? _list[0].categoryId : null
    }

    getCategoryName(categoryId.value)  //获取侧边栏名称
    getList()
  })
}
const getList = function () {  // 获取侧边栏对应的具体列表
  isLoading.value = true
  GET_PRODUCT_LIST({
    categoryId: categoryId.value,
    pageNum: pageNum.value,
    pageSize: pageSize.value
  }).then(res => {
    // console.log(res.data);
    goodsList.value = res.data || []
    activeCategory.value = goodsList.value[0].id
    newId.value = goodsList.value[0].categoryId
    // toClassify(goodsList.value[0])
    pageNum.value = 0
    waresList.value = []
    finished.value = false
    // onLoad()
    // preloadImages()
    isLoading.value = false
  })

  // getAdList({ regionType: [proxy.$global.AD_POSITION_CLASSIFY_BANNER] }).then(res => {
  //   if (res.data && JSON.stringify(res.data) !== '{}') {
  //     classifyBanner.value = res.data[proxy.$global.AD_POSITION_CLASSIFY_BANNER]
  //   }
  // })
}

// 菜单点击事件
const menuEvent = function (row) {
  if(newId.value == row.categoryId) return
  goodsList.value = []
  categoryId.value = row.categoryId
  // newId.value = row.categoryId
  // console.log(111, row);
  
  getCategoryName(categoryId.value)
  getList()
  categoryStore.setCategoryId('')
  setTimeout(() => {
    // 获取当前选中元素并滚动到中间
    const activeEl = document.querySelector(`#menu-item-${categoryId.value}`)
    scrollToCenter(activeEl)
  }, 100)
}

const scrollToCenter = element => {
  if (!element) return
  const parent = element.parentNode
  const elementRect = element.getBoundingClientRect()
  const parentRect = parent.getBoundingClientRect()

  const offset =
    elementRect.top -
    parentRect.top +
    parent.scrollTop -
    parent.clientHeight / 2 +
    element.clientHeight / 2
  parent.scrollTo({
    top: offset,
    behavior: 'smooth'
  })
}

// 去搜索
const goSearch = () => {
  // window.__skipNextJumpPage = true
  router.push('/base-search')
}

// 去查看该分类下的所有商品
const toClassify = async categoryItem => {
  if (categoryItem) {
    // router.push(
    //   `/goods-list/goodsByCategoryId?categoryId=${categoryItem.categoryId}&&title=${categoryItem.categoryName}`
    // )
    onLoad()
    localStorage.setItem('categoryId', categoryId.value)
  } else {
    router.push(`/goods/classify`)
  }
}

const preloadImages = () => {
  const loadedImages = new Set() // 用于记录已加载的图片URL，避免重复加载
  goodsList.value.forEach(item => {
    const src = item.icon || item.image
    if (src && !loadedImages.has(src)) {
      const img = new Image()
      img.src = src
      loadedImages.add(src)
    }
  })
}

const onLoad = async () => {
  try {
    loading.value = true
    const res = await goodsInfoList({
      categoryId: activeCategory.value,
      pageNum: (pageNum.value += 1),
      pageSize: pageSize.value
    })
    if (res.data && res.data.length > 0) {
      waresList.value = [...waresList.value, ...res.data]
    }
    if (waresList.value.length >= res.total) {
      finished.value = true
    }
  } catch (error) {
    console.error('获取商品失败:', JSON.stringify(error, null, 2))
  } finally {
    loading.value = false
  }
}

// const handleTouchStart = e => {
//   if (!e.touches || e.touches.length === 0) return
//   startY.value = e.touches[0].clientY
// }

// const handleTouchEnd = e => {
//   if (!e.changedTouches || e.changedTouches.length === 0) return

//   const endY = e.changedTouches[0].clientY
//   const deltaY = endY - startY.value

//   // 最小滑动距离阈值
//   if (Math.abs(deltaY) < 100) return

//   const container = productBoxRef.value
//   if (!container) return

//   const scrollTop = container.scrollTop
//   const scrollHeight = container.scrollHeight
//   const clientHeight = container.clientHeight

//   // 分类向下滑动
//   if (deltaY < 0) {
//     // 当前已经滚动到底部
//     if (scrollHeight - scrollTop <= clientHeight + 10) {
//       loadNextCategory()
//     }
//   }
//   // 分类向上滑动
//   else {
//     // 当前已经滚动到顶部
//     if (scrollTop <= 0) {
//       loadPrevCategory()
//     }
//   }
// }

// const loadNextCategory = () => {
//   const list = classifyList.value
//   const currentIndex = list.findIndex(item => item.categoryId === categoryId.value)

//   if (currentIndex >= 0 && currentIndex < list.length - 1) {
//     const nextCategory = list[currentIndex + 1]
//     categoryId.value = nextCategory.categoryId
//     categoryName.value = nextCategory.categoryName

//     setTimeout(() => {
//       productBoxRef.value.scrollTop = 0
//       // 获取当前选中的菜单项并居中显示
//       const activeEl = document.querySelector(`#menu-item-${categoryId.value}`)
//       scrollToCenter(activeEl)
//       getList()
//     }, 0)
//   } else {
//     Toast('已经是最后一个分类')
//   }
// }

// const loadPrevCategory = () => {
//   const list = classifyList.value
//   const currentIndex = list.findIndex(item => item.categoryId === categoryId.value)

//   if (currentIndex > 0) {
//     const prevCategory = list[currentIndex - 1]
//     categoryId.value = prevCategory.categoryId
//     categoryName.value = prevCategory.categoryName

//     setTimeout(() => {
//       productBoxRef.value.scrollTop = 0
//       // 获取当前选中的菜单项并居中显示
//       const activeEl = document.querySelector(`#menu-item-${categoryId.value}`)
//       scrollToCenter(activeEl)
//       getList()
//     }, 0)
//   } else {
//     Toast('已经是第一个分类')
//   }
// }

const showMore = ref(false)

const toggleMore = () => {
  showMore.value = !showMore.value
}

watch(
  () => categoryStore.categoryId,
  async newVal => {
    if (newVal) {
      categoryId.value = newVal
      await nextTick()
      menuEvent({
        categoryId: Number(categoryId.value)
      })
    }
  }
)

// 生命周期-监听页面加载完成
onMounted(() => {
  getCategoryList()
  if (categoryId.value) {
    menuEvent({
      categoryId: Number(categoryId.value)
    })
  }
  localStorage.removeItem('categoryId')
})
</script>
<style lang="scss" scoped>

@import './index.scss';
// @import '@/styles/tailwind-override.scss';
// .no-tailwind {
//   @include override-tailwind-classes;
// }
</style>
