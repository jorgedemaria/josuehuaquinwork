<template>
  <div class="">
    <!-- Introducción del portafolio -->
    <div class="mb-12">
      <h1 class="text-3xl font-bold mb-6">trabajo</h1>
      <div class="text-sm leading-relaxed max-w-4xl mb-8">
        <p>
          Titulado con distinción por la Universidad Austral de Chile (2015).
          Con amplia experiencia en proyectos para instituciones públicas y
          privadas, he liderado iniciativas en contextos de territorios aislados
          y alta fragilidad socioambiental, como los equipamientos para los
          Parques Nacionales Mocho Choshuenco y Alerce Costero, y viviendas
          rurales co-diseñadas con comunidades locales.
        </p>
      </div>
    </div>

    <!-- Grid de tipologías -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      <!-- CASAS -->
      <router-link to="/proyectos/casas" class="group cursor-pointer">
        <div class="mb-4 overflow-hidden">
          <img
            :src="casas[0]?.imagenes[0]"
            alt="Casas"
            class="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <div class="space-y-1 text-sm">
          <h2 class="font-bold text-lg">casas</h2>
          <p class="text-gray-600">{{ casas.length }} proyectos</p>
        </div>
      </router-link>

      <!-- REFUGIOS -->
      <router-link to="/proyectos/refugios" class="group cursor-pointer">
        <div class="mb-4 overflow-hidden">
          <img
            :src="refugios[0]?.imagenes[0]"
            alt="Refugios"
            class="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <div class="space-y-1 text-sm">
          <h2 class="font-bold text-lg">refugios</h2>
          <p class="text-gray-600">{{ refugios.length }} proyectos</p>
        </div>
      </router-link>

      <!-- OCIO -->
      <router-link to="/proyectos/ocio" class="group cursor-pointer">
        <div class="mb-4 overflow-hidden">
          <img
            :src="ocio[0]?.imagenes[0]"
            alt="Ocio"
            class="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <div class="space-y-1 text-sm">
          <h2 class="font-bold text-lg">ocio</h2>
          <p class="text-gray-600">{{ ocio.length }} proyectos</p>
        </div>
      </router-link>

      <!-- EDUCACIÓN -->
      <router-link to="/proyectos/educacion" class="group cursor-pointer">
        <div class="mb-4 overflow-hidden">
          <img
            :src="educacion[0]?.imagenes[0]"
            alt="Educación"
            class="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <div class="space-y-1 text-sm">
          <h2 class="font-bold text-lg">educación</h2>
          <p class="text-gray-600">{{ educacion.length }} proyectos</p>
        </div>
      </router-link>

      <!-- EQUIPAMIENTO -->
      <router-link to="/proyectos/equipamiento" class="group cursor-pointer">
        <div class="mb-4 overflow-hidden">
          <img
            :src="equipamiento[0]?.imagenes[0]"
            alt="Equipamiento"
            class="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <div class="space-y-1 text-sm">
          <h2 class="font-bold text-lg">equipamiento</h2>
          <p class="text-gray-600">{{ equipamiento.length }} proyectos</p>
        </div>
      </router-link>

      <!-- COMERCIAL -->
      <router-link to="/proyectos/comercial" class="group cursor-pointer">
        <div class="mb-4 overflow-hidden">
          <img
            :src="comercial[0]?.imagenes[0]"
            alt="Comercial"
            class="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <div class="space-y-1 text-sm">
          <h2 class="font-bold text-lg">comercial</h2>
          <p class="text-gray-600">{{ comercial.length }} proyectos</p>
        </div>
      </router-link>

      <!-- TÉCNICA -->
      <router-link to="/proyectos/tecnica" class="group cursor-pointer">
        <div class="mb-4 overflow-hidden">
          <img
            :src="tecnica[0]?.imagenes[0]"
            alt="Técnica"
            class="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <div class="space-y-1 text-sm">
          <h2 class="font-bold text-lg">técnica</h2>
          <p class="text-gray-600">{{ tecnica.length }} proyectos</p>
        </div>
      </router-link>
    </div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";

export default {
  name: "ProyectosView",
  computed: {
    ...mapGetters([
      "getCasas",
      "getRefugios",
      "getOcio",
      "getEducacion",
      "getEquipamiento",
      "getComercial",
      "getTecnica",
    ]),
    casas() {
      return this.getCasas;
    },
    refugios() {
      return this.getRefugios;
    },
    ocio() {
      return this.getOcio;
    },
    educacion() {
      return this.getEducacion;
    },
    equipamiento() {
      return this.getEquipamiento;
    },
    comercial() {
      return this.getComercial;
    },
    tecnica() {
      return this.getTecnica;
    },
  },
};
</script>
