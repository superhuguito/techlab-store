
import { exec } from 'child_process';

const BASE_URL = 'https://fakestoreapi.com/products';

/**
 * Abre una URL en el navegador predeterminado.
 * abre imagen solo en win
 * @param {string} url
 */
function abrirEnNavegador(url) {
  exec(`start "" "${url}"`);
}

/**
 * Imprime todos los productos de la FakeStore API.
 */
export async function getAllProducts() {
  try {
    console.log('🔍  Consultando todos los productos...\n');

    const response = await fetch(BASE_URL);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const products = await response.json();

    products.forEach(({ id, title, price, category }) => {
      console.log(`[${id}] ${title}`);
      console.log(`     Precio: $${price}  |  Categoría: ${category}`);
      console.log('');
    });

    console.log(`✅  Total de productos: ${products.length}`);

  } catch (error) {
    console.error('❌  Error al obtener productos:', error.message);
  }
}

/**
 * Imprime un producto específico por su ID.
 * @param {string|number} id
 */
export async function getProductById(id) {
  try {
    console.log(`🔍  Consultando producto con ID: ${id}...\n`);

    const response = await fetch(`${BASE_URL}/${id}`);
    if (!response.ok) throw new Error(`HTTP ${response.status} - Producto no encontrado`);

    const { title, price, category, description, image } = await response.json();

    console.log(`🛒  Producto #${id}`);
    console.log(`    Título     : ${title}`);
    console.log(`    Precio     : $${price}`);
    console.log(`    Categoría  : ${category}`);
    console.log(`    Descripción: ${description}`);
    console.log(`    Imagen     : ${image}`);
    console.log('\n🌐  Abriendo imagen en el navegador...');
    abrirEnNavegador(image);

  } catch (error) {
    console.error('❌  Error al obtener el producto:', error.message);
  }
}
