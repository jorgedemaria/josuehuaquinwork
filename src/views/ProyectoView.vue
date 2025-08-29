<!-- eslint-disable prettier/prettier -->
<template>
  <div class="print-container">
    <!-- Mostrar DotSpin cuando está cargando -->
    <DotSpin v-if="loading" :isActive="loading" class="no-print" />
    <div class="lg:flex print-layout" v-if="!loading">
      <!-- Contenido del proyecto -->
      <div id="proyecto" class="project-content" v-if="proyecto">
        <!-- Header del proyecto -->
        <div class="project-header">
          <h1 class="project-title">
            {{ proyecto.codigo }} - {{ proyecto.nombre }}
          </h1>
          <div class="project-info">
            <p class="info-item">{{ proyecto.año }}</p>
            <p class="info-item">{{ proyecto.ubicacion }}</p>
            <p class="info-item">{{ proyecto.superficie }} m²</p>
            <p class="info-item" v-if="proyecto.coautoria">{{ proyecto.coautoria }}</p>
            <div class="keywords-spacer"></div>
            <p 
              v-for="keyword in proyecto.keywords.toLowerCase().split(' / ')"
              :key="keyword"
              class="info-item keywords"
            >
              {{ keyword.trim() }}
            </p>
          </div>
        </div>

        <!-- Grilla asimétrica para imágenes -->
        <div class="asymmetric-grid">
          <div
            v-for="(imagen, index) in proyecto.imagenes"
            :key="index"
            :class="`grid-item item-${index + 1}`"
          >
            <img
              :src="imagen"
              :title="proyecto.nombre"
              class="project-image"
              @click="openImageModal(imagen)"
            />
          </div>
        </div>
      </div>
      <p v-else class="no-project">No se encontró el proyecto.</p>

      <!-- Modal para ver imagen en grande -->
      <div
        v-if="selectedImage"
        class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-90 modal"
        @click.self="closeImageModal"
      >
        <img
          :src="selectedImage"
          class="max-w-[80%] max-h-full object-contain mx-auto"
        />
        <button
          @click="closeImageModal"
          class="absolute top-5 right-5 text-white text-3xl hover:scale-110 transition"
        >
          x
        </button>
      </div>

      <!-- <div
        class="mt-6 px-4 flex justify-end text-xs md:text-base atras sticky bottom-0 py-2 bg-white"
      >
        <router-link
          :to="backLink"
          class="text-blue-500 relative animate__animated animate__slideInRight underline"
        >
          <span class="hover:italic">{{ backButtonText }}</span>
        </router-link>
        <span class="mx-4">/</span>
        <router-link
          :to="'/proyectos'"
          class="text-blue-500 relative animate__animated animate__slideInRight underline"
        >
          <span class="hover:italic">Todos los proyectos</span>
        </router-link>
      </div> -->
    </div>
  </div>
</template>

<script>
import DotSpin from "@/components/DotSpin.vue";

export default {
  components: {
    DotSpin,
  },
  data() {
    return {
      loading: true,
      proyecto: null,
      selectedImage: null, // Imagen seleccionada para el modal
    };
  },
  computed: {
    backLink() {
      const { path } = this.$route;
      if (path.includes("/proyectos/refugios")) {
        return "/proyectos/refugios";
      } else if (path.includes("/proyectos/casas")) {
        return "/proyectos/casas";
      } else if (path.includes("/proyectos/equipamiento")) {
        return "/proyectos/equipamiento";
      } else if (path.includes("/proyectos/ocio")) {
        return "/proyectos/ocio";
      } else if (path.includes("/proyectos/educacion")) {
        return "/proyectos/educacion";
      } else if (path.includes("/proyectos/comercial")) {
        return "/proyectos/comercial";
      } else if (path.includes("/proyectos/tecnica")) {
        return "/proyectos/tecnica";
      }
      return "/proyectos";
    },
    backButtonText() {
      if (this.proyecto) {
        if (this.backLink.includes("/refugios")) {
          return "refugios";
        } else if (this.backLink.includes("/casas")) {
          return "casas";
        } else if (this.backLink.includes("/equipamiento")) {
          return "equipamiento";
        } else if (this.backLink.includes("/ocio")) {
          return "ocio";
        } else if (this.backLink.includes("/educacion")) {
          return "educación";
        } else if (this.backLink.includes("/comercial")) {
          return "comercial";
        } else if (this.backLink.includes("/tecnica")) {
          return "técnica";
        }
      }
      return "proyectos";
    },
  },
  methods: {
    openImageModal(imagen) {
      this.selectedImage = imagen;
    },
    closeImageModal() {
      this.selectedImage = null;
    },
    handleKeyDown(event) {
      if (event.key === "Escape") {
        this.closeImageModal();
      }
    },
  },
  mounted() {
    this.$nextTick(() => {
      // Agregar un event listener para la tecla 'Esc'
      window.addEventListener("keydown", this.handleKeyDown);
    });
  },
  beforeUnmount() {
    // Remover el event listener cuando el componente es destruido
    window.removeEventListener("keydown", this.handleKeyDown);
  },
  async created() {
    console.log("Componente creado. Estado de loading:", this.loading);
    try {
      const codigo = this.$route.params.codigo;

      // Obtener todas las tipologías del store
      const casas = this.$store.getters.getCasas;
      const refugios = this.$store.getters.getRefugios;
      const ocio = this.$store.getters.getOcio;
      const educacion = this.$store.getters.getEducacion;
      const equipamiento = this.$store.getters.getEquipamiento;
      const comercial = this.$store.getters.getComercial;
      const tecnica = this.$store.getters.getTecnica;

      // Buscar el proyecto en todas las tipologías
      this.proyecto =
        casas.find((item) => item.codigo === codigo) ||
        refugios.find((item) => item.codigo === codigo) ||
        ocio.find((item) => item.codigo === codigo) ||
        educacion.find((item) => item.codigo === codigo) ||
        equipamiento.find((item) => item.codigo === codigo) ||
        comercial.find((item) => item.codigo === codigo) ||
        tecnica.find((item) => item.codigo === codigo) ||
        null;

      if (this.proyecto) {
        document.title = `${this.proyecto.codigo} - ${this.proyecto.nombre}`;
      } else {
        console.log("No se encontró el proyecto con código:", codigo);
      }
    } catch (error) {
      console.log("Error al cargar el proyecto:", error);
    } finally {
      this.loading = false;
      console.log("Cargando completo. Estado de loading:", this.loading);
    }
  },
};
</script>

<style scoped>
/* Configuración base para impresión A4 */
.print-container {
  width: 100%;
  min-height: 100vh;
}

.print-layout {
  padding: 0.5rem;
}

.project-content {
  width: 100%;
  max-width: 210mm; /* Ancho A4 */
  margin: 0 auto;
}

/* Header del proyecto - asimétrico */
.project-header {
  margin-bottom: 2rem;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
}

.project-title {
  font-size: 1.2rem;
  font-weight: bold;
  margin-right: 1rem;
}

.project-info {
  text-align: right;
}

.info-item {
  font-size: 0.9rem;
  margin: 0.2rem 0;
  opacity: 0.8;
}

.keywords {
  font-style: italic;
  font-size: 0.75rem;
}

.keywords-spacer {
  height: 0.5rem;
}

/* Grid asimétrico - mantiene el caos controlado */
.asymmetric-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  grid-template-rows: repeat(8, minmax(80px, auto));
  gap: 0.8rem;
  min-height: calc(297mm - 120px); /* Altura A4 menos header y márgenes */
}

.grid-item {
  position: relative;
}

.project-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: all 0.3s ease;
}

.project-image:hover {
  cursor: crosshair;
  transform: scale(1.02);
}

/* Posicionamiento asimétrico específico */
.item-1 {
  grid-column: 1 / 4;
  grid-row: 1 / 3;
}

.item-2 {
  grid-column: 4 / 7;
  grid-row: 1 / 2;
}

.item-3 {
  grid-column: 5 / 7;
  grid-row: 2 / 4;
}

.item-4 {
  grid-column: 1 / 3;
  grid-row: 3 / 5;
}

.item-5 {
  grid-column: 3 / 6;
  grid-row: 4 / 6;
}

.item-6 {
  grid-column: 1 / 2;
  grid-row: 5 / 7;
}

.item-7 {
  grid-column: 6 / 7;
  grid-row: 5 / 8;
}

.item-8 {
  grid-column: 2 / 5;
  grid-row: 6 / 8;
}

.item-9 {
  grid-column: 5 / 6;
  grid-row: 7 / 8;
}

.item-10 {
  grid-column: 1 / 3;
  grid-row: 7 / 8;
}

/* Para más imágenes, continuar con patrones similares */
.item-11 {
  grid-column: 3 / 5;
  grid-row: 8 / 9;
}

.item-12 {
  grid-column: 5 / 7;
  grid-row: 8 / 9;
}

/* Modal sin cambios */
.modal {
  z-index: 2000;
}

.no-project {
  text-align: center;
  margin-top: 2rem;
}

/* Estilos específicos para impresión */
@media print {
  .no-print {
    display: none !important;
  }

  .print-container {
    margin: 0;
    padding: 15mm;
    background: white;
  }

  .project-image:hover {
    transform: none;
  }

  .project-image {
    cursor: default;
  }

  .asymmetric-grid {
    page-break-inside: avoid;
  }

  /* Forzar el layout a A4 */
  @page {
    size: A4;
    margin: 15mm;
  }
}

/* Responsive para pantalla */
@media screen and (max-width: 768px) {
  .asymmetric-grid {
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: repeat(12, minmax(60px, auto));
  }

  .project-title {
    font-size: 1rem;
  }

  .info-item {
    font-size: 0.8rem;
  }
}
</style>
