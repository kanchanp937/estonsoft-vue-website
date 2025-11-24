<template>
  <div class="aboutusfaq-wrapper">
    <div class="faq-left">
      <h2 class="faq-heading">Get the answer you need</h2>
      <p class="faq-subtext">
        Our FAQs cover everything from setup to troubleshooting. Find the
        information you need here.
      </p>
      <div class="faq-card">
        <h3>Have more question?</h3>
        <p>
          We're here to help! Find answers or reach out to our team for
          assistance.
        </p>
        <router-link to="/contact#form">
          <button class="faq-contact-button">Contact us</button>
        </router-link>
      </div>
    </div>

    <div class="faq-right">
      <div v-for="(faq, index) in faqs" :key="index" class="faq-item">
        <div class="faq-question" @click="toggleFAQ(index)">
          {{ faq.question }}
          <span class="faq-icon">
            <SquareMinus v-if="openIndex === index" :size="22" />
            <SquarePlus v-else :size="22" />
          </span>
        </div>
        <div :class="['faq-answer', { open: openIndex === index }]">
          {{ faq.answer }}
        </div>
        <hr class="faq-divider" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { SquarePlus, SquareMinus } from 'lucide-vue-next'

const faqs = [
  {
    question: "Is the AI available 24/7 ?",
    answer:
      "Yes, our AI is available 24/7 to assist you with your queries and support needs.",
  },
  {
    question: "How does the AI chatbot work?",
    answer:
      "Our AI chatbot uses advanced natural language processing to understand and respond to your questions.",
  },
  {
    question: "How accurate is the AI's understanding of my questions?",
    answer:
      "The AI is highly accurate for common queries. It continuously learns and improves with usage.",
  },
  {
    question: "Can the AI integrate with other platforms or tools?",
    answer:
      "Yes, the AI can integrate with a variety of third-party platforms via APIs.",
  },
  {
    question: "What happens if the AI doesn't understand my query?",
    answer:
      "If the AI can't understand your question, it will suggest contacting support or rephrasing the query.",
  },
]

const openIndex = ref(null)

const toggleFAQ = (index) => {
  openIndex.value = openIndex.value === index ? null : index
}
</script>

<style scoped src="./AboutUsFAQ.css"></style>
