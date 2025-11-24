<template>
  <section class="vision-mission-container">
    <div class="vision-mission-outer">
      <div class="vision-mission-inner">
        <div class="vision-mission-text-box">
          <InfoCard
            :icon="vision"
            title="Our Vision"
            text="Our vision is to empower businesses through innovative technology solutions that drive growth, efficiency, and lasting impact. We aim to be a trusted partner in digital transformation, delivering excellence through creativity, collaboration, and a commitment to customer success."
          />
          <InfoCard
            :icon="mission"
            title="Our Mission"
            text="Our mission is to deliver high-quality, reliable, and scalable digital solutions that help our clients thrive in a fast-changing world. We are dedicated to innovation, customer satisfaction, and building lasting relationships through transparency, integrity, and technical excellence."
          />
        </div>
      </div>
      <!-- Image Side -->
      <div class="custom-box">
        <div class="rectangle-40060"></div>

        <div class="image-container">
          <img
            :src="visionmissionimage"
            alt="Visual"
            class="main-image"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { defineComponent, h } from 'vue'
import visionmissionimage from '@/assets/visionmissionimage.png'
import vision from '@/assets/vision.svg'
import mission from '@/assets/mission.svg'

const InfoCard = defineComponent({
  props: {
    icon: String,
    title: String,
    text: String
  },
  setup(props) {
    return () => h('div', { class: 'info-box' }, [
      h('div', { class: 'icon-container' }, [
        h('div', { class: 'icon-bg' }),
        h('img', { src: props.icon, alt: `${props.title} Icon`, class: 'icon' })
      ]),
      h('div', { class: 'title-text' }, [
        h('h2', { class: 'section-title' }, props.title),
        h('p', { class: 'section-text' }, props.text)
      ])
    ])
  }
})
</script>

<style scoped src="./VisionMissionSection.css"></style>
