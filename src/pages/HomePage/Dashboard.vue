<template>
  <div
    class="home-dashboard-container attractive-bg"
    :class="{ visible: isVisible }"
    id="home"
    :style="{
      backgroundImage: `url(${bgImage}), linear-gradient(270deg, rgba(0, 0, 0, 0.0001) 0%, #161C2D 99.54%)`,
      backgroundBlendMode: 'multiply',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'scale(1) translateY(0)' : 'scale(0.98) translateY(30px)',
      transition: 'all 1s cubic-bezier(0.4, 0, 0.2, 1)'
    }"
  >
    <DashboardHeader
      :activeLink="activeLink"
      :setActiveLink="setActiveLink"
      :iconColor="iconColor"
    />

    <div class="highlight-wrapper">
      <div class="vector-highlight">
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

      <div class="highlight-text">
        World best consulting firm
      </div>
    </div>

    <div class="hero-content">
      <h1 class="hero-heading">
        Unlock your ideas with <br />
        Estonsoft's <br />
        transformative solutions.
      </h1>
      <RouterLink to="/contact#form">
        <button class="cta-button">
          <span>Get in Touch</span>
          <span class="arrow-icon">↗</span>
        </button>
      </RouterLink>
    </div>
    <BackgroundSelector
      :backgrounds="backgrounds"
      :currentBg="bgImage"
      :onChange="setBgImage"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { RouterLink } from 'vue-router';
import './Dashboard.css';
import { useBackgroundImageBrightness } from '../../composables/useBackgroundImageBrightness';
import BG from '../../assets/BG.png';
import BG2 from '../../assets/BG2.png';
import BG3 from '../../assets/BG3.png';
import BG4 from '../../assets/BG4.png';
import DashboardHeader from '../../components/DashboardHeader.vue';
import BackgroundSelector from '../../components/BackgroundSelector.vue';

const backgrounds = [BG, BG2, BG3, BG4];
const activeLink = ref('#home');
const bgImage = ref(BG);
const isVisible = ref(false);
const iconColor = useBackgroundImageBrightness(bgImage);

let bgInterval = null;
let visibilityTimer = null;

const setActiveLink = (link) => {
  activeLink.value = link;
};

const setBgImage = (image) => {
  bgImage.value = image;
};

// Entry animation
onMounted(() => {
  visibilityTimer = setTimeout(() => {
    isVisible.value = true;
  }, 200);

  // Preload all background images
  backgrounds.forEach(src => {
    const img = new window.Image();
    img.src = src;
  });

  // Automatically change background every 5 seconds
  let idx = backgrounds.indexOf(bgImage.value);
  bgInterval = setInterval(() => {
    idx = (idx + 1) % backgrounds.length;
    bgImage.value = backgrounds[idx];
  }, 5000);
});

onUnmounted(() => {
  if (visibilityTimer) {
    clearTimeout(visibilityTimer);
  }
  if (bgInterval) {
    clearInterval(bgInterval);
  }
});
</script>
