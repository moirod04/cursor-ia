# Sistema de Administración

Sistema de administración completo con autenticación, dashboard y CRUDs para gestionar contactos, productos, zonas de envío y promociones.

## 📋 Tabla de Contenidos

-    [Características](#características)
-    [Tecnologías](#tecnologías)
-    [Requisitos Previos](#requisitos-previos)
-    [Instalación](#instalación)
-    [Configuración](#configuración)
-    [Uso](#uso)
-    [Pruebas](#pruebas)
-    [Estructura del Proyecto](#estructura-del-proyecto)
-    [API Endpoints](#api-endpoints)
-    [Troubleshooting](#troubleshooting)

## ✨ Características

-    🔐 **Autenticación**: Login y registro de usuarios con JWT
-    📊 **Dashboard**: Panel principal con indicadores relevantes
-    👥 **CRUD de Contactos**: Gestión completa de contactos
-    📦 **CRUD de Productos**: Administración de productos con stock
-    🚚 **CRUD de Zonas de Envío**: Configuración de zonas de envío
-    🎁 **CRUD de Promociones**: Gestión de promociones y descuentos
-    💾 **Base de datos SQLite**: Base de datos local sin configuración adicional
-    🧪 **Pruebas Unitarias**: Suite completa de tests con Jest

## 🛠 Tecnologías

### Frontend

-    **React 18** - Biblioteca de UI
-    **TypeScript** - Tipado estático
-    **Vite** - Build tool y dev server
-    **Sass** - Preprocesador CSS
-    **React Router** - Navegación
-    **Axios** - Cliente HTTP

### Backend

-    **Node.js** - Runtime de JavaScript
-    **TypeScript** - Tipado estático
-    **Express** - Framework web
-    **SQLite (better-sqlite3)** - Base de datos
-    **JWT** - Autenticación
-    **bcryptjs** - Hash de contraseñas
-    **tsx** - Ejecutor de TypeScript

### Testing

-    **Jest** - Framework de testing
-    **Supertest** - Testing de APIs
-    **React Testing Library** - Testing de componentes React

## 📦 Requisitos Previos

-    **Node.js** >= 18.0.0
-    **npm** >= 9.0.0

## 🚀 Instalación

1. **Clonar o descargar el proyecto**

2. **Instalar dependencias:**

```bash
npm install
```

3. **La base de datos se creará automáticamente** al iniciar el servidor por primera vez.

## ⚙️ Configuración

### Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto (opcional):

```env
# JWT Secret Key (cambiar en producción)
JWT_SECRET=your-secret-key-change-in-production

# Puerto del servidor backend (opcional, por defecto 7030)
PORT=7030
```

Si no creas el archivo `.env`, se usarán valores por defecto.

## 🎯 Uso

### Desarrollo

**Iniciar backend y frontend simultáneamente:**

```bash
npm run dev
```

**Iniciar por separado:**

Backend (puerto 7030):

```bash
npm run dev:backend
```

Frontend (puerto 3000):

```bash
npm run dev:frontend
```

### Producción

**Construir la aplicación:**

```bash
npm run build
```

**Previsualizar la build:**

```bash
npm run preview
```

### Acceso a la Aplicación

Una vez iniciado el servidor, accede a:

-    **Frontend**: http://localhost:3000
-    **Backend API**: http://localhost:7030/api

### Usuario por Defecto

Al iniciar el servidor por primera vez, se crea un usuario administrador:

-    **Correo**: `admin@admin.com`
-    **Contraseña**: `admin123`

⚠️ **Importante**: Cambia estas credenciales en producción.

## 🧪 Pruebas

### Ejecutar todas las pruebas:

```bash
npm test
```

### Modo watch (re-ejecuta pruebas al cambiar archivos):

```bash
npm run test:watch
```

### Con cobertura de código:

```bash
npm run test:coverage
```

Los reportes de cobertura se generan en la carpeta `coverage/`.

### Estructura de Pruebas

```
├── backend/__tests__/
│   ├── auth.test.js          # Pruebas de autenticación
│   ├── contacts.test.js      # Pruebas de CRUD contactos
│   ├── products.test.js      # Pruebas de CRUD productos
│   └── stats.test.js         # Pruebas de estadísticas
├── src/
│   ├── services/__tests__/   # Pruebas de servicios
│   ├── context/__tests__/    # Pruebas de contextos
│   └── components/__tests__/ # Pruebas de componentes
```

## 📁 Estructura del Proyecto

```
├── backend/
│   ├── __tests__/            # Pruebas del backend
│   │   ├── setup.js          # Configuración de BD de prueba
│   │   ├── auth.test.js
│   │   ├── contacts.test.js
│   │   ├── products.test.js
│   │   └── stats.test.js
│   ├── middleware/
│   │   └── auth.js           # Middleware de autenticación JWT
│   ├── routes/
│   │   ├── auth.js           # Rutas de autenticación
│   │   ├── contacts.js       # Rutas de contactos
│   │   ├── products.js       # Rutas de productos
│   │   ├── shipping-zones.js # Rutas de zonas de envío
│   │   ├── promotions.js     # Rutas de promociones
│   │   └── stats.js          # Rutas de estadísticas
│   ├── database.js           # Configuración de SQLite
│   └── server.js             # Servidor Express
├── src/
│   ├── components/           # Componentes React
│   │   ├── dashboard/        # Dashboard principal
│   │   ├── login/            # Componente de login
│   │   ├── register/         # Componente de registro
│   │   ├── contacts/         # CRUD de contactos
│   │   ├── products/         # CRUD de productos
│   │   ├── shipping-zones/   # CRUD de zonas de envío
│   │   ├── promotions/       # CRUD de promociones
│   │   ├── layout/           # Layout principal
│   │   └── protected-route/  # Componente de ruta protegida
│   ├── context/
│   │   └── auth-context.tsx  # Context de autenticación
│   ├── services/             # Servicios API
│   │   ├── api.ts            # Cliente Axios configurado
│   │   ├── auth-service.ts
│   │   ├── contacts-service.ts
│   │   ├── products-service.ts
│   │   ├── shipping-zones-service.ts
│   │   ├── promotions-service.ts
│   │   └── stats-service.ts
│   ├── types/
│   │   └── index.ts          # Tipos TypeScript
│   ├── App.tsx               # Componente principal
│   ├── App.scss              # Estilos globales
│   └── main.tsx              # Punto de entrada
├── .gitignore
├── jest.config.js            # Configuración de Jest
├── jest.setup.js             # Setup de Jest
├── babel.config.js           # Configuración de Babel
├── vite.config.js            # Configuración de Vite
├── tsconfig.json             # Configuración de TypeScript
├── package.json
└── README.md
```

## 🔌 API Endpoints

### Autenticación

-    `POST /api/auth/register` - Registrar nuevo usuario
-    `POST /api/auth/login` - Iniciar sesión

### Contactos

-    `GET /api/contacts` - Obtener todos los contactos
-    `GET /api/contacts/:id` - Obtener un contacto
-    `POST /api/contacts` - Crear contacto
-    `PUT /api/contacts/:id` - Actualizar contacto
-    `DELETE /api/contacts/:id` - Eliminar contacto

### Productos

-    `GET /api/products` - Obtener todos los productos
-    `GET /api/products/:id` - Obtener un producto
-    `POST /api/products` - Crear producto
-    `PUT /api/products/:id` - Actualizar producto
-    `DELETE /api/products/:id` - Eliminar producto

### Zonas de Envío

-    `GET /api/shipping-zones` - Obtener todas las zonas
-    `GET /api/shipping-zones/:id` - Obtener una zona
-    `POST /api/shipping-zones` - Crear zona
-    `PUT /api/shipping-zones/:id` - Actualizar zona
-    `DELETE /api/shipping-zones/:id` - Eliminar zona

### Promociones

-    `GET /api/promotions` - Obtener todas las promociones
-    `GET /api/promotions/:id` - Obtener una promoción
-    `POST /api/promotions` - Crear promoción
-    `PUT /api/promotions/:id` - Actualizar promoción
-    `DELETE /api/promotions/:id` - Eliminar promoción

### Estadísticas

-    `GET /api/stats` - Obtener estadísticas del dashboard

**Nota**: Todos los endpoints excepto `/api/auth/*` requieren autenticación mediante token JWT en el header `Authorization: Bearer <token>`.

## 🐛 Troubleshooting

### Error: "Cannot find module 'better-sqlite3'"

**Solución**: Ejecuta `npm install` nuevamente. Si el problema persiste, puede ser necesario compilar las dependencias nativas:

```bash
npm rebuild better-sqlite3
```

### Error: "Port 7030 already in use"

**Solución**: Cambia el puerto en el archivo `.env` o detén el proceso que está usando el puerto 7030.

### Error: "Database is locked"

**Solución**: Asegúrate de que no hay múltiples instancias del servidor ejecutándose. Cierra todas las instancias y reinicia.

### Las pruebas fallan

**Solución**:

1. Asegúrate de que todas las dependencias están instaladas: `npm install`
2. Verifica que la base de datos de prueba se puede crear correctamente
3. Ejecuta `npm test` para ver los errores específicos

### Problemas con módulos ES6 en pruebas

**Solución**: Verifica que `jest.config.js` esté correctamente configurado para manejar módulos ES6.

## 📝 Scripts Disponibles

| Script                  | Descripción                                         |
| ----------------------- | --------------------------------------------------- |
| `npm run dev`           | Inicia backend y frontend simultáneamente           |
| `npm run dev:backend`   | Inicia solo el backend (puerto 7030) con TypeScript |
| `npm run build:backend` | Compila el backend TypeScript a JavaScript          |
| `npm run dev:frontend`  | Inicia solo el frontend (puerto 3000)               |
| `npm run build`         | Construye la aplicación para producción             |
| `npm run preview`       | Previsualiza la build de producción                 |
| `npm test`              | Ejecuta todas las pruebas                           |
| `npm run test:watch`    | Ejecuta pruebas en modo watch                       |
| `npm run test:coverage` | Ejecuta pruebas con cobertura                       |

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📧 Soporte

Para reportar bugs o solicitar features, por favor abre un issue en el repositorio.

---

**Desarrollado con ❤️ usando React, Express y SQLite**
