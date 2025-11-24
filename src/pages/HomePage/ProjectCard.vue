<template>
  <div class="project-card" :class="project.height">
    <div class="card-inner">
      <!-- Front of card - Image -->
      <div class="card-front">
        <!-- Large background image -->
        <img
          :src="project.image"
          :alt="project.title"
          class="main-image"
        />

        <!-- Small overlay image -->
        <div class="overlay-image" :class="project.overlayHeight">
          <img
            :src="project.overlayImage"
            :alt="`${project.title} preview`"
            class="overlay-img"
          />
        </div>

        <div class="image-gradient" />
        <div class="category-badge">
          <span class="category-text">
            {{ project.category }}
          </span>
        </div>
      </div>

      <!-- Back of card - Details -->
      <div class="card-back">
        <div class="card-content">
          <span class="category-badge-back">
            {{ project.category }}
          </span>
          <h3 class="project-title">
            {{ project.title }}
          </h3>
          <p class="project-description">
            {{ project.description }}
          </p>
        </div>

        <button
          class="view-details-btn"
          @click="openProject"
        >
          <span class="btn-text">View Details</span>
          <ArrowUpRight class="btn-icon" />
          <div class="btn-underline" />
        </button>
      </div>
    </div>

    <!-- Title below the card -->
    <div class="card-title-below">
      <h3 class="project-title-below">
        {{ project.title }}
      </h3>

      <!-- View Details Button -->
      <button
        class="view-details-btn-below"
        @click="openProject"
      >
        <span class="btn-text-below">View Details</span>
        <ArrowUpRight class="btn-icon-below" />
      </button>
    </div>
  </div>
</template>

<script setup>
import { ArrowUpRight } from 'lucide-vue-next';

const props = defineProps({
  project: {
    type: Object,
    required: true
  }
});

const openProject = () => {
  window.open(props.project.url, '_blank');
};
</script>
