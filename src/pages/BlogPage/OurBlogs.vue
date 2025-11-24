<script setup>
import { ref, onMounted } from 'vue';
import { RouterLink } from 'vue-router';
import { ArrowRight } from 'lucide-vue-next';
import './OurBlogs.css';

const blogs = ref([]);

onMounted(async () => {
  try {
    const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/blogs`, {
      headers: {
        Accept: "application/json",
        Authorization: import.meta.env.VITE_API_TOKEN,
      },
    });

    const data = await response.json();
    blogs.value = data;
  } catch (error) {
    console.error("Failed to fetch blogs", error);
  }
});
</script>

<template>
  <section class="ourblogs-container">
    <!-- Title Section -->
    <div class="ourblogs-title">
      <h2 class="ourblogs-heading">📝 Read our Blog</h2>
      <p class="ourblogs-subtext">
        Check our latest article to get inspiring content for shopping
      </p>
    </div>

    <!-- Blog Cards Container -->
    <div class="ourblogs-grid">
      <template v-if="blogs.length > 0">
        <div v-for="blog in blogs" :key="blog.id" class="ourblogs-card">
          <RouterLink :to="`/blogs/${blog.id}`">
            <img
              :src="blog.image || 'https://via.placeholder.com/400x250'"
              :alt="blog.title"
              class="ourblogs-image"
            />
          </RouterLink>
          <div class="ourblogs-content">
            <RouterLink :to="`/blogs/${blog.id}`">
              <h3 class="ourblogs-card-title">
                {{ blog.title || "Untitled Blog" }}
              </h3>
            </RouterLink>
            <p class="ourblogs-description">
              {{ blog.paragraph?.slice(0, 150) || "No description available..." }}
            </p>
            <RouterLink :to="`/blogs/${blog.id}`" class="ourblogs-button">
              Read More <ArrowRight :size="16" />
            </RouterLink>
          </div>
        </div>
      </template>
      <p v-else>Loading blogs...</p>
    </div>
  </section>
</template>
