# DRIUK HUB — prototipo web

Esta carpeta contiene una primera interfaz estática para una plataforma comunitaria de Counter-Strike 2.

## Qué funciona ahora
- Diseño responsive para escritorio y móvil.
- Navegación entre secciones.
- Filtros y buscador visual de servidores.
- Formularios de demostración para lobbies.
- Catálogo de modos, misiones, tienda y ranking como interfaz.
- Botones preparados para conectar con futuros servicios.

## Qué NO está conectado todavía
- No hay servidores CS2 reales ni direcciones IP.
- No hay inicio de sesión Steam real.
- No hay cuentas, base de datos ni estadísticas verificadas.
- No se crean partidas privadas reales.
- No hay monedas con valor, pagos, subastas ni entrega de skins.
- Los números o estados vacíos son intencionados: no se inventan jugadores ni latencias.

## Publicar gratis con GitHub Pages

1. Descomprime `driuk-hub.zip`.
2. Entra en GitHub y crea un repositorio nuevo, por ejemplo `driuk-hub`.
3. Sube `index.html`, `styles.css`, `app.js`, `favicon.svg` y este README a la raíz del repositorio (no subas la carpeta contenedora como una carpeta adicional).
4. Abre **Settings → Pages**.
5. En **Build and deployment**, elige **Deploy from a branch**.
6. Selecciona la rama `main` y la carpeta `/ (root)`, y pulsa **Save**.
7. Espera a que termine el despliegue. GitHub mostrará la URL pública en esa misma sección.

GitHub Pages solo aloja archivos estáticos. No guardes claves secretas ni intentes verificar Steam desde JavaScript del navegador.

## Para conectarlo a tu dominio actual
Puedes publicarlo en un repositorio separado primero y probarlo sin tocar tu web existente. Si después quieres integrarlo en tu sitio actual, copia los archivos y revisa las rutas y enlaces antes de reemplazar nada. Haz una copia de seguridad de la web actual.

## Siguiente fase técnica
1. Backend (por ejemplo Node.js) desplegado en un servicio compatible.
2. Base de datos (por ejemplo Supabase) con tablas para usuarios, servidores, sesiones, misiones y registros.
3. Steam OpenID verificado exclusivamente en el backend.
4. Servicio de consulta de servidores y API para mostrar jugadores, mapa y ping.
5. Contratación y configuración de servidores dedicados CS2.
6. Metamod:Source + CounterStrikeSharp y plugins compatibles con cada modo.
7. Sistema de administración, moderación, protección antiabuso, copias de seguridad y monitorización.
8. Revisión legal y de las reglas de Steam/Valve antes de cualquier sistema de objetos, pagos o recompensas.

## Enlaces técnicos
- GitHub Pages: https://docs.github.com/pages
- Steamworks Authentication: https://partner.steamgames.com/doc/features/auth
- CounterStrikeSharp: https://docs.cssharp.dev/docs/guides/getting-started.html

## Nota sobre skins y pagos
No implementes apuestas, cajas de pago, recompensas aleatorias de pago o subastas con dinero real sin revisión legal especializada. La entrega de objetos requiere una integración de Steam segura y autorizada; Steam OpenID por sí solo no permite transferir inventario.
