# LecturApp PWA (Listo para GitHub Pages)

Este proyecto convierte tu componente **React/TSX** en una **PWA** lista para desplegar en **GitHub Pages**.

## 🚀 Instrucciones rápidas

1) **Clona** tu repo y copia todo el contenido de esta carpeta dentro.
2) Asegúrate de que el nombre del repo sea el que vas a publicar (ej. `lecturapp-pwa`).  
3) Instala dependencias:
   ```bash
   npm i
   ```
4) **Opcional**: cambia el nombre del repo en `vite.config.ts` (variable `repo`) o exporta `REPO_NAME` antes de compilar.
5) Compila:
   ```bash
   npm run build
   ```
6) Publica en GitHub Pages (rama `gh-pages`):
   ```bash
   npm run deploy
   ```
   > Esto usa `gh-pages` para subir el directorio `dist/` a la rama `gh-pages`.

## 🧩 Dónde está tu app

- Tu componente se copió a `src/LecturApp.tsx` (puedes editarlo).  
- La app se monta en `src/main.tsx`.
- Manifiesto: `public/manifest.webmanifest`
- Service Worker: `public/sw.js`
- Iconos: `public/icons/icon-192.png` y `icon-512.png`

## 📱 PWA checklist

- [x] `manifest.webmanifest`
- [x] Service Worker con caché básico
- [x] `theme_color` y `start_url`
- [x] Iconos 192/512
- [x] `display: standalone`

## 🔧 Notas

- Si usas rutas, mantén `base` en `vite.config.ts` para que funcionen en GitHub Pages.
- Para dominio `usuario.github.io/REPO`: `base: '/REPO/'` (ya configurado).
- Si quieres **Tailwind**, añádelo con `npm i -D tailwindcss postcss autoprefixer` y su config, o pega CSS propio en `src/style.css`.
- Este SW es intencionalmente sencillo. Ajusta estrategias de caché según tu uso.
