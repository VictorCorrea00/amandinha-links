# Página personal de links (+18)

Landing page estática en **portugués (pt-BR)**, pensada para móvil, con presentación transparente de la creadora y **confirmación manual de mayoría de edad (+18)** antes de abrir el enlace de Beacons.

> No incluye redirecciones automáticas, *cloaking*, detección de bots ni textos engañosos.

## Estructura

- `index.html` — Estructura y textos base.
- `styles.css` — Estilos, paleta y responsive.
- `script.js` — Configuración editable (`PROFILE_CONFIG`) y lógica de confirmación +18.

## Cómo personalizar

Abre `script.js` y edita el objeto `PROFILE_CONFIG` al inicio del archivo:

- `displayName`, `handle`, `monogram`: nombre, usuario e iniciales de respaldo.
- `photoUrl`: ruta local de la foto completa (ej.: `photo.jpg` dentro de esta misma carpeta) o URL `https://`.
- `adultNote`, `primaryLabel`, `footerText`: textos visibles en portugués.
- `beaconsUrl`: enlace real de Beacons (`https://beacons.ai/...`).

## Vista previa y publicación

- Para probarla en tu PC, ejecuta `npm run dev` en esta carpeta y abre `http://127.0.0.1:3000` (o abre `index.html` directamente en el navegador).
- Para publicarla gratis con HTTPS, sube esta carpeta a **Netlify Drop**, **Vercel** o **Cloudflare Pages**.
