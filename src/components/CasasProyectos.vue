<template>
  <div class="table-section">
    <div class="flex justify-between items-center mb-4">
      <h2 class="text-xl">
        <router-link
          to="/proyectos/casas"
          class="text-blue-500 hover:italic text-base md:text-xl"
        >
          ↗ Casas
        </router-link>
      </h2>
      <!-- Condición para mostrar el router-link -->
      <router-link
        v-if="!isInProyectosPage"
        to="/proyectos"
        class="text-blue-500 text-xs md:text-base hover:italic"
      >
        ← Todos los proyectos
      </router-link>
    </div>
    <table class="min-w-full table-fixed border-collapse">
      <tbody>
        <tr
          v-for="casa in casas"
          :key="casa.id"
          class="border-b hover:bg-blue-50 hover:italic text-xs md:text-sm"
        >
          <td class="w-1/12 py-4 md:py-2 pr-3">{{ casa.id }}</td>
          <td class="w-2/12 py-4 md:py-2 pr-3">{{ casa.nombre }}</td>
          <td class="w-1/12 py-4 md:py-2 pr-3">{{ casa.año }}</td>
          <td class="w-1/12 py-4 md:py-2 pr-3">{{ casa.tipo }}</td>
          <td class="w-2/12 py-4 md:py-2 pr-3">{{ casa.ubicacion }}</td>
          <td class="w-2/12 py-4 md:py-2 pr-3 text-xs">{{ casa.coautoria }}</td>
          <td class="w-1/12 py-4 md:py-2 pr-3">{{ casa.tipoObra }}</td>
          <td class="w-2/12 py-4 md:py-2 pr-3 text-xs">{{ casa.keywords }}</td>
          <td class="w-1/12 py-4 md:py-2 pr-3">
            <router-link
              :to="`/proyectos/casas/${casa.codigo}`"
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
    casas() {
      return this.$store.getters.getCasas;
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
