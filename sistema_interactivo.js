// 1. nombre del archivo: sistema_interactivo.js

// --- ENTRADA DE DATOS ---
// Usamos 'const' para el nombre porque no cambiará
const nombre = prompt("ingresa tu nombre:");

// usamos 'let' para la edad porque la transformaremos de texto a número
let edad = prompt("ingresa tu edad:");

// validacion
// convertimos el texto ingresado a un número real
edad = Number(edad);

// verificamos si lo que ingresó NO es un número (isNaN)
if (isNaN(edad)) {
    // si no es un número, enviamos un error a la consola
    console.error("error: Por favor, ingresa una edad válida en números.");
} 
else {
    // logica de mensaje
    // si la edad es menor a 18
    if (edad < 18) {
        alert("hola " + nombre + ", eres menor de edad. ¡Sigue aprendiendo y disfrutando del código!");
        console.log("estado: Menor de edad.");
    } 
    // si la edad es 18 o más
    else {
        alert("hola " + nombre + ", eres mayor de edad. ¡Preparate para grandes oportunidades en el mundo de la programación!");
        console.log("estado: Mayor de edad.");
    }
}
