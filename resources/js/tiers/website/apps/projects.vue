<script setup lang="ts">
import { nextTick, onMounted, defineProps } from "vue";
import { api } from "@/lib/api";
import { ref } from "vue";
import $ from "jquery";
import { metadata, translate } from "@/lib/metadata";
import { computed } from "vue";

const props = defineProps({
    langu: {
        type: String,
        required: true,
    },
    cid: {
        type: String,
        required: true,
    }
});

const imagesPath = metadata()?.url?.base.absolute;
const projects = ref<any>([]);
const categoriesExcerpt = ref();
const categoriesSubtitle = ref();
const categoriesImage = ref();
const Cid = ref("");
const ccid = props.cid
//console.log("hone cid ",props.cid);
const loadProjects = (cid = "") => {
    let apiUrl = `/projects?expand=local,categories,categories.local&sort=position,local.title&cid=${cid}&lang=${props.langu}`;
    //console.log('Lang prop value:', props.langu);
    //console.log('API URL:', apiUrl);
    api()
        .get(apiUrl)
        .then((response: any) => {
            const data = response.data;
            // console.log('Response data:', data);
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

            // console.log("cidii" + Cid.value);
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
    }
    else {
        loadProjects();
    }
});

const displayCid = computed(() => {
    if (Cid.value !== '') {
        return Cid.value;
    } else if (ccid && ccid !== '') {
        return ccid;
    } else {
        return '';
    }
});

const truncateTitle = (title: string, maxLength: number = 30) => {
    if (title.length <= maxLength) return title;
    return title.slice(0, maxLength - 3) + '...';
};
</script>
<template>

    <section class="">
        <div
            class="tab-content py-3"
            id="myTabContent"
        >
            <div data-slug="front-line">
                <div class="row">
                </div>
                <div class="col-md-12">
                    <span>
                        <div
                            v-if="displayCid === ''"
                            class="title-projects"
                        >
                            <a href="/projects">{{ translate('Projects') }}</a> /
                            <span class="subtitle-cat">{{ translate('All') }}</span>
                        </div>
                        <div
                            v-else
                            class="title-projects"
                        >
                            <a href="/projects">{{ translate('Projects') }} /</a>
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
                <div
                    class="col-xl-4 col-lg-4 col-12 col-md-6 prj-col"
                    v-for="content in projects"
                    :key="content.id"
                >
                    <div class="prj">
                        <div class="prj-img-cont">
                            <img
                                :src="content.attrs.image?.url"
                                alt=""
                                class="prj-img"
                            />
                        </div>
                        <div class="prj-desc">
                            <h3 class="prj-name">
                                {{ truncateTitle(content.local.title) }}
                            </h3>
                            <a :href="'/Contents/' + content.id">
                                {{ translate('More Details') }}
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </section>

</template>
<style scoped lang="scss">
.prj-col {
    height: fit-content;
    margin-bottom: 3vw;

    .prj {
        width: 91%;

        @media (max-width:767px) {
            width: 90%;
            margin: auto;
            height: 90%;
            justify-content: center;
            display: flex;
            flex-direction: column;
            margin-bottom: 22px;
            padding-bottom: 2vw;
        }

        @media (max-width:1150px) {
            width: 100%;
        }

        @media (max-width:991px) {
            width: 100%;
            padding-bottom: 11px;
        }

        background-color: #F5F5F5;
        border-radius: 20px;
        height: fit-content;
        margin: auto;
        border: 2px solid #F5F5F5;
        box-shadow: 0 4px 16px #C8C8CD;

        .prj-img-cont {
            @media (max-width:767px) {
                height: 41.5vw !important;
                margin: 16px auto auto;
                width: 90%;
            }

            @media (max-width:991px) {
                height: 19vw;
            }

            overflow: hidden;
            border-radius: 20px;
            width: 87%;
            height: 13.5vw;
            margin: auto;
            margin-top: 20px;
            position: relative;

            .black-op {
                background-color: #00000057;
                position: absolute;
                width: 100%;
                height: 100%;
                top: 0;
            }

            .prj-img {
                width: 100%;
                height: 100%;
                margin: auto;
                margin-bottom: 0px;
                filter: brightness(70%);

                @media (max-width:767px) {
                    height: 45.5vw;
                    width: 100% !important;
                    margin: auto;
                }

                overflow: hidden;
                transition: transform 0.3s ease,
                filter 0.3s ease;

                &:hover {
                    filter: brightness(100%);
                    overflow: hidden;
                    transform: scale(1.2);
                }
            }
        }

        .prj-desc {
            border-radius: 0px 0px 20px 20px;
            border-top: 0px;
            height: fit-content;
            padding-block: 1.6vw;
            display: flex;
            flex-direction: column;
            gap: 10px;

            @media (max-width:767px) {
                padding-top: 2vw;
                width: 90%;
                margin: auto;
            }

            @media (max-width:991px) {
                padding-top: 1.2vw;
            }

            .prj-name {
                color: #1077ac;
                font-size: 1.3em;
                font-family: var(--font-about);
                font-weight: unset Im !important;
                margin: auto;
                width: 80%;
                text-align: center;
                width: fit-content;
                font-size: 1.3vw;
                margin-top: .7vw;

                @media (max-width:767px) {
                    font-size: 1em !important;
                    // margin-block: 3vw  !important;
                }

                @media (max-width:991px) {
                    font-size: 2vw;
                }
            }

            .prj-p {
                padding-inline: 20px;
                display: -webkit-box;
                -webkit-line-clamp: 2;
                -webkit-box-orient: vertical;
                overflow: hidden;
                margin-top: 11px;
            }

            a {
                @media (max-width:767px) {
                    font-size: 1em;
                    width: 35vw;
                    height: 9.5vw;
                    //margin-top: 5vw;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                }

                @media (max-width:991px) {
                    display: flex;
                    text-align: center;
                    justify-content: center;
                    height: fit-content;
                    padding-block: 4px;
                    width: fit-content;
                    font-size: 12px;
                }

                border: #1077ac 2px solid;
                background-color: #1077ac;
                font-size: 1.1vw;
                text-decoration: none;
                color: #fff !important;
                border-radius: 9px;
                margin: auto;
                padding: 4px;
                padding-inline: 14px;

                &:hover {
                    background-color: white;
                    color: #1077ac !important;
                }
            }
        }
    }
}

.subtitle-cat {
    padding-left: 10px;
}
</style>
