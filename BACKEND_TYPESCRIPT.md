# Backend TypeScript - Guía de Migración

El backend ha sido completamente migrado a TypeScript con tipado estricto en todos los archivos.

## Estructura de Tipos

### Tipos Principales (`backend/types/index.ts`)

Todos los tipos están centralizados en `backend/types/index.ts`:

- **IUser**: Usuario completo (incluye password)
- **IUserPublic**: Usuario sin información sensible
- **IContact**: Contacto
- **IProduct**: Producto
- **IShippingZone**: Zona de envío
- **IPromotion**: Promoción
- **IStats**: Estadísticas del dashboard
- **IAuthRequest**: Request extendido con información de usuario
- **IRegisterRequest**: Request de registro
- **ILoginRequest**: Request de login
- **IAuthResponse**: Respuesta de autenticación
- **IErrorResponse**: Respuesta de error

## Características de TypeScript

### Tipado Estricto

Todos los endpoints tienen tipos explícitos:

```typescript
router.post('/register', async (
  req: Request<{}, IAuthResponse | IErrorResponse, IRegisterRequest>, 
  res: Response<IAuthResponse | IErrorResponse>
): Promise<void> => {
  // ...
});
```

### Tipos de Base de Datos

Las consultas a la base de datos están tipadas:

```typescript
const user = db.prepare('SELECT * FROM users WHERE id = ?')
  .get(result.lastInsertRowid) as IUser;
```

### Middleware Tipado

El middleware de autenticación extiende el Request de Express:

```typescript
export interface IAuthRequest extends Request {
  user?: {
    id: number;
    email: string;
  };
}
```

## Configuración

### tsconfig.json

El backend tiene su propio `tsconfig.json` en `backend/tsconfig.json` con:

- **target**: ES2020
- **module**: ESNext
- **strict**: true (tipado estricto habilitado)
- **outDir**: ./dist (directorio de compilación)

### Ejecución

El backend se ejecuta directamente con TypeScript usando `tsx`:

```bash
npm run dev:backend
```

Esto ejecuta `tsx watch backend/server.ts`, que:
- Compila TypeScript sobre la marcha
- Reinicia el servidor cuando hay cambios
- No requiere compilación previa

### Compilación para Producción

Para compilar el backend a JavaScript:

```bash
npm run build:backend
```

Esto genera archivos JavaScript en `backend/dist/`.

## Ventajas del Tipado

1. **Detección Temprana de Errores**: Los errores se detectan en tiempo de compilación
2. **Autocompletado**: Mejor experiencia de desarrollo con IDE
3. **Refactorización Segura**: Cambios en tipos se propagan automáticamente
4. **Documentación Implícita**: Los tipos sirven como documentación
5. **Mantenibilidad**: Código más fácil de mantener y entender

## Migración de Archivos

Todos los archivos `.js` del backend han sido convertidos a `.ts`:

- ✅ `server.js` → `server.ts`
- ✅ `database.js` → `database.ts`
- ✅ `middleware/auth.js` → `middleware/auth.ts`
- ✅ `routes/*.js` → `routes/*.ts`

## Compatibilidad

El backend TypeScript es 100% compatible con:
- El frontend existente
- Las pruebas existentes
- La base de datos SQLite
- Todas las APIs

## Próximos Pasos

Para agregar nuevas funcionalidades:

1. Define los tipos en `backend/types/index.ts`
2. Crea las rutas en `backend/routes/` con tipos explícitos
3. Usa los tipos en todas las funciones
4. TypeScript te ayudará a mantener la consistencia

## Ejemplo de Nueva Ruta Tipada

```typescript
import express, { Response } from 'express';
import { IAuthRequest, IMyEntity, IErrorResponse } from '../types/index.js';

router.get('/', authenticateToken, (
  req: IAuthRequest, 
  res: Response<IMyEntity[] | IErrorResponse>
): void => {
  // TypeScript valida que retornas IMyEntity[] o IErrorResponse
  const entities = getEntities();
  res.json(entities);
});
```

