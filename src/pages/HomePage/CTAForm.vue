<template>
  <div class="cta-form-wrapper">
    <!-- Background overlay -->
    <div class="cta-bg-overlay"></div>

    <!-- Left Side Content -->
    <div class="cta-content-left">
      <!-- Headings and Text -->
      <div class="cta-text-heading">
        Talk to us about your project
      </div>

      <div class="cta-subtext">
        We would love to hear about your project and discuss how we can help. Please fill the form on the right side to schedule a call or discussion and meeting on your convenient time.
      </div>

      <!-- Dashed Line Divider -->
      <div class="cta-dashed-line">
        <svg width="100%" height="50" viewBox="0 0 100 50" preserveAspectRatio="none">
          <line
            x1="0"
            y1="25"
            x2="100"
            y2="25"
            stroke="#B3BAC5"
            stroke-width="4"
            vector-effect="non-scaling-stroke"
          />
        </svg>
      </div>

      <div class="cta-secondary-heading">
        Any problem about your booking? <br />You can contact us on:
      </div>

      <div class="cta-small-text">
        0731-4105104<br />
        +91-9201480055<br />
        hr@estonsoft.com
      </div>
    </div>

    <!-- Right Side Form -->
    <div class="cta-content-right">
      <div class="cta-card">
        <form @submit.prevent="handleSubmit">
          <div class="input-group">
            <label>Name</label>
            <input
              type="text"
              name="name"
              placeholder="i.e. John Doe"
              v-model="formData.name"
              :class="{ error: errors.name }"
              @input="clearError('name')"
            />
            <div v-if="errors.name" class="error-message">{{ errors.name }}</div>
          </div>

          <div class="input-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="i.e. john@mail.com"
              v-model="formData.email"
              :class="{ error: errors.email }"
              @input="clearError('email')"
            />
            <div v-if="errors.email" class="error-message">{{ errors.email }}</div>
          </div>

          <div class="input-group">
            <label>Phone</label>
            <input
              type="tel"
              name="phone"
              placeholder="i.e. 123-456-7890"
              v-model="formData.phone"
              :class="{ error: errors.phone }"
              @input="clearError('phone')"
            />
            <div v-if="errors.phone" class="error-message">{{ errors.phone }}</div>
          </div>

          <div class="input-group select-wrapper">
            <label>Which service do you need?</label>
            <select
              name="service"
              v-model="formData.service"
              :class="{ error: errors.service }"
              @change="clearError('service')"
            >
              <option value="">Select a service</option>
              <option value="Web Development">Web Development</option>
              <option value="Mobile Development">Mobile Development</option>
              <option value="Cloud Services">Cloud Services</option>
              <option value="Quality Assurance">Quality Assurance</option>
              <option value="Salesforce">Salesforce</option>
              <option value="CI/CD DevOps">CI/CD DevOps</option>
            </select>
            <div v-if="errors.service" class="error-message">{{ errors.service }}</div>
          </div>

          <button type="submit">Book a Schedule</button>

          <div v-if="responseMessage" class="response-message">
            {{ responseMessage }}
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, onUnmounted } from 'vue';
import emailjs from '@emailjs/browser';
import './CTAForm.css';

const isMobile = ref(false);
const formData = reactive({
  name: '',
  email: '',
  phone: '',
  service: '',
  message: 'Email through CTA form'
});
const errors = reactive({});
const responseMessage = ref('');
let messageTimeout = null;

const handleResize = () => {
  isMobile.value = window.innerWidth <= 768;
};

const clearError = (field) => {
  errors[field] = '';
};

const validateForm = () => {
  const newErrors = {};

  // Name validation
  if (!formData.name.trim()) {
    newErrors.name = 'Name is required';
  } else if (formData.name.trim().length < 2) {
    newErrors.name = 'Name must be at least 2 characters long';
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!formData.email.trim()) {
    newErrors.email = 'Email is required';
  } else if (!emailRegex.test(formData.email)) {
    newErrors.email = 'Please enter a valid email address';
  }

  // Phone validation
  const phoneRegex = /^\d{10}$/;
  if (!formData.phone.trim()) {
    newErrors.phone = 'Phone number is required';
  } else if (!phoneRegex.test(formData.phone)) {
    newErrors.phone = 'Please enter a valid phone number';
  }

  // Service validation
  if (!formData.service) {
    newErrors.service = 'Please select a service';
  }

  Object.assign(errors, newErrors);
  return Object.keys(newErrors).length === 0;
};

const handleSubmit = async () => {
  if (!validateForm()) {
    return;
  }

  try {
    const result = await emailjs.send(
      'service_ur805bv',
      'template_n3ietlx',
      formData,
      'k9DON1QOURsc2jBsy'
    );

    if (result.status === 200) {
      responseMessage.value = 'Thanks for contacting us!';
      // Reset form
      Object.assign(formData, {
        name: '',
        email: '',
        phone: '',
        service: '',
        message: 'Email through CTA form'
      });
    } else {
      responseMessage.value = 'Something went wrong. Please try again.';
    }
  } catch (error) {
    console.error('EmailJS Error:', error);
    responseMessage.value = 'Failed to send message. Please try again.';
  }

  // Clear any existing timeout
  if (messageTimeout) {
    clearTimeout(messageTimeout);
  }
  // Set new timeout
  messageTimeout = setTimeout(() => {
    responseMessage.value = '';
  }, 5000);
};

onMounted(() => {
  handleResize();
  window.addEventListener('resize', handleResize);
});

onUnmounted(() => {
  window.removeEventListener('resize', handleResize);
  if (messageTimeout) {
    clearTimeout(messageTimeout);
  }
});
</script>
