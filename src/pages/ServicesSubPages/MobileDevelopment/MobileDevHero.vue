<template>
  <div
    id="mobile-dev-hero"
    class="services-sub-pages-container mobile-dev-hero"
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
        Engaging Apps, Built for Mobility
      </div>
    </div>
    <div class="services-sub-pages-hero-content">
      <h1 class="services-sub-pages-hero-heading">
        Mobile <br/> Development
      </h1>
      <p class="services-sub-pages-hero-paragraph">
        We specialize in mobile app development, creating high-performance, user-friendly applications for iOS and Android. Using the latest technologies like Swift, Kotlin, and Flutter, we deliver seamless mobile experiences tailored to your business needs.
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import DashboardHeader from '../../../components/DashboardHeader.vue'

const activeLink = ref('#mobiledevelopment')
</script>

<style scoped src="../Hero.css"></style>
