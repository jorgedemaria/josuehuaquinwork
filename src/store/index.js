import { createStore } from "vuex";

export default createStore({
  state: {
    // 01 - CASAS
    casas: [
      {
        id: "01",
        codigo: "C01",
        nombre: "Casa Cayumapu",
        año: 2015,
        tipo: "Suburbano",
        ubicacion: "Valdivia, Chile",
        coautoria: "Orilla Estudio Arquitectura",
        tipoObra: "Obra nueva 170 m²",
        keywords:
          "Borde de humedal / transición bosque - pradera / volumen compacto / madera-acero",
        superficie: 170,
        materialidad: "madera-acero",
        imagenes: [
          require("@/assets/FOTOS PROYECTOS/01_CASAS/x 03_CASA CAYUMAPU/C01_01.jpg"),
          require("@/assets/FOTOS PROYECTOS/01_CASAS/x 03_CASA CAYUMAPU/C01_02.jpg"),
          require("@/assets/FOTOS PROYECTOS/01_CASAS/x 03_CASA CAYUMAPU/C01_03.jpg"),
          require("@/assets/FOTOS PROYECTOS/01_CASAS/x 03_CASA CAYUMAPU/C01_04.jpg"),
          require("@/assets/FOTOS PROYECTOS/01_CASAS/x 03_CASA CAYUMAPU/C01_05.jpg"),
          require("@/assets/FOTOS PROYECTOS/01_CASAS/x 03_CASA CAYUMAPU/C01_06.jpg"),
          require("@/assets/FOTOS PROYECTOS/01_CASAS/x 03_CASA CAYUMAPU/C01_07.jpg"),
        ],
      },
      {
        id: "02",
        codigo: "C02",
        nombre: "Vivienda Social",
        año: "2016-2023",
        tipo: "Rural y Urbano",
        ubicacion: "Región de Los Ríos, Chile",
        coautoria:
          "Programa de habitabilidad rural Ministerio de Vivienda y Urbanismo",
        tipoObra: "Diseño y dirección de obra",
        keywords: "Vivienda social / Conjunto urbano / madera",
        superficie: 60,
        materialidad: "madera",
        imagenes: [
          require("@/assets/FOTOS PROYECTOS/01_CASAS/x 06_VIVIENDA SOCIAL/C02_01.jpg"),
          require("@/assets/FOTOS PROYECTOS/01_CASAS/x 06_VIVIENDA SOCIAL/C02_02.jpg"),
          require("@/assets/FOTOS PROYECTOS/01_CASAS/x 06_VIVIENDA SOCIAL/C02_03.jpg"),
          require("@/assets/FOTOS PROYECTOS/01_CASAS/x 06_VIVIENDA SOCIAL/C02_04.jpg"),
        ],
      },
      {
        id: "03",
        codigo: "C03",
        nombre: "Casa Pichihuape",
        año: 2020,
        tipo: "Suburbano",
        ubicacion: "Valdivia, Chile",
        coautoria: "Orilla Estudio Arquitectura",
        tipoObra: "Obra nueva 190 m²",
        keywords: "Colinas abiertas / Modulación / Estructura de madera",
        superficie: 190,
        materialidad: "Estructura de madera",
        imagenes: [
          require("@/assets/FOTOS PROYECTOS/01_CASAS/04_CASA PICHIHUAPE/C03_01.jpg"),
          require("@/assets/FOTOS PROYECTOS/01_CASAS/04_CASA PICHIHUAPE/C03_02.jpg"),
          require("@/assets/FOTOS PROYECTOS/01_CASAS/04_CASA PICHIHUAPE/C03_03.jpg"),
          require("@/assets/FOTOS PROYECTOS/01_CASAS/04_CASA PICHIHUAPE/C03_04.jpg"),
          require("@/assets/FOTOS PROYECTOS/01_CASAS/04_CASA PICHIHUAPE/C03_05.jpg"),
        ],
      },
      {
        id: "04",
        codigo: "C04",
        nombre: "Casa Prisma",
        año: 2021,
        tipo: "Rural",
        ubicacion: "Puerto Varas, Chile",
        coautoria: "Orilla Estudio Arquitectura",
        tipoObra: "Obra nueva 221 m²",
        keywords: "Llanura volcánica / Patio interior / Paneles SIP / Madera",
        superficie: 221,
        materialidad: "Paneles SIP / Madera",
        imagenes: [
          require("@/assets/FOTOS PROYECTOS/01_CASAS/x 02_CASA PRISMA/C04_01.jpg"),
          require("@/assets/FOTOS PROYECTOS/01_CASAS/x 02_CASA PRISMA/C04_02.jpg"),
          require("@/assets/FOTOS PROYECTOS/01_CASAS/x 02_CASA PRISMA/C04_03.jpg"),
          require("@/assets/FOTOS PROYECTOS/01_CASAS/x 02_CASA PRISMA/C04_04.jpg"),
          require("@/assets/FOTOS PROYECTOS/01_CASAS/x 02_CASA PRISMA/C04_05.jpg"),
          require("@/assets/FOTOS PROYECTOS/01_CASAS/x 02_CASA PRISMA/C04_06.jpg"),
        ],
      },
      {
        id: "05",
        codigo: "C05",
        nombre: "Casa Fortaleza",
        año: 2022,
        tipo: "Rural",
        ubicacion: "Pilolcura, Valdivia, Chile",
        coautoria: "Orilla Estudio Arquitectura",
        tipoObra: "Obra nueva 273 m²",
        keywords:
          "Bosque templado costero / planta desplegada / Madera reciclada / Paneles SIP",
        superficie: 273,
        materialidad: "Madera reciclada / Paneles SIP",
        imagenes: [
          require("@/assets/FOTOS PROYECTOS/01_CASAS/x 01_CASA FORTALEZA/C05_01.jpg"),
          require("@/assets/FOTOS PROYECTOS/01_CASAS/x 01_CASA FORTALEZA/C05_02.jpg"),
          require("@/assets/FOTOS PROYECTOS/01_CASAS/x 01_CASA FORTALEZA/C05_03.jpg"),
          require("@/assets/FOTOS PROYECTOS/01_CASAS/x 01_CASA FORTALEZA/C05_04.jpg"),
          require("@/assets/FOTOS PROYECTOS/01_CASAS/x 01_CASA FORTALEZA/C05_05.jpg"),
          require("@/assets/FOTOS PROYECTOS/01_CASAS/x 01_CASA FORTALEZA/C05_06.jpg"),
          require("@/assets/FOTOS PROYECTOS/01_CASAS/x 01_CASA FORTALEZA/C05_07.jpg"),
          require("@/assets/FOTOS PROYECTOS/01_CASAS/x 01_CASA FORTALEZA/C05_08.jpg"),
          require("@/assets/FOTOS PROYECTOS/01_CASAS/x 01_CASA FORTALEZA/C05_09.jpg"),
          require("@/assets/FOTOS PROYECTOS/01_CASAS/x 01_CASA FORTALEZA/C05_10.jpg"),
          require("@/assets/FOTOS PROYECTOS/01_CASAS/x 01_CASA FORTALEZA/C05_11.jpg"),
          require("@/assets/FOTOS PROYECTOS/01_CASAS/x 01_CASA FORTALEZA/C05_12.jpg"),
        ],
      },
      {
        id: "06",
        codigo: "C06",
        nombre: "Casa Sombrero",
        año: 2023,
        tipo: "Urbano",
        ubicacion: "San Pedro de La Paz, Chile",
        coautoria: "Orilla Estudio Arquitectura",
        tipoObra: "Obra nueva 315 m²",
        keywords: "Cordillera de la costa / planta abierta / Hormigón, madera",
        superficie: 315,
        materialidad: "Hormigón, madera",
        imagenes: [
          require("@/assets/FOTOS PROYECTOS/01_CASAS/05_CASA URBANA/C06_01.jpg"),
          require("@/assets/FOTOS PROYECTOS/01_CASAS/05_CASA URBANA/C06_02.jpg"),
          require("@/assets/FOTOS PROYECTOS/01_CASAS/05_CASA URBANA/C06_03.jpg"),
          require("@/assets/FOTOS PROYECTOS/01_CASAS/05_CASA URBANA/C06_04.jpg"),
          require("@/assets/FOTOS PROYECTOS/01_CASAS/05_CASA URBANA/C06_05.jpg"),
        ],
      },
    ],

    // 02 - REFUGIOS
    refugios: [
      {
        id: "07",
        codigo: "R01",
        nombre: "Refugio El Maitén",
        año: 2016,
        tipo: "Silvestre",
        ubicacion: "Cochrane, Chile",
        coautoria: "Orilla Estudio Arquitectura",
        tipoObra: "Obra nueva 100 m²",
        keywords: "Patagonia austral / Refugio de montaña / Madera nativa",
        superficie: 100,
        materialidad: "Madera nativa",
        imagenes: [
          require("@/assets/FOTOS PROYECTOS/02_REFUGIOS/03_REFUGIO COCHRANE/R01_02.jpg"),
          require("@/assets/FOTOS PROYECTOS/02_REFUGIOS/03_REFUGIO COCHRANE/R01_03.jpg"),
          require("@/assets/FOTOS PROYECTOS/02_REFUGIOS/03_REFUGIO COCHRANE/R01_04.jpg"),
          require("@/assets/FOTOS PROYECTOS/02_REFUGIOS/03_REFUGIO COCHRANE/R01_05.jpg"),
        ],
      },
      {
        id: "08",
        codigo: "R02",
        nombre: "Refugio Casa de Agua",
        año: 2022,
        tipo: "Rural",
        ubicacion: "Puerto Varas, Chile",
        coautoria: "Orilla Estudio Arquitectura",
        tipoObra: "Obra nueva 36 m²",
        keywords: "Río de montaña / Valle volcánico / Madera",
        superficie: 36,
        materialidad: "Madera",
        imagenes: [
          require("@/assets/FOTOS PROYECTOS/02_REFUGIOS/x 04_REFUGIO CASA DE AGUA/R04_01.jpg"),
          require("@/assets/FOTOS PROYECTOS/02_REFUGIOS/x 04_REFUGIO CASA DE AGUA/R04_02.jpg"),
          require("@/assets/FOTOS PROYECTOS/02_REFUGIOS/x 04_REFUGIO CASA DE AGUA/R04_03.jpg"),
          require("@/assets/FOTOS PROYECTOS/02_REFUGIOS/x 04_REFUGIO CASA DE AGUA/R04_04.jpg"),
          require("@/assets/FOTOS PROYECTOS/02_REFUGIOS/x 04_REFUGIO CASA DE AGUA/R04_05.jpg"),
        ],
      },
      {
        id: "09",
        codigo: "R03",
        nombre: "Refugio Santa Rosa",
        año: 2023,
        tipo: "Rural",
        ubicacion: "Santa Rosa, Paillaco",
        coautoria: "Orilla Estudio Arquitectura",
        tipoObra: "Obra nueva 45 m²",
        keywords:
          "Bosque lluvioso / terreno inundable / módulo prefabricado SIP",
        superficie: 45,
        materialidad: "módulo prefabricado SIP",
        imagenes: [
          require("@/assets/FOTOS PROYECTOS/02_REFUGIOS/01_REFUGIO SANTA ROSA/R02_01.jpg"),
          require("@/assets/FOTOS PROYECTOS/02_REFUGIOS/01_REFUGIO SANTA ROSA/R02_02.jpg"),
          require("@/assets/FOTOS PROYECTOS/02_REFUGIOS/01_REFUGIO SANTA ROSA/R02_03.jpg"),
          require("@/assets/FOTOS PROYECTOS/02_REFUGIOS/01_REFUGIO SANTA ROSA/R02_04.jpg"),
        ],
      },
      {
        id: "10",
        codigo: "R04",
        nombre: "Refugio Quitratue",
        año: 2023,
        tipo: "Rural",
        ubicacion: "Loncoche, Chile",
        coautoria: "Orilla Estudio Arquitectura",
        tipoObra: "Obra nueva 66 m²",
        keywords:
          "Bosque lluvioso quebrada / Modular - terrazas / Carpintería tradicional Madera",
        superficie: 66,
        materialidad: "Carpintería tradicional Madera",
        imagenes: [
          require("@/assets/FOTOS PROYECTOS/02_REFUGIOS/x 02_REFUGIO MUQUÉN/R03_01.jpg"),
          require("@/assets/FOTOS PROYECTOS/02_REFUGIOS/x 02_REFUGIO MUQUÉN/R03_02.jpg"),
          require("@/assets/FOTOS PROYECTOS/02_REFUGIOS/x 02_REFUGIO MUQUÉN/R03_03.jpg"),
          require("@/assets/FOTOS PROYECTOS/02_REFUGIOS/x 02_REFUGIO MUQUÉN/R03_04.jpg"),
          require("@/assets/FOTOS PROYECTOS/02_REFUGIOS/x 02_REFUGIO MUQUÉN/R03_05.jpg"),
        ],
      },
    ],

    // 03 - OCIO
    ocio: [
      {
        id: "11",
        codigo: "O01",
        nombre: "Club House Estancilla",
        año: 2016,
        tipo: "Suburbano",
        ubicacion: "Valdivia, Chile",
        coautoria: "Alcarraz Arquitectura",
        tipoObra: "Obra nueva 310 m²",
        keywords: "Ribera de río / Humedal / Hormigón armado visto",
        superficie: 310,
        materialidad: "Hormigón armado visto",
        imagenes: [
          require("@/assets/FOTOS PROYECTOS/03_OCIO/02_CLUB HOUSE ESTANCILLA/O02_01.jpg"),
          require("@/assets/FOTOS PROYECTOS/03_OCIO/02_CLUB HOUSE ESTANCILLA/O02_02.jpg"),
          require("@/assets/FOTOS PROYECTOS/03_OCIO/02_CLUB HOUSE ESTANCILLA/O02_03.jpg"),
          require("@/assets/FOTOS PROYECTOS/03_OCIO/02_CLUB HOUSE ESTANCILLA/O02_04.jpg"),
        ],
      },
      {
        id: "12",
        codigo: "O02",
        nombre: "Quincho P40",
        año: 2017,
        tipo: "Suburbano",
        ubicacion: "Valdivia, Chile",
        coautoria: "Orilla Estudio Arquitectura",
        tipoObra: "Ampliación 40 m²",
        keywords: "Borde de humedal / Transparencia y reflejo / Acero y vidrio",
        superficie: 40,
        materialidad: "Acero y vidrio",
        imagenes: [
          require("@/assets/FOTOS PROYECTOS/03_OCIO/x 01_QUINCHO CAYUMAPU/O01_01.jpg"),
          require("@/assets/FOTOS PROYECTOS/03_OCIO/x 01_QUINCHO CAYUMAPU/O01_02.jpg"),
          require("@/assets/FOTOS PROYECTOS/03_OCIO/x 01_QUINCHO CAYUMAPU/O01_03.jpg"),
          require("@/assets/FOTOS PROYECTOS/03_OCIO/x 01_QUINCHO CAYUMAPU/O01_04.jpg"),
          require("@/assets/FOTOS PROYECTOS/03_OCIO/x 01_QUINCHO CAYUMAPU/O01_05.jpg"),
        ],
      },
    ],

    // 04 - EDUCACIÓN
    educacion: [
      {
        id: "13",
        codigo: "ED01",
        nombre: "Navegante del Cielo",
        año: 2015,
        tipo: "Rural",
        ubicacion: "Valdivia, Chile",
        coautoria:
          "Centro de investigación y educación ambiental. Proyecto de titulación | Escuela de Arquitectura UACH",
        tipoObra: "Proyecto de titulación",
        keywords: "Reserva natural / Comunidades rurales / Madera",
        superficie: 400,
        materialidad: "Madera",
        imagenes: [
          require("@/assets/FOTOS PROYECTOS/04_EDUCACIÓN/x 03_NAVEGANTE DEL CIELO/E03_01.jpg"),
          require("@/assets/FOTOS PROYECTOS/04_EDUCACIÓN/x 03_NAVEGANTE DEL CIELO/E03_02.jpg"),
          require("@/assets/FOTOS PROYECTOS/04_EDUCACIÓN/x 03_NAVEGANTE DEL CIELO/E03_03.jpg"),
          require("@/assets/FOTOS PROYECTOS/04_EDUCACIÓN/x 03_NAVEGANTE DEL CIELO/E03_04.jpg"),
        ],
      },
      {
        id: "14",
        codigo: "ED02",
        nombre: "Escuelas Rurales Araucanía",
        año: 2016,
        tipo: "Rural",
        ubicacion: "Carén y Molulco, Chile",
        coautoria: "Orilla Estudio + Eje Sur Arquitectos",
        tipoObra: "Obra nueva 650 m²",
        keywords:
          "Cordillera de los Andes / Comunidades rurales y Educación intercultural / Madera",
        superficie: 650,
        materialidad: "Madera",
        imagenes: [
          require("@/assets/FOTOS PROYECTOS/04_EDUCACIÓN/x 01_ESCUELAS ARAUCANÍA/E01_01.jpg"),
          require("@/assets/FOTOS PROYECTOS/04_EDUCACIÓN/x 01_ESCUELAS ARAUCANÍA/E01_02.jpg"),
          require("@/assets/FOTOS PROYECTOS/04_EDUCACIÓN/x 01_ESCUELAS ARAUCANÍA/E01_03.jpg"),
          require("@/assets/FOTOS PROYECTOS/04_EDUCACIÓN/x 01_ESCUELAS ARAUCANÍA/E01_04.jpg"),
          require("@/assets/FOTOS PROYECTOS/04_EDUCACIÓN/x 01_ESCUELAS ARAUCANÍA/E01_05.jpg"),
        ],
      },
      {
        id: "15",
        codigo: "ED03",
        nombre: "Acceso Colegio María Auxiliadora",
        año: 2019,
        tipo: "Urbano",
        ubicacion: "Valdivia, Chile",
        coautoria: "Orilla Estudio Arquitectura",
        tipoObra: "Obra nueva y remodelación 350 m²",
        keywords: "Centro urbano / espacio público / Estructura acero",
        superficie: 350,
        materialidad: "Estructura acero",
        imagenes: [
          require("@/assets/FOTOS PROYECTOS/04_EDUCACIÓN/x 02_COLEGIO MARÍA AUXILIADORA/E02_01.jpg"),
          require("@/assets/FOTOS PROYECTOS/04_EDUCACIÓN/x 02_COLEGIO MARÍA AUXILIADORA/E02_02.jpg"),
          require("@/assets/FOTOS PROYECTOS/04_EDUCACIÓN/x 02_COLEGIO MARÍA AUXILIADORA/E02_03.jpg"),
          require("@/assets/FOTOS PROYECTOS/04_EDUCACIÓN/x 02_COLEGIO MARÍA AUXILIADORA/E02_04.jpg"),
        ],
      },
    ],

    // 05 - EQUIPAMIENTO
    equipamiento: [
      {
        id: "16",
        codigo: "EQ01",
        nombre: "Palacio Sumergido",
        año: 2013,
        tipo: "Urbano",
        ubicacion: "Valdivia, Chile",
        coautoria:
          "1er Lugar Concurso de Anteproyectos | Jurado: Karl Heinz Petzinka Co-autor: Escuela de Arquitectura UACh",
        tipoObra: "Concurso de Anteproyectos",
        keywords: "Ribera urbana / Teatro Regional / Hormigón y vidrio",
        superficie: 2500,
        materialidad: "Hormigón y vidrio",
        imagenes: [
          require("@/assets/FOTOS PROYECTOS/05_EQUIPAMIENTO/x 03_TEATRO DE LOS RÍOS/EQ03_01.jpg"),
          require("@/assets/FOTOS PROYECTOS/05_EQUIPAMIENTO/x 03_TEATRO DE LOS RÍOS/EQ03_02.jpg"),
          require("@/assets/FOTOS PROYECTOS/05_EQUIPAMIENTO/x 03_TEATRO DE LOS RÍOS/EQ03_03.jpg"),
        ],
      },
      {
        id: "17",
        codigo: "EQ02",
        nombre: "Equipamiento Parque Nacional Mocho-Choshuenco",
        año: 2019,
        tipo: "Silvestre",
        ubicacion: "Panguipulli, Chile",
        coautoria: "Corporación Nacional Forestal",
        tipoObra: "Equipamiento público",
        keywords:
          "Volcán / Cordillera de los Andes / Madera / equipamiento público",
        superficie: 150,
        materialidad: "Madera",
        imagenes: [
          require("@/assets/FOTOS PROYECTOS/05_EQUIPAMIENTO/x 02_PARQUE ALERCE  COSTERO MOCHOCHOSHUENCO/MOCHO-CHOSHUENCO/EQ02_04.jpg"),
          require("@/assets/FOTOS PROYECTOS/05_EQUIPAMIENTO/x 02_PARQUE ALERCE  COSTERO MOCHOCHOSHUENCO/MOCHO-CHOSHUENCO/EQ02_05.jpg"),
          require("@/assets/FOTOS PROYECTOS/05_EQUIPAMIENTO/x 02_PARQUE ALERCE  COSTERO MOCHOCHOSHUENCO/MOCHO-CHOSHUENCO/EQ02_06.jpg"),
        ],
      },
      {
        id: "18",
        codigo: "EQ03",
        nombre: "Equipamiento Parque Nacional Alerce Costero",
        año: 2018,
        tipo: "Silvestre",
        ubicacion: "Corral y La Unión, Chile",
        coautoria: "Corporación Nacional Forestal",
        tipoObra: "Equipamiento público",
        keywords: "Selva Valdiviana costera / Madera / equipamiento público",
        superficie: 200,
        materialidad: "Madera",
        imagenes: [
          require("@/assets/FOTOS PROYECTOS/05_EQUIPAMIENTO/x 02_PARQUE ALERCE  COSTERO MOCHOCHOSHUENCO/ALERCE COSTERO/EQ02_01.jpg"),
          require("@/assets/FOTOS PROYECTOS/05_EQUIPAMIENTO/x 02_PARQUE ALERCE  COSTERO MOCHOCHOSHUENCO/ALERCE COSTERO/EQ02_02.jpg"),
          require("@/assets/FOTOS PROYECTOS/05_EQUIPAMIENTO/x 02_PARQUE ALERCE  COSTERO MOCHOCHOSHUENCO/ALERCE COSTERO/EQ02_03.jpg"),
        ],
      },
      {
        id: "19",
        codigo: "EQ04",
        nombre: "Parque Recreativo Casa de Agua",
        año: 2022,
        tipo: "Rural",
        ubicacion: "Puerto Varas, Chile",
        coautoria: "Orilla Estudio Arquitectura",
        tipoObra: "Obra nueva 500 m² | parque 10.000 m²",
        keywords:
          "Río de montaña / Valle volcánico / Madera / Equipamiento turístico y comunitario",
        superficie: 500,
        materialidad: "Madera",
        imagenes: [
          require("@/assets/FOTOS PROYECTOS/05_EQUIPAMIENTO/x 01_CASA DE AGUA/EQ01_01.jpg"),
          require("@/assets/FOTOS PROYECTOS/05_EQUIPAMIENTO/x 01_CASA DE AGUA/EQ01_02.jpg"),
          require("@/assets/FOTOS PROYECTOS/05_EQUIPAMIENTO/x 01_CASA DE AGUA/EQ01_03.jpg"),
          require("@/assets/FOTOS PROYECTOS/05_EQUIPAMIENTO/x 01_CASA DE AGUA/EQ01_04.jpg"),
        ],
      },
      {
        id: "20",
        codigo: "EQ05",
        nombre: "Centro Deportivo Las Ánimas",
        año: 2020,
        tipo: "Urbano",
        ubicacion: "Valdivia, Chile",
        coautoria: "",
        tipoObra: "Equipamiento deportivo urbano",
        keywords: "Equipamiento deportivo urbano / Hormigón",
        superficie: 800,
        materialidad: "Hormigón",
        imagenes: [
          require("@/assets/FOTOS PROYECTOS/05_EQUIPAMIENTO/04_CENTRO DEPORTIVO LAS ÁNIMAS/EQ04_01.jpg"),
          require("@/assets/FOTOS PROYECTOS/05_EQUIPAMIENTO/04_CENTRO DEPORTIVO LAS ÁNIMAS/EQ04_02.jpg"),
          require("@/assets/FOTOS PROYECTOS/05_EQUIPAMIENTO/04_CENTRO DEPORTIVO LAS ÁNIMAS/EQ04_03.jpg"),
        ],
      },
    ],

    // 06 - COMERCIAL
    comercial: [
      {
        id: "21",
        codigo: "CM01",
        nombre: "Almacén Casa de Agua",
        año: 2022,
        tipo: "Rural",
        ubicacion: "Puerto Varas, Chile",
        coautoria: "Orilla Estudio Arquitectura",
        tipoObra: "Obra nueva 70 m²",
        keywords: "Comercio rural / Equipamiento lúdico / Madera",
        superficie: 70,
        materialidad: "Madera",
        imagenes: [
          require("@/assets/FOTOS PROYECTOS/06_COMERCIAL/x 03_TIENDA RURAL CASA DE AGUA/CO03_01.jpg"),
          require("@/assets/FOTOS PROYECTOS/06_COMERCIAL/x 03_TIENDA RURAL CASA DE AGUA/CO03_02.jpg"),
        ],
      },
      {
        id: "22",
        codigo: "CM02",
        nombre: "Custom Cars",
        año: 2023,
        tipo: "Urbano",
        ubicacion: "Valdivia, Chile",
        coautoria: "Orilla Estudio Arquitectura",
        tipoObra: "Remodelación 150 m²",
        keywords: "Taller y tienda automotriz / comercio local / Acero",
        superficie: 150,
        materialidad: "Acero",
        imagenes: [
          require("@/assets/FOTOS PROYECTOS/06_COMERCIAL/x 01_CUSTUM CARS/CO01_01.jpg"),
          require("@/assets/FOTOS PROYECTOS/06_COMERCIAL/x 01_CUSTUM CARS/CO01_02.jpg"),
          require("@/assets/FOTOS PROYECTOS/06_COMERCIAL/x 01_CUSTUM CARS/CO01_03.jpg"),
          require("@/assets/FOTOS PROYECTOS/06_COMERCIAL/x 01_CUSTUM CARS/CO01_04.jpg"),
          require("@/assets/FOTOS PROYECTOS/06_COMERCIAL/x 01_CUSTUM CARS/CO01_05.jpg"),
          require("@/assets/FOTOS PROYECTOS/06_COMERCIAL/x 01_CUSTUM CARS/CO01_06.jpg"),
          require("@/assets/FOTOS PROYECTOS/06_COMERCIAL/x 01_CUSTUM CARS/CO01_07.jpg"),
        ],
      },
      {
        id: "23",
        codigo: "CM03",
        nombre: "Tienda Boutique",
        año: 2024,
        tipo: "Urbano",
        ubicacion: "Valdivia, Chile",
        coautoria: "Orilla Estudio Arquitectura",
        tipoObra: "Remodelación 100 m²",
        keywords: "Comercio local / espacio público / Acero y madera",
        superficie: 100,
        materialidad: "Acero y madera",
        imagenes: [
          require("@/assets/FOTOS PROYECTOS/06_COMERCIAL/02_TIENDA QUESOS/CO02_01.jpg"),
          require("@/assets/FOTOS PROYECTOS/06_COMERCIAL/02_TIENDA QUESOS/CO02_02.jpg"),
        ],
      },
    ],

    // 07 - TÉCNICA
    tecnica: [
      {
        id: "24",
        codigo: "T01",
        nombre: "Desarrollo Técnico Constructivo",
        año: "2015-2024",
        tipo: "Diversos",
        ubicacion: "Diversos",
        coautoria: "",
        tipoObra: "Sistemas constructivos especializados",
        keywords:
          "Detalle constructivo / sistemas de madera / prefabricación de alta precisión",
        superficie: "Variable",
        materialidad: "Sistemas constructivos especializados",
        imagenes: [
          require("@/assets/FOTOS PROYECTOS/07_DESARROLLO TÉCNICO/T01_01.jpg"),
          require("@/assets/FOTOS PROYECTOS/07_DESARROLLO TÉCNICO/T01_02.jpg"),
          require("@/assets/FOTOS PROYECTOS/07_DESARROLLO TÉCNICO/T01_03.jpg"),
          require("@/assets/FOTOS PROYECTOS/07_DESARROLLO TÉCNICO/T01_04.jpg"),
          require("@/assets/FOTOS PROYECTOS/07_DESARROLLO TÉCNICO/T01_05.jpg"),
          require("@/assets/FOTOS PROYECTOS/07_DESARROLLO TÉCNICO/T01_06.jpg"),
          require("@/assets/FOTOS PROYECTOS/07_DESARROLLO TÉCNICO/T01_07.jpg"),
          require("@/assets/FOTOS PROYECTOS/07_DESARROLLO TÉCNICO/T01_08.jpg"),
          require("@/assets/FOTOS PROYECTOS/07_DESARROLLO TÉCNICO/T01_09.jpg"),
          require("@/assets/FOTOS PROYECTOS/07_DESARROLLO TÉCNICO/T01_10.jpg"),
          require("@/assets/FOTOS PROYECTOS/07_DESARROLLO TÉCNICO/T01_11.jpg"),
          require("@/assets/FOTOS PROYECTOS/07_DESARROLLO TÉCNICO/T01_12.jpg"),
          require("@/assets/FOTOS PROYECTOS/07_DESARROLLO TÉCNICO/T01_13.jpg"),
          require("@/assets/FOTOS PROYECTOS/07_DESARROLLO TÉCNICO/T01_14.jpg"),
          require("@/assets/FOTOS PROYECTOS/07_DESARROLLO TÉCNICO/T01_15.jpg"),
        ],
      },
    ],

    // Textos descriptivos extensos para cada conjunto
    textos: {
      casas: `Estas nuevas viviendas concebidas para emplazarse en situaciones rurales y urbanas, ponen su enfoque en una arquitectura que incorpora elementos del contexto local y de la memoria colectiva para crear espacios significativos y conectados con la historia y la cultura del sur austral.

La exploración formal reconoce tipologías y sistemas constructivos tradicionales reinterpretados para las necesidades contemporáneas de cada familia. El uso de la madera como materia patrimonial propone edificaciones que se despliegan desde sus posibilidades estructurales hacia el paisaje y su territorio, con la pertinencia de su historia y sus potencialidades. Maderas nobles recicladas coexisten con sistemas industrializados de paneles prefabricados, mientras tecnologías pasivas y mecánicas aseguran eficiencia bioclimática en un medioambiente demandante.

Los espacios diáfanos, las vistas filtradas, los lugares relacionados con recorridos comunes y cotidianos conforman espacios desde las relaciones por sobre los límites. Los colores, texturas, sonidos, sabores y el impetuoso clima del sur constituyen una atmósfera retórica que nos ubica siempre en casa.`,

      refugios: `Esta serie de refugios se dispersa en paisajes ecotonales entre silvestre y rural. Concebidos como cápsulas compactas y livianas posadas sobre el terreno reverenciando las formas de ocupación vernáculas. Incorporan la repetición y modulación estructural de la carpintería local con sistemas prefabricados que facilitan su instalación reduciendo el impacto en el sitio. Cuentan con sistemas autosuficientes que integran energía, agua y residuos.

La ocupación esporádica para el descanso y conexión con la naturaleza exige máxima eficiencia espacial. Esto se resuelve con recintos mínimos pero versátiles, capaces de configurar diversos esquemas de uso mediante elementos superpuestos, recintos abiertos y espacios polifuncionales. Estos refugios se constituyen como instrumento para la observación y la experiencia íntima del paisaje sureño, en un bosque, a la orilla de un río o en una montaña nevada.

La propuesta material busca integración con el ambiente. Madera y placas metálicas convergen en una expresión material que da cuenta del paso del tiempo mediante una maduración estética que sigue el ritmo del entorno.`,

      ocio: `Esta selección contrasta escalas de ocio: doméstico y la comunitario.

El "Quincho" se configura en torno a cocinar, comer y reunirse. Como espacio social doméstico, es un núcleo de entretenimiento que expande la vivienda hacia el exterior. En el Quincho P-40, se solicita un contenedor que no interrumpiera la vista al paisaje desde la casa. La solución fue un volumen vidriado donde transparencia y reflejo actúan como materia de camuflaje, mientras en planta propicia un uso fluido entre vivienda y patio-bosque.

La expansión suburbana ha llevado el quincho a una escala comunitaria. Quincho Estancilla es un edificio singular que explora las posibilidades estéticas y plásticas del hormigón visto. Incrustado en el borde de un humedal, aprovecha el desnivel para minimizar su presencia desde el plano superior, mostrando apenas algunos hitos plásticos como sus chimeneas y acceso enterrado. Desde el interior, aprovecha su posición elevada para proyectarse sobre el humedal con una vista panorámica.

Ambos proyectos evidencian una integración delicada en el paisaje y un trabajo cuidadoso de relaciones interior-exterior, basadas en estancias y recorridos panorámicos que permiten participar del paisaje.`,

      educacion: `Desde escuelas rurales en zonas aisladas de la Cordillera de Los Andes en la Araucanía, hasta intervenciones en edificios del centro urbano, la arquitectura actúa como mediadora entre pedagogía, cultura y paisaje, interpretando el espacio de aprendizaje como lugar de encuentro comunitario que inspira a aprender y a pertenecer.

Las escuelas y equipamientos rurales, además de albergar recintos de aprendizaje multinivel, se plantean como espacios de soporte comunitario. Proponen una versatilidad espacial que integra referencias de la cosmovisión mapuche, estableciendo una conexión profunda con el territorio. Materializados en volúmenes compactos de paneles de madera de alta precisión y revestimientos de madera termotratada, se despliegan en vistas enmarcadas hacia la cordillera, ofreciendo una experiencia educativa inmersa en el paisaje.

En contraste, el nuevo acceso y hall de un colegio en el centro urbano resuelve el encuentro entre los edificios existentes con una cubierta en estructura metálica que se proyecta hacia la vía pública. Este gesto, más allá de resolver un acceso, genera un hito en la experiencia cotidiana y la imagen de la institución en la ciudad.`,

      equipamiento: `Estos diseños para organismos públicos y privados responden a necesidades colectivas en contextos urbanos, rurales y naturales. Su objetivo central es crear espacios que inspiren y mejoren la vida de las personas, fortaleciendo mediante la arquitectura un vínculo territorial y una historia colectiva.

Según su uso y contexto, se exploran elementos autoportantes, estructuras de acero y hormigón para grandes espacios, o bien, se prioriza la madera en entornos naturales aislados o extremos como los parques nacionales Alerce Costero y Volcán Mocho-Choshuenco. El uso de técnicas locales e innovación tecnológica aseguran no solo la viabilidad constructiva sino también pertinencia cultural con una integración genuina al paisaje.

Así, el planteamiento funcional nace de las posibilidades paisajísticas y materiales, generando elementos icónicos que se convierten en hitos comunitarios no solo por su forma, sino por las relaciones que construyen con su entorno y las personas. En conjunto, estos proyectos representan una síntesis virtuosa: dialogan con los valores constructivos locales mientras integran nuevas tecnologías, proponiendo formas contemporáneas de habitar el territorio y la ciudad.`,

      comercial: `Trabajar desde la reconversión de edificios existentes es una temática clave en la arquitectura para el comercio local. Un taller de automotriz en una zona en transición urbana, se reconfigura mediante un volumen metálico que contiene áreas técnicas y de atención al público, resolviendo con precisión el aumento de escala mediante una forma que sigue el ritmo del conjunto existente. Por otro lado en un eje comercial consolidado, una nueva tienda de productos culinarios locales instala una nueva fachada de madera con elementos distintivos que disuelve el límite interior-exterior.

En zonas rurales un pequeño almacén también puede un artefacto para la interacción con el entorno y un punto de encuentro comunitario, un volumen compacto pero con recorridos lúdicos construido con materiales locales.

Ambas intervenciones demuestran cómo la arquitectura comercial construye relaciones a través de la materialidad y la planta asumiendo posturas desde las preexistencias edificadas: el espacio se activa con el movimiento, transformando el acto transaccional en una experiencia espacial dinámica y memorable.`,

      tecnica: `El desarrollo técnico articula diseño y materialización mediante el dominio de sistemas constructivos, desempeño ambiental y especificación precisa. Esta selección reúne la experiencia en la proyección y dirección técnica de obra —con especialización en sistemas de madera—, donde el detalle es la base de la eficiencia y sustentabilidad.

Se aborda desde el estudio del patrimonio constructivo local en madera y sus respuestas climáticas inteligentes, y la integración de innovaciones como la prefabricación de alta precisión o maderas termotratadas que optimizan confort térmico, estructural y acústico.

Cada proyecto —rural o urbano— demanda estrategias técnicas específicas: espesores de aislamiento según zonas bioclimáticas, encuentros entre materiales nuevos y existentes, y sistemas ligeros de bajo impacto. El desarrollo técnico trasciende la viabilidad constructiva; es el puente, mediante la representación documental, entre el concepto espacial y la edificación resiliente.

El detalle constructivo, más allá de su valor documental, deviene así acto proyectual esencial: donde la arquitectura se hace tangible, responsable y perdurable.`,
    },
  },
  getters: {
    // Getters para los conjuntos
    getCasas: (state) => state.casas,
    getRefugios: (state) => state.refugios,
    getOcio: (state) => state.ocio,
    getEducacion: (state) => state.educacion,
    getEquipamiento: (state) => state.equipamiento,
    getComercial: (state) => state.comercial,
    getTecnica: (state) => state.tecnica,
    getTextos: (state) => state.textos,

    // Getter para obtener proyecto por código y tipología
    getProyectoById: (state) => (tipologia, codigo) => {
      const array = state[tipologia];
      return array
        ? array.find((proyecto) => proyecto.codigo === codigo)
        : null;
    },

    // Getters antiguos para compatibilidad (redirigir a las nuevas estructuras)
    getEquipamientos: (state) => state.equipamiento, // Mantener compatibilidad
  },
  mutations: {
    // Mutations para futuras modificaciones
  },
  actions: {
    // Acciones para llamadas asíncronas
  },
});
