import { createApp, watch } from 'vue'
import App from './App.vue'
import router from './router'
import { i18n } from './i18n'
import './assets/styles.css'


const app = createApp(App)
app.use(router)
app.use(i18n)
app.mount('#app')


// react to language changes to set direction
watch(() => i18n.global.locale.value, (locale) => {
document.documentElement.lang = locale
document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr'
})