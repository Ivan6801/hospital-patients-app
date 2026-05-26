# Hospital Patients App

Monorepo con una app móvil en React Native Expo y un backend Django REST para administración de pacientes en un hospital.

## Estructura

- `mobile/`: app móvil para personal clínico.
- `backend/`: API REST con Django y Django REST Framework.

## Funcionalidad inicial

- Login JWT para staff.
- Listado de pacientes.
- Vista de detalle de paciente.
- Gestión de citas.
- Notas clínicas y estado del paciente.
- Roles base: administración, médico, enfermería y recepción.

## Backend

### Requisitos

- Python 3.12+
- `pip install -r requirements.txt`

### Variables de entorno

Crear `backend/.env` basado en `backend/.env.example`.

### Arranque

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py seed_hospital_data
python manage.py runserver
```

API base: `http://127.0.0.1:8000/api/`

### PostgreSQL

Ejemplo de `DATABASE_URL`:

```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/hospital_patients
```

JWT login: `POST /api/auth/login/`

## Mobile

### Requisitos

- Node 20+
- `npm install`

### Variables de entorno

Crear `mobile/.env` basado en `mobile/.env.example`.

### Arranque

```bash
cd mobile
npm install
npx expo start
```

La app inicia en `/login` y usa el usuario demo `adminhospital` con contraseña `Admin12345!` después de correr `seed_hospital_data`.

## Siguientes pasos recomendados

1. Implementar refresh automático de JWT en mobile.
2. Conectar expediente clínico, laboratorio y camas.
3. Agregar permisos por endpoint según rol.
4. Montar almacenamiento de documentos e imágenes médicas.
