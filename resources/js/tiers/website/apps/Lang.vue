<script setup lang="ts">
function changeLanguage(url: string) {
  if (url) {
    window.location.href = url;
  }
}

const languageSelector = document.getElementById('language-selector') as HTMLSelectElement;

languageSelector?.addEventListener('change', function(this: HTMLSelectElement, event: Event) {
  changeLanguage(this.value);
});
</script>
<template>

</template>