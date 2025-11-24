<template>
  <section :class="['process-section', { visible: isVisible }]">
    <div class="process-section-header">
      <h2 class="process-heading">Agile Process We Follow</h2>
      <p class="process-subheading">
        We work together with our client to execute impactful product.
      </p>
    </div>
    <div class="process-steps">
      <div
        v-for="(step, index) in steps"
        :key="index"
        :class="['process-step', { visible: stepsVisible.includes(index) }]"
        :style="{
          opacity: stepsVisible.includes(index) ? 1 : 0,
          transform: stepsVisible.includes(index)
            ? 'translateY(0) scale(1)'
            : 'translateY(50px) scale(0.9)',
          transition: `all 0.8s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.2}s`
        }"
      >
        <div class="step-circle">
          <div class="step-inner-circle">
            <h3 class="step-title">{{ step.title }}</h3>
            <p class="step-description">{{ step.description }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const steps = [
  {
    title: "Plan",
    description:
      "First, Plan the task by defining the requirements and prioritizing them based on business needs.",
  },
  {
    title: "Build & Test",
    description:
      "Next, Build & Test the update, ensuring the development is done efficiently with quick testing for quality assurance.",
  },
  {
    title: "Deploy & Review",
    description:
      "Finally, Deploy & Review the changes, releasing them to the live website and collecting feedback for any future improvements.",
  },
]

const isVisible = ref(false)
const stepsVisible = ref([])

let observer = null
let element = null

onMounted(() => {
  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        isVisible.value = true
        steps.forEach((_, index) => {
          setTimeout(() => {
            stepsVisible.value = [...stepsVisible.value, index]
          }, 300 + (index * 400))
        })
      }
    },
    { threshold: 0.3 }
  )

  element = document.querySelector('.process-section')
  if (element) observer.observe(element)
})

onUnmounted(() => {
  if (element && observer) {
    observer.unobserve(element)
  }
})
</script>

<style scoped src="./ProcessSection.css"></style>
