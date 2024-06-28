<script setup lang="ts">
import { nextTick, onMounted } from "vue";
import { api } from "@/lib/api";
import { ref } from "vue";
import $ from "jquery";
import { metadata, translate } from "@/lib/metadata";
const imagesPath = metadata()?.url?.base.absolute;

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
        <div class="row">
        </div>
        <div class="col-md-12">
          <span>
            <div v-if="Cid == ''" class="title-projects">
              <a href="/projects">{{translate('Projects')}}</a> /
              <span class="subtitle-cat">{{translate('All')}}</span>
            </div>
            <div v-else class="title-projects">
              <a href="/projects">{{translate('Projects')}} /</a>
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
        <div class="col-md-3 prj-col" v-for="content in projects" :key="content.id">
          <div class="prj">
            <img :src="content.attrs.image.url" alt="" class="prj-img" />
            <div class="prj-desc">
               <h3 class="prj-name">{{ content.local.title }}</h3>
               <!-- <p class="prj-p">{{ content.local.excerpt }}</p> -->
               <button class="prj-details-btn">
                  <a :href="'/Contents/' + content.id">{{translate('Details')}} </a>
              </button>
            </div>
          </div>

          <!-- <div class="project-card">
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
          </div>-->
        </div>
      </div>
    </section>
  </section>
</template>
<style scoped lang="scss">
.prj-col{
  height: fit-content;
  margin-bottom: 3vw ;
      .prj{
         background-color: #e9edee;
         border-radius: 20px;
        //  padding-top: 1vw ;
        //  padding-inline: 1vw;
        //  border: 3px solid #1077ac;
         width: 19vw;
         height: fit-content ;
         margin: auto;
         .prj-img{
          width: 100%;
          height: 30vh;
          border-radius: 20px 20px 0px 0px ;
         }
         .prj-desc{
          border: 3px solid #1077ac;
          border-radius: 0px 0px 20px 20px ;
          border-top: 0px ;
          height: fit-content;
          padding-top: 0.6vw;
          .prj-name{
            color : #1077ac ;
            font-size : 1.3em;
            font-family: "PT Sans", sans-serif;
            font-weight: bold;
            margin: auto;
            width: 100%;
            text-align: center;
          }
          .prj-p{
            padding-inline: 20px ;
            display: -webkit-box ;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
            margin-top: 11px ;
          }
          .prj-details-btn{
            border: #1077ac 2px solid;
            background-color: #1077ac ;
            
            border-radius: 9px ;
            margin: auto;
            display: block;
            margin-top: 1vw;
            margin-bottom: 11px ;
            a{
              text-decoration: none;
              color: white !important;
            }
          }
         }
      }
}
.subtitle-cat {
  padding-left: 10px;
}
</style>
