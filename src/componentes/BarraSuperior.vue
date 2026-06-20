<template>
      <div class="barra_superior col-12">
      <div class="titulo_costado">
        <img src="/logo.png" class="logo">
        <h1 class="titulo">estudiOS</h1>
        <button class="boton_control">  </button>
        <button class="boton_control">  </button>
      </div>
      <div class="rutas">
        <p>Ruta : </p>
      </div>
      <div class="buscador">
        <input type="text" placeholder="Buscar . . ." class="buscar">
      </div>
      <div class="botones_superior">
         <button class="botones_accion"></button>
         <button class="botones_accion"></button>
         <button class="botones_accion"></button>
      </div>
    </div>
</template>
<style scoped>
.barra_superior{
    
    display: flex;
    align-items: center;
   
    height: 64px;
    border: 2px solid rgba(46, 32, 154, 0.7);
    border-radius: 10px;
    box-shadow:
        inset 0 1px 8px rgba(130,100,255,.35),
        inset 0 -1px 8px rgba(130,100,255,.35);
  }
  .titulo_costado{
    display: flex;
    width: 20%;
   
  }
  
  .logo{
    display: flex;
    padding-left: 20px;
    width: 48px;
    height: 48px;
  }
  .boton_control{
    width: 48px;
    height: 48px;
    margin-left: 20px;
  }
  .titulo{
   
    

    color: white;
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
    border-radius: 10%/90%;
    background-color: transparent;
     border: 2px solid rgba(46, 32, 154, 0.7);
     font-size: 2rem;
     padding-left: 20px;
  }
 
  .botones_superior{
    width: 15%;
    height: 100%;
    display: flex;
    justify-content: flex-end;
    align-items: center;    
  }
  .botones_accion{
    width: 48px;
    height: 48px;
    margin-right: 10px;
  }


</style>