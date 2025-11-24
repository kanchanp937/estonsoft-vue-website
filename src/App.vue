<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import Layout from './components/Layout.vue'
import ScrollToTop from './components/ScrollToTop.vue'
import ScrollToAnchor from './components/ScrollToAnchor.vue'

const router = useRouter()

onMounted(() => {
  // Google Analytics (GA4)
  const gaScript = document.createElement('script')
  gaScript.src = 'https://www.googletagmanager.com/gtag/js?id=G-PFLNEBNYBE'
  gaScript.async = true
  document.head.appendChild(gaScript)

  const gaInitScript = document.createElement('script')
  gaInitScript.innerHTML = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-PFLNEBNYBE', { page_path: window.location.pathname });
  `
  document.head.appendChild(gaInitScript)

  // Microsoft Clarity
  ;(function (c, l, a, r, i, t, y) {
    c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments) }
    t = l.createElement(r)
    t.async = 1
    t.src = 'https://www.clarity.ms/tag/' + i
    y = l.getElementsByTagName(r)[0]
    y.parentNode.insertBefore(t, y)
  })(window, document, 'clarity', 'script', 'qfuwyxc1ns')
})
</script>

<template>
  <Layout>
    <ScrollToTop />
    <ScrollToAnchor />
    <router-view />
  </Layout>
</template>
