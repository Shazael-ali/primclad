<script setup lang="ts">
import { createModel } from "@/modules/form/hooks/model";
import { onUnmounted } from "vue";
import { RightModel } from "./right-model";
import TextInput from "@/modules/form/components/TextInput.vue";
import ImageInput from "@/modules/upload/components/form/ImageInput.vue";
import EditableInput from "@/modules/form/components/EditableInput.vue";
import { keypress } from '../../../../lib/helper/html';
import FileInput from "@/modules/upload/components/form/FileInput.vue";
//import TextInput from "@/modules/form/components/TextInput.vue";

type Props = {
  data?: any;
};

const { data = {} } = defineProps<Props>();

const [model, newModel, destroyModel] = createModel(RightModel);

newModel(data);

defineExpose({
  validate: () => model.value?.validate(),
  form: () => model.value?.data,
  messages: () => model.value?.errors,
});

onUnmounted(() => {
  destroyModel();
});
</script>
<template>
  <div v-if="model" class="row py-4 m-3 border">
    <div class="col-md-6">
      <FileInput :field="model.image" />
    </div>
    <div class="col-md-6">
      <div>
        <TextInput :field="model.title" @keydown.stop />
        <TextInput :field="model.desc" @keydown.stop />
      </div>
    </div>
  </div>
</template>
