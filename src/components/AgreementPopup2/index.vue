<template>
  <van-popup
    :show="localShow"
    @update:show="handleUpdateShow"
    safe-area-inset-top
    safe-area-inset-bottom
    :style="{ height: '100%', width: '100%' }"
  >
    <div class="wrap">
      <navigation-bar :isShowBack="false">
        <template #nav-left>
          <van-icon
            name="cross"
            size="22"
            class="text-gray"
            @click="colseClick"
          />
        </template>
      </navigation-bar>
      <iframe
        class="external-links"
        :key="props._key"
        :src="`/agreement/${agreementDict[props._key]}`"
        scrolling="auto"
        frameborder="0"
        id="iframe"
      ></iframe>
    </div>
  </van-popup>
</template>
<script setup>
import NavigationBar from "@/components/NavigationBar";
import { ref, watch } from "vue";

const props = defineProps({
  _key: {
    type: String,
    default: "协议内容",
  },
  show:{
    type: Boolean,
    default:false
  }
});
const emit = defineEmits(["close", "update:show"]);
const { proxy } = getCurrentInstance();
const agreementDict = proxy.$global.agreementDict;

const localShow = ref(props.show);

// 监听 prop 的变化，同步到本地 ref
watch(() => props.show, (newVal) => {
  localShow.value = newVal;
});

const handleUpdateShow = (value) => {
  localShow.value = value;
  emit("update:show", value);
  if (!value) {
    emit("close");
  }
};

const colseClick = () => {
  localShow.value = false;
  emit("update:show", false);
  emit("close");
}
</script>

<style lang="scss" scoped>
.wrap {
  display: flex;
  flex-direction: column;
  height: 100%;
  .main {
    flex: 1;
  }
}
</style>
