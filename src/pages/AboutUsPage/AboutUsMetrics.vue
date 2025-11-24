<template>
  <div
    ref="sectionRef"
    :class="['aboutus-metrics', { 'animate-in': isVisible }]"
  >
    <div class="metric-item">
      <p class="metric-label">User satisfaction Rate</p>
      <p class="metric-value">{{ Math.floor(counts.satisfaction) }}%</p>
    </div>

    <div class="metric-item">
      <p class="metric-label">Faster response time</p>
      <p class="metric-value">{{ counts.responseTime.toFixed(1) }}X</p>
    </div>

    <div class="metric-item">
      <p class="metric-label">Availability</p>
      <p class="metric-value">24/7</p>
    </div>

    <div class="metric-item">
      <p class="metric-label">Interaction handled</p>
      <p class="metric-value">
        {{ counts.interactions >= 1000000
          ? '1M+'
          : Math.floor(counts.interactions).toLocaleString() }}
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, onUnmounted } from 'vue'

const sectionRef = ref(null)
const isVisible = ref(false)

const counts = reactive({
  satisfaction: 0,
  responseTime: 0,
  availability: 0,
  interactions: 0,
})

const animateValue = (start, end, duration, setter, decimals = 0) => {
  let startTimestamp = null

  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp
    const progress = Math.min((timestamp - startTimestamp) / duration, 1)
    const value = start + (end - start) * progress
    setter(parseFloat(value.toFixed(decimals)))
    if (progress < 1) {
      window.requestAnimationFrame(step)
    }
  }

  window.requestAnimationFrame(step)
}

let observer = null

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            isVisible.value = true
            animateValue(0, 98, 2000, (val) => {
              counts.satisfaction = val
            })
            animateValue(0, 5, 2000, (val) => {
              counts.responseTime = val
            })
            animateValue(0, 1000000, 2000, (val) => {
              counts.interactions = val
            })
          }, 50)
        } else {
          isVisible.value = false
          counts.satisfaction = 0
          counts.responseTime = 0
          counts.availability = 0
          counts.interactions = 0
        }
      })
    },
    {
      threshold: 0.2,
      rootMargin: '0px 0px -20px 0px'
    }
  )

  if (sectionRef.value) {
    observer.observe(sectionRef.value)
  }
})

onUnmounted(() => {
  if (observer && sectionRef.value) {
    observer.unobserve(sectionRef.value)
  }
})
</script>

<style scoped src="./AboutUsMetrics.css"></style>
