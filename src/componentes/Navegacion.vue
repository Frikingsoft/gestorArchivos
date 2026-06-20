<template>
    <div class="navegacion col-4">
        <div class="navegar">
            <h2 class="textos">{{ texto }}</h2>
        </div>
        <div class="carpetas">
            <h2 class="textos">Bibliotecas</h2>
        </div>
        <div class="dispositivos">
            <h2 class="textos">Dispositivos</h2>
        </div>
    </div>    
</template>
<script setup>
    import { ref, onMounted } from "vue"
import { invoke } from "@tauri-apps/api/core"

const texto = ref("")

onMounted(async () => {
    texto.value = await invoke("mostrar_saludo")
})
</script>
<style scoped>
    *{
        color: white;
    }
    .navegacion{
        
        height: 100vh;
        background-color: rgba(131, 100, 255, 0.075);
    }
    .navegar{
        width: 100%;
        height: 30%;
        
    }
    .carpetas{
        width: 100%;
        height: 40%;
       
    }
    .dispositivos{
        width: 100%;
        height: 30%;
        
    }
    .textos{
        font-size: 1rem;
        padding-left: 20px;
        padding-top: 20px;
        border-bottom: 2px solid rgba(255, 255, 255, 0.15);
    }
</style>