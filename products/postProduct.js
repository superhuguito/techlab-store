
const BASE_URL = 'https://fakestoreapi.com/products';

/**
 * Crea un nuevo producto en la FakeStore API.
*/
export async function createProduct({ title, price, category }) {
  try {
    console.log('📦  Creando nuevo producto...\n');

    // Usamos spread para construir el body 
    const newProduct = {
      title,
      price,
      category,
      description: `Producto creado desde CLI: ${title}`,
      image: 'https://fakestoreapi.com/img/placeholder.png',
    };

    const response = await fetch(BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newProduct),
    });

    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const { id, ...rest } = await response.json();   // destructuring

    console.log(`✅  Producto creado `);
    console.log(`    ID asignado : ${id}`);
    console.log(`    Título      : ${rest.title}`);
    console.log(`    Precio      : $${rest.price}`);
    console.log(`    Categoría   : ${rest.category}`);

  } catch (error) {
    console.error('❌  Error al crear el producto:', error.message);
  }
}
