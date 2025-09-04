class Product {
  constructor(id, name, price, category, stock) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.category = category;
    this.stock = stock;
  }

  // Metodo para actualizar el stock
  updateStock(cantidad) {
    this.stock += cantidad;
    console.log(`Nuevo stock de ${this.name}: ${this.stock}`);
  }

  // Metodo para calcular descuento sobre el precio
  calculateDiscount(descuento) {
    const discount = (this.price * descuento) / 100;
    return this.price - discount;
  }

  // Metodo que devuelve la info del producto
  getInfo() {
    return `ID: ${this.id}, Producto: ${this.name}, Precio: $${this.price}, Categoría: ${this.category}, Stock: ${this.stock}`;
  }

  // Metodo estático: valor total del inventario
  static getTotalValue(products) {
    return products.reduce((total, p) => total + (p.price * p.stock), 0);
  }

  // Metodo para aplicar descuento por categoría
  static applyDiscountByCategory(products, category, discountPercent) {
    return products.map(p => {
      if (p.category === category) {
        return new Product(
          p.id,
          p.name,
          p.calculateDiscount(discountPercent),
          p.category,
          p.stock
        );
      }
      return p;
    });
  }
}

// Crear 5 productos
const p1 = new Product(1, "Laptop", 3000, "Tecnología", 10);
const p2 = new Product(2, "Celular", 1500, "Tecnología", 20);
const p3 = new Product(3, "Camiseta", 50, "Ropa", 100);
const p4 = new Product(4, "Pantalón", 80, "Ropa", 60);
const p5 = new Product(5, "Cafetera", 200, "Electrodoméstico", 15);

const products = [p1, p2, p3, p4, p5];

// Mostrar info de cada producto
products.forEach(p => console.log(p.getInfo()));

// Calcular valor total del inventario
console.log("\n💰 Valor total del inventario:", Product.getTotalValue(products));

// Aplicar descuento a la categoría "Ropa"
const DescuentoRopa = Product.applyDiscountByCategory(products, "Ropa", 20);

console.log("\n🛍 Productos con descuento en Ropa:");
DescuentoRopa.forEach(p => console.log(p.getInfo()));
