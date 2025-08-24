# Plataforma de Gestión de Proyectos y Tareas

Este proyecto es una plataforma para la gestión de proyectos y tareas, construida con **Laravel** en el backend y **Vue.js + Pinia** en el frontend. Permite manejar usuarios, proyectos, tareas y progreso de cada proyecto.  

---

## Requisitos Previos

- PHP >= 8.1
- Composer
- MySQL o MariaDB
- Node.js >= 18
- npm o yarn
- Git

---

## Clonando el Repositorio

Clonar el repositorio desde GitHub:
```bash
git clone https://github.com/fernando-cuba/gestion_proyectos_tareas.git
cd gestion_proyectos_tareas
```
---

## Backend (Laravel)

1. Instalar dependencias de PHP:
```bash
composer install
```

2. Copiar el archivo de entorno:
```bash
cp .env.example .env
```

3. Configurar la base de datos en el archivo `.env`:

4. Generar la clave de la aplicación:
```bash
php artisan key:generate
```

5. Ejecuta migraciones y seeders:
```bash
php artisan migrate --seed
```

6. Iniciar el servidor de desarrollo:
```bash
php artisan serve
```

El backend estará disponible en `http://127.0.0.1:8000`.

---

## Frontend (Vue.js)

1. Instalar dependencias:
```bash
npm install
```

2. Iniciar el servidor de desarrollo:
```bash
npm run dev
```

El frontend estará disponible en `http://localhost:8000/login`

---

## Uso

1. Registrar un usuario desde el frontend.
2. Iniciar sesión.
3. Dependiendo del rol:
   - **Desarrollador**: verá sus proyectos y tareas asignadas.
   - **Administrador**: podrá gestionar todos los proyectos y tareas.
4. Podrá crear, editar y eliminar proyectos y tareas, así como actualizar el estado de las tareas.  

---

## Logout y Token

- El sistema utiliza tokens de Laravel Sanctum para proteger las rutas.
- Al cerrar sesión, el token se elimina del navegador y no será posible acceder a las rutas protegidas sin iniciar sesión nuevamente.

---

## Extras

- Se usan **componentes reutilizables** para formularios, listas de tareas y modales.
- Los cambios en las tareas actualizan dinámicamente el progreso del proyecto en el dashboard.
- Mensajes de acción y errores se muestran usando **SweetAlert**.
- Se utilizo **TailwindCSS 3** para los estilos.
- Se genero una coleccion de Postman ([Descargar colección Postman: Administración de proyectos y Tareas](Administracion%20de%20proyectos%20y%20Tareas.postman_collection.json)) para pruebas del API.
---

## Contacto

Si tienes dudas sobre cómo levantar el proyecto, contacta a:

- lfernando.cubar@gmail.com
