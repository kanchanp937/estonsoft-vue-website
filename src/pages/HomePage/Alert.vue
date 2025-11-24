<template>
  <div class="alert-container" ref="alertRef">
    <div class="alert-item alert-group1" :class="{ animate: isVisible }">
      <div class="alert-title">
        {{ counts.customers >= 10000 ? '10k+' : Math.floor(counts.customers).toLocaleString() }}
      </div>
      <div class="alert-description">Customers trusted EstonSoft</div>
    </div>

    <div class="alert-item alert-percentage-container" :class="{ animate: isVisible }">
      <div class="alert-title">{{ `${Math.floor(counts.satisfaction)}%` }}</div>
      <div class="alert-description">Satisfaction rate from our customers.</div>
    </div>

    <div class="alert-item alert-rating-container" :class="{ animate: isVisible }">
      <div class="alert-title">{{ counts.rating.toFixed(1) }}</div>
      <div class="alert-description">Average customer ratings out of 5.00!</div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, onUnmounted } from 'vue';
import './Alert.css';

const alertRef = ref(null);
const isVisible = ref(false);
const counts = reactive({
  customers: 0,
  satisfaction: 0,
  rating: 0
});

let observer = null;

// Helper to animate count
const animateValue = (start, end, duration, setter) => {
  let startTimestamp = null;

  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    const value = start + (end - start) * progress;
    setter(parseFloat(value.toFixed(1))); // Use toFixed(1) for floats
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };

  window.requestAnimationFrame(step);
};

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            isVisible.value = true;
            animateValue(0, 10000, 2000, (val) => {
              counts.customers = val;
            });
            animateValue(0, 93, 2000, (val) => {
              counts.satisfaction = val;
            });
            animateValue(0, 4.9, 2000, (val) => {
              counts.rating = val;
            });
          }, 50);
        } else {
          isVisible.value = false;
          counts.customers = 0;
          counts.satisfaction = 0;
          counts.rating = 0;
        }
      });
    },
    {
      threshold: 0.2,
      rootMargin: '0px 0px -20px 0px'
    }
  );

  if (alertRef.value) {
    observer.observe(alertRef.value);
  }
});

onUnmounted(() => {
  if (observer && alertRef.value) {
    observer.unobserve(alertRef.value);
    observer = null;
  }
});
</script>
