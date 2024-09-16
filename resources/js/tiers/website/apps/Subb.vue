<script setup lang="ts">
import { onMounted, ref } from 'vue'

const subHeight = ref(0)
const whiteSpaceStyle = ref({})

const subHeight2 = ref(0)
const whiteSpaceStyle2 = ref({})

onMounted(() => {
  const sub = document.querySelector('.sub-cat-prj') as HTMLElement | null
  const white = document.querySelector('.white-space2') as HTMLElement | null

  const sub2 = document.querySelector('.sub-cat-abt') as HTMLElement | null
  const white2 = document.querySelector('.white-space') as HTMLElement | null

  if (sub && white) {
    subHeight.value = sub.clientHeight
    console.log('hol heigh ', subHeight.value )
    white.style.height = `${subHeight.value}px`
  }

  if (sub2 && white2) {
    subHeight2.value = sub2.clientHeight
    console.log('hol heigh 2', subHeight2.value )
    white2.style.height = `${subHeight2.value}px`
  }
})
</script>
<template>

</template>