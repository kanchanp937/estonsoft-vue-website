<template>
  <section class="newsletter-section">
    <div class="newsletter-bg" />

    <div class="newsletter-content">
      <span class="newsletter-label">NEWSLETTER</span>
      <h2 class="newsletter-title">Join Our Newsletters</h2>
      <p class="newsletter-description">
        Stay up to date with the latest news, insights, and updates from our team. Subscribe to our newsletter and never miss out on important announcements, tech trends, and exclusive offers!
      </p>

      <form @submit.prevent="handleSubmit" class="newsletter-form">
        <input
          type="email"
          placeholder="Enter your email"
          class="newsletter-input"
          v-model="email"
          required
        />
        <button
          type="submit"
          class="newsletter-button"
          :disabled="isSubmitting"
        >
          {{ isSubmitting ? 'Joining...' : 'Join' }}
        </button>
        <div v-if="responseMessage" class="newsletter-response">
          {{ responseMessage }}
        </div>
      </form>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import emailjs from 'emailjs-com'

const email = ref('')
const responseMessage = ref('')
const isSubmitting = ref(false)

const handleSubmit = async () => {
  isSubmitting.value = true

  try {
    const result = await emailjs.send(
      'service_ur805bv',
      'template_n3ietlx',
      {
        email: email.value,
        message: 'join request to our newsletter',
        name: 'Newsletter Subscriber',
      },
      'k9DON1QOURsc2jBsy'
    )

    if (result.status === 200) {
      responseMessage.value = 'Thanks for joining our newsletter!'
      email.value = ''
    } else {
      responseMessage.value = 'Something went wrong. Please try again.'
    }
  } catch (error) {
    console.error('EmailJS Error:', error)
    responseMessage.value = 'Failed to subscribe. Please try again.'
  } finally {
    isSubmitting.value = false

    // Hide the response message after 5 seconds
    setTimeout(() => {
      responseMessage.value = ''
    }, 5000)
  }
}
</script>

<style scoped src="./NewsletterSection.css"></style>
