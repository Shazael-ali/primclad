<script setup lang="ts">
import { createModel } from "@/modules/form/hooks/model";
import { Field } from "@/modules/form/lib/field";
import { Model } from "@/modules/form/lib/model";
import { RequiredRule } from "@/modules/form/rules/required";
import { StringRule } from "@/modules/form/rules/string";
import { onMounted, onUnmounted } from "vue";
import { api } from "@/lib/api";
import { metadata, translate } from "@/lib/metadata";
import { defineProps, ref } from "vue";
type Props = {
  length: number;
  totalPages: number;
};
const { length, totalPages } = defineProps<Props>();
// const {} = defineProps<Props>();
import $ from "jquery";
import { mdiWindowShutter } from "@mdi/js";
import { preventOverflow } from "@popperjs/core";
var currentPage = 1;
var project = ref([]);

function loadProjects() {
  $(document).ready(function () {
    $(".category-link, #category-select").on("click change", function () {
      var cid;
      if ($(this).hasClass("category-link")) {
        cid = $(this).data("cid");
        $(".category-link").removeClass("active");
        $(this).addClass("active");
      } else if ($(this).is("#category-select")) {
        cid = $(this).val();
      }
      loadProjects(cid);
    });

    function loadProjects(cid) {
      var url = "api/categories";
      if (cid) {
        url += "?cid=" + cid;
      }
      $.ajax({
        url: url,
        type: "GET",
        success: function (data) {
          // console.log(data);
          project.value = data;
          console.log(project);
        },
        error: function () {},
      });
    }

    // Check if there is no cid on page load
    if (!$(".category-link").hasClass("active")) {
      $(".category-link").removeClass("active");
      $('.category-link:contains("ALL PROJECTS")').addClass("active");
      loadProjects();
    }
  });
}
loadProjects();
</script>
<template>
  <div class="cards-container container">
    <div v-for="content in project" :key="content.id" class="card">
      <div class="front">
        <img :src="JSON.parse(content?.content_attrs).image?.url" />
      </div>

      <div class="back">
        <div class="project_name">
          {{ content.content_title }}
        </div>
        <a :href="'/default/content?type=projects&id=' + content.content_id">
          MoreDetails
        </a>
      </div>
    </div>
  </div>
</template>
<style>
#categories {
  width: 100%;
}
</style>
