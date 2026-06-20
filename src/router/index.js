import { createRouter, createWebHistory } from "vue-router"
import Layout from "../Layout.vue"
import Inicio from "../paginas/Inicio.vue"


const routes =[
    { 
        path:"/",
        component:Layout,
        children:[
            
            {path:"", component:Inicio}
        ]
    },
   
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router