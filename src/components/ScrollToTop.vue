<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { ChevronUp } from 'lucide-vue-next'
import CalendlyModal from './CalendlyModal.vue'

const isVisible = ref(false)
const isCalendlyOpen = ref(false)

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const toggleVisibility = () => {
  isVisible.value = window.pageYOffset > 300
}

onMounted(() => {
  window.addEventListener('scroll', toggleVisibility)
})

onUnmounted(() => {
  window.removeEventListener('scroll', toggleVisibility)
})

watch(isCalendlyOpen, (newVal) => {
  document.body.style.overflow = newVal ? 'hidden' : 'auto'
})
</script>

<template>
  <div class="scroll-to-top-container">
    <div v-if="!isCalendlyOpen" class="button-group">
      <button class="schedule-btn" @click="isCalendlyOpen = true">
        Schedule a meeting
      </button>
      <button v-if="isVisible" class="scroll-btn" @click="scrollToTop">
        <ChevronUp :size="24" />
      </button>
    </div>
  </div>
  <CalendlyModal :is-open="isCalendlyOpen" @close="isCalendlyOpen = false" />
</template>

<style scoped>
.scroll-to-top-container {
  position: fixed;
  bottom: 32px;
  right: 32px;
  z-index: 99;
}

.button-group {
  display: flex;
  align-items: center;
  gap: 12px;
}

.schedule-btn {
  background-color: #A7F46A;
  color: black;
  font-weight: bold;
  font-size: 1.3rem;
  height: 50px;
  padding: 0 1.5rem;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.schedule-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(167, 244, 106, 0.2);
}

.scroll-btn {
  height: 50px;
  width: 50px;
  background-color: #A7F46A;
  color: #000;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.scroll-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(167, 244, 106, 0.2);
}
</style>
