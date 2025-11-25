# Guía de Configuración Detallada

Esta guía te ayudará a configurar y ejecutar el proyecto paso a paso.

## Paso 1: Verificar Requisitos

Asegúrate de tener instalado:

```bash
node --version  # Debe ser >= 18.0.0
npm --version   # Debe ser >= 9.0.0
```

Si no tienes Node.js instalado, descárgalo desde [nodejs.org](https://nodejs.org/).

## Paso 2: Instalar Dependencias

```bash
npm install
```

Este comando instalará todas las dependencias necesarias, incluyendo:
- Dependencias de producción (React, Express, SQLite, etc.)
- Dependencias de desarrollo (Jest, TypeScript, Vite, etc.)

**Tiempo estimado**: 2-5 minutos dependiendo de tu conexión.

## Paso 3: Configuración Inicial

### Opción A: Usar valores por defecto (Recomendado para desarrollo)

No necesitas hacer nada. El proyecto funcionará con valores por defecto.

### Opción B: Configuración personalizada

Crea un archivo `.env` en la raíz del proyecto:

```env
JWT_SECRET=tu-clave-secreta-super-segura
PORT=7030
```

## Paso 4: Iniciar el Proyecto

### Desarrollo (Recomendado)

Inicia backend y frontend simultáneamente:

```bash
npm run dev
```

Deberías ver:
```
Servidor corriendo en http://localhost:7030
VITE v5.x.x  ready in xxx ms
  ➜  Local:   http://localhost:3000/
```

### Desarrollo por Separado

Si prefieres iniciar los servicios por separado:

**Terminal 1 - Backend:**
```bash
npm run dev:backend
```

**Terminal 2 - Frontend:**
```bash
npm run dev:frontend
```

## Paso 5: Acceder a la Aplicación

1. Abre tu navegador en: http://localhost:3000
2. Verás la pantalla de login
3. Usa las credenciales por defecto:
   - **Email**: `admin@admin.com`
   - **Contraseña**: `admin123`

## Paso 6: Verificar que Todo Funciona

### Verificar Backend

Abre otra terminal y prueba el endpoint de salud:

```bash
curl http://localhost:7030/api/stats
```

Deberías recibir un error 401 (no autorizado), lo cual es correcto porque requiere autenticación.

### Verificar Frontend

1. Inicia sesión con las credenciales por defecto
2. Deberías ver el dashboard con estadísticas
3. Navega por las diferentes secciones del menú lateral

## Paso 7: Ejecutar Pruebas

```bash
npm test
```

Deberías ver todas las pruebas pasando. Si alguna falla, revisa los mensajes de error.

## Solución de Problemas Comunes

### Problema: "Error: Cannot find module"

**Solución:**
```bash
rm -rf node_modules package-lock.json
npm install
```

### Problema: "Port already in use"

**Solución:**
1. Encuentra el proceso que usa el puerto:
   ```bash
   # En macOS/Linux:
   lsof -i :7030
   # O
   lsof -i :3000
   ```

2. Mata el proceso:
   ```bash
   kill -9 <PID>
   ```

3. O cambia el puerto en `.env`

### Problema: "Database is locked"

**Solución:**
1. Cierra todas las instancias del servidor
2. Elimina `database.db` y `database.db-journal` si existen
3. Reinicia el servidor (la BD se recreará automáticamente)

### Problema: Las pruebas fallan

**Solución:**
1. Asegúrate de que no hay procesos usando los puertos
2. Elimina archivos de prueba antiguos:
   ```bash
   rm -f backend/test.db
   ```
3. Ejecuta las pruebas nuevamente

## Estructura de la Base de Datos

La base de datos SQLite se crea automáticamente en `database.db` en la raíz del proyecto.

### Tablas Creadas:

- **users**: Usuarios del sistema
- **contacts**: Contactos
- **products**: Productos
- **shipping_zones**: Zonas de envío
- **promotions**: Promociones

### Ver la Base de Datos

Puedes usar herramientas como:
- [DB Browser for SQLite](https://sqlitebrowser.org/)
- Extensiones de VS Code como "SQLite Viewer"

## Próximos Pasos

1. **Cambiar credenciales por defecto**: Crea un nuevo usuario desde el registro
2. **Personalizar el diseño**: Modifica los archivos `.scss` en `src/components/`
3. **Agregar funcionalidades**: Extiende las rutas en `backend/routes/`
4. **Agregar más pruebas**: Crea nuevos archivos `.test.js` o `.test.ts`

## Comandos Útiles

```bash
# Ver logs en tiempo real
npm run dev

# Ejecutar pruebas en modo watch
npm run test:watch

# Ver cobertura de código
npm run test:coverage

# Construir para producción
npm run build

# Previsualizar build de producción
npm run preview
```

## Recursos Adicionales

- [Documentación de React](https://react.dev/)
- [Documentación de Express](https://expressjs.com/)
- [Documentación de SQLite](https://www.sqlite.org/docs.html)
- [Documentación de Jest](https://jestjs.io/)

---

¿Necesitas ayuda? Revisa la sección de Troubleshooting en el README.md principal.

