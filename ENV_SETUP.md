# Configuración de Variables de Entorno

## Configuración Inicial

Para proteger las credenciales de Firebase, este proyecto utiliza variables de entorno.

### 1. Copiar el archivo de ejemplo

```bash
cp .env.example .env
```

### 2. Completar las credenciales

Edita el archivo `.env` y reemplaza los valores de ejemplo con tus credenciales reales de Firebase:

```
REACT_APP_FIREBASE_API_KEY=tu_api_key_real
REACT_APP_FIREBASE_AUTH_DOMAIN=tu_auth_domain_real
REACT_APP_FIREBASE_PROJECT_ID=tu_project_id_real
REACT_APP_FIREBASE_STORAGE_BUCKET=tu_storage_bucket_real
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=tu_messaging_sender_id_real
REACT_APP_FIREBASE_APP_ID=tu_app_id_real
REACT_APP_FIREBASE_MEASUREMENT_ID=tu_measurement_id_real
```

### 3. Reiniciar el servidor de desarrollo

Después de crear/modificar el archivo `.env`, reinicia el servidor:

```bash
npm start
```

## ⚠️ Importante

- **NUNCA** commitees el archivo `.env` a Git
- El archivo `.env` está incluido en `.gitignore`
- Comparte solo el archivo `.env.example` en el repositorio
- Cada desarrollador debe crear su propio archivo `.env` local
