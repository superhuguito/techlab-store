// ============================================================
// TechLab Store CLI - Pre-Entrega Node.js
// API: https://fakestoreapi.com
// Uso:
//   npm run start GET products
//   npm run start GET products/<id>
//   npm run start POST products <title> <price> <category>
//   npm run start DELETE products/<id>
// ============================================================

import { getAllProducts, getProductById } from './products/getProducts.js';
import { createProduct }                  from './products/postProduct.js';
import { deleteProduct }                  from './products/deleteProduct.js';

// process.argv: [node, index.js, METHOD, resource, ...extras]
const [,, method, resource, ...extras] = process.argv;

// Validación básica
if (!method || !resource) {
  console.error('❌  Uso: npm run start <GET|POST|DELETE> <products|products/<id>> [...args]');
  process.exit(1);
}

const METHOD   = method.toUpperCase();
const [base, id] = resource.split('/');   // 'products' y opcionalmente el id

if (base !== 'products') {
  console.error(`❌  Recurso desconocido: "${base}". Solo se soporta "products".`);
  process.exit(1);
}

// ── Router de comandos ───────────────────────────────────────
switch (METHOD) {

  case 'GET':
    if (id) {
      await getProductById(id);
    } else {
      await getAllProducts();
    }
    break;

  case 'POST': {
    // extras = [<title>, <price>, <category>]
    const [title, price, category] = extras;
    if (!title || !price || !category) {
      console.error('❌  POST requiere: <title> <price> <category>');
      process.exit(1);
    }
    await createProduct({ title, price: Number(price), category });
    break;
  }

  case 'DELETE':
    if (!id) {
      console.error('❌  DELETE requiere: products/<id>');
      process.exit(1);
    }
    await deleteProduct(id);
    break;

  default:
    console.error(`❌  Método no soportado: "${METHOD}". Usá GET, POST o DELETE.`);
    process.exit(1);
}
