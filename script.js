const form = document.getElementById("subscription-form");
const nombre = document.getElementById("nombre");
const email = document.getElementById("email");
const password = document.getElementById("password");
const password2 = document.getElementById("password2");
const edad = document.getElementById("edad");
const telefono = document.getElementById("telefono");
const direccion = document.getElementById("direccion");
const ciudad = document.getElementById("ciudad");
const cp = document.getElementById("cp");
const dni = document.getElementById("dni");
const formTitle = document.getElementById("form-title");

function showError(input, message) {
  document.getElementById("error-" + input.id).textContent = message;
}

function clearError(input) {
  document.getElementById("error-" + input.id).textContent = "";
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let errores = [];

  document.querySelectorAll(".error").forEach(err => err.textContent = "");

  if (nombre.value.length <= 6 || !nombre.value.includes(" ")) {
    showError(nombre, "Debe tener más de 6 letras y un espacio.");
    errores.push("Error en Nombre completo");
  }

  const regexEmail = /^[^@]+@[^@]+\.[a-zA-Z]{2,}$/;
  if (!regexEmail.test(email.value)) {
    showError(email, "Formato de email inválido.");
    errores.push("Error en Email");
  }

  const regexPass = /^(?=.*[a-zA-Z])(?=.*[0-9]).{8,}$/;
  if (!regexPass.test(password.value)) {
    showError(password, "Debe tener al menos 8 caracteres con letras y números.");
    errores.push("Error en Contraseña");
  }

  if (password2.value !== password.value) {
    showError(password2, "Las contraseñas no coinciden.");
    errores.push("Error en Repetir contraseña");
  }

  if (parseInt(edad.value) < 18 || edad.value === "") {
    showError(edad, "Debe ser mayor o igual a 18.");
    errores.push("Error en Edad");
  }

  const regexTel = /^[0-9]{7,}$/;
  if (!regexTel.test(telefono.value)) {
    showError(telefono, "Teléfono inválido, mínimo 7 dígitos sin espacios.");
    errores.push("Error en Teléfono");
  }

  if (direccion.value.length < 5 || !direccion.value.includes(" ")) {
    showError(direccion, "Dirección inválida, mínimo 5 caracteres y un espacio.");
    errores.push("Error en Dirección");
  }

  if (ciudad.value.length < 3) {
    showError(ciudad, "Ciudad inválida, mínimo 3 caracteres.");
    errores.push("Error en Ciudad");
  }

  if (cp.value.length < 3) {
    showError(cp, "Código postal inválido, mínimo 3 caracteres.");
    errores.push("Error en Código Postal");
  }

  const regexDni = /^[0-9]{7,8}$/;
  if (!regexDni.test(dni.value)) {
    showError(dni, "DNI inválido, debe tener 7 u 8 dígitos.");
    errores.push("Error en DNI");
  }

  if (errores.length > 0) {
    alert("Errores:\n" + errores.join("\n"));
  } else {
    alert(
      "Datos cargados:\n" +
      "Nombre: " + nombre.value + "\n" +
      "Email: " + email.value + "\n" +
      "Edad: " + edad.value + "\n" +
      "Teléfono: " + telefono.value + "\n" +
      "Dirección: " + direccion.value + "\n" +
      "Ciudad: " + ciudad.value + "\n" +
      "CP: " + cp.value + "\n" +
      "DNI: " + dni.value
    );
  }
});

nombre.addEventListener("keydown", () => {
  formTitle.textContent = "HOLA " + nombre.value;
});
nombre.addEventListener("focus", () => {
  formTitle.textContent = "HOLA " + nombre.value;
});
