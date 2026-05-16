
const BASE_URL = 'https://fakestoreapi.com/products';

/**
 * Elimina un producto de la FakeStore API por su ID.
 * @param {string|number} id
 */
export async function deleteProduct(id) {
  try {
    console.log(`🗑️   Eliminando producto con ID: ${id}...\n`);

    const response = await fetch(`${BASE_URL}/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) throw new Error(`HTTP ${response.status} - No se pudo eliminar`);

    const { id: deletedId, title } = await response.json();   // destructuring

    console.log(`✅  Producto eliminado `);
    console.log(`    ID eliminado: ${deletedId}`);
    console.log(`    Título      : ${title}`);

  } catch (error) {
    console.error('❌  Error al eliminar el producto:', error.message);
  }
}
