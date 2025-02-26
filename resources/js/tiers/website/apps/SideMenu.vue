<script setup lang="ts">
import { language } from "@/lib/metadata";
import Offcanvas from "@/modules/bootstrap/components/Offcanvas.vue";
import ToggleButton from "@/modules/bootstrap/components/ToggleButton.vue";
import { defineProps, ref } from "vue";
import { metadata, translate } from "@/lib/metadata";

interface Item {
    label: string;
    url: string;
    subtitles?: { label: string; url: string }[];
}

type Props = {
    list: Item[];
    categories: any[];
};

const { list, categories } = defineProps<Props>();
const offcanvasElt = ref<any>(null);

const canvasEl = (el: any, element: any) => {
    element(el);
    offcanvasElt.value = el;
};

const handleLinkClick = async (event: Event, url: string) => {
    event.preventDefault();
    offcanvasElt.value.close();

    const sectionId = url.split('#')[1];
    const currentPath = window.location.pathname;
    const aboutPath = '/about';

    console.log('handleLinkClick - sectionId:', sectionId);
    console.log('handleLinkClick - currentPath:', currentPath);

    if (currentPath !== aboutPath) {
        console.log('Navigating to about page from outside');
        window.location.href = `${aboutPath}#${sectionId}`;
    } else {
        console.log('Already on about page');
        await scrollToSectionAfterLoad(sectionId);
    }
};

const scrollToSectionAfterLoad = (sectionId: string): Promise<void> => {
    return new Promise((resolve) => {
        const checkElement = () => {
            console.log('checkElement - Checking for element with id:', sectionId);
            const targetElement = document.getElementById(sectionId);
            console.log('checkElement - targetElement:', targetElement);

            if (targetElement) {
                console.log('Target element found');
                const headerHeight = 100;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.scrollY - headerHeight;
                console.log('Scrolling to position:', offsetPosition);
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
                resolve();
            } else {
                console.log(`Element with id "${sectionId}" not found, retrying...`);
                setTimeout(checkElement, 100);
            }
        };

        if (document.readyState === 'complete') {
            console.log('Document already loaded, checking element immediately');
            checkElement();
        } else {
            console.log('Waiting for document to load');
            window.addEventListener('load', checkElement);
        }
    });
};

window.addEventListener('load', () => {
    console.log('Window load event fired');
    const hash = window.location.hash.substring(1);
    if (hash) {
        console.log('Hash found:', hash);
        scrollToSectionAfterLoad(hash);
    }
});
</script>

<template>
    <ToggleButton
        style="background-color: unset;
           border: 0px;
           font-size: 30px;"
        class="btn-side"
    >
        <iconify-icon
            style="color: #1077ac"
            icon="mdi:menu"
        ></iconify-icon>
        <template #content="{ element, closed }">
            <Offcanvas
                style="width: 100% !important;"
                class="Offcanvas"
                backdrop
                :ref="(el) => {
                        canvasEl(el, element);
                    }"
                :placement="language() === 'ar' ? 'start' : 'end'"
                @closed="closed"
            >
                <ul class="nav-menu">
                    <li
                        v-for="(item, i) in list"
                        :key="i"
                    >
                        <a
                            :href="item.url"
                            class="mobile-title"
                        >{{ translate(item.label) }}</a>
                        <div
                            v-if="item.label === 'Products'"
                            class="categories-item"
                        ></div>
                        <span
                            v-if="item.subtitles && item.label === 'About'"
                            class="subtitles"
                        >
                            <span
                                v-for="(subtitle, index) in item.subtitles"
                                :key="index"
                                class="subtitle"
                            >
                                <a
                                    @click="(event) => handleLinkClick(event, subtitle.url)"
                                    :href="subtitle.url"
                                    class="scroll-to"
                                >
                                    {{ translate(subtitle.label) }}
                                </a>
                            </span>
                        </span>
                        <span
                            v-if="item.subtitles && item.label === 'Projects'"
                            class="subtitles"
                        >
                            <span
                                v-for="category in categories"
                                class="subtitle"
                            >
                                <a :href="category.link">{{ category.label }}</a>
                            </span>
                        </span>
                    </li>
                </ul>
            </Offcanvas>
        </template>
    </ToggleButton>
</template>
<style lang="scss">
.nav-menu {
    text-align: center;
    padding-inline: 0px !important;
}

ul {
    list-style: none;
}

li {
    display: flex;
    flex-flow: column;
    margin-top: 3%;
    color: #1077ac;

    a {
        text-decoration: none !important;
    }
}

.mobile-title {
    text-decoration: none;
    margin-top: 5%;
    font-weight: bold;

    color: #1077ac !important;
}

span {
    opacity: 0.9;
}

.subtitles {
    display: flex;
    flex-flow: column;

    a {
        text-decoration: none;
        color: #1077ac !important;
    }
}

.subtitle {
    margin-top: 7%;
}

.Offcanvas {
    width: 100%;
}
</style>
