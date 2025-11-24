<template>
  <div>
    <section id="home-section1">
      <Dashboard />
    </section>
    <section id="home-section2">
      <Alert />
    </section>

    <section id="home-section3">
      <AboutUs />
    </section>

    <section id="home-section4">
      <WhatWeDo />
    </section>

    <section id="home-section5">
      <OurWork />
    </section>

    <section id="home-section6">
      <CTAForm />
    </section>

    <section id="home-section7">
      <Footer class="home-footer" />
    </section>
  </div>
</template>

<script setup>
import AboutUs from './AboutUs.vue';
import Alert from './Alert.vue';
import Dashboard from './Dashboard.vue';
import WhatWeDo from './WhatWeDo.vue';
import OurWork from './OurWork.vue';
import CTAForm from './CTAForm.vue';
import Footer from '../../components/Footer.vue';
</script>
