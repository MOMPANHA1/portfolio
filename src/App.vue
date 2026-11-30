<script setup>
import Navbar from '@/components/Navbar.vue'
import Footer from '@/components/Footer.vue'
import BackToTop from '@/components/ui/BackToTop.vue'
</script>

<template>
  <a
    href="#main"
    class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-bg"
  >
    Skip to content
  </a>
  <Navbar />
  <main id="main">
    <RouterView />
  </main>
  <Footer />
  <BackToTop />
</template>
