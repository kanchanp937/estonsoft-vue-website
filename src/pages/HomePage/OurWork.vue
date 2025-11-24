<template>
  <section class="our-work-section">
    <div class="container">
      <!-- Header -->
      <div class="header-section">
        <div class="header-content">
          <h2 class="main-title">
            Explore What <br /> We Have Done
          </h2>
          <p class="main-description">
            Decisioning platforms can help you make decisions faster than ever before—and often with less effort—by giving you access to all of your current data in one place so that it's easy to find what you need when it's needed most!
          </p>
        </div>

        <button class="see-work-btn">
          <span class="see-work-text">See Our Work</span>
          <ArrowUpRight class="see-work-icon" />
          <div class="see-work-underline" />
        </button>
      </div>

      <!-- Projects Grid -->
      <div class="projects-grid">
        <ProjectCard
          v-for="project in projects"
          :key="project.id"
          :project="project"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
import { ArrowUpRight } from 'lucide-vue-next';
import './OurWork.css';
import fitness1 from '../../assets/fitness1.png';
import FitnessMinImg from '../../assets/fitnessWhatsApp.png';
import matremony from '../../assets/matremony.png';
import munchi from '../../assets/munchi.png';
import image4 from '../../assets/image 4.png';
import newsMinImg from '../../assets/news1 1.png';
import matremonyMinImg from '../../assets/matremonyWhatsApp.png';
import munichMinImg from '../../assets/munich 1.png';
import ProjectCard from './ProjectCard.vue';

const projects = [
  {
    id: 1,
    title: 'App for Training for real people with real goal',
    description: 'Fit Theorem offers high-energy group workouts, mindset coaching, and nutrition guidance for all fitness levels — in-studio or at-home.',
    image: fitness1,
    overlayImage: FitnessMinImg,
    overlayHeight: 'overlayImage-height-1',
    category: 'Health & Fitness',
    height: 'project-height-1',
    url: 'https://fittheorem.com/'
  },
  {
    id: 2,
    title: 'Official app of Prothom Alo English to provide readers with news on the go',
    description: 'Stay updated with breaking news, trending stories, and multimedia content from Bangladesh and around the world — anytime, anywhere.',
    image: image4,
    overlayImage: newsMinImg,
    overlayHeight: 'overlayImage-height-2',
    category: 'News & Media',
    height: 'project-height-2',
    url: 'https://en.prothomalo.com/'
  },
  {
    id: 3,
    title: 'The official Srilankan Matrimony app Mangal Yojna',
    description: 'A trusted platform for Sri Lankan brides and grooms to find compatible, verified partners for meaningful, marriage-focused relationships.',
    image: matremony,
    overlayImage: matremonyMinImg,
    overlayHeight: 'overlayImage-height-3',
    category: 'Social & Lifestyle',
    height: 'project-height-3',
    url: 'https://www.srilankanmatrimony.com/'
  },
  {
    id: 4,
    title: 'CityMaps2Go Offline Maps',
    description: 'GPS-enabled offline maps with attractions, restaurants, and tips — perfect for exploring Munich without internet or roaming charges.',
    image: munchi,
    overlayImage: munichMinImg,
    overlayHeight: 'overlayImage-height-4',
    category: 'Travel & Navigation',
    height: 'project-height-4',
    url: 'https://play.google.com/store/apps/details?id=com.ulmon.android.playmunich&hl=en_IN&pli=1'
  }
];
</script>
