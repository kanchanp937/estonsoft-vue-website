<script setup>
import ContactUsHero from './ContactUsHero.vue';
import ContactDetailsSection from './ContactDetailsSection.vue';
import LocationSection from './LocationSection.vue';
import Footer from '../../components/Footer.vue';
</script>

<template>
  <div>
    <section id="contact-section1">
      <ContactUsHero />
    </section>
    <section id="contact-section2">
      <ContactDetailsSection />
    </section>
    <section id="contact-section3">
      <LocationSection />
    </section>
    <section id="contact-section4">
      <Footer />
    </section>
  </div>
</template>
