<script setup lang="ts">
import { api } from '@/lib/api';
import { language } from '@/lib/metadata';
import { ref, onMounted } from 'vue';
import Swiper from 'swiper';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import 'swiper/swiper-bundle.css';


const projects = ref<any[]>([])
const news = ref<any[]>([])
let swiper: Swiper | null = null;

const initSwiper = () => {
    swiper = new Swiper('.project-swiper', {
        modules: [Autoplay, Navigation, Pagination],
        loop: true,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        // spaceBetween: 3,
        slidesPerView: 3,
        speed: 200,
        breakpoints: {
            0: { slidesPerView: 1 },
            530: { slidesPerView: 1 },
            900: { slidesPerView: 2 },
            1200: { slidesPerView: 3 }
        },
    });
};

onMounted(async () => {
    await api().get("project/get-latest-projects?expand=locals").then(({ data }: any) => {
        projects.value = data;
        if (projects.value) {
            setTimeout(() => {
                initSwiper();
            }, 100);
        }
    })
        .catch((err) => {
            console.log("error", err);
        })
});
</script>
<template>
    <div class="project-news-swiper">
        <div class="swiper-wrapper">
            <div
                class="swiper-slide"
                v-for="(project, index) in projects"
                :key="index"
            >
                <div class='projects-card'>
                    <div class='card-img'>
                        <img
                            :src="project.attrs?.image?.url"
                            alt="Project Image"
                        />
                    </div>
                    <div class='card-body'>
                        <h5
                            class='title '
                            v-if="language() == 'en'"
                        >{{ project.locals[0].title }}</h5>
                        <h5
                            class='title '
                            v-else-if="language() == 'ar'"
                        >{{ project.locals[1].title }}</h5>
                        <a
                            class='button my-3'
                            :href="project.url"
                        >More Details</a>

                    </div>
                </div>

            </div>
        </div>

    </div>
</template>
<style lang='scss'>
@import "@scss/bootstrap";

.project-swiper {
    .swiper-slide {
        width: 550px !important;

        @include max-screen(977px) {
            width: 100% !important;
        }

        .projects-card {
            min-height: 400px;
            width: 100%;
            background-color: rgb(245, 245, 245);
            padding-top: 1vw;
            position: relative;
            box-shadow: rgb(200, 200, 205) 0px 4px 16px;
            border-radius: 20px;
            padding: 1rem;
            border-width: 2px;
            border-style: solid;
            border-color: rgb(245, 245, 245);
            border-image: initial;

            @include max-screen(1200px) {
                width: 100%;
            }

            .card-img {
                height: 13.5vw;
                overflow: hidden;
                border-radius: 20px !important;
                border: 1px solid rgb(200, 200, 205);

                @include max-screen(750px) {
                    height: 52.5vw;
                }

                @include min-screen(800px) {
                    height: 24vw;
                }

                @include min-screen(1200px) {
                    height: 15vw;
                }


                img {
                    height: 100%;
                    width: 100%;
                    object-fit: cover;
                    overflow: hidden;
                    filter: brightness(70%);
                    transition: transform 0.3s ease, filter 0.3s ease;

                    &:hover {
                        filter: brightness(100%);
                        overflow: hidden;
                        transform: scale(1.2);
                    }
                }
            }

            .card-body {
                margin: 2rem 0;
                text-align: center;
                font-size: 1.5rem;
                font-weight: 600;
                color: #1077ac !important;

                .title {
                    margin-bottom: 20px !important;
                    width: 100%;
                    display: -webkit-box;
                    -webkit-box-orient: vertical;
                    -webkit-line-clamp: 1;
                    overflow: hidden;
                    margin: auto;
                }

                .button {
                    font-size: 1.2rem;
                    padding: 0.8rem 1.5rem;
                    background-color: #1077ac;
                    border-radius: 10px;
                    text-decoration: none !important;
                    transition: background-color 0.3s ease;
                    color: $white !important;

                    &:hover {
                        background-color: $white !important;
                        color: #1077ac !important;
                        border: 2px solid #1077ac !important;
                    }
                }
            }


        }

    }

}
</style>
