<script setup>
import PortfolioHero from './PortfolioHero.vue';
import LeaveComment from '../../components/LeaveComment.vue';
import OurPortfolios from './OurPortfolios.vue';
import Footer from '../../components/Footer.vue';
</script>

<template>
  <div>
    <section id="portfolio-section1">
      <PortfolioHero />
    </section>
    <section id="portfolio-section2">
      <OurPortfolios />
    </section>
    <section id="portfolio-section3">
      <LeaveComment />
    </section>
    <section id="portfolio-section4">
      <Footer />
    </section>
  </div>
</template>
