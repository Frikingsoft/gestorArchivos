<template>
    <div class="gestor">
        <BarraSuperior/>
        <Navegacion/>
        <Router-View/>
    </div> 
</template>
<script setup>
 import BarraSuperior from "./componentes/BarraSuperior.vue"
 import Navegacion from "./componentes/Navegacion.vue"
 import { RouterView } from "vue-router"
</script>
<style>
    *{
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
  .gestor{
    display: grid;
   overflow: hidden;
    grid-template-columns: repeat(12, 1fr);
    width: 100%;
    height: 100vh;
   background-color: rgba(3, 7, 46);  
    
  }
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