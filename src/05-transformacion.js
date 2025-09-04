const products = [
  { id: 1, name: "Laptop", price: 999, category: "Electronics", brand: "Hp" },
  { id: 2, name: "Mouse", price: 25, category: "Electronics", brand: "Logytech" },
  { id: 1, name: "Desk", price: 200, category: "Furniture", brand: "IKEA" },
  { id: 1, name: "Chair", price: 150, category: "Furniture", brand: "IKEA" },
  { id: 1, name: "Keyboard", price: 80, category: "Electronics", brand: "Corsair" },

];

const transformedProducts = products.map(product => {
  const priceWithTax = +(product.price * 1.19).toFixed(2);

  let status;
  if (product.price > 500) {
    status = "High";
  } else if (product.price >= 200) {
    status = "Medium";
  } else {
    status = "Low";
  }

  return {
    ...product,
    priceWithTax,
    status
  };
});

console.log("Productos transformados:");
console.log(transformedProducts);

// 2. Resumen de inventario por categoría con reduce
const inventorySummary = transformedProducts.reduce((acc, product) => {
  if (!acc[product.category]) {
    acc[product.category] = { count: 0, totalValue: 0 };
  }
  acc[product.category].count += 1;
  acc[product.category].totalValue += product.priceWithTax;
  return acc;
}, {});

console.log("Resumen de inventario:");
console.log(inventorySummary);