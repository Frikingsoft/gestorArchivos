<template>
    <div class="navegacion col-4">
        <div class="navegar">
            <h2 class="textos">Navegación</h2>
            <div 
                v-for="item in navegaciones" 
                :key="item.nombre"
                class="nav-item"
                :class="{ active: item.activo }"
                @click="marcarActivo(item)"
            >
                <font-awesome-icon :icon="item.icono" class="nav-icon" />
                <span>{{ item.nombre }}</span>
            </div>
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
import { ref } from "vue"

const navegaciones = ref([
    { nombre: "Inicio", icono: "home", ruta: "/inicio", activo: true },
    { nombre: "Recientes", icono: "clock", ruta: "/recientes", activo: false },
    { nombre: "Favoritos", icono: "star", ruta: "/favoritos", activo: false },
    { nombre: "Papelera", icono: "trash", ruta: "/papelera", activo: false }
])

const marcarActivo = (item) => {
    navegaciones.value.forEach(nav => nav.activo = false)
    item.activo = true
}
</script>

<style scoped>
* {
    color: white;
    font-family: 'Courier New', monospace;
}

.navegacion {
    height: 100vh;
    background: linear-gradient(180deg, #0a0015 0%, #1a0030 50%, #0a0015 100%);
    border-right: 2px solid rgba(131, 100, 255, 0.3);
    box-shadow: 4px 0 30px rgba(131, 100, 255, 0.1);
}

.navegar {
    width: 100%;
    height: 30%;
}

.carpetas {
    width: 100%;
    height: 40%;
}

.dispositivos {
    width: 100%;
    height: 30%;
}

.textos {
    font-size: 0.8rem;
    padding-left: 20px;
    padding-top: 20px;
    padding-bottom: 10px;

    color: #8a6eff;
    text-transform: uppercase;
    letter-spacing: 3px;
    text-shadow: 0 0 10px rgba(131, 100, 255, 0.3);
}

.nav-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 20px;
    cursor: pointer;
    transition: all 0.3s ease;
    margin: 4px 10px;
    border-radius: 8px;
    position: relative;
    border: 1px solid transparent;
}

.nav-item:hover {
    transform: translateX(6px);
    background: rgba(131, 100, 255, 0.08);

    box-shadow: 0 0 20px rgba(131, 100, 255, 0.05);
}

.nav-item:hover .nav-icon {
    color: #a88bff;
    text-shadow: 0 0 20px rgba(131, 100, 255, 0.5);
}

.nav-item.active {
    background: rgba(131, 100, 255, 0.15);
    border: 1px solid rgba(131, 100, 255, 0.4);
    box-shadow: 
        0 0 20px rgba(131, 100, 255, 0.2),
        inset 0 0 30px rgba(131, 100, 255, 0.05);
    transform: translateX(6px);
}

.nav-item.active::after {
    content: '';
    position: absolute;
    left: 0;
    top: 20%;
    height: 60%;
    width: 3px;
    background: linear-gradient(180deg, 
        transparent,
        #8364ff,
        #b388ff,
        #8364ff,
        transparent
    );
    border-radius: 2px;
    box-shadow: 
        0 0 15px #8364ff,
        0 0 30px rgba(131, 100, 255, 0.3);
    animation: pulseNeon 2s ease-in-out infinite;
}

.nav-item.active .nav-icon {
    color: #b388ff;
    text-shadow: 
        0 0 20px rgba(131, 100, 255, 0.6),
        0 0 40px rgba(131, 100, 255, 0.3),
        0 0 60px rgba(131, 100, 255, 0.1);
}

.nav-item.active span {
    color: #d4c4ff;
    text-shadow: 0 0 20px rgba(131, 100, 255, 0.3);
}

.nav-icon {
    width: 18px;
    color: #6a4e9a;
    font-size: 16px;
    transition: all 0.3s ease;
}

.nav-item span {
    font-size: 0.9rem;
    color: #8a7aaa;
    transition: all 0.3s ease;
    letter-spacing: 0.5px;
}

.nav-item:not(.active):hover .nav-icon {
    color: #a88bff;
    text-shadow: 0 0 15px rgba(131, 100, 255, 0.3);
}

.nav-item:not(.active):hover span {
    color: #b8a8e0;
}

@keyframes pulseNeon {
    0%, 100% {
        opacity: 1;
        box-shadow: 0 0 15px #8364ff, 0 0 30px rgba(131, 100, 255, 0.3);
    }
    50% {
        opacity: 0.7;
        box-shadow: 0 0 25px #8364ff, 0 0 50px rgba(131, 100, 255, 0.5);
    }
}

.navegacion::-webkit-scrollbar {
    width: 4px;
}

.navegacion::-webkit-scrollbar-track {
    background: rgba(131, 100, 255, 0.05);
}

.navegacion::-webkit-scrollbar-thumb {
    background: linear-gradient(180deg, #8364ff, #b388ff);
    border-radius: 2px;
    box-shadow: 0 0 15px rgba(131, 100, 255, 0.3);
}
</style>