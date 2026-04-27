<template>
  <div id="app">
    <CustomDialog
      v-if="dialogVisible"
      :message="message"
      :redirectUrl="redirectUrl"
      @cancel="cancel"
    />
  </div>
</template>

<script setup>
import { ref } from "vue";
import CustomDialog from "@/components/Dialog/common/dialog.vue";
const props = defineProps({
  message: {
    type: String,
    required: true,
  },
  redirectUrl: {
    type: String,
    default: "",
  },
});
const cancel = () => {
  dialogVisible.value = false;
};

const dialogVisible = ref(true);

</script>
