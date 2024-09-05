<script setup lang="ts">
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Navigation } from 'swiper/modules';
import { api } from "@/lib/api";
import { ref, onMounted } from "vue";

import 'swiper/css';
import 'swiper/css/navigation';

const factories = ref<any>([]);

const fetchfactories = (cid = "") => {
  let apiUrl = `/factor?expand=local&sort=position,local.title&cid=${cid}&lang=en`;
  api().get(apiUrl).then(({ data }: any) => {
    factories.value = data;
    console.log(factories)
  });
};

onMounted(() => {
  fetchfactories();
});
</script>
<template>
youss
</template>