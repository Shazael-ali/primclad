<script setup lang="ts">
import { ref, watch } from 'vue';

const props = defineProps({
  locat: {
    type: String,
    required: true,
  }
});
console.log("the location",props.locat);
const embedUrl = ref('');

const processMapUrl = (url: string) => {
  if (url.includes('output=embed')) {
    return url;
  }

  if (url.includes('maps/place')) {
    return url.replace('maps/place', 'maps?q=') + '&output=embed';
  }

  if (url.includes('maps?')) {
    return url + '&output=embed';
  }

  return null;
};

watch(() => props.locat, (newUrl) => {
  embedUrl.value = processMapUrl(newUrl) || '';
}, { immediate: true });
</script>

<template>
  <div class="map-display">
    <iframe 
      v-if="embedUrl"
      :src="embedUrl" 
      width="600" 
      height="450" 
      style="border:0;" 
      allowfullscreen="" 
      loading="lazy">
    </iframe>
    <p v-else>No map URL provided</p>
  </div>
</template>

<style lang="scss">
/* Your styles here */
</style>