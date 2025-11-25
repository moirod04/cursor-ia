# Guía de Pruebas

Esta guía explica cómo ejecutar y entender las pruebas del proyecto.

## Ejecutar Pruebas

### Todas las Pruebas
```bash
npm test
```

### Modo Watch (Re-ejecuta al cambiar archivos)
```bash
npm run test:watch
```

### Con Cobertura
```bash
npm run test:coverage
```

El reporte de cobertura se genera en `coverage/`. Abre `coverage/index.html` en tu navegador para ver el reporte visual.

## Estructura de Pruebas

### Backend (`backend/__tests__/`)

#### `auth.test.js`
Pruebas de autenticación:
- ✅ Registro de nuevos usuarios
- ✅ Validación de campos requeridos
- ✅ Prevención de correos duplicados
- ✅ Login con credenciales válidas
- ✅ Rechazo de credenciales inválidas
- ✅ Manejo de usuarios inexistentes

#### `contacts.test.js`
Pruebas del CRUD de contactos:
- ✅ Obtener todos los contactos
- ✅ Crear nuevo contacto
- ✅ Actualizar contacto existente
- ✅ Eliminar contacto
- ✅ Validación de autenticación

#### `products.test.js`
Pruebas del CRUD de productos:
- ✅ Obtener todos los productos
- ✅ Crear nuevo producto
- ✅ Actualizar producto
- ✅ Eliminar producto
- ✅ Validación de campos requeridos

#### `stats.test.js`
Pruebas de estadísticas:
- ✅ Cálculo correcto de conteos
- ✅ Detección de productos con stock bajo
- ✅ Cálculo de valor total de inventario

### Frontend (`src/`)

#### `services/__tests__/auth-service.test.ts`
Pruebas de servicios de autenticación:
- ✅ Llamadas correctas a la API
- ✅ Manejo de respuestas

#### `services/__tests__/contacts-service.test.ts`
Pruebas de servicios de contactos:
- ✅ Operaciones CRUD
- ✅ Formato correcto de datos

#### `context/__tests__/auth-context.test.tsx`
Pruebas del contexto de autenticación:
- ✅ Estado inicial
- ✅ Restauración desde localStorage
- ✅ Login y logout
- ✅ Registro de usuarios

#### `components/__tests__/login.test.tsx`
Pruebas del componente de login:
- ✅ Renderizado correcto
- ✅ Validación de formularios
- ✅ Manejo de errores

## Escribir Nuevas Pruebas

### Ejemplo: Prueba de Backend

```javascript
import request from 'supertest';
import express from 'express';
import { createTestDatabase, cleanupTestDatabase } from './setup.js';

describe('Mi Nueva Funcionalidad', () => {
  let app;
  let db;

  beforeAll(() => {
    db = createTestDatabase();
    app = express();
    app.use(express.json());
    // Configurar rutas
  });

  afterAll(async () => {
    await cleanupTestDatabase(db);
  });

  it('debe hacer algo específico', async () => {
    const response = await request(app)
      .get('/api/endpoint')
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('data');
  });
});
```

### Ejemplo: Prueba de Frontend

```typescript
import { render, screen } from '@testing-library/react';
import { MyComponent } from '../my-component';

describe('MyComponent', () => {
  it('debe renderizar correctamente', () => {
    render(<MyComponent />);
    expect(screen.getByText('Texto esperado')).toBeInTheDocument();
  });
});
```

## Configuración de Jest

La configuración está en `jest.config.js`:

- **Preset**: `ts-jest` para TypeScript
- **Test Environment**: `node` para backend, `jsdom` para frontend
- **Coverage**: Incluye todos los archivos excepto tests y node_modules
- **Module Mapping**: Configurado para manejar imports y estilos

## Mejores Prácticas

1. **Nombres descriptivos**: Usa nombres que describan qué prueba la función
2. **Una aserción por prueba**: Idealmente, cada test debe verificar una cosa
3. **Arrange-Act-Assert**: Organiza tus tests en estas tres secciones
4. **Limpieza**: Siempre limpia el estado entre tests
5. **Mocking**: Usa mocks para dependencias externas

## Solución de Problemas

### Las pruebas son lentas
- Asegúrate de limpiar la base de datos entre tests
- Usa `beforeEach` y `afterEach` apropiadamente

### Errores de módulos ES6
- Verifica que `jest.config.js` esté correctamente configurado
- Asegúrate de que `babel.config.js` existe

### Errores de TypeScript
- Verifica que `tsconfig.json` esté configurado
- Asegúrate de que los tipos están correctamente importados

### Base de datos bloqueada
- Las pruebas usan una base de datos separada (`test.db`)
- Si hay problemas, elimina `backend/test.db` manualmente

## Cobertura de Código

El objetivo es mantener una cobertura superior al 80%. Para verificar:

```bash
npm run test:coverage
```

Revisa el reporte en `coverage/index.html` para identificar áreas que necesitan más pruebas.

## Recursos

- [Documentación de Jest](https://jestjs.io/docs/getting-started)
- [React Testing Library](https://testing-library.com/react)
- [Supertest](https://github.com/visionmedia/supertest)

