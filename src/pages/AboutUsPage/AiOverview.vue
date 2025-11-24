<template>
  <section class="ai-overview-container">
    <div class="ai-overview-header">
      <h2 class="section-title">What defines us</h2>
      <p class="section-subtitle">
        Explore our origin, our guiding principles, and the future we're building in the world of AI.
      </p>
    </div>
    <div class="text-section">
      <div class="tabs">
        <button
          :class="['tab', { active: activeTab === 'purpose' }]"
          @click="activeTab = 'purpose'"
        >
          Our purpose
        </button>
        <button
          :class="['tab', { active: activeTab === 'journey' }]"
          @click="activeTab = 'journey'"
        >
          Our journey
        </button>
        <button
          :class="['tab', { active: activeTab === 'promise' }]"
          @click="activeTab = 'promise'"
        >
          Our promise
        </button>
      </div>
    </div>

    <div class="content-section">
      <template v-if="isMobile">
        <div class="info">
          <component :is="renderContent()" />
        </div>
        <div class="features">
          <ul>
            <li>Human-like Conversations</li>
            <li>Seamless Interaction</li>
            <li>Real-Time Response</li>
            <li>Multilingual Fluency</li>
            <li>Robust Security & Privacy</li>
          </ul>
          <router-link to="/contact#form">
            <button class="trial-button">Start free trial</button>
          </router-link>
        </div>
      </template>
      <template v-else>
        <div class="features">
          <ul>
            <li>Human-like Conversations</li>
            <li>Seamless Interaction</li>
            <li>Real-Time Response</li>
            <li>Multilingual Fluency</li>
            <li>Robust Security & Privacy</li>
          </ul>
          <router-link to="/contact#form">
            <button class="trial-button">Start free trial</button>
          </router-link>
        </div>
        <div class="info">
          <component :is="renderContent()" />
        </div>
      </template>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted, h } from 'vue'

const activeTab = ref('purpose')
const isMobile = ref(window.innerWidth <= 480)

const renderContent = () => {
  if (activeTab.value === 'purpose') {
    return () => h('div', [
      h('h3', 'Empowering the world through responsible AI'),
      h('p', 'At the core of our vision is a belief that artificial intelligence should be a force for good — a tool that enhances human potential, not replaces it. Our purpose is to create AI systems that are trustworthy, intuitive, and aligned with human values.'),
      h('p', 'We focus on building intelligent interfaces that not only understand natural language, but also context, nuance, and emotion. Our technology is designed to bridge gaps between people, languages, and cultures — driving better communication at global scale.'),
      h('p', 'By placing empathy and ethics at the forefront of our development, we aim to redefine how people engage with machines and with each other.')
    ])
  } else if (activeTab.value === 'journey') {
    return () => h('div', [
      h('h3', 'From a single idea to global impact'),
      h('p', 'Our journey began with a question: "What if AI could truly understand us?" That curiosity sparked a relentless pursuit of innovation — from early prototypes to today\'s large-scale, production-ready systems.'),
      h('p', 'Over the years, we\'ve collaborated with researchers, partnered with businesses, and listened to millions of users. These experiences shaped our approach, taught us humility, and helped us fine-tune AI that feels not just smart — but genuinely helpful.'),
      h('p', 'Today, our solutions power customer support, education, healthcare, finance, and more — transforming how industries operate and how people connect.')
    ])
  } else if (activeTab.value === 'promise') {
    return () => h('div', [
      h('h3', 'Our commitment: innovation with integrity'),
      h('p', 'We are committed to developing AI that earns your trust. That means being transparent about how our systems work, vigilant about privacy, and proactive in addressing bias or misuse.'),
      h('p', 'Our promise is to always put users first — designing systems that are accessible, inclusive, and secure by default. Whether you\'re a startup or a global enterprise, we ensure that our technology adapts to your needs without compromising safety or ethics.'),
      h('p', 'Innovation is nothing without responsibility. That\'s why we don\'t just aim to lead the AI revolution — we aim to lead it responsibly.')
    ])
  }
  return () => null
}

const handleResize = () => {
  isMobile.value = window.innerWidth <= 480
}

onMounted(() => {
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
})
</script>

<style scoped src="./AiOverview.css"></style>
