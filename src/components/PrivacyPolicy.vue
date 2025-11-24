<template>
  <div class="privacy-container">
    <div class="privacy-content">
      <h1 class="main-title">Privacy Policy</h1>

      <Paragraph>
        <strong>EstonSoft's Policy:</strong> Your privacy is important to us.
        EstonSoft is committed to respecting your privacy while using our website and
        mobile application. This Privacy Policy defines the requirements to ensure
        compliance with applicable data privacy laws and regulations.
      </Paragraph>

      <SectionTitle>1. Definitions</SectionTitle>
      <Paragraph>Below are key terms used in this policy:</Paragraph>
      <List :items="definitionsItems" />

      <SectionTitle>2. Information Collection and Use</SectionTitle>
      <Paragraph>We collect various types of data to improve our Service, including:</Paragraph>
      <List :items="collectionItems" />

      <SectionTitle>3. Use of Data</SectionTitle>
      <Paragraph>EstonSoft uses collected data for purposes such as:</Paragraph>
      <List :items="useDataItems" />

      <SectionTitle>4. Legal Basis (GDPR)</SectionTitle>
      <Paragraph>For EEA residents, we process your data based on:</Paragraph>
      <List :items="legalBasisItems" />

      <SectionTitle>5. Data Security</SectionTitle>
      <Paragraph>
        We implement reasonable measures to protect your data. However, no method of
        transmission over the Internet is entirely secure.
      </Paragraph>

      <SectionTitle>6. Children's Privacy</SectionTitle>
      <Paragraph>
        Our services are not intended for children under 18. If you believe your child
        has provided personal information, contact us to remove it.
      </Paragraph>

      <SectionTitle>7. Contact Us</SectionTitle>
      <Paragraph>
        For any legal concerns or questions, email us at:
        <a href="mailto:support@EstonSoft.com" class="contact-link">
          hr@estonSoft.com
        </a>
      </Paragraph>
    </div>

    <SocialIcons />
  </div>
</template>

<script setup>
import SocialIcons from './SocialIcons.vue';

// Section Title Component
const SectionTitle = {
  name: 'SectionTitle',
  template: '<h2 class="section-title"><slot /></h2>'
};

// Paragraph Component
const Paragraph = {
  name: 'Paragraph',
  template: '<p class="paragraph"><slot /></p>'
};

// List Component
const List = {
  name: 'List',
  props: {
    items: {
      type: Array,
      required: true
    }
  },
  template: `
    <ul class="list">
      <li v-for="(item, idx) in items" :key="idx" v-html="item" />
    </ul>
  `
};

// Data items
const definitionsItems = [
  "<strong>Services:</strong> Refers to the www.EstonSoft.com website and mobile application operated by EstonSoft.",
  "<strong>Personal Data:</strong> Information about a living individual that can identify them, such as name or email.",
  "<strong>Usage Data:</strong> Data collected automatically, like page visit duration.",
  "<strong>Cookies:</strong> Small files stored on your device to track preferences and usage.",
  "<strong>Data Controller:</strong> Entity that determines how personal information is processed. For this Privacy Policy, EstonSoft is the Data Controller.",
  "<strong>Data Processor (or Service Provider):</strong> Third parties processing data on behalf of EstonSoft.",
  "<strong>Data Subject (or User):</strong> Any individual using our Service and subject to data processing.",
];

const collectionItems = [
  "<strong>Personal Data:</strong> Email address, name, phone number, cookies, and usage data.",
  "<strong>Usage Data:</strong> Includes IP address, browser type, pages visited, and diagnostic data.",
  "<strong>Cookies:</strong> Files stored on devices to enhance user experience.",
];

const useDataItems = [
  "Providing and maintaining our Service.",
  "Notifying you about changes to our Service.",
  "Monitoring and analyzing Service usage.",
  "Providing personalized features and customer support.",
  "Sending newsletters or marketing content (opt-out available).",
];

const legalBasisItems = [
  "Performance of a contract.",
  "Your explicit consent.",
  "Compliance with legal obligations.",
  "Legitimate business interests.",
];
</script>

<style scoped>
.privacy-container {
  background-color: #ffffff;
  min-height: 100vh;
  padding: 2.5rem 1rem;
  color: #5A7184;
}

.privacy-content {
  max-width: 800px;
  margin: 0 auto;
  padding: 0 1rem;
}

.privacy-container .main-title {
  font-size: 2.5rem;
  font-weight: bold;
  color: #183B56;
  margin-bottom: 1.5rem;
}

.privacy-container .section-title {
  font-size: 1.5rem;
  font-weight: 600;
  color: #183B56;
  margin-top: 2rem;
  margin-bottom: 1rem;
}

.privacy-container .paragraph {
  color: #5A7184;
  margin-bottom: 1rem;
  line-height: 1.6;
}

.privacy-container .list {
  list-style-type: disc;
  padding-left: 1.5rem;
  color: #5A7184;
  margin-bottom: 1rem;
}

.privacy-container .contact-link {
  color: #183B56;
  text-decoration: underline;
}
</style>
