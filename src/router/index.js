import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";
import ProyectoView from "../views/ProyectoView.vue";
import ProyectosView from "../views/ProyectosView.vue";
import RefugiosView from "../views/RefugiosView.vue";
import CasasView from "../views/CasasView.vue";
import EquipamientosView from "../views/EquipamientosView.vue";
import OcioView from "../views/OcioView.vue";
import EducacionView from "../views/EducacionView.vue";
import ComercialView from "../views/ComercialView.vue";
import TecnicaView from "../views/TecnicaView.vue";
import NotFound from "../views/NotFound.vue";
import ContactoView from "../views/ContactoView.vue";
import AboutView from "../views/AboutView.vue";

const routes = [
  {
    path: "/",
    name: "home",
    component: HomeView,
    meta: { title: "josué huaquín" },
  },
  {
    path: "/proyectos",
    name: "proyectos",
    component: ProyectosView,
    meta: { title: "josué huaquín's work" },
  },
  // 7 TIPOLOGÍAS PRINCIPALES
  {
    path: "/proyectos/casas",
    name: "casas",
    component: CasasView,
    meta: { title: "josué huaquín's casas" },
  },
  {
    path: "/proyectos/refugios",
    name: "refugios",
    component: RefugiosView,
    meta: { title: "josué huaquín's refugios" },
  },
  {
    path: "/proyectos/ocio",
    name: "ocio",
    component: OcioView,
    meta: { title: "josué huaquín's ocio" },
  },
  {
    path: "/proyectos/educacion",
    name: "educacion",
    component: EducacionView,
    meta: { title: "josué huaquín's educación" },
  },
  {
    path: "/proyectos/equipamiento",
    name: "equipamiento",
    component: EquipamientosView,
    meta: { title: "josué huaquín's equipamiento" },
  },
  {
    path: "/proyectos/comercial",
    name: "comercial",
    component: ComercialView,
    meta: { title: "josué huaquín's comercial" },
  },
  {
    path: "/proyectos/tecnica",
    name: "tecnica",
    component: TecnicaView,
    meta: { title: "josué huaquín's técnica" },
  },

  // RUTAS INDIVIDUALES DE PROYECTOS POR TIPOLOGÍA
  {
    path: "/proyectos/casas/:codigo",
    name: "proyectoCasa",
    component: ProyectoView,
    meta: { title: "Proyecto Casa" },
  },
  {
    path: "/proyectos/refugios/:codigo",
    name: "proyectoRefugio",
    component: ProyectoView,
    meta: { title: "Proyecto Refugio" },
  },
  {
    path: "/proyectos/ocio/:codigo",
    name: "proyectoOcio",
    component: ProyectoView,
    meta: { title: "Proyecto Ocio" },
  },
  {
    path: "/proyectos/educacion/:codigo",
    name: "proyectoEducacion",
    component: ProyectoView,
    meta: { title: "Proyecto Educación" },
  },
  {
    path: "/proyectos/equipamiento/:codigo",
    name: "proyectoEquipamiento",
    component: ProyectoView,
    meta: { title: "Proyecto Equipamiento" },
  },
  {
    path: "/proyectos/comercial/:codigo",
    name: "proyectoComercial",
    component: ProyectoView,
    meta: { title: "Proyecto Comercial" },
  },
  {
    path: "/proyectos/tecnica/:codigo",
    name: "proyectoTecnica",
    component: ProyectoView,
    meta: { title: "Proyecto Técnica" },
  },

  // RUTAS ADICIONALES
  {
    path: "/contacto",
    name: "contacto",
    component: ContactoView,
    meta: { title: "contact josué huaquín" },
  },
  {
    path: "/about",
    name: "about",
    component: AboutView,
    meta: { title: "about josué huaquín" },
  },

  // COMPATIBILIDAD CON RUTAS ANTIGUAS (redirigir)
  {
    path: "/proyectos/equipamientos",
    redirect: "/proyectos/equipamiento",
  },
  {
    path: "/proyectos/equipamientos/:codigo",
    redirect: (to) => `/proyectos/equipamiento/${to.params.codigo}`,
  },

  // RUTA 404
  {
    path: "/:catchAll(.*)",
    name: "NotFound",
    component: NotFound,
  },
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
});

router.beforeEach((to) => {
  document.title = to.meta.title || "Título por defecto";
});

export default router;
