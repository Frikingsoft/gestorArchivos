<template>
      <div class="barra_superior col-12">
      <div class="titulo_costado">
        <img src="/logo.png" class="logo">
        <h1 class="titulo">EstudiOS</h1>
        <button class="boton_control"> <img src="/iconos/atras.png"/> </button>
        <button class="boton_control"><img src="/iconos/adelante.png"/>  </button>
      </div>
      <div class="rutas">
        <p>Ruta : </p>
      </div>
      <div class="buscador">
        <input type="text" placeholder="Buscar . . ." class="buscar">
      </div>
      <div class="botones_superior">
         <button class="botones_accion"> <img src="/iconos/minimizar.png"> </button>
         <button class="botones_accion"><img src="/iconos/maximizar.png"></button>
         <button class="botones_accion"><img src="/iconos/cerrar.png"></button>
      </div>
    </div>
</template>
<style scoped>
.barra_superior{
    
    display: flex;
    align-items: center;
    height: 48px;
    border: 2px solid rgba(46, 32, 154, 0.7);
    border-radius: 10px;
    box-shadow:
        inset 0 1px 8px rgba(130,100,255,.35),
        inset 0 -1px 8px rgba(130,100,255,.35);
  }
  .titulo_costado{
    display: flex;
    width: 20%;
    align-items: center;
  }
  
  .logo{
    display: flex;
    margin-left: 20px;
    width: 40px;
    height: 40px;
  }
  .boton_control{
    width: 36px;
    height: 36px;
    margin-left: 20px;
    border: none;
    background-color: transparent;
   
   
  }
  .boton_control img{
    width: 100%;
    height: 100%;
  }
  .titulo{
    color: white;
  font-size: 1.5rem;
   display: flex;
    align-items: center;
    padding-left: 20px;

 
  }
  .rutas{
    width: 35%;
    height: 100%;
    display: flex;
    align-items: center;
    color: white;
  }
  .buscador{
    width: 30%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .buscar{
    width: 80%;
    height: 70%;
    border-radius: 10px;
    background-color: transparent;
     border: none;
     font-size: 1.3rem;
     padding-left: 20px;
     color: white;
  }

  .botones_superior{
    width: 15%;
    height: 100%;
    display: flex;
    justify-content: flex-end;
    align-items: center;    
  }
  .botones_accion{
    width: 40px;
    height: 40px;
    margin-right: 10px;
    background-color: transparent;
    border: none;
  }
  .botones_accion img{
    width: 100%;
    height: 100%;
  }


</style>