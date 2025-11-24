<template>
  <div class="background-selector">
    <div
      v-for="(bg, index) in backgrounds"
      :key="index"
      :class="[
        'bg-button',
        { active: currentBg === bg },
        { visible: buttonsVisible.includes(index) }
      ]"
      :style="{
        top: positions.top[index],
        left: positions.left[index],
        opacity: buttonsVisible.includes(index) ? (currentBg === bg ? 1 : 0.8) : 0,
        transform: buttonsVisible.includes(index)
          ? 'scale(1) rotate(-0.1deg)'
          : 'scale(0.5) rotate(-0.1deg)',
        transition: `all 0.5s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s`
      }"
      @click="$emit('update:currentBg', bg)"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const props = defineProps({
  backgrounds: {
    type: Array,
    required: true
  },
  currentBg: {
    type: String,
    required: true
  }
});

defineEmits(['update:currentBg']);

const buttonsVisible = ref([]);

const positions = {
  top: ['432.42px', '432.48px', '432.55px', '432.61px'],
  left: ['206.16px', '246.16px', '286.16px', '326.16px']
};

onMounted(() => {
  props.backgrounds.forEach((_, index) => {
    setTimeout(() => {
      buttonsVisible.value.push(index);
    }, 1500 + (index * 200)); // Staggered animation after main hero loads
  });
});
</script>

<style scoped>
/* Background Selector */
.background-selector {
  position: relative;
  margin-left: 5px;
  margin-bottom: 15px;
}

.bg-button {
  position: absolute;
  width: 32px;
  height: 6px;
  transform: rotate(-0.1deg);
  border-radius: 30px;
  cursor: pointer;
  background-color: rgba(255, 255, 255, 0.6);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  opacity: 0.8;
}

.bg-button:hover {
  background-color: rgba(255, 255, 255, 0.9);
  transform: rotate(-0.1deg) scale(1.2) translateY(-2px);
  box-shadow: 0 4px 12px rgba(255, 255, 255, 0.4);
  opacity: 1;
}

.bg-button.active {
  background-color: rgba(167, 244, 106, 1);
  box-shadow: 0 0 12px rgba(167, 244, 106, 0.6);
  opacity: 1;
  animation: activePulse 2s ease-in-out infinite;
}

@keyframes activePulse {
  0%, 100% {
    transform: rotate(-0.1deg) scale(1);
    box-shadow: 0 0 12px rgba(167, 244, 106, 0.6);
  }
  50% {
    transform: rotate(-0.1deg) scale(1.1);
    box-shadow: 0 0 16px rgba(167, 244, 106, 0.8);
  }
}

.bg-button.active:hover {
  background-color: rgba(167, 244, 106, 1);
  transform: rotate(-0.1deg) scale(1.3) translateY(-3px);
  box-shadow: 0 6px 20px rgba(167, 244, 106, 0.5);
}

/* Mobile-Specific Styles */
@media screen and (max-width: 768px) {
  .background-selector {
    margin: 1rem 0;
    display: flex;
    gap: 12px;
    justify-content: flex-start;
    padding: 16px;
  }

  .bg-button {
    position: relative;
    top: auto !important;
    left: auto !important;
    transform: none;
    width: 16px;
    height: 3px;
  }
}
</style>
