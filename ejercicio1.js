/*
Ejercicio: Crea un programa que demuestre las diferencias 
entre var, let y const en diferentes contextos (global, función, bloque).
Incluye ejemplos de hoisting y TDZ.
*/


// === 1. ÁMBITO GLOBAL =================================
console.log("=== 1. ÁMBITO GLOBAL ===");

// Declaraciones globales
var varGlobal = "varGlobal";
let letGlobal = "letGlobal";
const constGlobal = "constGlobal";

console.log(varGlobal);
console.log(letGlobal);
console.log(constGlobal);

// HOISTING 
console.log(hoistedVar); // undefined
var hoistedVar = "Ahora estoy definido";
console.log(hoistedVar); // "Definido"

// TDZ (Temporal Dead Zone)
try {
    console.log(letTDZ); // Esto lanza Error
} catch (e) {
    console.log("Error:", e.message);
}
let letTDZ = "Ahora estoy definido";
console.log(letTDZ); // "Definido"



// === 2. ÁMBITO DE FUNCIÓN =================================
console.log("\n=== 2. ÁMBITO DE FUNCIÓN ===");

function funcionDeEjemplo() {
    var variableVar = "var: visible en toda la función";
    let variableLet = "let: visible en toda la función";
    const variableConst = "const: visible en toda la función";

  console.log(variableVar); //  Funciona
  console.log(variableLet); // Funciona
  console.log(variableConst); // Funciona
}

funcionDeEjemplo();

// Al intentar acceder fuera de la función (Fallará) al no ser globales
try { console.log(variableVar);  } catch (e) {  console.log("Error:", e.message); }
try { console.log(variableLet);  } catch (e) {  console.log("Error:", e.message); }
try { console.log(variableConst);  } catch (e) {  console.log("Error:", e.message); }

// === 3. ÁMBITO DE BLOQUE =================================
console.log("\n=== 3. ÁMBITO DE BLOQUE ===");

if (true) {
    var varBloque = "var: visible fuera del bloque";
    let letBloque = "let: visible solo en este bloque";
    const constBloque = "const: visible solo en este bloque";

    console.log(varBloque); // Funciona
    console.log(letBloque); // Funciona
    console.log(constBloque); // Funciona
}
// Funciona (var no respeta el ámbito de bloque)
try { console.log(varBloque);  } catch (e) {  console.log("Error:", e.message); }   
try { console.log(letBloque);  } catch (e) {  console.log("Error:", e.message); }   
try { console.log(constBloque);  } catch (e) {  console.log("Error:", e.message); } 

