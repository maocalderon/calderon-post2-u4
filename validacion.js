"use strict";

// 1. Funciones de retroalimentación visual [cite: 2159, 2175]
function mostrarError(campoId, mensaje) {
    const campo = document.querySelector(`#${campoId}`);
    const span = document.querySelector(`#error-${campoId}`);
    campo.classList.add("invalido");
    campo.classList.remove("valido");
    span.textContent = mensaje;
    span.classList.add("visible");
}

function limpiarError(campoId) {
    const campo = document.querySelector(`#${campoId}`);
    const span = document.querySelector(`#error-${campoId}`);
    campo.classList.remove("invalido");
    campo.classList.add("valido");
    span.textContent = "";
    span.classList.remove("visible");
}

// 2. Validadores individuales utilizando Constraint Validation API [cite: 2187, 2188]
function validarNombre() {
    const campo = document.querySelector("#nombre");
    if (campo.validity.valueMissing) {
        mostrarError("nombre", "El nombre es obligatorio.");
        return false;
    }
    if (campo.validity.tooShort) {
        mostrarError("nombre", `El nombre debe tener al menos ${campo.minLength} caracteres.`);
        return false;
    }
    limpiarError("nombre");
    return true;
}

function validarEmail() {
    const campo = document.querySelector("#email");
    if (campo.validity.valueMissing) {
        mostrarError("email", "El correo es obligatorio.");
        return false;
    }
    if (campo.validity.typeMismatch) {
        mostrarError("email", "El formato del correo no es válido.");
        return false;
    }
    limpiarError("email");
    return true;
}

function validarPassword() {
    const campo = document.querySelector("#password");
    const regex = /^(?=.*[A-Z])(?=.*\d).+$/; // Al menos una mayúscula y un número [cite: 2235]
    
    if (campo.validity.valueMissing) {
        mostrarError("password", "La contraseña es obligatoria.");
        return false;
    }
    if (campo.validity.tooShort) {
        mostrarError("password", "La contraseña debe tener al menos 8 caracteres.");
        return false;
    }
    if (!regex.test(campo.value)) {
        mostrarError("password", "Debe incluir al menos una mayúscula y un número.");
        return false;
    }
    limpiarError("password");
    return true;
}

function validarConfirmar() {
    const password = document.querySelector("#password").value;
    const confirmar = document.querySelector("#confirmar").value;
    if (!confirmar) {
        mostrarError("confirmar", "La confirmación es obligatoria.");
        return false;
    }
    if (password !== confirmar) {
        mostrarError("confirmar", "Las contraseñas no coinciden.");
        return false;
    }
    limpiarError("confirmar");
    return true;
}

// 3. Manejo del envío (Submit) [cite: 2298, 2304]
const form = document.querySelector("#form-registro");
form.addEventListener("submit", (e) => {
    e.preventDefault(); 
    
    const resultados = [
        validarNombre(),
        validarEmail(),
        validarPassword(),
        validarConfirmar()
    ];

    const todoValido = resultados.every(r => r === true);

    if (todoValido) {
        const mensajeExito = document.querySelector("#mensaje-exito");
        mensajeExito.classList.replace("oculto", "visible");
        
        setTimeout(() => {
            form.reset();
            document.querySelectorAll('input').forEach(i => i.classList.remove('valido'));
            mensajeExito.classList.replace("visible", "oculto");
        }, 2000);
    } else {
        const primerInvalido = form.querySelector(".invalido");
        if (primerInvalido) primerInvalido.focus();
    }
});

// 4. Validación en tiempo real (Blur) [cite: 2272, 2273]
document.querySelectorAll("input").forEach(input => {
    input.addEventListener("blur", () => {
        if (input.id === "nombre") validarNombre();
        if (input.id === "email") validarEmail();
        if (input.id === "password") validarPassword();
        if (input.id === "confirmar") validarConfirmar();
    });
});