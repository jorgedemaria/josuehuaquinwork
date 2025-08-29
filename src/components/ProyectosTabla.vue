<template>
  <CasasProyectos class="" />
  <RefugiosProyectos class="mt-6" />
  <OcioProyectos class="mt-6" />
  <EducacionProyectos class="mt-6" />
  <EquipamientosProyectos class="mt-6" />
  <ComercialProyectos class="mt-6" />
  <TecnicaProyectos class="mt-6" />
</template>

<script>
import CasasProyectos from "./CasasProyectos.vue";
import RefugiosProyectos from "./RefugiosProyectos.vue";
import OcioProyectos from "./OcioProyectos.vue";
import EducacionProyectos from "./EducacionProyectos.vue";
import EquipamientosProyectos from "./EquipamientosProyectos.vue";
import ComercialProyectos from "./ComercialProyectos.vue";
import TecnicaProyectos from "./TecnicaProyectos.vue";

export default {
  components: {
    CasasProyectos,
    RefugiosProyectos,
    OcioProyectos,
    EducacionProyectos,
    EquipamientosProyectos,
    ComercialProyectos,
    TecnicaProyectos,
  },
  props: {
    casas: Array,
    refugios: Array,
    ocio: Array,
    educacion: Array,
    equipamientos: Array,
    comercial: Array,
    tecnica: Array,
  },
};
</script>

<style scoped>
table tbody tr:last-child {
  border-bottom: none;
}
</style>
