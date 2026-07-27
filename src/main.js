// src/main.js
import { createApp } from 'vue'
import App from './App.vue'
import router from "./router/index.js"

// 1. Importar FontAwesome
import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

// 2. Importar SOLO los 4 iconos que necesitas
import { 
  faHome,        // Inicio
  faClock,       // Recientes
  faStar,        // Favoritos
  faTrash        // Papelera
} from '@fortawesome/free-solid-svg-icons'

// 3. Añadir a la librería
library.add(faHome, faClock, faStar, faTrash)

// 4. Crear la app
const app = createApp(App)
app.component('font-awesome-icon', FontAwesomeIcon)
app.use(router)
app.mount('#app')