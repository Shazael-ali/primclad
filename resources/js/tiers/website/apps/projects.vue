<script setup lang="ts">
import { nextTick, onMounted, defineProps } from "vue";
import { api } from "@/lib/api";
import { ref } from "vue";
import $ from "jquery";
import { metadata, translate } from "@/lib/metadata";

const props = defineProps({
  langu: {
    type: String,
    required: true,
  },
});

const imagesPath = metadata()?.url?.base.absolute;
const projects = ref<any>([]);
const categoriesExcerpt = ref();
const categoriesSubtitle = ref();
const categoriesImage = ref();
const Cid = ref("");

const loadProjects = (cid = "") => {
  let apiUrl = `/projects?expand=local,categories,categories.local&sort=position,local.title&cid=${cid}&lang=${props.langu}`;

  console.log('Lang prop value:', props.langu);
  console.log('API URL:', apiUrl);

  api()
    .get(apiUrl)
    .then((response: any) => {
      const data = response.data;
      console.log('Response data:', data);

      $(".project-item").fadeOut(200, function () {
        projects.value = data;
        categoriesSubtitle.value = data[0]?.categories[0].local.title;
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
      loadProjects(cid);

      history.pushState({}, document.title, `/${props.langu === 'ar' ? 'ar/' : ''}projects`);
    });
  });

  const urlParams = new URLSearchParams(window.location.search);
  const urlCid = urlParams.get("cid");
  if ((window.location.pathname === "/projects" || window.location.pathname === "/ar/projects") && urlCid === null) {
    loadProjects();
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
  } else {
    loadProjects();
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
        <div class="col-xl-3 col-lg-4 col-12 col-md-6 prj-col" v-for="content in projects" :key="content.id">
          <div class="prj">
            <img :src="content.attrs.image.url" alt="" class="prj-img" />
            <div class="prj-desc">
               <h3 class="prj-name">
                  {{ content.local.title }}
               </h3>
               <!-- <p class="prj-p">{{ content.local.excerpt }}</p> -->
               <button class="prj-details-btn">
                  <a :href="'/Contents/' + content.id">{{translate('More Details')}} 
                    <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="currentColor"
                class="bi bi-arrow-right"
                viewBox="0 0 16 16"
              >
                <path
                  fill-rule="evenodd"
                  d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8"
                />
              </svg>
                  </a>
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
        width: 100%;
        @media (max-width:767px){
          width: 100%;
          margin-bottom: 29px;
        }
        @media (max-width:1150px){
          width: 100%;
         
        }
         background-color: #e9edee;
         border-radius: 20px;
         width: 19vw;
         height: fit-content ;
         margin: auto;
         .prj-img{
          width: 100%;
          height: 15vw;
          border-radius: 20px 20px 0px 0px ;
          @media (max-width:767px){
          height: 54vw;
        }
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
            margin-bottom: 5px;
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
