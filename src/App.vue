<template>
  <div id="app" class="mx-5 md:mx-10">
    <NavBar />
    <!-- Añade el mode="out-in" para que funcione la animación entre rutas -->
    <transition name="custom-slide" mode="out-in">
      <router-view />
    </transition>
  </div>
</template>

<script>
import NavBar from "./components/NavBar.vue";

export default {
  components: {
    NavBar,
  },
};
</script>

<style>
/* Estilos generales */

/* Usar slideInLeft de Animate.css */
.custom-slide-enter-active {
  animation: slideInLeft 0.5s; /* Animación al entrar */
}
.custom-slide-leave-active {
  animation: slideOutRight 0.5s; /* Animación al salir (puedes cambiarla según lo que quieras) */
}
* {
  text-transform: lowercase;
}
</style>
