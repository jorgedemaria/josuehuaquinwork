<template>
  <div class="contacto-container w-3/4 md:w-1/2 my-10">
    <p class="text-base md:text-xl font-bold text-blue-500 my-10">Contacto</p>
    <form
      @submit.prevent="enviarFormulario"
      class="flex flex-col justify-between h-full"
    >
      <div class="form-group text-xs md:text-base">
        <label for="nombre">Nombre:</label>
        <input
          type="text"
          class="no-border my-6 text-zinc-800"
          id="nombre"
          v-model="nombre"
          required
        />
      </div>
      <div class="form-group text-xs md:text-base">
        <label for="email">Email:</label>
        <input
          type="email"
          class="no-border my-6"
          id="email"
          v-model="email"
          required
        />
      </div>
      <div class="form-group text-xs md:text-base">
        <label for="phone">Teléfono</label>
        <input type="email" class="no-border my-6" id="phone" v-model="phone" />
      </div>
      <div class="form-group text-xs md:text-base">
        <label for="mensaje">Mensaje:</label>
        <textarea
          id="mensaje"
          class="no-border my-5"
          v-model="mensaje"
          required
        ></textarea>
      </div>
      <button
        type="submit"
        class="text-blue-500 hover:bg-blue-500 hover:px-4 hover:text-white text-sm md:text-base mt-10 self-end"
      >
        enviar ↵
      </button>
    </form>
  </div>
</template>

<script>
export default {
  data() {
    return {
      nombre: "",
      email: "",
      mensaje: "",
    };
  },
  methods: {
    enviarFormulario() {
      // Aquí puedes manejar el envío del formulario, como enviar los datos a un servidor
      console.log("Formulario enviado:", {
        nombre: this.nombre,
        email: this.email,
        mensaje: this.mensaje,
      });

      // Resetear el formulario
      this.nombre = "";
      this.email = "";
      this.mensaje = "";
    },
  },
};
</script>

<style scoped>
.form-group {
  margin-bottom: 15px;
}

label {
  display: block;
  margin-bottom: 5px;
}

input,
textarea {
  width: 80%;
}

.no-border {
  border: none;
  border-bottom: 1px solid #18181b;
  outline: none;
}
</style>
