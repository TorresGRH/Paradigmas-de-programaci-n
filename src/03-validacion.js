// Validar formato de email
function ValidarEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

// Validar seguridad de contraseña
// Requisitos: mínimo 8 caracteres, al menos 1 mayúscula, 1 minúscula, 1 número y 1 símbolo
function ValidarContrasena(password) {
  const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  return regex.test(password);
}

// Validar edad
// Debe ser número entero, mayor o igual a 18 y menor a 100
function ValidarEdad(age) {
  return Number.isInteger(age) && age >= 18 && age < 100;
}

// Validar objeto producto
// Requiere: id (número), name (string), price (número > 0), category (string), stock (número >= 0)
function ValidarProducto(productos) {
  if (typeof productos !== "object" || productos === null) return false;

  const { id, name, price, category, stock } = productos;

  return (
    typeof id === "number" &&
    typeof name === "string" && name.trim() !== "" &&
    typeof price === "number" && price > 0 &&
    typeof category === "string" && category.trim() !== "" &&
    typeof stock === "number" && stock >= 0
  );
}

// Emails
console.log("✅ Email válido:", ValidarEmail("ejemplo@mail.com")); // true
console.log("❌ Email inválido:", ValidarEmail("ejemplo@mail"));   // false

// Passwords
console.log("✅ Password fuerte:", ValidarContrasena("Clave123!"));   // true
console.log("❌ Password débil:", ValidarContrasena("clave123"));     // false

// Edad
console.log("✅ Edad válida:", ValidarEdad(25));   // true
console.log("❌ Edad inválida:", ValidarEdad(15)); // false

// Producto
const validProduct = { id: 1, name: "Laptop", price: 1500, category: "Tecnología", stock: 5 };
const invalidProduct = { id: "a", name: "", price: -100, category: "", stock: -1 };

console.log("✅ Producto válido:", ValidarProducto(validProduct));   // true
console.log("❌ Producto inválido:", ValidarProducto(invalidProduct)); // false
