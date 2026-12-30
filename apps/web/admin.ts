import {createApp} from 'vue'
import {createPinia} from 'pinia'
import Admin from './Admin.vue'
import './web.css'
import './admin.css'
createApp(Admin).use(createPinia()).mount('#app')
