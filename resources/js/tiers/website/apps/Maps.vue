<script setup lang="ts">
import { ref, watch } from 'vue';

const props = defineProps({
  lat: {
    type: String,
    required: true,
  },
  long: {
    type: String,
    required: true,
  }
});

const embedUrl = ref('');

const createMapUrl = (lat: string, long: string) => {
 // console.log("Creating map URL for:", lat, long);
  return `https://maps.google.com/maps?q=${lat},${long}&z=15&output=embed`;
};

watch(() => [props.lat, props.long], ([newLat, newLong]) => {
  //console.log("New coordinates:", newLat, newLong);
  embedUrl.value = createMapUrl(newLat, newLong);
}, { immediate: true });
</script>

<template>
  <div class="map-display">
    <iframe 
      v-if="embedUrl"
      :src="embedUrl" 
      width="600" 
      height="450" 
      class="map-iframe"
      allowfullscreen="true" 
      loading="lazy">
    </iframe>
    <p v-else>Processing map coordinates...</p>
  </div>
</template>

<style lang="scss">
.map-iframe{
    width: 28vw;
    height: 16vw;
            @media (max-width:767px){
                border-radius: 0px !important;
                height: 60vw;
                width: 81vw;
                margin-top: 4vw;
            }
}
</style>