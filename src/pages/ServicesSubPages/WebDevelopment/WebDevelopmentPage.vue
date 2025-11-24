<template>
  <div>
    <section id="web-development-section1"><WebDevHero /></section>
    <section id="web-development-section2"><WebDevServices /></section>
    <section id="web-development-section3"><WebDevTechCards /></section>
    <section id="web-development-section4"><Footer /></section>
  </div>
</template>

<script setup>
import WebDevHero from './WebDevHero.vue'
import WebDevServices from './WebDevServices.vue'
import WebDevTechCards from './WebDevTechCards.vue'
import Footer from '../../../components/Footer.vue'
</script>
