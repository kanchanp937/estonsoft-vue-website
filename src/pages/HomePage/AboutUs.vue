<template>
  <div class="about-us" :class="{ 'fade-in': isVisible }">
    <!-- Decorative Ellipses -->
    <div class="ellipse ellipse-21" />
    <div class="ellipse ellipse-19" />

    <!-- Header Section -->
    <div class="about-us-header" :class="{ 'animate-slide-up': isVisible }">
      <h2 class="about-us-title" :class="{ 'animate-slide-up delay-200': isVisible }">
        Delivering tech solutions
      </h2>
      <p class="about-us-subtext" :class="{ 'animate-slide-up delay-400': isVisible }">
        We are a team of 20+ who are passionate about making the world a better place.
      </p>
    </div>

    <!-- Main Image Block -->
    <div class="main-image-block" :class="{ 'animate-scale-up delay-600': isVisible }">
      <div class="image-overlay" />
      <span class="badge" :class="{ 'animate-fade-in delay-800': isVisible }">
        Ready for future
      </span>
      <h3 class="overlay-title" :class="{ 'animate-slide-up delay-1000': isVisible }">
        Leveraging tech to drive a better IT experience
      </h3>
      <RouterLink to="/portfolio#ourportfolios">
        <button class="cta-button-about-us" :class="{ 'animate-slide-up delay-1200': isVisible }">
          See Incredible Work <ArrowUpRight :size="24" />
        </button>
      </RouterLink>
    </div>

    <!-- Cards -->
    <div class="about-us-cards" :class="{ 'animate-fade-in delay-800': isVisible }">
      <div class="card card-blog" :class="{ 'animate-slide-up delay-1000': isVisible }">
        <p class="card-text">We have share our journey and some story</p>
        <div class="card-button">
          <RouterLink to="/blogs#blog-hero" style="color: inherit">
            Read our blog <ArrowUpRight :size="24" />
          </RouterLink>
        </div>
      </div>

      <div class="card card-workflow" :class="{ 'animate-slide-up delay-1200': isVisible }">
        <p class="card-text">
          It's a must to that we would like to share our workflow to believe you
        </p>
        <div class="card-button">
          <RouterLink to="/portfolio#portfolio-hero" style="color: inherit">
            See our workflow <ArrowUpRight :size="24" />
          </RouterLink>
        </div>
      </div>

      <div class="card card-expert" :class="{ 'animate-slide-up delay-1400': isVisible }">
        <p class="card-text">
          2,000+ our team members around the world who create incredible and amazing projects
        </p>
        <button
          class="card-button"
          @click="isCalendlyOpen = true"
          style="background: none; border: none; cursor: pointer"
        >
          Meet Our Expert <ArrowUpRight :size="24" />
        </button>
      </div>
    </div>

    <!-- Calendly Modal -->
    <CalendlyModal
      :isOpen="isCalendlyOpen"
      @close="isCalendlyOpen = false"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { RouterLink } from 'vue-router';
import { ArrowUpRight } from 'lucide-vue-next';
import './AboutUs.css';
import CalendlyModal from '../../components/CalendlyModal.vue';

const isCalendlyOpen = ref(false);
const isVisible = ref(false);
let timer = null;

onMounted(() => {
  timer = setTimeout(() => {
    isVisible.value = true;
  }, 100);
});

onUnmounted(() => {
  if (timer) {
    clearTimeout(timer);
  }
});
</script>
