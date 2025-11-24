<script setup>
import { MapPin, Phone } from 'lucide-vue-next';
import locationImage from '../../assets/location.png';
import './LocationSection.css';
</script>

<template>
  <div class="location-section">
    <div class="main-rectangle">
      <div class="location-image">
        <img :src="locationImage" alt="Location" />
      </div>
      <div class="info-card">
        <h2 class="info-title">Get in Touch</h2>

        <div class="info-group address-group">
          <div class="icon-lable">
            <div class="icon-circle">
              <MapPin :size="24" />
            </div>
            <div class="label">Address</div>
          </div>
          <p class="location-description">
            Super Corridor, Indore,<br />
            Indore
          </p>
        </div>

        <div class="info-group contact-group">
          <div class="icon-lable">
            <div class="icon-circle">
              <Phone :size="24" />
            </div>
            <div class="label">Contact</div>
          </div>
          <p class="location-description">
            Tel: 0731-4105104<br />
            Mobile: +91-9201480055
            hr@estonsoft.com
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
