<template>
  <div class="flex items-end justify-between my-10 relative">
    <router-link to="/" class="font-bold relative">
      <header class="home-header">
        <h1 class="text-3xl hover:italic hover:text-blue-500" id="titles">
          Josué Huaquín
        </h1>
      </header>
    </router-link>

    <button
      class="lg:hidden text-blue-500 font-bold animate__animated animate__fadeInDown animate__faster"
      @click="isMenuOpen = !isMenuOpen"
    >
      <span class="text-5xl">+</span>
    </button>

    <nav
      class="hidden lg:flex justify-center text-sm items-center space-x-20 animate__animated animate__fadeInDown animate__faster"
    >
      <router-link
        to="/"
        exact-active-class="text-blue-500"
        class="font-bold relative"
      >
        <span class="underline-hover">Inicio</span>
      </router-link>

      <div
        class="relative"
        @mouseenter="isDropdownOpen = true"
        @mouseleave="isDropdownOpen = false"
      >
        <router-link
          to="/proyectos"
          :class="{ 'text-blue-500': isActive }"
          class="font-bold relative"
        >
          <span class="underline-hover">Proyectos</span>
        </router-link>
        <ul
          v-if="isDropdownOpen"
          class="absolute bg-white border border-black mt-1 animate__animated animate__fadeIn animate__faster"
        >
          <li>
            <router-link
              to="/proyectos/casas"
              class="block px-4 py-2 hover:italic hover:text-blue-500"
              id="dropdown-menu"
            >
              Casas
            </router-link>
          </li>
          <li>
            <router-link
              to="/proyectos/refugios"
              class="block px-4 py-2 hover:italic hover:text-blue-500"
              id="dropdown-menu"
            >
              Refugios
            </router-link>
          </li>
          <li>
            <router-link
              to="/proyectos/ocio"
              class="block px-4 py-2 hover:italic hover:text-blue-500"
              id="dropdown-menu"
            >
              Ocio
            </router-link>
          </li>
          <li>
            <router-link
              to="/proyectos/educacion"
              class="block px-4 py-2 hover:italic hover:text-blue-500"
              id="dropdown-menu"
            >
              Educación
            </router-link>
          </li>
          <li>
            <router-link
              to="/proyectos/equipamiento"
              class="block px-4 py-2 hover:italic hover:text-blue-500"
              id="dropdown-menu"
            >
              Equipamiento
            </router-link>
          </li>
          <li>
            <router-link
              to="/proyectos/comercial"
              class="block px-4 py-2 hover:italic hover:text-blue-500"
              id="dropdown-menu"
            >
              Comercial
            </router-link>
          </li>
          <li>
            <router-link
              to="/proyectos/tecnica"
              class="block px-4 py-2 mb-2 hover:italic hover:text-blue-500"
              id="dropdown-menu"
            >
              Técnica
            </router-link>
          </li>
        </ul>
      </div>

      <router-link
        to="/about"
        exact-active-class="text-blue-500"
        class="font-bold relative"
      >
        <span class="underline-hover">About</span>
      </router-link>
      <router-link
        to="/contacto"
        exact-active-class="text-blue-500"
        class="font-bold relative"
      >
        <span class="underline-hover">Contacto</span>
      </router-link>
    </nav>

    <!-- Menú lateral -->
    <div
      class="fixed inset-0 bg-gray-800 bg-opacity-50 transition-opacity lg:hidden"
      v-if="isMenuOpen"
      @click="isMenuOpen = false"
    ></div>

    <div
      class="fixed right-0 top-0 w-64 h-full bg-white shadow-lg transform transition-transform lg:hidden flex flex-col menu_lateral"
      :class="{ 'translate-x-full': !isMenuOpen, 'translate-x-0': isMenuOpen }"
    >
      <nav class="flex flex-col p-4 space-y-4 mt-10 flex-grow">
        <router-link
          to="/"
          exact-active-class="text-blue-500"
          class="font-bold hover:italic"
        >
          Inicio
        </router-link>
        <router-link
          to="/proyectos"
          :class="{ 'text-blue-500': isActive }"
          class="font-bold hover:italic"
          @click="closeMenu"
        >
          Proyectos
        </router-link>
        <router-link
          to="/about"
          exact-active-class="text-blue-500"
          class="font-bold hover:italic"
          @click="closeMenu"
        >
          About
        </router-link>
        <router-link
          to="/contacto"
          exact-active-class="text-blue-500"
          class="font-bold hover:italic"
          @click="closeMenu"
        >
          Contacto
        </router-link>
      </nav>
      <div class="text-sm mt-auto mb-6 ml-4">
        Josué Huaquín,
        <br />
        2024
      </div>
    </div>
  </div>
</template>

<script>
import "animate.css";

export default {
  data() {
    return {
      isDropdownOpen: false,
      isMenuOpen: false, // Estado del menú
    };
  },
  computed: {
    isActive() {
      const path = this.$route.path;
      return (
        path.startsWith("/proyectos/casas") ||
        path.startsWith("/proyectos/refugios") ||
        path.startsWith("/proyectos/ocio") ||
        path.startsWith("/proyectos/educacion") ||
        path.startsWith("/proyectos/equipamiento") ||
        path.startsWith("/proyectos/comercial") ||
        path.startsWith("/proyectos/tecnica") ||
        path === "/proyectos"
      );
    },
  },
  mounted() {
    document.addEventListener("click", this.handleClickOutside);
  },
  beforeUnmount() {
    document.removeEventListener("click", this.handleClickOutside);
  },
  methods: {
    handleClickOutside(event) {
      const dropdown = this.$el.querySelector("ul");
      if (this.isDropdownOpen && dropdown && !dropdown.contains(event.target)) {
        this.isDropdownOpen = false;
      }

      // Cierra el menú si se hace clic fuera de él
      if (this.isMenuOpen && !this.$el.contains(event.target)) {
        this.isMenuOpen = false;
      }
    },
    closeMenu() {
      this.isMenuOpen = false;
    },
  },
};
</script>

<style scoped>
nav {
  font-family: "Space Mono", monospace;
  z-index: 100;
}
#dropdown-menu {
  font-family: "Space Mono", monospace;
}

.menu_lateral {
  z-index: 600;
}

/* Estilo para el efecto de subrayado */
.underline-hover {
  position: relative;
  overflow: hidden;
}

.underline-hover::after {
  content: "";
  position: absolute;
  left: 50%;
  bottom: -3px; /* Ajusta la distancia del subrayado desde el texto */
  width: 0;
  height: 2px; /* Grosor de la línea de subrayado */
  background-color: black; /* Color de la línea de subrayado */
  transition: width 0.3s ease, left 0.3s ease; /* Efecto de transición */
}

.underline-hover:hover::after {
  width: 100%;
  left: 0; /* Mueve la línea a la izquierda para expandirse hacia los lados */
}
</style>
