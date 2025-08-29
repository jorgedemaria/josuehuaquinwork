<template>
  <div class="">
    <div class="mb-8">
      <h1 class="text-2xl font-bold mb-4">equipamiento</h1>
      <div class="text-sm leading-relaxed max-w-4xl">
        <p class="mb-4">{{ textoEquipamiento.split("\n\n")[0] }}</p>
        <p>{{ textoEquipamiento.split("\n\n")[1] }}</p>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <div
        v-for="proyecto in equipamiento"
        :key="proyecto.id"
        class="cursor-pointer group"
        @click="irAProyecto(proyecto.codigo)"
      >
        <div class="mb-4 overflow-hidden">
          <img
            :src="proyecto.imagenes[0]"
            :alt="proyecto.nombre"
            class="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <div class="space-y-1 text-sm">
          <h3 class="font-semibold">{{ proyecto.nombre }}</h3>
          <p class="text-gray-600">{{ proyecto.ubicacion }}</p>
          <p class="text-gray-600">{{ proyecto.año }}</p>
          <p class="text-gray-600">
            {{ proyecto.superficie }}m² | {{ proyecto.materialidad }}
          </p>
          <p class="text-gray-500 text-xs">{{ proyecto.descripcion }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";

export default {
  name: "EquipamientosView",
  computed: {
    ...mapGetters(["getEquipamiento", "getTextos"]),
    equipamiento() {
      return this.getEquipamiento;
    },
    textoEquipamiento() {
      return this.getTextos.equipamiento;
    },
  },
  methods: {
    irAProyecto(codigo) {
      this.$router.push(`/proyectos/equipamiento/${codigo}`);
    },
  },
};
</script>
