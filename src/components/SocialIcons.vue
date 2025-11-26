<template>
  <div :class="['social-icons', direction === 'column' ? 'social-column' : 'social-row']">
    <a
      href="https://www.facebook.com/profile.php?id=61572364133399"
      target="_blank"
      rel="noopener noreferrer"
      class="social-link"
      aria-label="Facebook"
      :style="{ color: finalColor }"
    >
      <Facebook />
    </a>

    <a
      href="https://x.com/Estonsoft"
      target="_blank"
      rel="noopener noreferrer"
      class="social-link"
      aria-label="Twitter"
      :style="{ color: finalColor }"
    >
      <Twitter />
    </a>

    <a
      href="https://www.instagram.com/estonsoft/"
      target="_blank"
      rel="noopener noreferrer"
      class="social-link"
      aria-label="Instagram"
      :style="{ color: finalColor }"
    >
      <Instagram />
    </a>

    <a
      href="https://www.linkedin.com/company/estonsoftpvtltd"
      target="_blank"
      rel="noopener noreferrer"
      class="social-link"
      aria-label="Linkedin"
      :style="{ color: finalColor }"
    >
      <Linkedin />
    </a>

    <a
      href="https://wa.me/+919201480055"
      target="_blank"
      rel="noopener noreferrer"
      class="social-link"
      aria-label="Whatsapp"
      :style="{ color: finalColor }"
    >
      <MessageCircle />
    </a>

    <a
      href="tel:0731-4105104"
      class="social-link"
      aria-label="Phone"
      :style="{ color: finalColor }"
    >
      <Phone />
    </a>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { Facebook, Twitter, Instagram, Linkedin, MessageCircle, Phone } from 'lucide-vue-next'

const props = defineProps({
  direction: {
    type: String,
    default: 'row'
  },
  iconColor: {
    type: String,
    default: null
  }
})

const useIconColorByBackground = () => {
  const iconColor = ref('black')

  const calculateBrightness = () => {
    if (typeof window === 'undefined') return
    const bg = getComputedStyle(document.body).backgroundColor
    const rgb = bg.match(/\d+/g)?.map(Number)

    if (!rgb || rgb.length < 3) return

    const brightness = (rgb[0] * 299 + rgb[1] * 587 + rgb[2] * 114) / 1000
    iconColor.value = brightness > 125 ? 'black' : 'white'
  }

  onMounted(() => {
    calculateBrightness()
    window.addEventListener('resize', calculateBrightness)
  })

  onUnmounted(() => {
    window.removeEventListener('resize', calculateBrightness)
  })

  return iconColor
}

const fallbackColor = useIconColorByBackground()
const finalColor = computed(() => props.iconColor || fallbackColor.value)
</script>

<style scoped>
.social-icons {
  display: flex;
  gap: 12px;
  align-items: center;
  z-index: 10;
}

.social-row {
  flex-direction: row;
}

.social-column {
  flex-direction: column;
}

.social-link {
  color: inherit;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  text-decoration: none;
}

.social-link :deep(svg) {
  width: 20px;
  height: 20px;
  stroke-width: 2;
}

.social-link:hover {
  opacity: 0.7;
  transform: scale(1.1);
}

/* Tablet styles */
@media screen and (max-width: 768px) and (min-width: 481px) {
  .social-icons {
    gap: 6px;
  }

  .social-link {
    width: 32px;
    height: 32px;
  }

  .social-link :deep(svg) {
    width: 16px;
    height: 16px;
  }
}

/* Mobile-Specific Styles */
@media screen and (max-width: 480px) {
  .social-icons {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .social-column {
    flex-direction: column;
  }

  .social-link {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    padding: 4px;
  }

  .social-link :deep(svg) {
    width: 20px;
    height: 20px;
    color: #fff;
  }

  .social-link:hover {
    color: #A7F46A;
  }

  .social-link:hover :deep(svg) {
    color: #A7F46A;
  }
}
</style>
