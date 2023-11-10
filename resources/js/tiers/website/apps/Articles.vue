<script setup lang="ts">
import { createModel } from "@/modules/form/hooks/model";
import { Field } from "@/modules/form/lib/field";
import { Model } from "@/modules/form/lib/model";
import { RequiredRule } from "@/modules/form/rules/required";
import { StringRule } from "@/modules/form/rules/string";
import { onMounted, onUnmounted } from "vue";
import { api } from "@/lib/api";
import { metadata, translate, language } from "@/lib/metadata";
import { defineProps, ref } from "vue";

type Props = {
  length: number;
  totalPages: number;
};
const { length, totalPages } = defineProps<Props>();

var currentPage = 1;
var cards = ref([]);

function loadBlogCards(page: number = 1) {
  api()
    .get(`/articles?expand=local&page=${page}&per-page=4`)
    .then(({ data }: any) => {
      console.log(data);
      cards.value = data;
    })
    .catch((err) => {
      console.log(err);
    });
}
// console.log(cards);

function prev() {
  if (currentPage > 1) {
    currentPage--;
    loadBlogCards(currentPage);
  }
}
function next() {
  if (currentPage < totalPages) {
    currentPage++;
    console.log(currentPage);

    loadBlogCards(currentPage);
  }
}
loadBlogCards(currentPage);
</script>
<template>
  <div class="articles container">
    <div class="articles_content">
      <div class="row">
        <div class="form1 col-md-7">
          <img class="img1" :src="cards[0]?.attrs.imageV.url" alt="" />
          <div class="contente">
            <h2>{{ cards[0]?.local.title }}</h2>
            <p>{{ cards[0]?.local.excerpt }}</p>
          </div>
        </div>
        <div v-if="cards[1]" class="form2 col-md-5">
          <img class="img2" :src="cards[1]?.attrs.imageV.url" alt="" />
          <div class="contente">
            <h2>{{ cards[1]?.local.title }}</h2>
            <p>{{ cards[1]?.local.excerpt }}</p>
          </div>
        </div>
      </div>
      <div class="row" style="flex-direction: row-reverse">
        <div v-if="cards[3]" class="form1 col-md-7">
          <img class="img1" :src="cards[3]?.attrs.imageV.url" alt="" />
          <div class="contente">
            <h2>{{ cards[3]?.local.title }}</h2>
            <p>{{ cards[3]?.local.excerpt }}</p>
          </div>
        </div>
        <div v-if="cards[2]" class="form2 col-md-5">
          <img class="img2" :src="cards[1]?.attrs.imageV.url" alt="" />
          <div class="contente">
            <h2>{{ cards[2]?.local.title }}</h2>
            <p>{{ cards[2].local.excerpt }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div id="pagination-controls" class="d-flex justify-content-center">
    <ul class="pagination">
      <li class="page-item">
        <button @click="prev" class="page-link prev-button">
          {{ translate("Previous") }}
        </button>
      </li>
      <li class="page-item">
        <span class="page-link current-page"
          >{{ translate("Page") }} {{ currentPage }} {{ translate("of") }}
          {{ totalPages }}</span
        >
      </li>
      <li class="page-item">
        <button @click="next" class="page-link next-button">
          {{ translate("Next") }}
        </button>
      </li>
    </ul>
  </div>
</template>
