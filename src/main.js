import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { applyAnimeTitleOverrides } from './data/animeTitleOverrides'
import './assets/styles/variables.css'
import './assets/styles/base.css'

applyAnimeTitleOverrides()

createApp(App).use(router).mount('#app')