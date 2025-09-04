📌 Gestión de Estudiantes en Js

Este proyecto implementa operaciones comunes sobre un arreglo de estudiantes utilizando los métodos filter, map y reduce de JavaScript.

🚀 Funcionalidades

Filtrar los estudiantes del curso JavaScript que tienen calificación superior a 80.

Calcular promedio de notas de todos los estudiantes

Obtiene un array con solo los nombres de estudiantes mayores de 20 años

Filtra por edad y devuelve un array con solo los nombres.

Encontrar al estudiante con la nota más alta

🛠️ Tecnologías usadas

JavaScript (ES6+)

Métodos de arrays: filter, map, reduce

📌02-Calculadora de productos en Js

Este proyecto implementa una clase orientada a objetos para gestionar productos en un inventario. Incluye métodos de instancia y métodos estáticos que permiten actualizar stock, aplicar descuentos y calcular el valor total del inventario.

🚀 Funcionalidades

Constructor

Crea un producto con las propiedades:
id, name, price, category, stock.

Métodos de instancia

updateStock(quantity): actualiza el stock sumando una cantidad.

calculateDiscount(discountPercent): devuelve el precio con un descuento aplicado.

getInfo(): devuelve un string con la información del producto.

Métodos estáticos

getTotalValue(products): calcula el valor total del inventario (price * stock).

applyDiscountByCategory(products, category, discountPercent): devuelve una nueva lista de productos aplicando un descuento a una categoría específica.

🛠️ Tecnologías usadas

JavaScript (ES6+)

Programación Orientada a Objetos (POO)

📌 03-Validaciones de Datos en Js

Este proyecto implementa un conjunto de funciones de validación comunes en aplicaciones, asegurando que los datos cumplan con reglas específicas antes de ser procesados.

🚀 Funcionalidades

Validar email (validateEmail)

Verifica que un correo tenga un formato válido:
usuario@dominio.com.

Validar contraseña (validatePassword)

Requisitos mínimos:

8 caracteres.

Al menos 1 mayúscula.

Al menos 1 minúscula.

Al menos 1 número.

Al menos 1 símbolo (@$!%*?&).

Validar edad (validateAge)

Debe ser un número entero.

Entre 18 y 99 años.

Validar objeto producto (validateProduct)

Requiere un objeto con las siguientes propiedades:

id: número.

name: string no vacío.

price: número mayor a 0.

category: string no vacío.

stock: número mayor o igual a 0.

🛠️ Tecnologías usadas

JavaScript (ES6+)

Expresiones Regulares (RegEx)

Validaciones lógicas con condicionales

📌 04-Filtros avanzados en Js

Este proyecto implementa un conjunto de funciones utilitarias para trabajar con un inventario de productos usando paradigmas funcionales como filter y reduce.

🚀 Funcionalidades

Filtrar por precio (filterByPrice)
Devuelve los productos que están dentro de un rango de precio definido (min, max).

Agrupar por categoría (groupByCategory)
Organiza los productos en grupos según su categoría (Electronics, Furniture, etc.).

Buscar por marca (findByBrand)
Filtra los productos que pertenecen a una marca específica (sin importar mayúsculas/minúsculas).

Estadísticas por categoría (getCategoryStats)
Calcula por cada categoría:

total: suma de precios.

count: cantidad de productos.

average: promedio de precios.

🛠️ Tecnologías usadas

JavaScript (ES6+)

Métodos de arrays: filter, reduce

📌 05-Transformación de Datos con Js

Este proyecto muestra cómo transformar un arreglo de productos en JavaScript utilizando el paradigma funcional (con map y reduce).

🚀 Funcionalidades

Transformación de productos (map):

Se calcula el precio con IVA (19%) → priceWithTax.

Se asigna un estado (status) al producto según su precio:

High → precio mayor a 500.

Medium → precio entre 200 y 500.

Low → precio menor a 200.

Resumen de inventario (reduce):

Agrupa productos por categoría (category).

Cuenta cuántos productos hay en cada categoría.

Suma el valor total de los precios con IVA.

🛠️ Tecnologías usadas

JavaScript (ES6+)

Métodos de arrays: map y reduce
