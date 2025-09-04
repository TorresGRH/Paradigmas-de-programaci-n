const products = [
  { id: 1, name: "Laptop", price: 999, category: "Electronics", brand: "Hp" },
  { id: 2, name: "Mouse", price: 25, category: "Electronics", brand: "Logytech" },
  { id: 1, name: "Desk", price: 200, category: "Furniture", brand: "IKEA" },
  { id: 1, name: "Chair", price: 150, category: "Furniture", brand: "IKEA" },
  { id: 1, name: "Keyboard", price: 80, category: "Electronics", brand: "Corsair" },

];

// Filtrar productos por rango de precio
function FiltrarPorPrecio(products, min, max) {
  return products.filter(p => p.price >= min && p.price <= max);
}

// Agrupar productos por categoría
function Categoria(products) {
  return products.reduce((groups, p) => {
    if (!groups[p.category]) {
      groups[p.category] = [];
    }
    groups[p.category].push(p);
    return groups;
  }, {});
}

// Buscar productos de una marca específica
function FiltrarPorMarca(products, brand) {
  return products.filter(p => p.brand.toLowerCase() === brand.toLowerCase());
}

// Calcular estadísticas por categoría (promedio, total, cantidad)
function getEstadisticaCategoria(products) {
  return products.reduce((stats, p) => {
    if (!stats[p.category]) {
      stats[p.category] = { total: 0, count: 0, average: 0 };
    }
    stats[p.category].total += p.price;
    stats[p.category].count++;
    stats[p.category].average = stats[p.category].total / stats[p.category].count;
    return stats;
  }, {});
}


console.log("👉 Productos entre $50 y $300:");
console.log(FiltrarPorPrecio(products, 50, 300));

console.log("\n👉 Agrupados por categoría:");
console.log(Categoria(products));

console.log("\n👉 Productos de la marca IKEA:");
console.log(FiltrarPorMarca(products, "IKEA"));

console.log("\n👉 Estadísticas por categoría:");
console.log(getEstadisticaCategoria(products));