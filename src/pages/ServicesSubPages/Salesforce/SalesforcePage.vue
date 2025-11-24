<template>
  <div>
    <section id="salesforce-section1"><SalesforceHero /></section>
    <section id="salesforce-section2"><SalesforceServices /></section>
    <section id="salesforce-section3"><SalesforceTechCards /></section>
    <section id="salesforce-section4"><Footer /></section>
  </div>
</template>

<script setup>
import SalesforceHero from './SalesforceHero.vue'
import SalesforceServices from './SalesforceServices.vue'
import SalesforceTechCards from './SalesforceTechCards.vue'
import Footer from '../../../components/Footer.vue'
</script>
