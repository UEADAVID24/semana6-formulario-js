const nombre = document.getElementById("nombre");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmar = document.getElementById("confirmar");
const edad = document.getElementById("edad");
const enviar = document.getElementById("enviar");
const formulario = document.getElementById("formulario");

function mostrarError(input, mensaje) {
    const small = input.nextElementSibling;
    small.textContent = mensaje;
    input.classList.add("invalido");
    input.classList.remove("valido");
}

function mostrarValido(input) {
    const small = input.nextElementSibling;
    small.textContent = "";
    input.classList.add("valido");
    input.classList.remove("invalido");
}

function validarNombre() {
    if (nombre.value.length < 3) {
        mostrarError(nombre, "Debe tener al menos 3 caracteres");
        return false;
    }
    mostrarValido(nombre);
    return true;
}

function validarEmail() {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(email.value)) {
        mostrarError(email, "Correo no válido");
        return false;
    }
    mostrarValido(email);
    return true;
}

function validarPassword() {
    const regex = /^(?=.*\d)(?=.*[\W_]).{8,}$/;
    if (!regex.test(password.value)) {
        mostrarError(password, "Mínimo 8 caracteres, número y símbolo");
        return false;
    }
    mostrarValido(password);
    return true;
}

function validarConfirmacion() {
    if (confirmar.value !== password.value || confirmar.value === "") {
        mostrarError(confirmar, "Las contraseñas no coinciden");
        return false;
    }
    mostrarValido(confirmar);
    return true;
}

function validarEdad() {
    if (edad.value < 18) {
        mostrarError(edad, "Debe ser mayor de 18 años");
        return false;
    }
    mostrarValido(edad);
    return true;
}

function validarFormulario() {
    const valido =
        validarNombre() &&
        validarEmail() &&
        validarPassword() &&
        validarConfirmacion() &&
        validarEdad();

    enviar.disabled = !valido;
}

nombre.addEventListener("input", validarFormulario);
email.addEventListener("input", validarFormulario);
password.addEventListener("input", validarFormulario);
confirmar.addEventListener("input", validarFormulario);
edad.addEventListener("input", validarFormulario);

formulario.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Formulario enviado correctamente ✅");
});
