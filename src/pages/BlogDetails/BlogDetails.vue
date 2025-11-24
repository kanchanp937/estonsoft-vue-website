<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, RouterLink } from 'vue-router';
import Footer from '../../components/Footer.vue';
import './BlogDetails.css';

const route = useRoute();
const blog = ref(null);
const loading = ref(true);

onMounted(async () => {
  const id = route.params.id;

  try {
    loading.value = true;
    const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/blogs/${id}`, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': import.meta.env.VITE_API_TOKEN,
      },
    });

    if (!response.ok) throw new Error('Blog not found');
    const data = await response.json();
    blog.value = data;
  } catch (error) {
    console.error('Error fetching blog:', error);
    blog.value = null;
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <div>
    <div v-if="loading" class="text-center py-10">Loading...</div>
    <div v-else-if="!blog" class="text-center text-red-500 py-10">Blog not found.</div>
    <template v-else>
      <div class="blog-details-container">
        <RouterLink to="/blogs" class="back-to-blogs">← Back to Blogs</RouterLink>

        <img
          :src="blog.image || 'https://via.placeholder.com/1200x600'"
          :alt="blog.title"
          class="blog-details-image"
        />

        <h1 class="blog-details-title animate-slide-up">{{ blog.title }}</h1>
        <p class="blog-details-paragraph animate-fade-in">{{ blog.paragraph }}</p>

        <div
          class="blog-details-content animate-fade-in"
          v-html="blog.content"
        />

        <div class="blog-details-meta sticky-meta">
          Author: {{ blog.authorName }}
        </div>
      </div>
      <Footer />
    </template>
  </div>
</template>
