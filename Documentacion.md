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

# Codigo
- Agregamos configuraciones a User.php


