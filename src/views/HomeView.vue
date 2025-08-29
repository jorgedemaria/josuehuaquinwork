<template>
  <div class="home-container">
    <!-- Header del home -->
    <div class="home-header">
      <div class="home-info">
        <p class="info-text">arquitecto</p>
        <p class="info-text">valdivia, chile</p>
      </div>
    </div>

    <!-- Grid asimétrico con imágenes clickeables -->
    <div class="home-grid">
      <div
        v-for="(image, index) in homeImages"
        :key="index"
        :class="`grid-item home-item-${index + 1}`"
        @click="goToProject(image)"
        class="project-card"
      >
        <img :src="image.src" :alt="image.alt" class="home-image" />
        <div class="project-overlay">
          <p class="project-name">{{ image.projectName }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      homeImages: [
        {
          src: require("@/assets/FOTOS PROYECTOS/01_CASAS/x 02_CASA PRISMA/C04_03.jpg"),
          alt: "Casa Prisma",
          projectName: "Casa Prisma",
          route: "/proyectos/casas/C04",
        },
        {
          src: require("@/assets/FOTOS PROYECTOS/02_REFUGIOS/x 02_REFUGIO MUQUÉN/R03_01.jpg"),
          alt: "Refugio Muquén",
          projectName: "Refugio Quitratue",
          route: "/proyectos/refugios/R04",
        },
        {
          src: require("@/assets/FOTOS PROYECTOS/03_OCIO/x 01_QUINCHO CAYUMAPU/O01_02.jpg"),
          alt: "Quincho Cayumapu",
          projectName: "Quincho P40",
          route: "/proyectos/ocio/O02",
        },
        {
          src: require("@/assets/FOTOS PROYECTOS/04_EDUCACIÓN/x 01_ESCUELAS ARAUCANÍA/E01_01.jpg"),
          alt: "Escuelas Araucanía",
          projectName: "Escuelas Rurales Araucanía",
          route: "/proyectos/educacion/ED02",
        },
        {
          src: require("@/assets/FOTOS PROYECTOS/05_EQUIPAMIENTO/x 01_CASA DE AGUA/EQ01_01.jpg"),
          alt: "Casa de Agua",
          projectName: "Parque Recreativo Casa de Agua",
          route: "/proyectos/equipamiento/EQ04",
        },
        {
          src: require("@/assets/FOTOS PROYECTOS/06_COMERCIAL/x 01_CUSTUM CARS/CO01_04.jpg"),
          alt: "Custom Cars",
          projectName: "Custom Cars",
          route: "/proyectos/comercial/CM02",
        },
        {
          src: require("@/assets/FOTOS PROYECTOS/07_DESARROLLO TÉCNICO/T01_08.jpg"),
          alt: "Desarrollo Técnico",
          projectName: "Desarrollo Técnico Constructivo",
          route: "/proyectos/tecnica/T01",
        },
        {
          src: require("@/assets/FOTOS PROYECTOS/01_CASAS/x 01_CASA FORTALEZA/C05_03.jpg"),
          alt: "Casa Fortaleza",
          projectName: "Casa Fortaleza",
          route: "/proyectos/casas/C05",
        },
        {
          src: require("@/assets/FOTOS PROYECTOS/02_REFUGIOS/01_REFUGIO SANTA ROSA/R02_02.jpg"),
          alt: "Refugio Santa Rosa",
          projectName: "Refugio Casa de Agua",
          route: "/proyectos/refugios/R02",
        },
        {
          src: require("@/assets/FOTOS PROYECTOS/04_EDUCACIÓN/x 02_COLEGIO MARÍA AUXILIADORA/E02_01.jpg"),
          alt: "Colegio María Auxiliadora",
          projectName: "Acceso Colegio María Auxiliadora",
          route: "/proyectos/educacion/ED03",
        },
        {
          src: require("@/assets/FOTOS PROYECTOS/05_EQUIPAMIENTO/x 03_TEATRO DE LOS RÍOS/EQ03_01.jpg"),
          alt: "Teatro de los Ríos",
          projectName: "Palacio Sumergido",
          route: "/proyectos/equipamiento/EQ01",
        },
        {
          src: require("@/assets/FOTOS PROYECTOS/06_COMERCIAL/x 03_TIENDA RURAL CASA DE AGUA/CO03_01.jpg"),
          alt: "Tienda Rural Casa de Agua",
          projectName: "Almacén Casa de Agua",
          route: "/proyectos/comercial/CM01",
        },
      ],
    };
  },
  methods: {
    goToProject(image) {
      this.$router.push(image.route);
    },
  },
};
</script>

<style scoped>
/* Configuración base para el home */
.home-container {
  width: 100%;
  min-height: 100vh;
  padding: 1rem;
}

/* Header del home - asimétrico */
.home-header {
  margin-bottom: 3rem;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  padding-top: 2rem;
}

.home-title {
  font-size: 1.5rem;
  font-weight: bold;
  margin-right: 1rem;
}

.home-info {
  text-align: left;
}

.info-text {
  font-size: 0.9rem;
  margin: 0.2rem 0;
  opacity: 0.8;
}

/* Grid asimétrico para imágenes del home */
.home-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  grid-template-rows: repeat(10, minmax(100px, auto));
  gap: 1rem;
  min-height: 100vh;
}

.grid-item {
  position: relative;
}

.project-card {
  position: relative;
  cursor: pointer;
  overflow: hidden;
}

.home-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: all 0.3s ease;
}

.project-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.project-card:hover .project-overlay {
  opacity: 1;
}

.project-card:hover .home-image {
  transform: scale(1.05);
}

.project-name {
  color: white;
  font-size: 0.9rem;
  font-weight: 500;
  text-align: center;
  padding: 0.5rem;
}

/* Posicionamiento asimétrico específico para el home */
.home-item-1 {
  grid-column: 1 / 3;
  grid-row: 1 / 3;
}

.home-item-2 {
  grid-column: 3 / 6;
  grid-row: 1 / 2;
}

.home-item-3 {
  grid-column: 6 / 7;
  grid-row: 1 / 4;
}

.home-item-4 {
  grid-column: 1 / 2;
  grid-row: 3 / 5;
}

.home-item-5 {
  grid-column: 2 / 5;
  grid-row: 3 / 5;
}

.home-item-6 {
  grid-column: 5 / 6;
  grid-row: 2 / 4;
}

.home-item-7 {
  grid-column: 1 / 4;
  grid-row: 5 / 7;
}

.home-item-8 {
  grid-column: 4 / 6;
  grid-row: 5 / 7;
}

.home-item-9 {
  grid-column: 6 / 7;
  grid-row: 5 / 8;
}

.home-item-10 {
  grid-column: 1 / 3;
  grid-row: 7 / 9;
}

.home-item-11 {
  grid-column: 3 / 5;
  grid-row: 7 / 8;
}

.home-item-12 {
  grid-column: 5 / 7;
  grid-row: 8 / 10;
}

/* Responsive para pantalla pequeña */
@media screen and (max-width: 768px) {
  .home-grid {
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: repeat(12, minmax(80px, auto));
    gap: 0.5rem;
  }

  .home-title {
    font-size: 1.2rem;
  }

  .info-text {
    font-size: 0.8rem;
  }

  .home-header {
    margin-bottom: 2rem;
  }
}

/* Estilos para impresión */
@media print {
  .project-card:hover .home-image {
    transform: none;
  }

  .project-card {
    cursor: default;
  }

  .project-overlay {
    display: none;
  }
}
</style>
