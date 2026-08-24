# PA-sweb — Gestión de Servidores Web (Examen Parcial)

## 📋 Descripción general

Proyecto desarrollado en **TypeScript** que implementa dos servidores backend independientes en Node.js:

- **Servidor estático** (`servidor-estatico.ts`) — sirve archivos estáticos desde `public/`, puerto `3001`.
- **Servidor dinámico / API REST** (`servidor-express.ts`) — construido con Express, puerto `3000`.

## 🗂️ Estructura del proyecto

```text
PA-sweb/
├── capturas/                  # Evidencias de pruebas (Thunder Client / navegador)
├── codigo/
│   ├── node_modules/          # Ignorado por .gitignore
│   ├── public/
│   │   └── index.html
│   ├── servidor-estatico.ts
│   ├── servidor-estatico.js   # Generado por TypeScript
│   ├── servidor-express.ts
│   ├── servidor-express.js    # Generado por TypeScript
│   ├── package.json
│   ├── package-lock.json
│   ├── tsconfig.json
│   └── .gitignore
├── .gitignore
└── README_Parcial.md
```

## 🛠️ Tecnologías y dependencias

| Paquete | Tipo | Función |
|---|---|---|
| `express` | Producción | Framework para construir la API REST |
| `helmet` | Producción | Middleware de seguridad para cabeceras HTTP |
| `express-rate-limit` | Producción | Limita solicitudes (30 por minuto) |
| `typescript` | Desarrollo | Compilador de TypeScript |
| `@types/node` | Desarrollo | Tipos de Node.js |
| `@types/express` | Desarrollo | Tipos de Express |

> Verifica las versiones exactas instaladas con `npm list --depth=0` dentro de `codigo/`.

## ⚙️ Instalación

```bash
cd codigo
npm install
```

## 🚀 Compilación y ejecución

Compilar TypeScript a JavaScript:

```bash
npm run build
```

Levantar el servidor estático (puerto 3001):

```bash
node servidor-estatico.js
```

Abrir en el navegador:

```text
http://localhost:3001
```

Levantar el servidor Express / API (puerto 3000):

```bash
node servidor-express.js
```

## 📡 Endpoints de la API (servidor-express)

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/api/usuarios` | Lista todos los usuarios |
| `GET` | `/api/usuarios/:id` | Obtiene un usuario por ID |
| `POST` | `/api/usuarios` | Crea un nuevo usuario |
| `GET` | `/api/health` | Verifica el estado del servidor |

**Seguridad implementada:**
- `helmet` para cabeceras HTTP seguras.
- `express-rate-limit`: máximo 30 solicitudes por minuto por cliente.
- Middleware de manejo de errores.

## 🔧 Configuración de TypeScript (`tsconfig.json`)

```json
{
  "compilerOptions": {
    "target": "esnext",
    "module": "NodeNext",
    "types": ["node"],
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "skipLibCheck": true
  }
}
```

## 📝 Notas técnicas y correcciones realizadas

- Se agregó `"type": "module"` en `package.json` para soportar `import.meta.url` en ESM.
- Se corrigió `module: "nodenext"` → `NodeNext` (evita advertencia del editor).
- En `/api/usuarios/:id` se tipó `req` como `Request<{ id: string }>` y se especificó la base 10 en `parseInt(req.params.id, 10)`.
- El servidor estático usa `import.meta.url` para resolver su directorio y sirve `public/index.html`.
- Los archivos se renombraron para cumplir el enunciado: `estatico.ts → servidor-estatico.ts`, `express.ts → servidor-express.ts`.
- `index.html` se ubicó en `public/` conforme a lo esperado por el servidor.

## ✅ Verificaciones realizadas

```bash
npm run build
npx tsc --noEmit --pretty false
```

Ambos comandos finalizaron sin errores. `http://localhost:3001` respondió con código `200`.

## 📸 Evidencias (capturas de pantalla)

> ✏️ Reemplaza cada descripción por lo que realmente muestra tu captura antes de subir.

### 1. [Descripción: ej. instalación de dependencias / npm install]
![Evidencia 1](capturas/foto1.png)

### 2. [Descripción: ej. configuración de tsconfig.json]
![Evidencia 2](capturas/foto2.png)

### 3 y 4. [Descripción: ej. pruebas en Thunder Client - endpoints GET]
![Evidencia 3 y 4](capturas/foto3y4.png)

### 5. [Descripción]
![Evidencia 5](capturas/foto5.png)

### 6. [Descripción]
![Evidencia 6](capturas/foto6.png)

### 7. [Descripción: ej. servidor estático en el navegador - puerto 3001]
![Evidencia 7](capturas/foto7.png)

### 8. [Descripción]
![Evidencia 8](capturas/foto8.png)

## 👤 Autor

Oscar1029 — Ingeniería en Desarrollo de Software 
Materia: Gestión de Servidores Web (GSW)