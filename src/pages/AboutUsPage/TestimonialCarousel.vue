<template>
  <div
    :class="['testimonial-wrapper', { visible: isVisible }]"
    :style="{
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateX(-50%) translateY(0)' : 'translateX(-50%) translateY(40px)',
      transition: 'all 1s cubic-bezier(0.4, 0, 0.2, 1)'
    }"
  >
    <div class="testimonial-header">
      <h2 class="testimonial-title">Hear from our happy user</h2>
      <p class="testimonial-subtitle">Real stories from satisfied customers who've experienced the impact of our service.</p>
    </div>
    <div :class="['testimonial-grid', { animating: cardsAnimating }]">
      <div
        v-for="(t, i) in paginated"
        :key="`${pageIndex}-${i}`"
        class="testimonial-card"
        :style="{ animationDelay: `${i * 200}ms` }"
      >
        <div class="testimonial-user">
          <img
            :src="t.image || 'example.png'"
            :alt="t.name"
            class="testimonial-img"
          />
          <div>
            <h4>{{ t.name }}</h4>
            <p>{{ t.designation }}</p>
          </div>
        </div>
        <p class="testimonial-text">{{ t.content }}</p>
      </div>
    </div>

    <div class="testimonial-dots">
      <button
        class="arrow left-arrow"
        @click="handlePageChange(Math.max(pageIndex - 1, 0))"
        :disabled="pageIndex === 0 || cardsAnimating"
      >
        <ArrowLeft />
      </button>

      <button
        v-for="idx in totalPages"
        :key="idx - 1"
        @click="handlePageChange(idx - 1)"
        :class="['dot', { active: pageIndex === idx - 1, animating: cardsAnimating }]"
        :disabled="cardsAnimating"
      />

      <button
        class="arrow right-arrow"
        @click="handlePageChange(Math.min(pageIndex + 1, totalPages - 1))"
        :disabled="pageIndex === totalPages - 1 || cardsAnimating"
      >
        <ArrowRight />
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { ArrowLeft, ArrowRight } from 'lucide-vue-next'

const pageIndex = ref(0)
const isVisible = ref(false)
const cardsAnimating = ref(false)
const testimonials = ref([])
const loading = ref(true)

let visibilityTimer = null
let animationTimer = null

// Entry animation
onMounted(() => {
  visibilityTimer = setTimeout(() => {
    isVisible.value = true
  }, 300)

  fetchTestimonials()
})

onUnmounted(() => {
  if (visibilityTimer) clearTimeout(visibilityTimer)
  if (animationTimer) clearTimeout(animationTimer)
})

const fetchTestimonials = async () => {
  try {
    const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/testimonials`, {
      headers: {
        Authorization: import.meta.env.VITE_API_TOKEN,
      },
    })

    if (!response.ok) {
      throw new Error("Failed to fetch testimonials")
    }

    const data = await response.json()
    testimonials.value = data
  } catch (error) {
    console.error("Error fetching testimonials:", error)
  } finally {
    loading.value = false
  }
}

const paginated = computed(() => {
  return testimonials.value.slice(pageIndex.value * 2, pageIndex.value * 2 + 2)
})

const totalPages = computed(() => {
  return Math.ceil(testimonials.value.length / 2)
})

const handlePageChange = (newIndex) => {
  if (newIndex !== pageIndex.value && !cardsAnimating.value) {
    cardsAnimating.value = true
    pageIndex.value = newIndex
    animationTimer = setTimeout(() => {
      cardsAnimating.value = false
    }, 600)
  }
}
</script>

<style scoped src="./TestimonialCarousel.css"></style>
