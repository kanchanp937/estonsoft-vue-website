<template>
  <div
    id="web-dev-hero"
    :class="['services-sub-pages-container', 'web-dev-hero', { visible: isVisible }]"
    :style="{
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(40px) scale(0.98)',
      transition: 'all 0.9s cubic-bezier(0.4, 0, 0.2, 1)'
    }"
  >
    <DashboardHeader :activeLink="activeLink" @update:activeLink="activeLink = $event" />
    <div class="service-sub-page-highlight-wrapper">
      <div class="service-sub-page-vector-highlight">
        <svg
          width="26"
          height="30"
          viewBox="0 0 26 30"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12.7904 0.352417V14.8524M12.7904 29.3524V14.8524M12.7904 14.8524L1.57091 7.74457M12.7904 14.8524L24.5709 21.9603M12.7904 14.8524L1.57091 21.9603M12.7904 14.8524L24.5709 7.74457"
            stroke="#A7F46A"
            stroke-width="4"
          />
        </svg>
      </div>

      <div class="service-sub-page-highlight-text">
        Scalable, High-Performance Websites
      </div>
    </div>
    <div class="services-sub-pages-hero-content">
      <h1 class="services-sub-pages-hero-heading">
        Web <br/>Development
      </h1>
      <p class="services-sub-pages-hero-paragraph">
        We offer professional web development services that deliver fast, responsive, and secure websites tailored to your business needs. Our team ensures each site is optimized for performance, user experience, and growth.
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import DashboardHeader from '../../../components/DashboardHeader.vue'

const activeLink = ref('#webdevelopment')
const isVisible = ref(false)

let timer = null

onMounted(() => {
  timer = setTimeout(() => {
    isVisible.value = true
  }, 150)
})

onUnmounted(() => {
  if (timer) {
    clearTimeout(timer)
  }
})
</script>

<style scoped src="../Hero.css"></style>
