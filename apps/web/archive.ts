import {createApp} from 'vue'
import {createPinia} from 'pinia'
import Archive from './Archive.vue'
import './web.css'
createApp(Archive).use(createPinia()).mount('#app')
