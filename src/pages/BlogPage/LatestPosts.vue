<script setup>
import { ArrowRight } from 'lucide-vue-next';
import BlogPost1 from '../../assets/BlogPost1.png';
import BlogPost2 from '../../assets/BlogPost2.png';
import BlogPost3 from '../../assets/BlogPost3.png';
import BlogPost4 from '../../assets/BlogPost4.png';
import BlogPost5 from '../../assets/BlogPost5.png';
import BlogPost6 from '../../assets/BlogPost6.png';
import './LatestPosts.css';

const posts = [
  {
    title: "Unlock the Power of Cloud with Estonsoft",
    description: "Looking to elevate your business with secure, scalable, and reliable cloud solution?Estonsoft has you covered!",
    image: BlogPost1,
  },
  {
    title: "Unlock the Power of Cloud with Estonsoft",
    description: "Looking to elevate your business with secure, scalable, and reliable cloud solution? Estonsoft has you covered!",
    image: BlogPost2,
  },
  {
    title: "Unlock the Power of Cloud with Estonsoft",
    description: "Looking to elevate your business with secure, scalable, and reliable cloud solution? Estonsoft has you covered!",
    image: BlogPost3,
  },
  {
    title: "Unlock the Power of Cloud with Estonsoft",
    description: "Looking to elevate your business with secure, scalable, and reliable cloud solution? Estonsoft has you covered!",
    image: BlogPost4,
  },
  {
    title: "Unlock the Power of Cloud with Estonsoft",
    description: "Looking to elevate your business with secure, scalable, and reliable cloud solution? Estonsoft has you covered!",
    image: BlogPost5,
  },
  {
    title: "Unlock the Power of Cloud with Estonsoft",
    description: "Looking to elevate your business with secure, scalable, and reliable cloud solution? Estonsoft has you covered!",
    image: BlogPost6,
  },
];
</script>

<template>
  <section class="latest-posts-section">
    <div class="latest-posts-container">
      <h2 class="section-title">Latest Post</h2>
      <div class="posts-grid">
        <div v-for="(post, index) in posts" :key="index" class="post-card">
          <img :src="post.image" :alt="post.title" class="post-image" />
          <div class="post-content">
            <h3 class="post-title">{{ post.title }}</h3>
            <p class="post-description">{{ post.description }}</p>
            <button class="post-button">
              Read More <ArrowRight :size="16" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
