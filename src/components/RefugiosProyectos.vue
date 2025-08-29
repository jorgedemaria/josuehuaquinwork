<template>
  <div class="table-section">
    <div class="flex justify-between items-center mb-4">
      <h2 class="text-xl flex-grow">
        <router-link
          to="/proyectos/refugios"
          class="text-blue-500 hover:italic text-base md:text-xl"
        >
          ↗ Refugios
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
          v-for="refugio in refugios"
          :key="refugio.id"
          class="border-b hover:bg-blue-50 hover:italic text-xs md:text-sm"
        >
          <td class="w-1/12 py-4 md:py-2 pr-3">{{ refugio.id }}</td>
          <td class="w-2/12 py-4 md:py-2 pr-3">{{ refugio.nombre }}</td>
          <td class="w-1/12 py-4 md:py-2 pr-3">{{ refugio.año }}</td>
          <td class="w-1/12 py-4 md:py-2 pr-3">{{ refugio.tipo }}</td>
          <td class="w-2/12 py-4 md:py-2 pr-3">{{ refugio.ubicacion }}</td>
          <td class="w-2/12 py-4 md:py-2 pr-3 text-xs">
            {{ refugio.coautoria }}
          </td>
          <td class="w-1/12 py-4 md:py-2 pr-3">{{ refugio.tipoObra }}</td>
          <td class="w-2/12 py-4 md:py-2 pr-3 text-xs">
            {{ refugio.keywords }}
          </td>
          <td class="w-1/12 py-4 md:py-2 pr-3">
            <router-link
              :to="`/proyectos/refugios/${refugio.codigo}`"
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
    refugios() {
      return this.$store.getters.getRefugios;
    },
    isInProyectosPage() {
      return this.$route.path === "/proyectos"; // Verifica si estás en la ruta /proyectos
    },
  },
};
</script>

<style scoped>
table tbody tr:last-child {
  border-bottom: none;
}
</style>
