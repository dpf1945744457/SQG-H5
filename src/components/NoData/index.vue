<template>
  <div class="no_data">
    <van-empty :description="description" :image-size="imageSize">
      <template #image v-if="image">
        <img :src="image" class="img" alt="" />
      </template>
    </van-empty>
  </div>
</template>
  
<script setup>
const props = defineProps({
  description: {
    type: [String, Number],
    default: "暂无数据",
  },
  image: {
    type: String,
    default: "",
  },
  imageSize: {
    type: [String, Number],
  },
});
const router = useRouter();
</script>
<style lang="scss" scoped>
</style>