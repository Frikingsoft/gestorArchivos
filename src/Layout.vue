<template>
    <div class="gestor">
        <BarraSuperior class="col-12 barra-superior"/>
        <div class="contenedor-principal col-12">
            <Navegacion class="col-4 navegacion-lateral"/>
            <div class="contenido-derecho col-8">
                <RouterView />
            </div>
        </div>
    </div> 
</template>

<script setup>
import BarraSuperior from "./componentes/BarraSuperior.vue"
import Navegacion from "./componentes/Navegacion.vue"
import { RouterView } from "vue-router"
</script>

<style>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Courier New', monospace;
}

.gestor {
    display: grid;
    overflow: hidden;
    grid-template-columns: repeat(12, 1fr);
    grid-template-rows: auto 1fr;
    width: 100%;
    height: 100vh;
    background: radial-gradient(ellipse at center, #0a0015 0%, #05000a 50%, #000000 100%);
    position: relative;
}

.gestor::before {
    content: '';
    position: absolute;
    inset: 0;
    background: 
        linear-gradient(rgba(131, 100, 255, 0.02) 1px, transparent 1px),
        linear-gradient(90deg, rgba(131, 100, 255, 0.02) 1px, transparent 1px);
    background-size: 30px 30px;
    pointer-events: none;
    z-index: 0;
}

.barra-superior {
    grid-column: span 12;
    grid-row: 1;
    z-index: 2;
    padding: 6px 12px;
}

.contenedor-principal {
    grid-column: span 12;
    grid-row: 2;
    display: grid;
    grid-template-columns: repeat(12, 1fr);
    overflow: hidden;
    z-index: 1;
}

.navegacion-lateral {
    grid-column: span 4;
    height: 100%;
    overflow-y: auto;
   
}

.contenido-derecho {
    grid-column: span 8;
    height: 100%;
    overflow-y: auto;
    padding: 16px 20px 20px 20px;
    background: rgba(131, 100, 255, 0.02);
}

/* ============================================
   ESTILOS PARA EL CONTENIDO (RouterView)
   ============================================ */
.contenido-derecho .texto {
    font-size: 0.8rem;
    padding-bottom: 10px;
  
    color: #8a6eff;
    text-transform: uppercase;
    letter-spacing: 3px;
    text-shadow: 0 0 10px rgba(131, 100, 255, 0.3);
    margin-bottom: 16px;
}

.contenido-derecho .grid-carpetas {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    gap: 12px;
    min-height: 100px;
}

.contenido-derecho .carpetas {
    padding: 20px 0;
  
}

/* Scrollbar cyberpunk */
.navegacion-lateral::-webkit-scrollbar,
.contenido-derecho::-webkit-scrollbar {
    width: 4px;
}

.navegacion-lateral::-webkit-scrollbar-track,
.contenido-derecho::-webkit-scrollbar-track {
    background: rgba(131, 100, 255, 0.02);
}

.navegacion-lateral::-webkit-scrollbar-thumb,
.contenido-derecho::-webkit-scrollbar-thumb {
    background: linear-gradient(180deg, #8364ff, #b388ff);
    border-radius: 2px;
    box-shadow: 0 0 15px rgba(131, 100, 255, 0.2);
}

/* ============================================
   CLASES DE GRID
   ============================================ */
.col-1  { grid-column: span 1; }
.col-2  { grid-column: span 2; }
.col-3  { grid-column: span 3; }
.col-4  { grid-column: span 4; }
.col-5  { grid-column: span 5; }
.col-6  { grid-column: span 6; }
.col-7  { grid-column: span 7; }
.col-8  { grid-column: span 8; }
.col-9  { grid-column: span 9; }
.col-10 { grid-column: span 10; }
.col-11 { grid-column: span 11; }
.col-12 { grid-column: span 12; }
</style>