<template>
    <div class="carpetas-contenedor col-8">
        <div class="carpetas">
            <h2 class="texto">Carpetas</h2>
            <div class="grid-carpetas">
                <!-- Las carpetas se cargarán dinámicamente desde Rust -->
            </div>
        </div>
        <div class="contenido">
            
            <div class="contenido-items">
                <!-- Aquí se mostrará el contenido de la carpeta seleccionada -->
            </div>
        </div>
    </div>
</template>

<style scoped>
* {
    font-family: 'Courier New', monospace;
}

.carpetas-contenedor {
    height: 100%;
    display: flex;
    flex-direction: column;
    padding: 0 20px;
}

.carpetas {
    height: 50%;
    background: linear-gradient(180deg, #0a0015 0%, #1a0030 50%, #0a0015 100%);
    border: 1px solid rgba(131, 100, 255, 0.15);
    border-radius: 8px;
    box-shadow: 0 0 30px rgba(131, 100, 255, 0.05);
    padding: 16px 20px;
    margin-bottom: 12px;
    overflow-y: auto;
}

.contenido {
    height: 50%;
    background: linear-gradient(180deg, #0a0015 0%, #1a0030 50%, #0a0015 100%);
    border: 1px solid rgba(131, 100, 255, 0.15);
    border-radius: 8px;
    box-shadow: 0 0 30px rgba(131, 100, 255, 0.05);
    padding: 16px 20px;
    overflow-y: auto;
}

.texto {
    font-size: 0.8rem;
    padding-bottom: 10px;
    border-bottom: 2px solid rgba(131, 100, 255, 0.3);
    color: #8a6eff;
    text-transform: uppercase;
    letter-spacing: 3px;
    text-shadow: 0 0 10px rgba(131, 100, 255, 0.3);
    margin-bottom: 12px;
}

.grid-carpetas {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
    gap: 12px;
}

.contenido-items {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    color: #8a7aaa;
    font-size: 0.9rem;
}

/* Scrollbar cyberpunk */
.carpetas::-webkit-scrollbar,
.contenido::-webkit-scrollbar {
    width: 4px;
}

.carpetas::-webkit-scrollbar-track,
.contenido::-webkit-scrollbar-track {
    background: rgba(131, 100, 255, 0.02);
}

.carpetas::-webkit-scrollbar-thumb,
.contenido::-webkit-scrollbar-thumb {
    background: linear-gradient(180deg, #8364ff, #b388ff);
    border-radius: 2px;
    box-shadow: 0 0 15px rgba(131, 100, 255, 0.2);
}
</style>