// 1. Tipos de primitivos de referencia
console.log("=== TIPOS DE PRIMITIVOS VS REFERENCIA ===");

let numero = 42
let copiaNumero = numero;
copiaNumero = 100;

console.log("Número original:", numero);    //42    
console.log("Copia:", copiaNumero);      //100

let array = [1, 2, 3];
let referenciaArray = array;
referenciaArray.push(4);
console.log("Array original:", array);      //[1, 2, 3, 4]
console.log("Referencia Array:", referenciaArray); // [1, 2, 3, 4]

// 2. Scope y Hoisting
console.log("=== SCOPE Y HOISTING ===");

function demostrarScope() {
    if (true) {
        var variableVar = "visible en toda la función";
        let variableLet = "visible solo en este bloque";
        const variableConst = "constante en este bloque";
    }

    console.log(variableVar); // Funciona
    //console.log(variableLet); // ReferenceError
    //console.log(variableConst); // ReferenceError
}

demostrarScope();

// 3. type coercion
console.log("=== TYPE COERCION ===");

console.log("5" + 2); // "52" (string concatenation)
console.log("5" - 2); // 3 (string to number)
console.log("5" * "2"); // 10 (string to number)
console.log(true + 1); // 2 (boolean to number)
console.log(false + 1); // 1 (boolean to number)


// 4. Comparaciones
console.log("=== COMPARACIONES ===");

console.log(5 == "5"); // true  (coercion)
console.log(5 === "5"); // false (strict)

console.log(0 == false); // true (coercion)
console.log(0 === false); // false (strict)

console.log(null == undefined); // true (loose equality)
console.log(null === undefined); // false (strict equality)


// 5. Truthy/Falsy
console.log("\n=== TRUTHY/FALSY ===");

let valores = [0, 1, "", "Hola", null, undefined, [], {}];

valores.forEach((valor, index) => {
  if (valor) {
    console.log('Valor ${index} (${valor}) es TRUTHY');
  } else {
    console.log('Valor ${index} (${valor}) es FALSY');
  }
});

// 6. Buenas prácticas con variables
console.log("\n=== BUENAS PRÁCTICAS ===");

// ✅ Preferir const cuando sea posible
const CONFIG = {
  apiUrl: "https://api.example.com",
  timeout: 5000
};

// ✅ Usar let para variables que cambian
let contador = 0;
contador++;

// ✅ Evitar var en código moderno
// ❌ var globalVar = "evitar";

// ✅ Nombres descriptivos
let numeroDeUsuarios = 150; // ✅
// let n = 150; // ❌

console.log("Variables configuradas correctamente");