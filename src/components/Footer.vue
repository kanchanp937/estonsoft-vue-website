<template>
  <footer class="footer">
    <div class="footer-header">
      <div class="footer__logo">
        <RouterLink to="/#home">
          <img :src="estonsoft" alt="Logo" class="logo" />
        </RouterLink>
      </div>

      <!-- CTA Section -->
      <div class="cta">
        <span>Ready to get started? </span>
        <RouterLink to="/contact#form">
          <button>Get started</button>
        </RouterLink>
      </div>
    </div>

    <!-- Divider -->
    <div class="divider" />

    <!-- Content Section - Responsive Grid -->
    <div class="responsive-stack grid-footer">
      <!-- Newsletter -->
      <div class="newsletter grid-item">
        <h3>Subscribe to our newsletter</h3>
        <form @submit.prevent="handleNewsletterSubmit" style="position: relative">
          <input
            v-model="email"
            type="email"
            placeholder="Email address"
            required
          />
          <button type="submit" :disabled="isSubmitting">
            <ChevronRight />
          </button>
          <div v-if="responseMessage" class="newsletter-response">
            {{ responseMessage }}
          </div>
        </form>
      </div>
      <div class="list-section grid-item">
        <!-- Services -->
        <div class="footer-section sub-grid-item">
          <h4>Services</h4>
          <ul>
            <li><RouterLink to="/services/webdevelopment#web-dev-hero">Web Development</RouterLink></li>
            <li><RouterLink to="/services/mobiledevelopment#mobile-dev-hero">Mobile Development</RouterLink></li>
            <li><RouterLink to="/services/cloudservices#cloud-services-hero">Cloud Services</RouterLink></li>
            <li><RouterLink to="/services/qualityassurance#qa-hero">Quality Assurance</RouterLink></li>
            <li><RouterLink to="/services/salesforce#salesforce-hero">Salesforce</RouterLink></li>
            <li><RouterLink to="/services/cicddevops#cicd-hero">CI/CD DevOps</RouterLink></li>
          </ul>
        </div>

        <!-- Others -->
        <div class="footer-section sub-grid-item">
          <h4>Others</h4>
          <ul>
            <li><RouterLink to="/contact#contact-hero">Contact Us</RouterLink></li>
            <li><RouterLink to="/aboutus#aboutus-hero">About Us</RouterLink></li>
            <li><RouterLink to="/privacypolicy">Privacy Policy</RouterLink></li>
            <li><RouterLink to="/services#faq">FAQs</RouterLink></li>
          </ul>
        </div>

        <!-- Contact Us -->
        <div class="footer-section sub-grid-item">
          <h4>Contact Us</h4>
          <ul>
            <li>Tel: 0731-4105104</li>
            <li>Mobile: +91 9201480055</li>
            <li>Email:  hr@estonsoft.com</li>
            <li>Address: Super Corridor, Indore</li>
          </ul>
          <div class="social-icons-wrapper">
            <SocialIcons />
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom Section -->
    <div class="footer-bottom-section">
      <!-- Divider -->
      <hr class="footer-divider" />

      <!-- Copyright -->
      <div class="footer-copyright">
        &copy; EstonSoft 2013-2025 | All rights reserved.
      </div>
    </div>
  </footer>
</template>

<script setup>
import { ref } from 'vue'
import { ChevronRight } from 'lucide-vue-next'
import emailjs from '@emailjs/browser'
import SocialIcons from './SocialIcons.vue'
import estonsoft from '../assets/estonsoftlogo.svg'

const email = ref('')
const responseMessage = ref('')
const isSubmitting = ref(false)

const handleNewsletterSubmit = async () => {
  isSubmitting.value = true

  try {
    const result = await emailjs.send(
      'service_ur805bv',
      'template_n3ietlx',
      {
        email: email.value,
        message: 'Subscribe request to our newsletter',
        name: 'Newsletter Subscriber',
      },
      'k9DON1QOURsc2jBsy'
    )

    if (result.status === 200) {
      responseMessage.value = 'Thanks for subscribing to our newsletter!'
      email.value = ''
    } else {
      responseMessage.value = 'Something went wrong. Please try again.'
    }
  } catch (error) {
    console.error('EmailJS Error:', error)
    responseMessage.value = 'Failed to subscribe. Please try again.'
  } finally {
    isSubmitting.value = false

    // Hide the response message after 5 seconds
    setTimeout(() => {
      responseMessage.value = ''
    }, 5000)
  }
}
</script>

<style scoped>
.footer {
  position: relative;
  width: 100%;
  max-width: 1601px;
  min-height: 700px;
  top: 0;
  background-color: #101010;
  background-image: radial-gradient(circle at 20% 80%, rgba(167, 244, 106, 0.03) 0%, transparent 50%),
                    radial-gradient(circle at 80% 20%, rgba(167, 244, 106, 0.03) 0%, transparent 50%);
  margin: 0 auto;
  padding: 86px 46px 0;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  overflow-x: hidden;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.footer-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  width: 100%;
}

@keyframes slideInLeft {
  from {
    opacity: 0;
    transform: translateX(-30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.footer__logo {
  display: flex;
  justify-content: flex-start;
  transition: transform 0.3s ease;
}

.footer__logo:hover {
  transform: scale(1.05);
}

.footer .cta {
  position: absolute;
  top: 76px;
  right: 60px;
  display: flex;
  align-items: flex-end;
  gap: 4rem;
}

.footer .cta span {
  color: white;
  font-size: 1.3rem;
  font-weight: 500;
  line-height: 26px;
}

.footer .cta button {
  background-color: #A7F46A;
  color: black;
  font-weight: bold;
  font-size: 1.3rem;
  height: 50px;
  width: 220px;
  padding: 0 1.5rem;
  margin-right: 4rem;
  border-radius: 8px;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.footer .cta button::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
  transition: left 0.5s;
}

.footer .cta button:hover::before {
  left: 100%;
}

.footer .cta button:hover {
  background-color: #95e055;
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(167, 244, 106, 0.3);
}

.footer .divider {
  position: absolute;
  top: 190px;
  left: 46px;
  width: calc(100% - 92px);
  height: 1px;
  background-color: #757B8A;
}

@keyframes expandWidth {
  from {
    opacity: 0;
    width: 0;
  }
  to {
    opacity: 1;
    width: calc(100% - 92px);
  }
}

/* Grid Layout for Footer Content */
.grid-footer {
  display: grid;
  grid-template-columns: 3fr 4fr;
  gap: 0;
  margin: 6rem 0 0;
  padding: 0 2rem;
}

.grid-item {
  display: flex;
  flex-direction: column;
}

.sub-grid-item {
  display: flex;
  width: 100%;
  flex-direction: column;
}

.footer .newsletter {
  width: 65%;
  max-width: 317px;
  padding: 1rem;
  margin-left: 6rem;
}

.footer .list-section {
  width: 100%;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  padding: 1rem;
  gap: 2rem;
}

.footer .newsletter h3 {
  color: white;
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  margin-top: 0;
  width: 100%;
  max-width: 214px !important;
}

.footer .newsletter input {
  width: 100%;
  max-width: 318px;
  border: 1px solid transparent;
  border-bottom: 1px solid #757B8A;
  background: transparent;
  color: #757B8A;
  padding: 1rem 0;
  outline: none;
  font-size: 1rem;
  box-sizing: border-box;
  transition: all 0.3s ease;
}

.footer .newsletter input:focus {
  border-bottom-color: #A7F46A;
  color: white;
  transform: translateY(-2px);
}

.footer .newsletter form {
  position: relative;
}

.footer .newsletter button {
  position: absolute;
  top: 0;
  right: 0;
  width: 55px;
  height: 50px;
  background-color: #A7F46A;
  border-radius: 8px 8px 0 0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: black;
  transition: all 0.3s ease;
  overflow: hidden;
}

.footer .newsletter button::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
  transition: left 0.5s;
}

.footer .newsletter button:hover::before {
  left: 100%;
}

.footer .newsletter button:hover {
  background-color: #95e055;
  transform: scale(1.05);
  box-shadow: 0 3px 10px rgba(167, 244, 106, 0.3);
}


.footer .newsletter-response {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  margin-top: 0.75rem;
  padding: 0.75rem;
  background-color: #A7F46A;
  color: #000000;
  border-radius: 4px;
  font-size: 0.875rem;
  text-align: center;
  animation: fadeInOut 5s ease-in-out;
}

@keyframes fadeInOut {
  0% {
    opacity: 0;
    transform: translateY(-10px);
  }

  10% {
    opacity: 1;
    transform: translateY(0);
  }

  90% {
    opacity: 1;
    transform: translateY(0);
  }

  100% {
    opacity: 0;
    transform: translateY(-10px);
  }
}

.footer button:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.footer-section {
  color: #D6D6D6;
}

@keyframes slideInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.footer-section h4 {
  color: white;
  font-size: 1.13rem;
  font-weight: bold;
  margin-bottom: 0.75rem;
  margin-top: 0;
}

.footer-section ul {
  list-style: none;
  padding: 0;
  font-size: 1rem;
  line-height: 3rem;
  color: #D6D6D6 !important;
}

.footer-section ul li {
  transition: all 0.3s ease;
  cursor: pointer;
}

.footer-section ul li:hover {
  color: #A7F46A !important;
  transform: translateX(5px);
}

.footer-section ul li a {
  transition: color 0.3s ease;
}

.footer-section ul li a:hover {
  color: #A7F46A !important;
}

a {
  color: #D6D6D6;
}

/* Footer Bottom Section */
.footer-bottom-section {
  padding: auto 0;
}

.footer .social-icons {
  display: flex;
  gap: 1rem;
  align-items: center;
}

.footer .social-icons-wrapper {
  margin-top: 0rem;
  width: 100%;
}

.footer .social-icons-wrapper .social-icons {
  display: flex;
  gap: 0rem;
  align-items: center;
  position: static !important;
  justify-content: flex-start;
  flex-direction: row !important;
  top: auto !important;
  left: auto !important;
  right: auto !important;
  transform: none !important;
  margin-right: 0 !important;
  width: auto !important;
  height: auto !important;
}

.footer .social-icons a {
  transition: all 0.3s ease;
}

.footer .social-icons a:hover {
  transform: translateY(-3px) scale(1.1);
  opacity: 0.8;
}

.footer-social-wrapper .social-icons {
  position: relative;
  display: flex;
  gap: 1.5rem;
  justify-content: center;
  top: 0 !important;
  left: 0 !important;
  margin: 0 !important;
}

.footer-divider {
  width: 100%;
  max-width: calc(100% - 4rem);
  margin: 2rem auto 1.5rem;
  border: none;
  border-top: 1px solid #757B8A;
  opacity: 0.5;
}

.footer-copyright {
  text-align: center;
  color: #D6D6D6;
  font-size: 14px;
  line-height: 20px;
  font-weight: 500;
  margin: 0;
  padding-bottom: 2rem;
}

.footer hr {
  width: calc(100% - 2rem);
  margin: 1rem auto;
}

/* Tablet responsive */
@media (max-width: 1024px) {
  .footer {
    padding: 40px 24px 0;
  }

  .footer-header {
    flex-direction: row;
    align-items: flex-start;
    gap: 1.5rem;
    margin-bottom: 1.5rem;
  }

  .footer .cta {
    position: static;
    align-self: flex-end;
    gap: 1.5rem;
  }

  .footer .cta button {
    width: 160px;
    margin-right: 0;
  }

  .footer .divider {
    position: static;
    left: auto;
    width: 100%;
    margin: 1.5rem 0;
  }

  .grid-footer {
    grid-template-columns: 1fr 2fr;
    gap: 2rem;
    margin: 2rem 0 0;
    padding: 0;
  }

  .footer .newsletter {
    width: 100%;
    max-width: 100%;
    margin-left: 0;
    padding: 0;
  }

  .footer .list-section {
    gap: 1.5rem;
  }

  .footer-bottom-section {
    margin-top: 2.5rem;
  }
}

/* Mobile responsive */
@media (max-width: 768px) {
  .footer {
    padding: 1.24rem 1.5rem 0 !important;
  }

  .footer-header {
    flex-direction: row;
    align-items: flex-start;
    text-align: center;
    gap: 1.5rem;
    margin-bottom: 0.5rem;
  }

  .footer .cta {
    flex-direction: row;
    justify-content: flex-start;
    align-items: flex-end;
    gap: 1rem;
  }

  .footer .cta span {
    font-size: 1.1rem;
    text-align: center;
  }

  .footer .cta button {
    width: 200px;
    height: 45px;
    font-size: 1.1rem;
  }

  .grid-footer {
    grid-template-columns: 1fr;
    gap: 2rem;
    margin: 0;
    padding: 0;
  }

  .footer .newsletter {
    width: 65% !important;
    max-width: 100%;
    margin-left: 0;
    padding: 0;
  }

  .footer .newsletter h3 {
    font-size: 2rem;
    text-align: left;
    max-width: 100% !important;
  }

  .footer .newsletter input {
    max-width: 100%;
  }

  .footer .list-section {
    flex-direction: row;
    gap: 2rem;
  }

  .footer-section h4 {
    font-size: 1.5rem !important;
    text-align: left;
    margin-bottom: 1rem;
  }

  .footer-section ul {
    text-align: left;
    line-height: 2.5rem;
  }

  .footer-section ul li {
    font-size: 1rem !important;
  }

  .social-icons-wrapper {
    display: flex;
    justify-content: center;
    margin-top: 1rem;
  }

  .footer-bottom-section {
    margin-top: 2rem;
  }
}

/*  Small Mobile responsive below 480px */
@media (max-width: 480px) {
  .footer {
    padding: 1.24rem 1.5rem 0 !important;
    min-height: auto;
  }

  .footer-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
    margin-bottom: 1rem;
  }

  .footer .cta {
    flex-direction: row;
    justify-content: flex-start;
    align-items: center;
    gap: 1rem;
    margin-top: 0;
    text-align: center;
    flex-wrap: nowrap;
  }

  .footer .cta span {
    font-size: 1rem !important;
    text-align: left;
    white-space: normal;
  }

  .footer .cta button {
    width: 150px !important;
    height: 40px !important;
    font-size: 1rem !important;
    margin-right: 0 !important;
    padding: 0 1rem !important;
  }

  .footer .divider {
    position: static;
    display: block;
    width: 100%;
    margin: 1.5rem 0;
  }

  .grid-footer {
    grid-template-columns: 1fr;
    gap: 1.5rem;
    margin-top: 1rem;
    padding: 0;
  }

  .footer .newsletter {
    width: 65% !important;
    margin-bottom: 1.5rem;
    max-width: 100%;
    margin-left: 0;
    padding: 0;
  }

  .footer .newsletter h3 {
    font-size: 1.5rem;
    text-align: left;
    margin-bottom: 1rem;
  }

  .footer .newsletter button {
    position: absolute;
    right: 0;
    top: 0;
    width: 45px;
    height: 45px;
  }

  .footer .list-section {
    flex-direction: column;
    gap: 1.5rem;
    padding: 0;
  }

  .sub-grid-item {
    align-items: flex-start;
  }

  .footer-section {
    width: 100%;
  }

  .footer-section h4 {
    font-size: 1.5rem;
    margin-bottom: 0.75rem;
    text-align: center;
  }

  .footer-section ul {
    font-size: 0.9rem;
    line-height: 2rem;
    text-align: left;
  }

  .footer-section ul li {
    font-size: 1rem;
  }

  .footer.social-icons-wrapper {
    display: flex;
    flex-direction: row !important;
    justify-content: center;
    margin-top: 1rem;
  }

  .footer.social-row {
    display: flex;
    flex-direction: row !important;
  }

  /* Footer Bottom Section - Mobile */
  .footer-bottom-section {
    margin-top: 0rem;
    padding-top: 1rem;
  }

  .footer-social-wrapper {
    margin-bottom: 1rem;
  }

  .footer-social-wrapper .social-icons {
    gap: 0.75rem;
    justify-content: center;
  }

  .footer-divider {
    max-width: 100%;
    margin: 1rem auto;
  }

  .footer-copyright {
    font-size: 11px;
    padding-bottom: 1rem;
    line-height: 16px;
  }
}
</style>
