<script setup>
import { ref } from 'vue';
import DashboardHeader from '../../components/DashboardHeader.vue';
import '../../styles/commonHero.css';

const activeLink = ref('#contact');
</script>

<template>
  <div id="contact-hero" class="hero-container contact-hero-container">
    <DashboardHeader :activeLink="activeLink" @update:activeLink="activeLink = $event" />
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
          Let's Connect and Create Something Great
        </div>
      </div>
      <div class="hero-content">
        <h1 class="hero-heading">Get in Touch</h1>
        <p class="hero-paragraph">
          We're Just a Message Away — Let's Connect, Collaborate, and Create Something Truly Meaningful Together
        </p>
      </div>
    </div>
  </div>
</template>
