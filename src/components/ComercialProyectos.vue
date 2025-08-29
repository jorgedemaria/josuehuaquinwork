<template>
  <div class="table-section">
    <div class="flex justify-between items-center mb-4">
      <h2 class="text-xl flex-grow">
        <router-link
          to="/proyectos/comercial"
          class="text-blue-500 hover:italic text-base md:text-xl"
        >
          ↗ Comercial
        </router-link>
      </h2>
      <router-link
        v-if="!isInProyectosPage"
        to="/proyectos"
        class="text-blue-500 text-xs md:text-base hover:italic"
        >← Todos los proyectos</router-link
      >
    </div>
    <table class="min-w-full table-fixed border-collapse">
      <tbody>
        <tr
          v-for="proyecto in comercial"
          :key="proyecto.id"
          class="border-b hover:bg-blue-50 hover:italic text-xs md:text-sm"
        >
          <td class="w-1/12 py-4 md:py-2 pr-3">{{ proyecto.id }}</td>
          <td class="w-2/12 py-4 md:py-2 pr-3">{{ proyecto.nombre }}</td>
          <td class="w-1/12 py-4 md:py-2 pr-3">{{ proyecto.año }}</td>
          <td class="w-1/12 py-4 md:py-2 pr-3">{{ proyecto.tipo }}</td>
          <td class="w-2/12 py-4 md:py-2 pr-3">{{ proyecto.ubicacion }}</td>
          <td class="w-2/12 py-4 md:py-2 pr-3 text-xs">
            {{ proyecto.coautoria }}
          </td>
          <td class="w-1/12 py-4 md:py-2 pr-3">{{ proyecto.tipoObra }}</td>
          <td class="w-2/12 py-4 md:py-2 pr-3 text-xs">
            {{ proyecto.keywords }}
          </td>
          <td class="w-1/12 py-4 md:py-2 pr-3">
            <router-link
              :to="`/proyectos/comercial/${proyecto.codigo}`"
              class="text-blue-500 hover:underline"
            >
              ir
            </router-link>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
export default {
  computed: {
    comercial() {
      return this.$store.getters.getComercial;
    },
    isInProyectosPage() {
      return this.$route.path === "/proyectos";
    },
  },
};
</script>

<style scoped>
table tbody tr:last-child {
  border-bottom: none;
}
</style>
