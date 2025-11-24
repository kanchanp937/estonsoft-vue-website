<template>
  <div
    id="aboutus-hero"
    :class="['hero-container', 'about-hero-container', { visible: isVisible }]"
    :style="{
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
      transition: 'all 0.8s ease-out'
    }"
  >
    <DashboardHeader :activeLink="activeLink" @update:activeLink="setActiveLink" />
    <div class="Group-Service-page-hero">
      <div class="hero-highlight-wrapper">
        <div class="hero-vector-highlight">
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
        <div class="hero-highlight-text">
          Driven by Innovation, Defined by Passion
        </div>
      </div>
      <div class="hero-content">
        <h1 class="hero-heading">About Us</h1>
        <p class="hero-paragraph">
          We blend technology, creativity, and strategy to help businesses grow in the digital era. Our team is driven by innovation, guided by integrity, and committed to delivering solutions that make a real impact. With every project, we aim to build trust, exceed expectations, and shape a smarter future together.
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import DashboardHeader from '@/components/DashboardHeader.vue'

const activeLink = ref('#Services')
const isVisible = ref(false)

let timer = null

const setActiveLink = (link) => {
  activeLink.value = link
}

onMounted(() => {
  timer = setTimeout(() => {
    isVisible.value = true
  }, 100)
})

onUnmounted(() => {
  if (timer) {
    clearTimeout(timer)
  }
})
</script>

<style scoped>
@import '@/styles/commonHero.css';
</style>
