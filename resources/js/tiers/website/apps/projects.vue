<script setup lang="ts">
import { nextTick, onMounted } from "vue";
import { api } from "@/lib/api";
import { ref } from "vue";
import $ from "jquery";
import { metadata } from "@/lib/metadata";
const imagesPath = metadata()?.url?.base.absolute;

// Define your variables
const projects = ref<any>([]);
const categoriesExcerpt = ref();
const categoriesSubtitle = ref();
const categoriesImage = ref();
const Cid = ref("");

const loadProjects = (cid = "") => {
  api()
    .get(
      `/projects?expand=local,categories,categories.local&sort=position,local.title&cid=${cid}`
    )
    .then((response: any) => {
      const data = response.data;
      console.log(data);
      $(".project-item").fadeOut(200, function () {
        projects.value = data;
        // categoriesExcerpt.value = data[0]?.categories.at(0).local.excerpt;
        // categoriesImage.value = data[0]?.categories.at(0).attrs.image.url;
        categoriesSubtitle.value = data[0]?.categories[0].local.title;
        // console.log(categoriesExcerpt);
        // console.log(categoriesImage);
        nextTick(() => {
          $(".project-item").fadeIn(200);
        });
      });
    })
    .catch((error: any) => {
      console.error("API call failed:", error);
    });
};
const init = () => {
  const items = document.querySelectorAll(".category-link");
  items.forEach((item: any) => {
    item.addEventListener("click", (e: any) => {
      e.preventDefault();
      const currentlyActive = document.querySelector(".category-link.active");
      if (currentlyActive) {
        currentlyActive.classList.remove("active");
      }
      item.classList.add("active");
      const cid = item.dataset.cid;
      Cid.value = cid;

      console.log("cidii" + Cid.value);
      loadProjects(cid); // Use data-cid from the clicked element

      // Modify the URL to /course-page without cid parameter
      history.pushState({}, document.title, "/projects");
    });
  });

  // Check if the URL is '/course-page' and load courses for the first cid if no cid parameter is present
  const urlParams = new URLSearchParams(window.location.search);
  const urlCid = urlParams.get("cid");
  if (window.location.pathname === "/projects" && urlCid === null) {
    const coursesLink = document.querySelector(".category-link");
    if (coursesLink) {
      coursesLink.classList.add("active");
      const firstCid = coursesLink.dataset.cid;
      loadProjects(); // Load projects for the first cid found
    }
  }
};

onMounted(() => {
  init();
  const urlParams = new URLSearchParams(window.location.search);
  const urlCid = urlParams.get("cid");
  if (urlCid) {
    const elementWithUrlCid = document.querySelector(`[data-cid="${urlCid}"]`);
    if (elementWithUrlCid) {
      elementWithUrlCid.classList.add("active");
      loadProjects(urlCid);
    }
  }
});
</script>
<template>
  <section class="">
    <div class="tab-content py-3" id="myTabContent">
      <div data-slug="front-line">
        <div class="row"></div>
        <div class="col-md-12">
          <span>
            <div v-if="Cid == ''" class="title-projects">
              <a href="/projects">Projects</a> /
              <span class="subtitle-cat">All</span>
            </div>
            <div v-else class="title-projects">
              <a href="/projects">Projects /</a>
              <span class="subtitle-cat"> {{ categoriesSubtitle }}</span>
            </div>
          </span>
        </div>
      </div>
    </div>
  </section>

  <section class="">
    <section class="project-item">
      <div class="row">
        <div class="col-md-6" v-for="content in projects" :key="content.id">
          <div class="card">
            <div class="front">
              <img :src="content.attrs.image.url" alt="" />
            </div>

            <div class="back">
              <div class="project_name">
                {{ content.local.title }}
              </div>
              <div class="d-flex">
                <a :href="'/Contents/' + content.id">MoreDetails </a>
                <img
                  style="width: 25px; padding-left: 10px; object-fit: contain"
                  :src="imagesPath + '/public/images/Arrow.svg'"
                  alt=""
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </section>
</template>
<style>
.subtitle-cat {
  padding-left: 10px;
}
</style>
