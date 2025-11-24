<script setup>
import { watch, onMounted } from 'vue'

const props = defineProps({
  isOpen: {
    type: Boolean,
    required: true
  }
})

const emit = defineEmits(['close'])

const scriptId = 'calendly-widget-script'

watch(
  () => props.isOpen,
  (isOpen) => {
    if (isOpen && !document.getElementById(scriptId)) {
      const script = document.createElement('script')
      script.id = scriptId
      script.src = 'https://assets.calendly.com/assets/external/widget.js'
      script.async = true
      document.body.appendChild(script)
    }
  }
)

const handleClose = () => {
  emit('close')
}
</script>

<template>
  <div v-if="isOpen" class="calendly-backdrop">
    <div class="calendly-modal">
      <button class="calendly-close" @click="handleClose">✖</button>
      <iframe
        src="https://calendly.com/estonsoft-support/first-step-discussion?hide_gdpr_banner=1"
        title="Schedule a Meeting - Calendly"
        class="calendly-iframe"
        frameBorder="0"
        allowFullScreen
        loading="lazy"
        sandbox="allow-same-origin allow-scripts allow-popups allow-forms allow-modals"
        referrerPolicy="no-referrer-when-downgrade"
        allow="fullscreen; autoplay; clipboard-write"
      ></iframe>
    </div>
  </div>
</template>

<style scoped>
.calendly-backdrop {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background-color: rgba(0, 0, 0, 0.6);
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 1rem;
  width: 100%;
  height: 100%;
}

.calendly-modal {
  position: relative;
  background-color: white;
  border-radius: 12px;
  box-shadow: 0 0 15px rgba(0, 0, 0, 0.3);
  overflow: hidden;
  width: 100%;
  max-width: 1000px;
  height: 100%;
  max-height: 600px;
  margin-top: 80px;
}

.calendly-close {
  position: absolute;
  top: 12px;
  right: 16px;
  background-color: #101010;
  color: white;
  border: none;
  padding: 10px;
  border-radius: 50%;
  cursor: pointer;
  z-index: 10;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.calendly-close:hover {
  background-color: #A7F46A;
  color: #101010;
  transform: rotate(90deg);
}

.calendly-iframe {
  width: 100%;
  height: 100%;
  border: none;
}
</style>
