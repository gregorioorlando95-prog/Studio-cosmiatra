# Studio Cosmiatría - App de Gestión

## Setup

### 1. Supabase
1. Crear cuenta en [supabase.com](https://supabase.com)
2. Crear nuevo proyecto
3. Ir a SQL Editor → ejecutar el contenido de `supabase-setup.sql`
4. Copiar URL y anon key desde Settings → API

### 2. Variables de entorno
Crear archivo `.env.local` con:
```
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu-anon-key
```

### 3. Vercel
Al hacer deploy en Vercel, agregar las mismas variables en:
Settings → Environment Variables

### Desarrollo local
```bash
npm install
npm run dev
```
