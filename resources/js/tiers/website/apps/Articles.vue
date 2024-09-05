<script setup lang="ts">
import { createModel } from "@/modules/form/hooks/model";
import { Field } from "@/modules/form/lib/field";
import { Model } from "@/modules/form/lib/model";
import { RequiredRule } from "@/modules/form/rules/required";
import { StringRule } from "@/modules/form/rules/string";
// import { onMounted, onUnmounted } from "vue";
import { api } from "@/lib/api";
import { metadata, translate, language } from "@/lib/metadata";
// import { defineProps, ref } from "vue";

type Props = {
  length: number;
  totalPages: number;
};
// const { length, totalPages } = defineProps<Props>();

var currentPage = 1;
// var cards = ref([]);

function loadBlogCards(page: number = 1) {
  api()
    .get(`/articles?expand=local&page=${page}&per-page=4`)
    .then(({ data }: any) => {
      console.log(data);
      // cards.value = data;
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
  // if (currentPage < totalPages) {
    currentPage++;
    console.log(currentPage);

    loadBlogCards(currentPage);
  }
// }
loadBlogCards(currentPage);
</script>
<template>
  <!-- <div class="articles container">
    <div class="articles_content">
      <div class="row news-row">
        <div class="form1 ">
          <img class="img1" :src="cards[0]?.attrs.imageV.url" alt="" />
          <div class="contente">
            <h2>{{ cards[0]?.local.title }}</h2>
            <p>{{ cards[0]?.local.excerpt }}</p>
          </div>
        </div>
      </div>
      <div class="row news-row">
        <div v-if="cards[1]" class="form1">
          <img class="img2 col-3" :src="cards[1]?.attrs.imageV.url" alt="" />
          <div class="contente col-8">
            <h2>{{ cards[1]?.local.title }}</h2>
            <p>{{ cards[1]?.local.excerpt }}</p>
          </div>
        </div>
      </div>
      <div class="row news-row" style="flex-direction: row-reverse">
         <div v-if="cards[3]" class="form1 col-md-7">
          <img class="img1" :src="cards[3]?.attrs.imageV.url" alt="" />
          <div class="contente">
            <h2>{{ cards[3]?.local.title }}</h2>
            <p>{{ cards[3]?.local.excerpt }}</p>
          </div>
        </div> 
        <div v-if="cards[2]" class="form2 ">
          <img class="img2" :src="cards[1]?.attrs.imageV.url" alt="" />
          <div class="contente">
            <h2>{{ cards[2]?.local.title }}</h2>
            <p>{{ cards[2].local.excerpt }}</p>
          </div>
        </div>
      </div>
    </div>
  </div> -->
 <!-- <div class="artcls-section">
    <div class="row artcl-row">
      <img class="col-lg-4 col-12 artcl-img"  :src="cards[0]?.attrs.imageV.url"  alt="">
      <div class="col-lg-4 col-12 desc-artcl">
        <h4 class="h2-artcl">{{ cards[0]?.local.title }}</h4>
        <p class="p-artcl">{{ cards[0]?.local.excerpt }}</p>
      </div>
    </div>
    <div v-if="cards[1]" class="row artcl-row ">
      <div class="col-lg-4 col-12"></div>
      <img class="col-lg-4 col-12 artcl-img"  :src="cards[1]?.attrs.imageV.url"  alt="">
      <div class="desc-artcl col-lg-4 col-12">
        <h4 class="h2-artcl">{{ cards[1]?.local.title }}</h4>
        <p class="p-artcl">{{ cards[1]?.local.excerpt }}</p>
      </div>
    </div>
    <div v-if="cards[2]" class="row artcl-row">
      <img class="col-lg-4 col-12 artcl-img"  :src="cards[2]?.attrs.imageV.url"  alt="">
       <div class="desc-artcl col-lg-4 col-12">
        <h4 class="h2-artcl">{{ cards[2]?.local.title }}</h4>
        <p class="p-artcl">{{ cards[2]?.local.excerpt }}</p>
      </div>
    </div>
    <div v-if="cards[3]" class="row artcl-row">
      <div class="col-lg-4 col-12"></div>
      <img class="col-lg-4 col-12 artcl-img"  :src="cards[3]?.attrs.imageV.url"  alt="">
       <div class="desc-artcl col-lg-4 col-12">
        <h4 class="h2-artcl">{{ cards[3]?.local.title }}</h4>
        <p class="p-artcl">{{ cards[3]?.local.excerpt }}</p>
      </div>
    </div>
  </div>-->
  <!-- <div id="pagination-controls" class="d-flex justify-content-center">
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
  -->
</template>
<style scoped lang="scss">
.artcls-section{
  padding-bottom: 26px ;
.artcl-row{
  padding-inline: 8vw;
  margin-bottom: 1vw;
  .artcl-img{
    @media(max-width:767px){
    width: 87vw;
    height: 40vw;
  }
    width: 28vw;
    height: 15vw;
    border-radius: 11% ;
  }
  .desc-artcl{
    padding-top: 1vw;
    .h2-artcl{
      color: #1077ac;
      margin-top: 17px;
      font-weight: 700;
    }
    .p-artcl{

    }
  }
}
}


.news-row{
  margin-bottom: 2vw;
}
</style>