<script setup>
import { ref, onMounted } from 'vue';
import './OurPortfolios.css';

const portfolioData = ref([]);
const expandedDescriptions = ref({});

onMounted(async () => {
  try {
    const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/portfolios`, {
      method: "GET",
      headers: {
        Authorization: import.meta.env.VITE_API_TOKEN,
      },
    });

    if (!response.ok) throw new Error("Failed to fetch portfolio data");

    const data = await response.json();
    portfolioData.value = data;
  } catch (error) {
    console.error("Error fetching portfolio data:", error);
  }
});

const toggleDescription = (id) => {
  expandedDescriptions.value[id] = !expandedDescriptions.value[id];
};

const handleViewDetails = (link) => {
  if (link) {
    window.open(link, "_blank", "noopener,noreferrer");
  }
};
</script>

<template>
  <section id="ourportfolios" class="ourportfolios-container">
    <div class="ourportfolios-title">
      <div class="ourportfolio">Our Portfolio</div>
      <h2 class="ourportfolios-heading">Explore our work</h2>
      <p class="ourportfolios-subtext">
        A showcase of our diverse projects, highlighting innovative solutions tailored to meet each client's unique vision.
      </p>
    </div>

    <div class="ourportfolios-grid">
      <template v-if="portfolioData.length > 0">
        <div
          v-for="(item, index) in portfolioData"
          :key="item.id || index"
          class="ourportfolios-card"
        >
          <img
            :src="item.image || 'example.png'"
            :alt="item.title || 'Portfolio Image'"
            class="ourportfolios-image"
          />
          <div class="ourportfolios-content">
            <h3 class="ourportfolios-card-title">{{ item.title || "Untitled Project" }}</h3>
            <div v-if="item.description" class="ourportfolios-description">
              <p class="ourportfolios-description-text">
                {{ expandedDescriptions[item.id] ? item.description : `${item.description.slice(0, 95)}` }}
                <span
                  v-if="item.description.length > 95"
                  class="ourportfolios-read-more"
                  @click="toggleDescription(item.id)"
                >
                  {{ expandedDescriptions[item.id] ? ' Show less' : ' Read more...' }}
                </span>
              </p>
            </div>
            <button
              class="ourportfolios-button"
              @click="handleViewDetails(item.link)"
            >
              View Details <span class="arrow-icon">↗</span>
            </button>
          </div>
        </div>
      </template>
      <p v-else>No portfolio items available...</p>
    </div>
  </section>
</template>
