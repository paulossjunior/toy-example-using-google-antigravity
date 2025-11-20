import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './modules/core/router'

// Global Styles
import './assets/styles/main.css'
import './assets/styles/variables.css'
import './assets/styles/accessibility.css'
import './assets/styles/responsive.css'

const app = createApp(App)
app.use(createPinia())
app.use(router)

// Global Error Handler
app.config.errorHandler = (err, instance, info) => {
    console.error('Global Error:', err)
    console.error('Component:', instance)
    console.error('Info:', info)

    // In a real app, you would send this to Sentry or another error tracking service
}

app.mount('#app')
