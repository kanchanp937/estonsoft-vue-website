<template>
  <section class="faq-section" id="faq">
    <!-- Left Side -->
    <div class="faq-left">
      <span class="faq-tag">FAQ</span>
      <h2 class="faq-title">Frequently Asked Questions</h2>
      <p class="faq-description">
        Have a question about our AI? Explore answers to the most common topics below, or reach out to our team directly for anything more specific.
      </p>
      <router-link to="/contact#form">
        <button class="faq-button">Contact Us</button>
      </router-link>
    </div>

    <div class="faq-right">
      <div v-for="(item, index) in faqs" :key="index" class="faq-item">
        <div class="faq-question" @click="toggleFAQ(index)">
          {{ item.question }}
          <span class="faq-toggle">
            <SquareMinus v-if="openIndex === index" :size="22" />
            <SquarePlus v-else :size="22" />
          </span>
        </div>
        <div :class="['faq-answer', { open: openIndex === index }]">
          {{ item.answer }}
        </div>
        <hr class="faq-divider" />
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { SquarePlus, SquareMinus } from 'lucide-vue-next'

const faqs = [
  {
    question: "Is the AI available 24/7?",
    answer:
      "Yes, our AI platform is accessible 24/7, ensuring consistent support, guidance, and interaction at any time—no matter where you are in the world.",
  },
  {
    question: "How does the AI chatbot work?",
    answer:
      "The chatbot leverages advanced natural language processing and machine learning models to understand your queries, interpret context, and generate relevant responses in real time.",
  },
  {
    question: "How accurate is the AI's understanding of my questions?",
    answer:
      "Our AI is trained on a vast dataset and fine-tuned for accuracy, context awareness, and intent recognition. While not perfect, it consistently delivers over 90% accuracy in general queries and continues to improve through feedback and updates.",
  },
  {
    question: "Can the AI integrate with other platforms or tools?",
    answer:
      "Yes, the AI can be integrated with various platforms such as Slack, Microsoft Teams, CRMs, help desks, and custom APIs to seamlessly fit into your existing workflows.",
  },
]

const openIndex = ref(null)
const isVisible = ref(false)

let observer = null
let element = null

const toggleFAQ = (index) => {
  openIndex.value = openIndex.value === index ? null : index
}

onMounted(() => {
  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        isVisible.value = true
      }
    },
    { threshold: 0.2 }
  )

  element = document.querySelector('.faq-section')
  if (element) observer.observe(element)
})

onUnmounted(() => {
  if (element && observer) {
    observer.unobserve(element)
  }
})
</script>

<style scoped src="./FAQSection.css"></style>
