import { createApp } from "vue";
import App from "./App.vue";
import store from "./store"; // Importa tu tienda Vuex
import router from "./router"; // Importa tu router
import "./assets/styles.css"; // Ajusta la ruta según tu estructura
import "./tailwind.css"; // Asegúrate de que esta línea esté presente
import "animate.css";

const app = createApp(App);
app.use(store); // Usa Vuex
app.use(router); // Usa Vue Router

app.mount("#app");
