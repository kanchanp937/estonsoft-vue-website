<template>
  <section class="what-we-do">
    <div class="header">
      <h2>What We Do</h2>
      <p>We work together with our clients to build the future.</p>
    </div>

    <div class="features-grid">
      <div
        v-for="(item, index) in serviceData"
        :key="index"
        class="feature-card"
        ref="cardRefs"
      >
        <div class="icon-wrapper">
          <div class="icon-bg" />
          <img :src="item.icon" :alt="item.title" class="icon" />
        </div>
        <div class="text-content">
          <h3>{{ item.title }}</h3>
          <p>{{ item.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import './WhatWeDo.css';
import MobileDevelopment from '../../assets/MobileDevelopment.svg';
import WebDevelopment from '../../assets/WebDevelopment.svg';
import CloudServices from '../../assets/CloudServices.svg';
import qualityAssurance from '../../assets/quality-assurance.svg';
import salesforce from '../../assets/sales-force_17645757.svg';
import DevOpsIcon from '../../assets/Devops.svg';

const serviceData = [
  {
    title: 'Mobile Development',
    description: 'Mobile apps offer a wide range of benefits to customers, enhancing their overall experience and providing convenience, accessibility, and value. Here are some key benefits that mobile apps bring to customers',
    icon: MobileDevelopment,
    isSvg: false,
    top: '184px',
    left: '166.35px'
  },
  {
    title: 'Web Development',
    description: 'Web apps offer customers a flexible, accessible, and user-friendly platform for accessing services, information, and functionality over the internet. By leveraging the capabilities of web technologies.',
    icon: WebDevelopment,
    isSvg: false,
    top: '184px',
    left: '822.9px'
  },
  {
    title: 'Cloud Services',
    description: 'Mobile apps offer a wide range of benefits to customers, enhancing their overall experience and providing convenience, accessibility, and value. Here are some key benefits that mobile apps bring to customers',
    icon: CloudServices,
    isSvg: false,
    top: '408px',
    left: '166.35px'
  },
  {
    title: 'Quality Assurance',
    description: 'Web apps offer customers a flexible, accessible, and user-friendly platform for accessing services, information, and functionality over the internet. By leveraging the capabilities of web technologies.',
    icon: qualityAssurance,
    isSvg: false
  },
  {
    title: 'SalesForce Solution',
    description: 'Mobile apps offer a wide range of benefits to customers, enhancing their overall experience and providing convenience, accessibility, and value. Here are some key benefits that mobile apps bring to customers',
    icon: salesforce,
    isSvg: false,
    top: '632px',
    left: '166.35px'
  },
  {
    title: 'CI/CD Devops',
    description: 'Web apps offer customers a flexible, accessible, and user-friendly platform for accessing services, information, and functionality over the internet. By leveraging the capabilities of web technologies.',
    icon: DevOpsIcon,
    isSvg: false,
    top: '632px',
    left: '822.9px'
  }
];

const cardRefs = ref([]);
let observer = null;

onMounted(() => {
  observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      } else {
        entry.target.classList.remove('show');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '-50px'
  });

  cardRefs.value.forEach(card => {
    if (card) {
      observer.observe(card);
      card.classList.add('hidden');
    }
  });
});

onUnmounted(() => {
  if (observer) {
    cardRefs.value.forEach(card => {
      if (card) {
        observer.unobserve(card);
      }
    });
    observer = null;
  }
});
</script>
