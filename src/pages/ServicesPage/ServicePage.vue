<template>
  <div
    :class="['service-page-container', { visible: isVisible }]"
    :style="{
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(30px) scale(0.98)',
      transition: 'all 1s cubic-bezier(0.4, 0, 0.2, 1)'
    }"
  >
    <DashboardHeader :activeLink="activeLink" @update:activeLink="activeLink = $event" />
    <div class="Group-Service-page-hero">
      <div class="service-page-highlight-wrapper">
        <div class="service-page-vector-highlight">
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

        <div class="service-page-highlight-text">
          Empower your business with Expert Services
        </div>
      </div>

      <div class="service-page-hero-content">
        <h1 class="service-page-hero-heading">
          Solution that drive success
        </h1>
        <p class="service-page-hero-paragraph">
          From strategy to execution, our team delivers tailored solutiotns to help you scale, innovate, and lead your industry.
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import DashboardHeader from '../../components/DashboardHeader.vue'

const activeLink = ref('#Services')
const isVisible = ref(false)

let timer = null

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

<style scoped src="./ServicePage.css"></style>
