<script setup lang="ts">
  import * as bootstrap from 'bootstrap'; // Import Bootstrap
  function scrollToSection(event) {
    event.preventDefault(); 

    const targetLink = event.currentTarget.getAttribute('href');
    const targetSectionId = targetLink.split('#')[1];
    if (targetSectionId) {
      window.location.href = '/about#' + targetSectionId;
      window.addEventListener('load', function() {
        const scrollSpyElements = document.querySelectorAll('[data-bs-spy="scroll"]');
        scrollSpyElements.forEach(function(element) {
          const scrollSpy = new bootstrap.ScrollSpy(element, {
            offset: 56, 
            target: '#' + targetSectionId
          });
        });
      });
    }
  }

  document.querySelectorAll('.scroll-to').forEach(function(link) {
    link.addEventListener('click', scrollToSection);
  });
</script>
<template>

</template>