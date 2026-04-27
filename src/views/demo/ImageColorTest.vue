<template>
  <div class="image-color-test-page">
    <navigation-bar pageName="图片变色测试" is-back></navigation-bar>
    
    <!-- 图片颜色变换示例 -->
    <div class="card-examples">
      <h3 class="example-title">图片变色测试</h3>
      
      <!-- 原始图片 -->
      <div class="example-item">
        <h4>原始图片 (紫色)</h4>
        <img class="original-img" src="@/assets/images/尊享年卡@2x.png" alt="原始图片">
      </div>
      
      <!-- 金属效果滤镜 -->
      <div class="example-item">
        <h4>金属效果滤镜</h4>
        <div class="filter-options">
          <div 
            v-for="(filter, index) in metalFilters" 
            :key="index" 
            class="filter-option"
            :class="{ active: currentFilter === filter.name }"
            @click="currentFilter = filter.name"
          >
            {{ filter.label }}
          </div>
        </div>
        <img 
          class="metal-filter-img" 
          :class="currentFilter"
          src="@/assets/images/尊享年卡@2x.png" 
          alt="金属效果"
        >
        <div class="filter-code">
          <p>当前CSS代码：</p>
          <code>{{ getCurrentFilterCode() }}</code>
        </div>
      </div>
      
      <!-- 自定义滤镜调节器 -->
      <div class="example-item">
        <h4>滤镜调节器</h4>
        <div class="filter-adjusters">
          <div class="filter-adjuster">
            <label>色相旋转 (hue-rotate)</label>
            <div class="slider-container">
              <input 
                type="range" 
                min="0" 
                max="360" 
                v-model="customFilters.hueRotate" 
                class="slider"
              />
              <span>{{ customFilters.hueRotate }}deg</span>
            </div>
          </div>
          
          <div class="filter-adjuster">
            <label>饱和度 (saturate)</label>
            <div class="slider-container">
              <input 
                type="range" 
                min="0" 
                max="300" 
                v-model="customFilters.saturate" 
                class="slider"
              />
              <span>{{ customFilters.saturate }}%</span>
            </div>
          </div>
          
          <div class="filter-adjuster">
            <label>亮度 (brightness)</label>
            <div class="slider-container">
              <input 
                type="range" 
                min="0" 
                max="200" 
                v-model="customFilters.brightness" 
                class="slider"
              />
              <span>{{ customFilters.brightness }}%</span>
            </div>
          </div>
          
          <div class="filter-adjuster">
            <label>对比度 (contrast)</label>
            <div class="slider-container">
              <input 
                type="range" 
                min="0" 
                max="200" 
                v-model="customFilters.contrast" 
                class="slider"
              />
              <span>{{ customFilters.contrast }}%</span>
            </div>
          </div>
          
          <div class="filter-adjuster">
            <label>灰度 (grayscale)</label>
            <div class="slider-container">
              <input 
                type="range" 
                min="0" 
                max="100" 
                v-model="customFilters.grayscale" 
                class="slider"
              />
              <span>{{ customFilters.grayscale }}%</span>
            </div>
          </div>
          
          <div class="filter-adjuster">
            <label>褐色 (sepia)</label>
            <div class="slider-container">
              <input 
                type="range" 
                min="0" 
                max="100" 
                v-model="customFilters.sepia" 
                class="slider"
              />
              <span>{{ customFilters.sepia }}%</span>
            </div>
          </div>
        </div>
        
        <img 
          class="custom-filter-img" 
          :style="{ filter: getCustomFilterStyle() }"
          src="@/assets/images/尊享年卡@2x.png" 
          alt="自定义滤镜"
        >
        
        
        <img 
          class="custom-filter-img" 
          :style="{ filter: getCustomFilterStyle() }"
          src="@/assets/images/尊享季卡@2x.png" 
          alt="自定义滤镜"
        >
        
        <div class="filter-code">
          <p>自定义CSS代码：</p>
          <code>filter: {{ getCustomFilterStyle() }};</code>
        </div>
      </div>
      
      <!-- 方式一：使用CSS filter属性 -->
      <div class="example-item">
        <h4>方式一：CSS filter属性</h4>
        <img class="hue-filter-img" src="@/assets/images/尊享年卡@2x.png" alt="使用filter">
      </div>
      
      <!-- 方式二：使用CSS mask属性 -->
      <div class="example-item">
        <h4>方式二：CSS mask属性</h4>
        <div class="mask-img"></div>
      </div>
      
      <!-- 方式三：使用mix-blend-mode -->
      <div class="example-item">
        <h4>方式三：mix-blend-mode</h4>
        <div class="blend-wrapper">
          <img class="blend-img" src="@/assets/images/尊享年卡@2x.png" alt="使用mix-blend-mode">
        </div>
      </div>
      
      <!-- 方式四：使用多个filter组合 -->
      <div class="example-item">
        <h4>方式四：多个filter组合</h4>
        <img class="multi-filter-img" src="@/assets/images/尊享年卡@2x.png" alt="多filter组合">
      </div>
      
      <!-- 方式五：使用CSS动画 -->
      <div class="example-item">
        <h4>方式五：CSS动画效果</h4>
        <img class="animated-img" src="@/assets/images/尊享年卡@2x.png" alt="CSS动画效果">
      </div>
      
      <!-- 方式六：使用自定义颜色选择器 -->
      <div class="example-item">
        <h4>方式六：自定义颜色</h4>
        <div class="color-picker">
          <div
            v-for="(color, index) in colorOptions"
            :key="index"
            class="color-option"
            :style="{ background: color }"
            @click="selectedColor = color"
          ></div>
        </div>
        <div class="custom-color-img-wrapper" :style="{ background: selectedColor }">
          <img class="custom-color-img" src="@/assets/images/尊享年卡@2x.png" alt="自定义颜色">
        </div>
      </div>
    </div>
  </div>
</template>

<script setup name="ImageColorTest">
import NavigationBar from "@/components/NavigationBar";
import { ref } from "vue";

// 颜色选项
const colorOptions = [
  "#2196F3", // 蓝色
  "#4CAF50", // 绿色
  "#FF5722", // 橙红色
  "#9C27B0", // 紫色
  "#F44336", // 红色
  "#FFEB3B"  // 黄色
];

// 当前选择的颜色
const selectedColor = ref(colorOptions[0]);

// 金属效果滤镜
const metalFilters = [
  { 
    name: 'silver', 
    label: '银色', 
    css: 'filter: grayscale(80%) brightness(120%) contrast(90%);' 
  },
  { 
    name: 'gold', 
    label: '金色', 
    css: 'filter: sepia(100%) hue-rotate(-15deg) saturate(200%) brightness(110%);' 
  },
  { 
    name: 'copper', 
    label: '铜色', 
    css: 'filter: sepia(70%) hue-rotate(-20deg) saturate(110%) brightness(95%);' 
  },
  { 
    name: 'bronze', 
    label: '青铜色', 
    css: 'filter: sepia(90%) hue-rotate(0deg) saturate(120%) brightness(85%);' 
  },
  { 
    name: 'steel', 
    label: '钢铁色', 
    css: 'filter: grayscale(90%) brightness(105%) contrast(110%);' 
  },
  { 
    name: 'platinum', 
    label: '铂金色', 
    css: 'filter: grayscale(100%) brightness(130%) contrast(80%);' 
  },
  { 
    name: 'rose-gold', 
    label: '玫瑰金', 
    css: 'filter: sepia(50%) hue-rotate(-30deg) saturate(140%) brightness(105%);' 
  },
  { 
    name: 'green', 
    label: '绿色', 
    css: 'filter: hue-rotate(270deg) saturate(120%) brightness(95%);' 
  },
  { 
    name: 'blue', 
    label: '蓝色', 
    css: 'filter: hue-rotate(180deg) saturate(120%) brightness(95%);' 
  }
];

// 当前选择的滤镜
const currentFilter = ref('silver');

// 获取当前滤镜的CSS代码
const getCurrentFilterCode = () => {
  const filter = metalFilters.find(f => f.name === currentFilter.value);
  return filter ? filter.css : '';
};

// 自定义滤镜
const customFilters = ref({
  hueRotate: 0,
  saturate: 100,
  brightness: 100,
  contrast: 100,
  grayscale: 0,
  sepia: 0
});

// 获取自定义滤镜的CSS代码
const getCustomFilterStyle = () => {
  return `
    hue-rotate(${customFilters.value.hueRotate}deg)
    saturate(${customFilters.value.saturate}%)
    brightness(${customFilters.value.brightness}%)
    contrast(${customFilters.value.contrast}%)
    grayscale(${customFilters.value.grayscale}%)
    sepia(${customFilters.value.sepia}%)
  `;
};
</script>

<style lang="scss" scoped>
.image-color-test-page {
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  position: absolute;
  background-color: #f5f5f5;
  overflow-y: auto;
  padding-bottom: 30px;
}

// 图片颜色变换样式
.card-examples {
  background: #f7f8fa;
  padding: 15px;
  margin: 10px;
  border-radius: 10px;
  
  .example-title {
    font-size: 16px;
    margin: 0 0 15px 0;
    color: #333;
    text-align: center;
  }
  
  .example-item {
    margin-bottom: 20px;
    padding: 15px;
    background: white;
    border-radius: 8px;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
    
    h4 {
      font-size: 14px;
      margin: 0 0 10px 0;
      color: #666;
    }
    
    img {
      max-width: 100%;
      display: block;
      margin: 0 auto;
    }
  }
  
  // 金属滤镜选项
  .filter-options {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 15px;
    
    .filter-option {
      padding: 6px 12px;
      background-color: #f0f0f0;
      border-radius: 4px;
      font-size: 12px;
      cursor: pointer;
      transition: all 0.2s;
      
      &:hover {
        background-color: #e0e0e0;
      }
      
      &.active {
        background-color: #2196F3;
        color: white;
      }
    }
  }
  
  // 滤镜调节器样式
  .filter-adjusters {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-bottom: 15px;
    
    .filter-adjuster {
      label {
        display: block;
        font-size: 12px;
        color: #555;
        margin-bottom: 4px;
      }
      
      .slider-container {
        display: flex;
        align-items: center;
        gap: 10px;
        
        .slider {
          flex: 1;
          -webkit-appearance: none;
          height: 5px;
          border-radius: 5px;
          background: #d3d3d3;
          outline: none;
          
          &::-webkit-slider-thumb {
            -webkit-appearance: none;
            appearance: none;
            width: 15px;
            height: 15px;
            border-radius: 50%;
            background: #2196F3;
            cursor: pointer;
          }
          
          &::-moz-range-thumb {
            width: 15px;
            height: 15px;
            border-radius: 50%;
            background: #2196F3;
            cursor: pointer;
          }
        }
        
        span {
          width: 60px;
          font-size: 12px;
          color: #666;
          text-align: right;
        }
      }
    }
  }
  
  // 显示CSS代码
  .filter-code {
    margin-top: 15px;
    padding: 10px;
    background-color: #f5f5f5;
    border-radius: 4px;
    font-size: 12px;
    
    p {
      margin: 0 0 5px 0;
      color: #666;
    }
    
    code {
      display: block;
      font-family: monospace;
      color: #333;
      word-break: break-all;
    }
  }
  
  // 金属效果滤镜
  .silver {
    filter: grayscale(80%) brightness(120%) contrast(90%);
  }
  
  .gold {
    filter: sepia(100%) hue-rotate(-15deg) saturate(200%) brightness(110%);
  }
  
  .copper {
    filter: sepia(70%) hue-rotate(-20deg) saturate(110%) brightness(95%);
  }
  
  .bronze {
    filter: sepia(90%) hue-rotate(0deg) saturate(120%) brightness(85%);
  }
  
  .steel {
    filter: grayscale(90%) brightness(105%) contrast(110%);
  }
  
  .platinum {
    filter: grayscale(100%) brightness(130%) contrast(80%);
  }
  
  .rose-gold {
    filter: sepia(50%) hue-rotate(-30deg) saturate(140%) brightness(105%);
  }
  
  .green {
    filter: hue-rotate(270deg) saturate(120%) brightness(95%);
  }
  
  .blue {
    filter: hue-rotate(180deg) saturate(120%) brightness(95%);
  }
  
  // 方式一：使用CSS filter属性
  .hue-filter-img {
    filter: hue-rotate(180deg); // 颜色旋转180度，将紫色变为接近蓝绿色
  }
  
  // 方式二：使用CSS mask属性
  .mask-img {
    width: 100%;
    height: 80px;
    background-color: #2196F3; // 蓝色背景
    -webkit-mask: url('@/assets/images/尊享年卡@2x.png') no-repeat center;
    mask: url('@/assets/images/尊享年卡@2x.png') no-repeat center;
    -webkit-mask-size: contain;
    mask-size: contain;
  }
  
  // 方式三：使用mix-blend-mode
  .blend-wrapper {
    position: relative;
    background-color: #FF5722; // 橙红色背景
    padding: 10px;
    
    .blend-img {
      mix-blend-mode: multiply;
      width: 100%;
    }
  }
  
  // 方式四：使用多个filter组合
  .multi-filter-img {
    filter: hue-rotate(90deg) saturate(150%) brightness(90%); // 颜色变为绿色系且更鲜艳
  }
  
  // 方式五：使用CSS动画
  .animated-img {
    animation: color-change 5s infinite;
  }
  
  @keyframes color-change {
    0% {
      filter: hue-rotate(0deg);
    }
    25% {
      filter: hue-rotate(90deg) saturate(120%);
    }
    50% {
      filter: hue-rotate(180deg) saturate(150%);
    }
    75% {
      filter: hue-rotate(270deg) saturate(120%);
    }
    100% {
      filter: hue-rotate(360deg);
    }
  }
  
  // 方式六：自定义颜色
  .color-picker {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 10px;
    margin-bottom: 15px;
    
    .color-option {
      width: 30px;
      height: 30px;
      border-radius: 50%;
      cursor: pointer;
      border: 2px solid #f1f1f1;
      transition: transform 0.2s;
      
      &:hover {
        transform: scale(1.1);
      }
    }
  }
  
  .custom-color-img-wrapper {
    position: relative;
    padding: 10px;
    border-radius: 8px;
    transition: background-color 0.3s;
    
    .custom-color-img {
      mix-blend-mode: multiply;
      width: 100%;
    }
  }
}
</style> 