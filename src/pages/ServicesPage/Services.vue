<template>
  <div>
    <template v-if="!isSubPage">
      <section id="services-section1"><ServicePage /></section>
      <section id="services-section2"><OfferedServices /></section>
      <section id="services-section3"><ProcessSection /></section>
      <section id="services-section4"><NewsletterSection /></section>
      <section id="services-section5"><FAQSection /></section>
      <section id="services-section6"><Footer /></section>
    </template>
    <!-- This renders /services/webdevelopment and other subpages -->
    <router-view />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import OfferedServices from './OfferedServices.vue'
import ProcessSection from './ProcessSection.vue'
import NewsletterSection from './NewsletterSection.vue'
import FAQSection from './FAQSection.vue'
import ServicePage from './ServicePage.vue'
import Footer from '../../components/Footer.vue'

const route = useRoute()
const isSubPage = computed(() => route.path !== '/services')
</script>
