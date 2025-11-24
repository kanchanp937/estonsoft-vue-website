<script setup>
import { ref, onUnmounted } from 'vue';
import emailjs from 'emailjs-com';
import './ContactDetailsSection.css';

const formData = ref({
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: ''
});

const errors = ref({});
const responseMessage = ref('');
const messageTimeout = ref(null);

// Cleanup timeout when component unmounts
onUnmounted(() => {
  if (messageTimeout.value) {
    clearTimeout(messageTimeout.value);
  }
});

const handleChange = (e) => {
  const { name, value } = e.target;
  formData.value[name] = value;
  // Clear error for the field being edited
  errors.value[name] = '';
};

const validateForm = () => {
  const newErrors = {};

  // Name validation
  if (!formData.value.name.trim()) {
    newErrors.name = 'Name is required';
  } else if (formData.value.name.trim().length < 2) {
    newErrors.name = 'Name must be at least 2 characters long';
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!formData.value.email.trim()) {
    newErrors.email = 'Email is required';
  } else if (!emailRegex.test(formData.value.email)) {
    newErrors.email = 'Please enter a valid email address';
  }

  // Phone validation - exactly 10 digits
  const phoneRegex = /^\d{10}$/;
  if (!formData.value.phone.trim()) {
    newErrors.phone = 'Phone number is required';
  } else if (!phoneRegex.test(formData.value.phone)) {
    newErrors.phone = 'Please enter a valid phone number';
  }

  // Subject validation
  if (!formData.value.subject.trim()) {
    newErrors.subject = 'Please select a service';
  }

  // Message validation
  if (!formData.value.message.trim()) {
    newErrors.message = 'Message is required';
  } else if (formData.value.message.trim().length < 10) {
    newErrors.message = 'Message must be at least 10 characters long';
  }

  errors.value = newErrors;
  return Object.keys(newErrors).length === 0;
};

const handleSubmit = async (e) => {
  e.preventDefault();

  if (!validateForm()) {
    return;
  }

  try {
    const result = await emailjs.send(
      'service_ur805bv', // Your EmailJS Service ID
      'template_n3ietlx', // Your EmailJS Template ID
      formData.value, // Template variables must match your EmailJS template
      'k9DON1QOURsc2jBsy' // Your EmailJS Public Key
    );

    if (result.status === 200) {
      responseMessage.value = 'Thanks for contacting us!';
      formData.value = {
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      };
    } else {
      responseMessage.value = 'Something went wrong. Please try again.';
    }
  } catch (error) {
    console.error('EmailJS Error:', error);
    responseMessage.value = 'Failed to send message. Please try again.';
  }

  // Clear any existing timeout
  if (messageTimeout.value) {
    clearTimeout(messageTimeout.value);
  }
  // Set new timeout and save its ID
  const timeoutId = setTimeout(() => {
    responseMessage.value = '';
  }, 5000);
  messageTimeout.value = timeoutId;
};
</script>

<template>
  <section class="contact-wrapper" id="form">
    <div class="contact-section">
      <div class="contact-card">
        <div class="contact-form">
          <form @submit="handleSubmit">
            <div class="contact-form-row">
              <div class="contact-form-group">
                <label for="name">Name</label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="John Carter"
                  :value="formData.name"
                  @input="handleChange"
                  :class="['contact-input', { error: errors.name }]"
                />
                <div v-if="errors.name" class="error-message">{{ errors.name }}</div>
              </div>
              <div class="contact-form-group">
                <label for="email">Email</label>
                <input
                  id="email"
                  :class="['contact-input', { error: errors.email }]"
                  type="email"
                  name="email"
                  placeholder="email@domain.com"
                  :value="formData.email"
                  @input="handleChange"
                />
                <div v-if="errors.email" class="error-message">{{ errors.email }}</div>
              </div>
            </div>

            <div class="contact-form-row">
              <div class="contact-form-group">
                <label for="phone">Phone number</label>
                <input
                  id="phone"
                  :class="['contact-input', { error: errors.phone }]"
                  type="tel"
                  name="phone"
                  placeholder="374-9475-783"
                  :value="formData.phone"
                  @input="handleChange"
                />
                <div v-if="errors.phone" class="error-message">{{ errors.phone }}</div>
              </div>
              <div class="contact-form-group">
                <label for="subject">Subject</label>
                <select
                  id="subject"
                  :class="['contact-input', { error: errors.subject }]"
                  name="subject"
                  :value="formData.subject"
                  @change="handleChange"
                >
                  <option value="">Select a service</option>
                  <option value="Web Development">Web Development</option>
                  <option value="Mobile Development">Mobile Development</option>
                  <option value="Cloud Services">Cloud Services</option>
                  <option value="Quality Assurance">Quality Assurance</option>
                  <option value="Salesforce">Salesforce</option>
                  <option value="CI/CD DevOps">CI/CD DevOps</option>
                </select>
                <div v-if="errors.subject" class="error-message">{{ errors.subject }}</div>
              </div>
            </div>

            <div class="contact-form-group message-group">
              <label for="message">Message</label>
              <textarea
                id="message"
                :class="['contact-input', { error: errors.message }]"
                name="message"
                placeholder="Please describe what service you are looking for..."
                :value="formData.message"
                @input="handleChange"
              />
              <div v-if="errors.message" class="error-message">{{ errors.message }}</div>
            </div>

            <button class="contact-submit-button" type="submit">Submit</button>

            <p v-if="responseMessage" class="contact-response-message">{{ responseMessage }}</p>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>
