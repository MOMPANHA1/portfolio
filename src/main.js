import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { reveal } from './directives/reveal'
import './assets/styles/main.css'

const app = createApp(App)
app.use(router)
app.directive('reveal', reveal)

router.isReady().then(() => {
  app.mount('#app')

  // Fade out the preloader from index.html, then remove it
  const preloader = document.getElementById('preloader')
  if (preloader) {
    requestAnimationFrame(() => preloader.classList.add('is-hidden'))
    preloader.addEventListener('transitionend', () => preloader.remove(), { once: true })
  }
})
