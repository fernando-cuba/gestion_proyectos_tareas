# Proceso para prueba tecnica

## Generacion proyecto
```bash
composer create-project laravel/laravel vuejs-laravel
```
## Configuraciones
- Establecer BD en .env
- Creacion de BD
- Instalar Sanctum: 
```bash
composer require laravel/sanctum
```
- Publicar la configuración de Sanctum: 
```bash
php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"
```
- Migrar tablas de Sanctum
```bash
php artisan migrate
```
- Creamos modelos:
```bash
php artisan make:model Project -m
php artisan make:model Task -m
```
- Controlador de autenticación
```bash
php artisan make:controller Api/AuthController
```
- Controladores de proyectos y tareas (API)
```bash
php artisan make:controller Api/ProjectController --api
php artisan make:controller Api/TaskController --api
```
- Requests de validación
```bash
php artisan make:request StoreProjectRequest
php artisan make:request UpdateProjectRequest
php artisan make:request StoreTaskRequest
php artisan make:request UpdateTaskRequest
```


# Codigo
- Agregamos configuraciones a User.php


