# FactCheck-Kids (PWA React)

App web instalable (PWA) bilingüe (ES/EN) para buscar verificaciones existentes usando **Google Fact Check Tools API** y enseñar el método **SIFT**.

## Características
- Búsqueda por frase/afirmación (ES/EN)
- Tarjetas con veredicto, medio, fecha y enlace al chequeo original (ClaimReview)
- Filtros de idioma y opción de priorizar verificadores IFCN (UI)
- Guía SIFT para alfabetización mediática
- Login con Google (Firebase Auth) opcional para guardar favoritos (client-side)
- PWA: "Añadir a pantalla de inicio" en iPhone/Android
- Hosting gratis sugerido: **Vercel**

## Requisitos
- Cuenta en Google Cloud (habilitar **Fact Check Tools API** y crear una API key)
- Cuenta en Firebase (activar **Authentication → Google** y copiar las claves web)
- Cuenta en Vercel (deploy sin costo)

## Configuración rápida
1) Copia `.env.example` a `.env` y completa:
```
FACTCHECK_API_KEY=TU_CLAVE
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_APP_ID=...
```
2) Instala dependencias y ejecuta en local:
```
npm i
npm run dev
```
3) Despliega a Vercel (importa el repo, define las Environment Variables anteriores).

## iPhone / iOS instalación
- Abre la URL desplegada en Safari
- Toca el botón "Compartir" → "Añadir a pantalla de inicio"
- La app se instalará con icono propio

## Notas
- La ruta `/api/search` en Vercel actúa como proxy para proteger la API key del cliente.
- Esta app **no inventa veredictos**; solo agrega verificaciones existentes y promueve el pensamiento crítico.
- Puedes personalizar el listado de fuentes visibles en la UI.
