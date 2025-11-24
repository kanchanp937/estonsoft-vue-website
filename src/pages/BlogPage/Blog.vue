<script setup>
import BlogHero from './BlogHero.vue';
import OurBlogs from './OurBlogs.vue';
import LatestPosts from './LatestPosts.vue';
import LeaveComment from '../../components/LeaveComment.vue';
import Footer from '../../components/Footer.vue';
</script>

<template>
  <div>
    <section id="blogs-section1">
      <BlogHero />
    </section>
    <section id="blogs-section2">
      <OurBlogs />
    </section>
    <section id="blogs-section3">
      <LatestPosts />
    </section>
    <section id="blogs-section4">
      <LeaveComment />
    </section>
    <section id="blogs-section5">
      <Footer />
    </section>
  </div>
</template>
