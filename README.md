# TechLab Store CLI 🛒

Herramienta de terminal para gestionar productos de una tienda online usando la [FakeStore API](https://fakestoreapi.com).

## Instalación

```bash
npm install
```

## Uso

### Obtener todos los productos
```bash
npm run start GET products
```

### Obtener un producto por ID
```bash
npm run start GET products/15
```

### Crear un producto nuevo
```bash
npm run start POST products "T-Shirt-Rex" 300 remeras
```

### Eliminar un producto
```bash
npm run start DELETE products/7
```

## Estructura del proyecto

```
techlab-store/
├── index.js                  # Punto de entrada, router de comandos
├── package.json
├── README.md
└── products/
    ├── getProducts.js        # GET todos / GET por ID
    ├── postProduct.js        # POST nuevo producto
    └── deleteProduct.js      # DELETE producto
```

## Tecnologías

- Node.js (ESModules)
- Fetch API nativa
- FakeStore API
